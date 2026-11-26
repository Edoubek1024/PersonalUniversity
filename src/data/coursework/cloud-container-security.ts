import { defineCoursework } from '../define';

const pythonExtensions = ['ms-python.python', 'ms-python.vscode-pylance', 'charliermarsh.ruff'];
const pythonToolchain = [
  'Install Python 3.12 from python.org. Create a virtual environment with `python -m venv .venv` and activate it with `.venv/Scripts/Activate.ps1` in PowerShell.',
];
const dockerToolchain =
  'Docker Desktop for Windows with the WSL 2 backend (free for personal use). Everything runs locally; no cloud account is needed.';

export default defineCoursework({
  subjectId: 'cloud-container-security',
  machineProblems: [
    {
      slug: 'mp1-polcheck',
      title: 'polcheck: an IAM policy evaluator and escalation finder',
      afterModule: 'cloud-identity',
      coversModules: ['cloud-foundations', 'cloud-identity'],
      summary:
        'Implement AWS IAM policy evaluation (identity, resource, SCP, boundary and session policies, with wildcards and conditions), explain every decision, and find privilege-escalation paths in an account\'s exported authorisation details.',
      language: 'Python 3.12',
      estimatedHours: 18,
      overview: `Reading IAM policies is one of the most important skills in cloud security, and the best way to learn exactly how AWS decides is to implement it. **polcheck** takes a request (principal, action, resource, accounts and request context) and a set of policies, and returns **Allow**, **ExplicitDeny** or **ImplicitDeny**, with an explanation naming every statement that mattered.

The evaluator implements the documented logic from module 2:

- action matching, case-insensitive, with \`*\` and \`?\`;
- resource matching, case-sensitive, with wildcards;
- NotAction and NotResource;
- the common condition operators, including IfExists, and ForAnyValue and ForAllValues for multi-valued keys;
- explicit deny overriding everything;
- SCPs as a ceiling;
- same-account resource policies being sufficient, and cross-account requests needing both sides;
- permissions boundaries and session policies as intersections.

Where a real service adds its own rules, such as KMS key policies or role trust policies, polcheck says so rather than guessing.

The second half turns evaluation into **escalation analysis**. Given the JSON produced by \`aws iam get-account-authorization-details\` (from a real account if you have one, or a snapshot you write by hand), polcheck works out each principal's effective permissions. It then reports every path from the module 2 catalogue that principal can complete, taking resource scoping into account. PassRole on \`role/app-*\` cannot pass \`role/AdminRole\`, and passing a role to Lambda only works if that role trusts \`lambda.amazonaws.com\`.

An unsupported condition operator must make the request an error, never a silent allow. An evaluator that fails open is worse than none.`,
      setup: {
        extensions: pythonExtensions,
        toolchain: [
          ...pythonToolchain,
          'Then run `pip install pytest`. The evaluator uses only the standard library (re, ipaddress, json).',
          'Optional: an AWS account, to compare your decisions with the IAM policy simulator for the same policies and requests.',
        ],
        structure: `polcheck/
├── polcheck/__main__.py       # polcheck eval ... | polcheck escalate ...
├── polcheck/model.py          # Policy, Statement and Request types; JSON loading
├── polcheck/match.py          # action and ARN wildcard matching
├── polcheck/conditions.py     # condition operators, IfExists, set operators
├── polcheck/evaluate.py       # the decision procedure, with explanations
├── polcheck/escalate.py       # authorisation-details parsing and the path catalogue
├── tests/cases/*.yaml         # request, policies and expected decision
├── tests/test_cases.py        # runs every case
├── tests/test_escalate.py
└── docs/SEMANTICS.md          # what is implemented, and what is out of scope`,
        commands: [
          { label: 'Evaluate one request', command: 'python -m polcheck eval --request examples/req.json --policies examples/policies/' },
          { label: 'Find escalation paths', command: 'python -m polcheck escalate --auth-details examples/account.json' },
          { label: 'Run the tests', command: 'python -m pytest -q' },
        ],
      },
      requirements: [
        'Policies load from JSON with Statement as either an object or a list, and Action, Resource and condition values as either a string or a list. A malformed policy is reported with the policy name and statement index.',
        'Action matching is case-insensitive and supports `*` and `?`. Resource ARN matching is case-sensitive, and supports `*` and `?` in any segment. NotAction and NotResource invert the match.',
        'Conditions support StringEquals, StringNotEquals, StringLike, StringNotLike, StringEqualsIgnoreCase, ArnEquals, ArnLike, Bool, IpAddress, NotIpAddress, NumericLessThan and NumericGreaterThan, plus the IfExists suffix and the ForAnyValue and ForAllValues set qualifiers. Several keys in one block are ANDed, and several values for one key are ORed. An unknown operator raises an error naming it.',
        'The decision follows the documented order: any matching explicit Deny (identity, resource, SCP, boundary, session) gives ExplicitDeny; the SCP, when present, must allow; a same-account resource policy naming the principal\'s ARN is sufficient; cross-account requests need both an identity allow and a resource-policy allow; boundaries and session policies, when present, must also allow.',
        'Every decision comes with an explanation listing each matching statement (policy name, Sid or index, effect) and the step that decided the outcome.',
        'Resource policies support Principal values of `*`, account IDs, account root ARNs, role and user ARNs, and service principals.',
        '`escalate` parses get-account-authorization-details output (UserDetailList, GroupDetailList, RoleDetailList, Policies), including group membership, inline policies and the default versions of managed policies.',
        'It reports, per principal, every complete path from a catalogue of at least 12 (including CreatePolicyVersion, AttachUserPolicy, PutUserPolicy, AddUserToGroup, CreateAccessKey, CreateLoginProfile, UpdateAssumeRolePolicy with AssumeRole, and PassRole with EC2, Lambda and CloudFormation). It checks the resource scope of each permission, and that a passed role trusts the relevant service.',
        'A target is "administrator" when its effective permissions allow `*` on `*`. Reports name the target role and how much more it can do than the starting principal.',
        'docs/SEMANTICS.md lists what is implemented, what is deliberately out of scope (for example, the boundary and resource-policy interplay for role sessions, and KMS grants), and the tests that cover each rule.',
      ],
      acceptanceTests: [
        'Matching: `s3:Get*` matches `S3:getobject`. `arn:aws:s3:::data/*` matches `arn:aws:s3:::data/a/b`, but not `arn:aws:s3:::data` or `arn:aws:s3:::Data/a` (resource matching is case-sensitive).',
        'With identity statements Allow `s3:*` and Deny `s3:DeleteBucket`: s3:DeleteBucket gives ExplicitDeny. An SCP denying `*` with a StringNotEquals condition on aws:RequestedRegion = eu-west-1 gives ExplicitDeny for a request in us-east-1, and Allow for one in eu-west-1.',
        'Cross-account: a role in account 111111111111 allowed s3:GetObject on `arn:aws:s3:::data-222/*`, with the bucket owned by 222222222222 and no bucket policy, gives ImplicitDeny. Adding a bucket policy that allows that role ARN gives Allow. In one account, a user with no identity policies, named by a bucket policy, gives Allow.',
        'Boundary: an identity policy allowing iam:CreateRole with a boundary allowing only `s3:*` gives ImplicitDeny for iam:CreateRole, and Allow for s3:PutObject when the identity policy also allows it.',
        'Conditions: Deny when Bool aws:SecureTransport = false gives ExplicitDeny for a request with SecureTransport false. IpAddress aws:SourceIp 203.0.113.0/24 matches 203.0.113.77 but not 198.51.100.1. StringEqualsIfExists on a key absent from the request evaluates as true. An unknown operator such as `StringSorta` raises an error.',
        'Escalation: a user with iam:PassRole on `*`, lambda:CreateFunction and lambda:InvokeFunction, in an account containing AdminRole (allowing `*` on `*` and trusting lambda.amazonaws.com), is reported with the path to AdminRole. With PassRole limited to `arn:aws:iam::111111111111:role/app-*`, or with AdminRole trusting only ec2.amazonaws.com, no path is reported.',
      ],
      resources: [
        {
          title: 'Policy evaluation logic',
          url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
          type: 'documentation',
          cost: 'free',
          provider: 'Amazon Web Services',
          note: 'The specification you implement, including the cross-account rules.',
        },
        {
          title: 'IAM JSON policy elements: condition operators',
          url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements_condition_operators.html',
          type: 'documentation',
          cost: 'free',
          provider: 'Amazon Web Services',
          note: 'The exact behaviour of each operator, IfExists, and the set qualifiers.',
        },
      ],
      stretchGoals: [
        'Add resource control policies (RCPs) and the boundary rules for role sessions named in resource policies.',
        'Generate a least-privilege policy from a list of actions observed in CloudTrail events.',
        'Export the escalation graph as Graphviz DOT, and colour principals by how many hops they are from administrator.',
      ],
    },
    {
      slug: 'mp2-imagegate',
      title: 'imagegate: a container image and runtime gate',
      afterModule: 'container-security',
      coversModules: ['cloud-workloads', 'container-security'],
      summary:
        'Build a CI gate that inspects a Dockerfile, the image\'s layer history (including files hidden by whiteouts), its vulnerabilities and a container\'s runtime configuration, and fails the build on policy violations, with SARIF output for code scanning.',
      language: 'Python 3.12',
      estimatedHours: 20,
      overview: `Scanners report vulnerabilities, but many of the worst container problems are not CVEs: a secret left in a lower layer, a final stage running as root, a base image that can change under you, or a container started with the Docker socket mounted. **imagegate** checks all of it, and gives a CI pipeline one clear yes or no.

It has four analysers:

1. **Dockerfile rules** with stable IDs, covering unpinned and \`latest\` base images, a root final stage, secret-looking ENV and ARG names, ADD from URLs, piping downloads into a shell, and copying the whole context without a .dockerignore.
2. **Layer analysis** of an image saved with \`docker save\`. It applies the layers in order, implementing whiteouts and opaque whiteouts, and reports files that are hidden in the final file system but still present in a lower layer. It searches every layer for secrets with a documented pattern set, and lists setuid and setgid files, world-writable system paths, the configured user, and secrets in the image configuration and history.
3. **Vulnerability summary** from Trivy's JSON output: counts by severity, how many are fixable, and which appear in CISA's Known Exploited Vulnerabilities catalogue (using a local copy of its JSON feed).
4. **Runtime configuration** from \`docker inspect\` JSON: privileged mode, added capabilities, mounts of the Docker socket or host system paths, host PID and network namespaces, unconfined seccomp, a root user and a writable root file system.

A YAML policy file sets what fails the gate. The output is a human-readable table, JSON, and **SARIF**, so that findings appear inline in GitHub code scanning. Tests build small synthetic image archives in Python, so every layer rule can be tested without Docker. A final test runs the gate against the naive and hardened images from the container-images lesson.`,
      setup: {
        extensions: [...pythonExtensions, 'ms-azuretools.vscode-docker', 'redhat.vscode-yaml', 'github.vscode-github-actions'],
        toolchain: [
          ...pythonToolchain,
          'Then run `pip install pyyaml pytest`.',
          dockerToolchain,
          'Trivy for vulnerability JSON (`trivy image --format json`), and a local copy of the CISA KEV feed (known_exploited_vulnerabilities.json from cisa.gov).',
        ],
        structure: `imagegate/
├── imagegate/__main__.py      # imagegate --dockerfile F --image-tar T --trivy J --inspect I --policy P
├── imagegate/dockerfile.py    # parser and DF rules
├── imagegate/layers.py        # manifest.json, layer tars, whiteouts, secret patterns
├── imagegate/vulns.py         # Trivy JSON and KEV matching
├── imagegate/runtime.py       # docker inspect rules
├── imagegate/report.py        # table, JSON, SARIF 2.1.0
├── policy.yaml                # what fails the gate
├── tests/build_tar.py         # helpers that write synthetic image archives
├── tests/fixtures/            # Dockerfiles, inspect and Trivy JSON
└── tests/`,
        commands: [
          { label: 'Save an image', command: 'docker save myapp:dev -o out/myapp.tar' },
          { label: 'Scan it with Trivy', command: 'trivy image --format json -o out/trivy.json myapp:dev' },
          { label: 'Run the gate', command: 'python -m imagegate --dockerfile Dockerfile --image-tar out/myapp.tar --trivy out/trivy.json --policy policy.yaml --sarif out/imagegate.sarif' },
          { label: 'Run the tests', command: 'python -m pytest -q' },
        ],
      },
      requirements: [
        'Dockerfile rules, with IDs: DF001 base image not pinned by digest; DF002 tag `latest` or no tag; DF003 final stage runs as root (no USER, or USER root or 0); DF004 ENV or ARG names matching KEY, SECRET, TOKEN or PASSWORD; DF005 ADD from a URL; DF006 curl or wget piped into sh or bash; DF007 `COPY . .` with no .dockerignore next to the Dockerfile. Only the final stage counts for DF003.',
        'The layer analyser reads both Docker `docker save` archives (manifest.json) and OCI image layouts, applies layers in order, and implements `.wh.` whiteouts and `.wh..wh..opq` opaque directories exactly as the OCI specification describes.',
        'It reports every path present in some layer but hidden in the final file system, with the layer index that added it and the layer that hid it.',
        'Secret detection scans every file in every layer (up to a configurable size) for AWS access key IDs (`AKIA` followed by 16 uppercase letters or digits), private-key headers, files named `.env`, `id_rsa` or `credentials`, and high-entropy strings assigned to secret-looking names. Each finding gives the layer and path, and never prints the secret value in full.',
        'The final file system is checked for setuid and setgid files and world-writable files under /bin, /sbin, /usr and /etc. The image configuration is checked for a root user, secret-looking ENV values, and secrets in the history\'s `created_by` commands.',
        'Vulnerabilities are summarised by severity, with fixable counts (a FixedVersion is present) and KEV matches by CVE ID.',
        'Runtime rules on docker inspect JSON: RT001 Privileged; RT002 CapAdd not empty; RT003 /var/run/docker.sock mounted; RT004 host path `/`, `/etc` or `/root` mounted; RT005 PidMode or NetworkMode `host`; RT006 seccomp unconfined; RT007 no user set; RT008 ReadonlyRootfs false.',
        'policy.yaml lists the rule IDs and severity thresholds that fail the gate. The exit code is 1 when the gate fails and 0 when it passes, and the summary line says which findings caused a failure.',
        'SARIF 2.1.0 output gives every finding a rule ID, a level and a location (the Dockerfile line, or the image layer and path), and loads in GitHub code scanning.',
        'Tests build synthetic archives for every layer rule, and include the naive and hardened images from the container-images lesson.',
      ],
      acceptanceTests: [
        'A synthetic image whose layer 1 adds `app/.env` containing `AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE` (AWS\'s documented example key), and whose layer 2 adds `app/.wh..env`, reports app/.env as hidden (added by layer 1, hidden by layer 2) and an AWS access key ID in layer 1. app/.env is absent from the final file system.',
        'Layers adding `app/cache/a.tmp` and `app/cache/b.tmp`, followed by a layer containing `app/cache/.wh..wh..opq` and `app/cache/c.tmp`, give a final app/cache containing only c.tmp, with a.tmp and b.tmp reported as hidden.',
        'The Dockerfile `FROM python:latest`, `ENV API_TOKEN=abc`, `ADD https://example.com/x.tar.gz /x`, `RUN curl -sSL https://example.com/i.sh | sh` gives exactly DF001, DF002, DF003, DF004, DF005 and DF006.',
        'A docker inspect fixture with Privileged true, a bind of `/var/run/docker.sock:/var/run/docker.sock` and PidMode `host` gives RT001, RT003 and RT005, among others. A fixture with a non-root User, ReadonlyRootfs true, CapDrop ALL, no CapAdd and default seccomp gives no RT findings.',
        'A Trivy fixture with three CRITICAL findings, two with a FixedVersion and one whose CVE is in the KEV fixture, is summarised as CRITICAL 3, fixable 2, KEV 1. With the policy "fail on any fixable CRITICAL", the exit code is 1.',
        'The hardened image from the container-images lesson passes the default policy (exit code 0). The naive image fails it, with at least four distinct rule IDs. The SARIF file for the naive image validates against the SARIF 2.1.0 schema.',
      ],
      resources: [
        {
          title: 'OCI image layer specification',
          url: 'https://github.com/opencontainers/image-spec/blob/main/layer.md',
          type: 'documentation',
          cost: 'free',
          provider: 'Open Container Initiative',
          note: 'Applying changesets, whiteouts and opaque whiteouts: the rules your layer analyser implements.',
        },
        {
          title: 'CISA Known Exploited Vulnerabilities catalog',
          url: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog',
          type: 'dataset',
          cost: 'free',
          provider: 'CISA',
          note: 'The catalogue and its JSON feed, used to flag vulnerabilities known to be exploited in the wild.',
        },
      ],
      stretchGoals: [
        'Read images directly from a registry over the OCI distribution API, without docker save.',
        'Add VEX support: read OpenVEX statements and suppress "not affected" vulnerabilities, with the justification shown.',
        'Run as a Kubernetes validating admission webhook that rejects pods whose images fail the gate.',
      ],
    },
  ],
  finalProject: {
    slug: 'final-guardrails',
    title: 'guardrails: a secure-by-default cloud-native platform with an attack harness',
    summary:
      'Build a small cloud-native platform locally (emulated cloud resources with Terraform and LocalStack, a kind cluster with three services), enforce every guardrail from the course as code, and prove each control works with an automated attack harness that runs each attack with the control on, then off.',
    language: 'Terraform, Kubernetes YAML and Python 3.12',
    estimatedHours: 50,
    repoName: 'cloud-guardrails-lab',
    overview: `Security controls are claims until they are tested. **guardrails** is a platform built so that every control is code, and every claim is checked by an attack that fails because of it.

**The platform.**

- The cloud side uses **Terraform against LocalStack**: buckets (one holding fake "customer data"), a KMS key, a Secrets Manager secret, a queue, and a separate IAM role per service. LocalStack's free edition does not enforce IAM, so permissions are verified statically with **polcheck** (MP 1) on the policies in the Terraform plan.
- The cluster side is a **kind cluster** running three services (frontend, api and worker) with images built from hardened Dockerfiles, gated by **imagegate** (MP 2) and signed with cosign. AWS's metadata mock plays the node's metadata service, so metadata attacks can be tested.

**The guardrails.** Each is in the repository:

- conftest policies on the Terraform plan;
- polcheck run in CI, failing on any escalation path;
- Pod Security admission at restricted, plus Kyverno policies for registry, digests, signatures and resource limits;
- default-deny network policies, including a block on the metadata address;
- least-privilege RBAC, with no automounted tokens where none are needed;
- encryption at rest for Secrets;
- audit logging into Falco with the k8saudit plugin.

**The harness.** \`make attack\` runs at least eight scripted attack steps against your own platform, and records for each one whether it was **prevented**, **detected**, or **succeeded**, and by which control:

1. exec into the frontend and read its service-account token;
2. use any token to list secrets;
3. create a privileged pod with a hostPath mount;
4. reach the metadata service from a pod;
5. deploy an unsigned image, or one tagged \`latest\`;
6. propose a Terraform change opening SSH to the world;
7. propose an IAM policy with a PassRole escalation path.

The decisive test is **negative**. Every control has a documented switch, and with each one switched off in turn, the matching attack step must *succeed*. That proves the control, not luck, is what stops it.`,
    setup: {
      extensions: [
        ...pythonExtensions,
        'ms-azuretools.vscode-docker',
        'redhat.vscode-yaml',
        'github.vscode-github-actions',
        'ms-vscode-remote.remote-wsl',
      ],
      toolchain: [
        ...pythonToolchain,
        dockerToolchain,
        'kind, kubectl and Helm (for Kyverno, Calico and Falco), Terraform, LocalStack (community edition) with the awslocal or tflocal wrappers, conftest, Trivy and cosign. Run the shell parts in WSL 2.',
        'AWS\'s amazon-ec2-metadata-mock, run in the cluster as a stand-in for the node metadata service.',
        'Your polcheck (MP 1) and imagegate (MP 2), installed with `pip install -e`.',
      ],
      structure: `cloud-guardrails-lab/
├── infra/                     # Terraform for LocalStack: buckets, KMS, secrets, queue, IAM roles
├── policy/terraform/          # conftest Rego policies, with tests
├── cluster/kind.yaml          # cluster with audit logging and encryption at rest
├── cluster/platform/          # Calico, Kyverno, Falco and the metadata mock
├── cluster/policies/          # Pod Security labels, Kyverno policies, network policies, RBAC
├── services/{frontend,api,worker}/   # code and hardened Dockerfiles
├── attack/                    # the harness: one script per step, plus the scorecard
├── toggles.yaml               # one switch per control, for negative testing
├── .github/workflows/         # plan, policy, image gate, sign and end-to-end attack run
└── docs/DESIGN.md`,
      commands: [
        { label: 'Build everything', command: 'make up' },
        { label: 'Run the attack harness', command: 'make attack' },
        { label: 'Negative test of one control', command: 'make attack TOGGLE=pod-security-admission' },
        { label: 'Policy checks only', command: 'make policy' },
        { label: 'Tear down', command: 'make down' },
      ],
    },
    requirements: [
      '`make up` builds the whole platform from a clean checkout on Windows with WSL 2 and Docker Desktop, using only the documented tools, and `make down` removes all of it.',
      'Terraform creates one IAM role per service, with policies scoped to that service\'s resources. CI runs conftest on the plan JSON and polcheck on every policy in it, and fails on any finding.',
      'Images are built from hardened Dockerfiles, pinned by digest, gated by imagegate, and signed with cosign. Kyverno admits only images from the local registry that are signed by your key and referenced by digest.',
      'Every application namespace enforces Pod Security restricted, has a default-deny network policy with explicit allows (including DNS), blocks 169.254.169.254, and uses service accounts without automounted tokens unless the service needs the API.',
      'RBAC grants each service account only what its service uses. The attack harness checks this with `kubectl auth can-i --list` and fails if any application service account can read secrets or create pods.',
      'Secrets are encrypted at rest (an EncryptionConfiguration, verified by reading the raw value from etcd), and service credentials for LocalStack are delivered from its Secrets Manager rather than written into manifests.',
      'Audit events go to Falco with the k8saudit plugin. The harness collects the alerts raised during each step, and matches them to the step.',
      'The harness runs at least eight attack steps, and writes a scorecard (Markdown and JSON) with, for each step, the outcome (prevented, detected or succeeded), the control responsible, and the evidence (an admission error, a CI failure, a Falco alert, a network timeout).',
      'toggles.yaml has one switch per control. `make attack TOGGLE=<control>` disables only that control and re-runs the harness, and the matching step must change from prevented or detected to succeeded.',
      'docs/DESIGN.md contains the architecture, the attack graph (as in the attack-paths lesson) with each control marked as a choke point, the scorecard, the negative-test results, and the limitations of emulating the cloud locally.',
    ],
    acceptanceTests: [
      'On a clean machine, `make up` followed by `make attack` completes, and the scorecard shows all eight or more steps prevented or detected, with at least six prevented.',
      'For each control in toggles.yaml, the negative run shows its matching attack step succeeding, and every other step\'s outcome unchanged.',
      'CI fails a pull request that adds a security group ingress from 0.0.0.0/0 on port 22, and fails one that adds an IAM policy giving a service role iam:PassRole on `*` with lambda:CreateFunction and lambda:InvokeFunction. In both cases the failing check names the rule.',
      'Deploying an unsigned image, a signed image referenced by tag, and a pod with privileged: true are each rejected at admission, with the policy named in the error.',
      'From the frontend pod, connections to the worker, to the metadata address and to the internet time out, while the frontend-to-api flow and DNS lookups succeed.',
      'Within 30 seconds of each step, Falco has raised the expected alert for exec into a pod, listing secrets, and an attempt to create a privileged pod, as recorded in the scorecard.',
    ],
    coverage: [
      {
        module: 'cloud-foundations',
        demonstrates: 'Emulated cloud resources with KMS encryption, a secrets manager, no public buckets and no administrative ports open, all checked by policy as code.',
      },
      {
        module: 'cloud-identity',
        demonstrates: 'One least-privilege role per service, verified with polcheck in CI, which also blocks a proposed PassRole escalation.',
      },
      {
        module: 'cloud-workloads',
        demonstrates: 'Infrastructure as code with conftest gates, a metadata-service attack blocked by network policy, and detections on high-risk actions.',
      },
      {
        module: 'container-security',
        demonstrates: 'Hardened, digest-pinned, scanned and signed images gated by imagegate, with Falco runtime detection.',
      },
      {
        module: 'kubernetes-security',
        demonstrates: 'Least-privilege RBAC, Pod Security restricted, Kyverno admission, default-deny network policies and Secrets encrypted at rest, each attacked by the harness.',
      },
      {
        module: 'platforms-and-assurance',
        demonstrates: 'An attack graph with choke points, a scorecard as continuous evidence, and negative tests proving each control is what prevents its attack.',
      },
    ],
    portfolio: [
      'A README with the threat model in one diagram, a recorded run of `make up` and `make attack`, and the current scorecard.',
      'GitHub Actions running the policy checks, the image gate and signing, and the end-to-end harness in a kind cluster, with a status badge.',
      'An open-source license, and a SECURITY.md stating that all attacks target only the local lab.',
      'A tagged v1.0.0 release with a changelog.',
      'docs/DESIGN.md with the attack graph, the scorecard and the negative-test results, written for a reviewer deciding whether the controls really work.',
    ],
    resources: [
      {
        title: 'LocalStack documentation',
        url: 'https://docs.localstack.cloud/',
        type: 'documentation',
        cost: 'freemium',
        provider: 'LocalStack',
        note: 'The free community edition emulates the AWS services used here. IAM policy enforcement is a paid feature, which is why polcheck does that job.',
      },
      {
        title: 'Kyverno documentation',
        url: 'https://kyverno.io/docs/',
        type: 'documentation',
        cost: 'free',
        provider: 'Kyverno (CNCF)',
        note: 'Validation, image verification and policy testing with the Kyverno CLI.',
      },
      {
        title: 'Falco documentation',
        url: 'https://falco.org/docs/',
        type: 'documentation',
        cost: 'free',
        provider: 'Falco (CNCF)',
        note: 'Deploying Falco with Helm, the k8saudit plugin and custom rules.',
      },
    ],
    stretchGoals: [
      'Deploy the same design to a real cloud account and managed cluster on free-tier resources, and compare the scorecard.',
      'Add a sandboxed runtime class (gVisor) for the worker, and an attack step that it stops.',
      'Publish the scorecard over time, so that each commit shows whether a control regressed.',
    ],
  },
});
