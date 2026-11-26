import { defineSubject } from '../define';

export default defineSubject({
  id: 'cloud-container-security',
  title: 'Cloud and Container Security',
  category: 'cs',
  tagline:
    'Secure what runs in the cloud: identity and policy evaluation, networks, keys and data, workloads and infrastructure as code, container images and runtimes, and Kubernetes, with attacks and defences for each.',
  description: `Most organisations now run on someone else's computers, and most cloud breaches are not exotic. They come from an over-permissive role, a public bucket, a leaked access key, a metadata endpoint reached through a vulnerable web app, or a container running as root with the host's socket mounted. This subject teaches you to understand those failure modes precisely and to build environments in which they cannot happen, or are caught quickly when they do.

It starts with the shared responsibility model, account structure, cloud networks and key management, then spends a full module on **identity**: how cloud IAM policies are written and evaluated, how roles and federation replace long-lived keys, and how attackers escalate privileges through permissions that look harmless. It then covers workloads (instance metadata, serverless functions, infrastructure as code, posture management and threat detection), **containers** (images, layers, vulnerabilities, runtime isolation and its escapes, hosts and registries, runtime detection), and **Kubernetes** (architecture, RBAC, Pod Security Standards and admission control, network policy and secrets). It finishes with managed Kubernetes, the Azure and Google Cloud equivalents of everything, benchmarks and auditing, and attack-path analysis across a whole environment.

The examples use AWS terminology first, because it is the most widely used, with the Azure and Google Cloud equivalents alongside. It builds on Cybersecurity, which introduces containers, sandboxing and supply-chain security in a lesson each. Here those ideas are taken to the depth that cloud and Kubernetes work requires. Digital Forensics and Incident Response covers *investigating* cloud audit logs. This course is about *preventing* and *detecting* what they record.

Every exercise runs for free on your own machine: kind for Kubernetes, LocalStack and AWS's metadata mock for cloud APIs, open-source scanners and policy engines, and the public flaws.cloud challenges. If you have your own cloud account, optional extensions use it. Never test against accounts or clusters you do not own.`,
  difficulty: 'advanced',
  estimatedHours: 73,
  prerequisites: ['cybersecurity', 'computer-networks', 'operating-systems'],
  recommendedBackground: [
    'Comfort with Docker and the Linux command line',
    'Reading JSON and YAML, and scripting in Python',
    'Basic networking: CIDR notation, ports, TCP and HTTP',
  ],
  tags: ['security', 'cloud', 'aws', 'iam', 'containers', 'kubernetes', 'devsecops'],
  core: false,
  modules: [
    {
      slug: 'cloud-foundations',
      title: 'Cloud Security Foundations',
      description:
        'Who is responsible for what, how cloud estates should be structured, how cloud networks control exposure, and how data is protected with keys and secrets managed properly.',
      lessons: [
        {
          slug: 'shared-responsibility-and-cloud-threats',
          title: 'Shared responsibility and how clouds are attacked',
          summary:
            'Which security tasks belong to the provider and which to you in IaaS, PaaS and SaaS, the difference between the control plane and the data plane, and the misconfigurations and identity failures behind most cloud breaches.',
          estimatedMinutes: 150,
          objectives: [
            'Divide security responsibilities between provider and customer for IaaS, PaaS and SaaS',
            'Distinguish the control plane (the provider\'s APIs) from the data plane (your workloads and data)',
            'Name the most common causes of cloud breaches and give an example of each',
            'Explain why identity, not the network, is the main security boundary in the cloud',
          ],
          concepts: [
            'Shared responsibility: security "of" vs "in" the cloud',
            'IaaS, PaaS, SaaS and where the line moves',
            'Control plane (management APIs) vs data plane',
            'Misconfiguration as the leading cause of incidents',
            'Leaked credentials and over-permissive identities',
            'Identity as the perimeter',
            'Blast radius and account boundaries',
          ],
          explanation: `Cloud providers describe security with the **shared responsibility model**: the provider is responsible for security *of* the cloud (data centres, hardware, the hypervisor, the services' own software) and you are responsible for security *in* the cloud (what you configure, deploy and store). The line moves with the service model:

- On **IaaS** (virtual machines), you patch the operating system, configure the firewall and manage everything above.
- On **PaaS** (managed databases, functions, container platforms), the provider patches the runtime, and you configure access, network exposure and the code you deploy.
- On **SaaS** (email, file sharing), you mainly manage identities, sharing settings and data.

In every model, **identity, access configuration and data remain yours**. That is exactly where most breaches happen.

Separate two planes in your mind. The **control plane** is the provider's management API: every action that creates a server, changes a policy or reads a secret is an authenticated API call. The **data plane** is your workloads and data: the traffic to your web servers, the objects in your buckets. In a data centre, an attacker must reach your network. In the cloud, anyone on the internet who obtains valid credentials can call the control plane and rebuild your environment. That is why **identity is the perimeter**. Credentials, roles and policies decide what is possible, and the network matters second.

Public incident reports return to a short list of causes:

- **Misconfiguration**: storage made public, databases and dashboards exposed to the internet, logging switched off.
- **Leaked credentials**: access keys committed to source code, left in container images or CI logs, or stolen from developer laptops.
- **Over-permissive identities**: a role with \`*:*\` "to make it work", which turns any compromise into full control.
- **Workload compromise leading to credential theft**: a web app vulnerability reaching the instance metadata service and taking the instance's role credentials, as in the 2019 Capital One breach.
- **Unpatched, exposed services** on virtual machines, just as on premises.

Provider-level compromise is rare, and largely outside your control anyway.

So the defender's job is mostly about **configuration and identity**, done continuously. Environments change hundreds of times a day through automation, and a setting that was right last week may not be right now. The rest of this course is about getting those configurations right by design, enforcing them automatically, and detecting drift and abuse. Read the AWS shared responsibility page and the security pillar of the Well-Architected Framework for the providers' own framing.`,
          resources: [
            {
              title: 'AWS Shared Responsibility Model',
              url: 'https://aws.amazon.com/compliance/shared-responsibility-model/',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The provider\'s own description of the split, with examples for infrastructure, container and abstracted services.',
              primary: true,
            },
            {
              title: 'AWS Well-Architected Framework: Security Pillar',
              url: 'https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The design principles and the areas (identity, detection, infrastructure, data, incident response) that this course works through.',
            },
            {
              title: 'Defense in depth: open firewalls, reverse proxies, SSRF and the instance metadata service',
              url: 'https://aws.amazon.com/blogs/security/defense-in-depth-open-firewalls-reverse-proxies-ssrf-vulnerabilities-ec2-instance-metadata-service/',
              type: 'article',
              cost: 'free',
              provider: 'AWS Security Blog',
              note: 'AWS\'s explanation of why IMDSv2 was introduced, after SSRF attacks on instance credentials.',
            },
          ],
          exercises: [
            {
              slug: 'whose-responsibility',
              title: 'Whose responsibility is it?',
              prompt: 'For each failure, say whether the provider or the customer was responsible, and why.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A managed database service was reachable from the internet because its network setting allowed 0.0.0.0/0.',
                  answer: 'The customer: network exposure and access configuration of a managed service are the customer\'s settings, even though the provider runs the database software.',
                },
                {
                  prompt: 'The database engine on that managed service had an unpatched vulnerability that the provider had not yet fixed.',
                  answer: 'The provider: on PaaS, patching the engine is part of security of the cloud. The customer\'s part is to keep exposure low, so that such a flaw is hard to reach.',
                },
                {
                  prompt: 'A virtual machine running an outdated web server was compromised.',
                  answer: 'The customer: on IaaS, the operating system and applications are the customer\'s to patch.',
                },
              ],
            },
            {
              slug: 'breach-case-study',
              title: 'Analyse a cloud breach',
              prompt:
                'Read a public post-incident analysis of a cloud breach (the Capital One 2019 incident is well documented, as are many cases in cloud providers\' and security firms\' blogs). Write one page: the initial access, how credentials or permissions were obtained, what the attacker could do with them and why, what was taken, and three controls (one each for identity, configuration and detection) that would have stopped or caught it.',
              kind: 'reading',
              difficulty: 2,
              hint: 'For Capital One: SSRF through a misconfigured web application firewall reached the instance metadata service (IMDSv1), which returned the instance role\'s temporary credentials, and the role could list and read a large number of S3 buckets. Controls: IMDSv2, a least-privilege role, and alerts on unusual S3 access by an instance role from outside its instance.',
            },
          ],
          selfAssessment: [
            {
              question: 'Explain "security of the cloud" versus "security in the cloud".',
              answerOutline:
                'Of: the provider secures the facilities, hardware, virtualisation and the services\' implementation. In: the customer secures what they configure and deploy, namely identities, access policies, network exposure, data and workloads.',
            },
            {
              question: 'Why is identity called the perimeter in the cloud?',
              answerOutline:
                'Everything is controlled through authenticated API calls reachable from anywhere. Whoever holds valid credentials with enough permissions can change the environment, regardless of network position.',
            },
            {
              question: 'Name four common causes of cloud breaches.',
              answerOutline:
                'Misconfiguration (public storage, exposed services), leaked long-lived credentials, over-permissive identities, and workload compromise leading to credential theft (for example through the metadata service).',
            },
          ],
          quiz: [
            {
              question: 'On a managed (PaaS) database service, which task is normally the customer\'s responsibility?',
              options: [
                'Patching the database engine',
                'Replacing failed disks',
                'Deciding which networks and identities can connect to the database',
                'Securing the data centre',
              ],
              answer: 2,
              explanation:
                'With PaaS, the provider runs and patches the engine and the infrastructure. Who can reach and use the service is configuration, and configuration is always the customer\'s.',
            },
            {
              question: 'An attacker obtains a developer\'s long-lived access key. Why is this often worse in the cloud than a stolen VPN password?',
              options: [
                'The key works against the provider\'s management API from anywhere, so whatever it is allowed to do, the attacker can do immediately, without reaching your network',
                'Cloud keys never expire and cannot be revoked',
                'Cloud providers do not log API calls',
                'VPN passwords are always protected by MFA',
              ],
              answer: 0,
              explanation:
                'The control plane is reachable from the internet, so a key bypasses every network control. Keys can be revoked and calls are logged, but only if someone notices.',
            },
          ],
        },
        {
          slug: 'accounts-and-landing-zones',
          title: 'Accounts, organisations and landing zones',
          summary:
            'Structure a cloud estate so that a compromise stays small: accounts as isolation boundaries, organisations and organisational units, service control policies as guardrails, and dedicated accounts for logs and security tooling.',
          estimatedMinutes: 150,
          objectives: [
            'Explain why separate accounts (or subscriptions and projects) are the strongest isolation boundary',
            'Design an organisation with organisational units for workloads, security, logs and sandboxes',
            'Write service control policies that set guardrails no account administrator can override',
            'Protect the management account and centralise logs in an account attackers cannot modify',
            'Map the AWS structure to Azure management groups and subscriptions, and to Google Cloud folders and projects',
          ],
          concepts: [
            'The account as a security and billing boundary',
            'AWS Organizations, organisational units (OUs)',
            'Service control policies (SCPs): maximum permissions, not grants',
            'The management account: minimal use, no workloads',
            'Log archive and security tooling accounts',
            'Landing zones and account vending',
            'Azure management groups and subscriptions; Google Cloud organisation, folders, projects',
          ],
          explanation: `The strongest isolation a cloud provider offers is the **account** (an AWS account, an Azure subscription, a Google Cloud project). Resources, identities and policies in one account cannot touch another's unless someone explicitly grants cross-account access. So the first design decision is how to split your estate into accounts. The answer is: more than you think, so that one compromised workload or careless administrator affects one small account, not everything.

**AWS Organizations** groups accounts under a management account, arranged in **organisational units** (OUs). A common layout:

- **Security**: a *log archive* account, receiving every account's CloudTrail and configuration logs, which no workload administrator can alter; and a *security tooling* account for detection services and auditors' read-only access.
- **Infrastructure**: shared networking and identity.
- **Workloads**: separate accounts for production, staging and development, often per application.
- **Sandbox**: for experiments, with tight spending and network limits.

A **landing zone** is this structure built and enforced as code, with an automated process ("account vending") that creates new accounts already configured with logging, guardrails and baseline roles.

**Service control policies** (SCPs) attach to OUs or accounts and set the *maximum* permissions anyone in those accounts can have, including the account's own administrators. They grant nothing by themselves. Something is allowed only if the SCP allows it *and* an IAM policy grants it. Typical guardrails:

- Deny disabling CloudTrail or deleting logs.
- Deny leaving the organisation.
- Deny actions outside approved regions.
- Deny turning off S3 Block Public Access.
- Deny using the root user.

Because no one inside the account can remove them, SCPs are the right place for rules that must never be broken. Test them carefully, though: a mistaken deny can break production.

The **management account** is the most powerful identity in the organisation: it can change SCPs and reach every account. So it runs no workloads, has very few users, is protected with phishing-resistant MFA, and is watched closely. The **root user** of each account, which ignores most policies (though not SCPs, outside the management account), should have MFA and a locked-away password, and should almost never be used.

The same ideas exist elsewhere:

- **Azure**: management groups contain subscriptions, Azure Policy plays the guardrail role, and Microsoft Entra ID holds the identities.
- **Google Cloud**: an organisation contains folders and projects, and *organisation policies* set constraints such as "no service account keys" or "no public IPs".

Read the AWS SCP documentation and the Security Reference Architecture for a full worked layout.`,
          resources: [
            {
              title: 'Service control policies (SCPs)',
              url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'How SCPs combine with IAM policies, what they do not affect, and example policies.',
              primary: true,
            },
            {
              title: 'AWS Security Reference Architecture',
              url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/security-reference-architecture/welcome.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'A complete multi-account layout with the security services placed in each account.',
            },
            {
              title: 'Organization Policy Service overview',
              url: 'https://cloud.google.com/resource-manager/docs/organization-policy/overview',
              type: 'documentation',
              cost: 'free',
              provider: 'Google Cloud',
              note: 'The Google Cloud equivalent of guardrails: constraints applied to the organisation, folders and projects.',
            },
          ],
          exercises: [
            {
              slug: 'design-an-organisation',
              title: 'Design an organisation',
              prompt:
                'A company runs three applications, each with production and development environments, plus shared networking. Design its AWS organisation: the OUs, the accounts in each, where logs go and who can change them, how engineers get access, and five SCPs (with their purpose) attached to the right OUs. Draw it, and justify each split by the blast radius it limits.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Separate the security accounts (log archive, security tooling), infrastructure (network, shared services), and a workload OU with production and non-production sub-OUs, one account per application per environment, plus a sandbox OU. Good SCPs: deny CloudTrail changes everywhere, a region allow-list, deny turning off Block Public Access, deny leaving the organisation, and deny root-user actions.',
            },
            {
              slug: 'scp-semantics',
              title: 'What does the SCP allow?',
              prompt: 'An account sits in an OU whose SCP allows only `s3:*` and `ec2:*`, and denies `ec2:TerminateInstances`.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A user in the account has an IAM policy allowing `*` on `*`. Can they call `iam:CreateUser`?',
                  answer: 'No. The SCP does not allow IAM actions, and an action must be allowed by both the SCP and an IAM policy.',
                },
                {
                  prompt: 'The same user calls `ec2:TerminateInstances`. What happens?',
                  answer: 'It is denied: the SCP explicitly denies it, and an explicit deny in an SCP cannot be overridden by any IAM policy in the account.',
                },
                {
                  prompt: 'A second user has no IAM policies at all. Can they call `s3:GetObject`, given that the SCP allows `s3:*`?',
                  answer: 'No. SCPs only set the maximum. Without an IAM policy (or a resource policy) granting the action, it is implicitly denied.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is the account the strongest isolation boundary?',
              answerOutline: 'Identities, resources and policies are scoped to it. Nothing in another account can act on it unless cross-account access is explicitly granted, so a compromise is contained.',
            },
            {
              question: 'What does an SCP do, and what does it not do?',
              answerOutline:
                'It sets the maximum permissions for principals in the accounts it applies to, including administrators, and its denies cannot be overridden from inside. It never grants permissions by itself.',
            },
            {
              question: 'Why should logs go to a separate log archive account?',
              answerOutline: 'So that an attacker or administrator in a workload account cannot delete or alter the evidence of what they did.',
            },
          ],
          quiz: [
            {
              question: 'An SCP on an OU allows only S3 actions. An administrator in an account in that OU has an IAM policy allowing everything. What can the administrator do?',
              options: ['Everything, because IAM policies override SCPs', 'Nothing at all', 'Only IAM actions', 'Only S3 actions'],
              answer: 3,
              explanation:
                'The effective permissions are the intersection: the SCP\'s maximum and the IAM grant. The SCP limits even administrators. It does not remove S3 access, since that is allowed by both.',
            },
            {
              question: 'Which is the best practice for the organisation\'s management account?',
              options: [
                'Run shared production services in it, for convenience',
                'Give every engineer administrator access to it',
                'Keep workloads out of it, give very few people access, protect it with strong MFA and monitor it closely',
                'Delete it once the organisation is set up',
              ],
              answer: 2,
              explanation: 'The management account controls SCPs and can reach every member account, so it is the highest-value target. Minimal use and tight control shrink that risk.',
            },
          ],
        },
        {
          slug: 'cloud-network-security',
          title: 'Cloud network security',
          summary:
            'Control exposure in virtual networks: public and private subnets, route tables and gateways, stateful security groups and stateless network ACLs, private endpoints to managed services, and egress control.',
          estimatedMinutes: 180,
          objectives: [
            'Design a VPC with public and private subnets, and explain what makes a subnet public',
            'Write security group rules for a three-tier application, and explain statefulness',
            'Contrast network ACLs with security groups, including rule order and return traffic',
            'Keep traffic to managed services off the internet with gateway and interface endpoints',
            'Reason about exposure: which sources can reach which ports',
          ],
          concepts: [
            'VPC, subnets, route tables, internet and NAT gateways',
            'A public subnet = a route to an internet gateway',
            'Security groups: stateful, allow rules only, can reference other groups',
            'Network ACLs: stateless, numbered, allow and deny, return traffic on ephemeral ports',
            'Gateway endpoints (S3, DynamoDB) and interface endpoints (PrivateLink)',
            'Egress control and DNS filtering',
            'Exposure analysis: 0.0.0.0/0 on administrative ports',
          ],
          explanation: `Identity is the main boundary in the cloud, but the network still decides what attackers can *reach*. A **VPC** (virtual private cloud) is your private network inside a region, divided into **subnets** in particular availability zones. What makes a subnet **public** is simply its **route table**: if it routes 0.0.0.0/0 to an **internet gateway**, instances in it with public IPs are reachable from the internet. **Private subnets** have no such route. Their instances reach out (for updates, say) through a **NAT gateway** but cannot be reached from outside. The standard design puts only load balancers in public subnets, and application servers and databases in private ones.

**Security groups** are virtual firewalls attached to network interfaces. They are **stateful**: if inbound traffic is allowed, the reply is automatically allowed, and vice versa. They contain only **allow** rules, so anything not allowed is denied. A rule can name another security group as its source, which is how tiers are tied together: "the database group accepts port 5432 from the app group" stays correct however many app servers you add.

**Network ACLs** apply to whole subnets and are **stateless**. Return traffic must be allowed explicitly, typically on the ephemeral ports 1024 to 65535. Their rules are **numbered** and evaluated in order, lowest first, and can **deny** as well as allow. They are useful as a coarse second layer, for example to block a range across a subnet, while security groups do the precise work.

Traffic to managed services can stay off the internet. **Gateway endpoints** for S3 and DynamoDB, and **interface endpoints** (PrivateLink) for most other services, let private subnets reach them without a NAT gateway. Endpoint policies and bucket policies can then *require* that access arrives through the endpoint, so stolen credentials used from the internet are refused.

**Egress matters too.** Malware and attackers need to send data and reach command-and-control. Default-allow outbound rules make that easy, so restrict egress where you can, and use DNS filtering and egress proxies for what must reach the internet.

**Exposure analysis** asks, for every port: *who can reach it?* The classic findings are SSH (22), RDP (3389), databases (3306, 5432, 1433, 27017) and dashboards open to 0.0.0.0/0. Tools such as Prowler and AWS's network reachability analysis automate the search. You should be able to reason about it by hand:

\`\`\`interactive
python
{"title": "Who can reach this port?", "caption": "A rule allows a protocol and port range from a CIDR. Protocol '-1' means all traffic. Write allows(rules, ip, port) using the ipaddress module, then list which ports are open to the whole internet."}
---
import ipaddress

rules = [
    {"proto": "tcp", "from": 443, "to": 443, "cidr": "0.0.0.0/0"},
    {"proto": "tcp", "from": 22, "to": 22, "cidr": "0.0.0.0/0"},
    {"proto": "tcp", "from": 5432, "to": 5432, "cidr": "10.0.0.0/16"},
    {"proto": "-1", "from": 0, "to": 65535, "cidr": "10.0.8.0/24"},
]

def allows(rules, ip, port, proto="tcp"):
    # your code here
    return False

def internet_open(rules):
    # ports (from, to) open to 0.0.0.0/0
    return []

print(allows(rules, "203.0.113.9", 22), internet_open(rules))
# --- tests ---
assert allows(rules, "203.0.113.9", 22) is True, "SSH is open to the internet: a finding"
assert allows(rules, "203.0.113.9", 5432) is False, "the database only accepts 10.0.0.0/16"
assert allows(rules, "10.0.3.4", 5432) is True, "an address inside 10.0.0.0/16 reaches the database"
assert allows(rules, "10.0.8.20", 6379) is True, "10.0.8.0/24 may use any protocol and port"
assert sorted(internet_open(rules)) == [(22, 22), (443, 443)], "HTTPS and SSH are open to the internet"
\`\`\``,
          resources: [
            {
              title: 'Control traffic to your AWS resources using security groups',
              url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Rules, statefulness, referencing other groups, and default behaviour.',
              primary: true,
            },
            {
              title: 'Control subnet traffic with network access control lists',
              url: 'https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Rule numbering and order, stateless behaviour and ephemeral ports.',
            },
          ],
          exercises: [
            {
              slug: 'three-tier-rules',
              title: 'Write the rules for three tiers',
              prompt:
                'Design security groups for a web application: an internet-facing load balancer on 443, application servers on 8080, and a PostgreSQL database. Administrators connect only through a session manager (no SSH from the internet). Write each group\'s inbound and outbound rules, using group references where possible, and explain what an attacker who compromises one application server can and cannot reach.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'ALB group: inbound 443 from 0.0.0.0/0 (and ::/0), outbound 8080 to the app group. App group: inbound 8080 from the ALB group only; outbound 5432 to the DB group and 443 to endpoints or a proxy for required APIs. DB group: inbound 5432 from the app group only; no outbound needed. No port 22 anywhere. A compromised app server can reach the database on 5432 and whatever egress you allowed, but not other app servers\' ports (unless allowed) and nothing on the internet beyond its egress rules.',
            },
            {
              slug: 'nacl-statelessness',
              title: 'Why did the NACL break it?',
              prompt:
                'A subnet\'s network ACL allows inbound TCP 443 from 0.0.0.0/0 and outbound TCP 443 to 0.0.0.0/0, and denies everything else. The web server in it is reachable by nobody. Explain why, and fix it.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'NACLs are stateless. The server\'s replies go to the clients\' ephemeral source ports (1024 to 65535), not to 443, and the outbound rules deny them. Add an outbound rule allowing TCP 1024 to 65535 to 0.0.0.0/0. Security groups do not have this problem because they are stateful.',
            },
          ],
          selfAssessment: [
            {
              question: 'What makes a subnet public?',
              answerOutline: 'Its route table sends 0.0.0.0/0 (or ::/0) to an internet gateway, so instances with public IPs in it are reachable from the internet.',
            },
            {
              question: 'Compare security groups and network ACLs.',
              answerOutline:
                'Security groups: per interface, stateful, allow-only, can reference other groups. NACLs: per subnet, stateless (return traffic needs rules), numbered rules evaluated in order, allow and deny.',
            },
            {
              question: 'Why use VPC endpoints for S3?',
              answerOutline:
                'Traffic stays on the provider\'s network without a NAT gateway or internet route, and bucket or endpoint policies can require access through the endpoint, so credentials stolen and used from outside are refused.',
            },
          ],
          quiz: [
            {
              question: 'A security group allows inbound TCP 443 from 0.0.0.0/0 and has no outbound rules at all. Will HTTPS responses reach clients?',
              options: [
                'Yes, because security groups are stateful and allow replies to allowed inbound traffic automatically',
                'No, because outbound traffic is not allowed',
                'Only if a NACL allows them',
                'Only for IPv6 clients',
              ],
              answer: 0,
              explanation:
                'Statefulness means the return traffic of an allowed connection is allowed, whatever the outbound rules say. (A NACL on the subnet could still block it, since NACLs are stateless, but the security group does not.)',
            },
            {
              question: 'Which security group finding should you fix first?',
              options: [
                'Port 443 open to 0.0.0.0/0 on a public load balancer',
                'Port 5432 open to the application tier\'s security group',
                'Port 3389 (RDP) open to 0.0.0.0/0 on a Windows server',
                'Outbound 443 to a VPC endpoint',
              ],
              answer: 2,
              explanation:
                'RDP exposed to the internet is constantly brute-forced and has a long history of critical vulnerabilities. HTTPS on a load balancer is intended, and the other two are well scoped.',
            },
          ],
        },
        {
          slug: 'data-protection-and-keys',
          title: 'Data protection, keys and secrets',
          summary:
            'Protect data with encryption you control: envelope encryption and key management services, key policies, storage access controls and public-access blocks, and keeping secrets out of code, images and environment variables.',
          estimatedMinutes: 180,
          objectives: [
            'Explain envelope encryption with a key management service, and why the master key never leaves it',
            'Use key policies to control who can use a key, separately from who can read the data',
            'Secure object storage with bucket policies, Block Public Access, disabled ACLs and scoped presigned URLs',
            'Store secrets in a secrets manager, rotate them, and find leaked secrets in repositories',
          ],
          concepts: [
            'Encryption at rest and in transit',
            'Envelope encryption: data keys encrypted by a KMS key',
            'KMS key policies; separation of key users and key administrators',
            'Key rotation',
            'Bucket policies, S3 Block Public Access, Object Ownership (ACLs disabled)',
            'Presigned URLs: time-limited, scoped access',
            'Secrets managers and rotation; scanning for leaked secrets (gitleaks, trufflehog)',
          ],
          explanation: `Encryption in the cloud is easy to switch on and easy to misunderstand. Most services can encrypt data **at rest**, and should, but the real question is *who controls the keys and who can use them*.

Cloud **key management services** (AWS KMS, Azure Key Vault, Google Cloud KMS) hold master keys inside hardware security modules that never export them. Large data is protected by **envelope encryption**:

1. The service asks KMS for a fresh **data key**.
2. KMS returns the key twice: in plaintext, and encrypted under your KMS key.
3. The data is encrypted with the plaintext data key, which is then discarded.
4. The *encrypted* data key is stored next to the data.
5. To decrypt, the service asks KMS to decrypt the data key, which KMS does only if the caller is allowed to use the KMS key.

The data's protection is therefore an **access-control decision in KMS**, logged in the audit trail. Revoke someone's permission to use the key and the encrypted data becomes useless to them, even if they can copy it.

Every KMS key has a **key policy**, and nobody can use the key unless that policy, alone or combined with IAM, allows it. Separate **key administrators**, who manage the key, from **key users**, who encrypt and decrypt, so that the people who run storage cannot necessarily read the data. Turn on automatic **rotation**. KMS keeps old key versions to decrypt existing data, so rotation is transparent.

**Object storage** is where most data exposures happen:

- **Block Public Access** (on by default for new S3 buckets since 2023) overrides any policy or ACL that would make data public. Keep it on at the account level, and enforce it with an SCP.
- **Object Ownership** set to *bucket owner enforced* disables legacy ACLs, so access is decided by policies alone.
- **Bucket policies** can require encryption in transit (\`aws:SecureTransport\`), access through a VPC endpoint, or a particular organisation.
- When you must share an object, issue a **presigned URL**: time-limited, for one object and one action, carrying the permissions of whoever signed it.

**Secrets** (database passwords, API tokens, private keys) belong in a **secrets manager** (AWS Secrets Manager, Azure Key Vault, Google Secret Manager), fetched at run time by an identity that is allowed to read them, and rotated automatically where possible. They do not belong in source code, container images, infrastructure-as-code files or plain environment variables, all of which are copied, logged and shared far beyond the people who should see them. Leaked credentials in public repositories are found by attackers within minutes. Scan your own history with **gitleaks** or **trufflehog**, block new leaks with pre-commit hooks and CI checks, and treat any leaked secret as compromised: rotate it, then investigate its use.`,
          resources: [
            {
              title: 'AWS KMS concepts',
              url: 'https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'KMS keys, data keys, envelope encryption, key policies and rotation.',
              primary: true,
            },
            {
              title: 'Blocking public access to your Amazon S3 storage',
              url: 'https://docs.aws.amazon.com/AmazonS3/latest/userguide/access-control-block-public-access.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The four Block Public Access settings, and how they interact with policies and ACLs.',
            },
            {
              title: 'gitleaks',
              url: 'https://github.com/gitleaks/gitleaks',
              type: 'tool',
              cost: 'free',
              provider: 'gitleaks',
              note: 'Scan a repository\'s history for secrets, and use it as a pre-commit hook or a CI step.',
            },
          ],
          exercises: [
            {
              slug: 'envelope-encryption-code',
              title: 'Implement envelope encryption locally',
              prompt:
                'In Python with the `cryptography` package, implement envelope encryption: a "master key" object that only exposes generate_data_key() and decrypt_data_key() (simulating KMS), and functions that encrypt a file with a fresh AES-256-GCM data key and store the wrapped key alongside it. Show that deleting or "revoking" the master key makes every file unreadable, and that each file has a different data key. Then explain which calls would appear in the KMS audit log in the real service.',
              kind: 'coding',
              difficulty: 2,
              hint: 'generate_data_key returns (plaintext_key, wrapped_key), where wrapped_key is the data key encrypted under the master key with AES-GCM. Store a header containing the wrapped key and the nonce, then the ciphertext. In real KMS, GenerateDataKey is logged at encryption and Decrypt is logged at each decryption, which is what makes data access auditable.',
            },
            {
              slug: 'bucket-policy-review',
              title: 'Review a bucket policy',
              prompt: `Explain what this bucket policy does, and whether Block Public Access would stop it:

\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Sid": "Public", "Effect": "Allow", "Principal": "*",
      "Action": "s3:GetObject", "Resource": "arn:aws:s3:::reports-prod/*" },
    { "Sid": "TLSOnly", "Effect": "Deny", "Principal": "*", "Action": "s3:*",
      "Resource": ["arn:aws:s3:::reports-prod", "arn:aws:s3:::reports-prod/*"],
      "Condition": { "Bool": { "aws:SecureTransport": "false" } } }
  ]
}
\`\`\``,
              kind: 'problem',
              difficulty: 2,
              answer:
                'The first statement lets anyone on the internet read every object: a public bucket. The second denies any request not made over TLS, which is good practice. With Block Public Access enabled (BlockPublicPolicy and RestrictPublicBuckets), S3 refuses to accept or honour the public statement. Remove the Public statement, and share objects with presigned URLs or a CDN with origin access control instead.',
            },
          ],
          selfAssessment: [
            {
              question: 'Describe envelope encryption, and why it makes access auditable.',
              answerOutline:
                'Data is encrypted with a data key, and the data key is encrypted under a KMS key that never leaves the HSM. Decryption needs a KMS Decrypt call, which is authorised by the key policy and IAM, and logged.',
            },
            {
              question: 'Why separate key administrators from key users?',
              answerOutline: 'So that people who manage keys or storage cannot necessarily decrypt the data, and people who can decrypt cannot change or delete the key. That is separation of duties.',
            },
            {
              question: 'Why are environment variables a poor place for secrets?',
              answerOutline:
                'They are visible to anyone who can describe the workload, copied into logs, crash reports and child processes, and stored in configuration with broad read access. A secrets manager gives scoped, audited, rotatable access.',
            },
          ],
          quiz: [
            {
              question: 'Files in a bucket are encrypted with a KMS key. An attacker copies all the encrypted files and the wrapped data keys, but has no permission to use the KMS key. What can they read?',
              options: [
                'Everything, because the data keys are stored with the files',
                'Only the file names',
                'Everything, after brute-forcing AES-256',
                'Nothing, because the data keys can only be unwrapped by KMS, which refuses them',
              ],
              answer: 3,
              explanation:
                'The stored data keys are themselves encrypted under the KMS key, and only KMS can unwrap them, for callers the key policy allows. Brute-forcing AES-256 is infeasible. (Object names and metadata may still be visible, depending on how the data was copied.)',
            },
            {
              question: 'A developer commits an AWS access key to a public repository, notices ten minutes later and deletes the commit. What should happen next?',
              options: [
                'Nothing, since the commit is gone',
                'Make the repository private',
                'Rotate (deactivate and replace) the key immediately and review CloudTrail for its use, because it must be assumed compromised',
                'Change the developer\'s password',
              ],
              answer: 2,
              explanation:
                'Automated scanners harvest keys from public repositories within minutes, and the commit stays in clones, forks and caches. The key must be revoked and its use investigated.',
            },
          ],
          relatedLessons: ['cybersecurity/applied-cryptography/symmetric-encryption-and-modes'],
        },
      ],
    },
    {
      slug: 'cloud-identity',
      title: 'Cloud Identity and Access Management',
      description:
        'The heart of cloud security: how IAM policies are written and evaluated, how roles and federation replace long-lived keys, and how attackers turn small permissions into full control.',
      lessons: [
        {
          slug: 'iam-model-and-policies',
          title: 'The IAM model and policy language',
          summary:
            'Principals, policies and requests: identity-based and resource-based policies, the JSON policy language with its actions, resources, conditions and Not elements, and how wildcards match.',
          estimatedMinutes: 180,
          objectives: [
            'Name the principal types (users, roles, federated identities, services) and when to use each',
            'Read and write a policy statement: Effect, Action, Resource, Condition, and Principal for resource policies',
            'Explain how wildcards match actions and resources, and the dangers of NotAction and NotResource',
            'Use condition keys to restrict requests by network, MFA, TLS, organisation or tags',
          ],
          concepts: [
            'Principals: IAM users, roles, federated sessions, AWS services',
            'Identity-based vs resource-based policies',
            'Statement: Effect, Action, Resource, Condition (and Principal)',
            'Action names (service:Operation) are case-insensitive; * and ? wildcards',
            'ARNs and resource wildcards',
            'NotAction and NotResource: "everything except"',
            'Condition operators and keys: aws:SourceIp, aws:MultiFactorAuthPresent, aws:SecureTransport, aws:PrincipalOrgID',
          ],
          explanation: `Every request to a cloud API is made by a **principal** and checked against **policies**. In AWS the principals are:

- **IAM users**: long-term identities with passwords or access keys, which you should rarely need.
- **Roles**: identities assumed temporarily, by people through federation, by workloads and by other accounts. Roles should be the default.
- **Federated sessions** from an identity provider.
- **AWS services** acting on your behalf.

Policies come in two main kinds. **Identity-based policies** attach to a user, group or role and say what *that principal* may do. **Resource-based policies** attach to a resource (a bucket, a KMS key, a queue, a role's trust policy) and say *who* may do what to it, so they have a **Principal** element.

A policy is JSON containing **statements**:

\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Effect": "Allow",
    "Action": ["s3:GetObject", "s3:PutObject"],
    "Resource": "arn:aws:s3:::reports-prod/finance/*",
    "Condition": { "Bool": { "aws:MultiFactorAuthPresent": "true" } }
  }]
}
\`\`\`

**Action** names have the form \`service:Operation\`, are **case-insensitive**, and accept wildcards: \`*\` matches any sequence and \`?\` a single character. So \`s3:Get*\` covers GetObject, GetBucketPolicy and many more, which is broader than people expect, since Get actions can read policies and configuration as well as data. **Resource** is an ARN (Amazon Resource Name), possibly with wildcards. Some actions do not support resource-level restrictions and require \`*\`. The documentation's *service authorization reference* lists, for every action, the resources and condition keys it supports.

**Conditions** narrow a statement with operators (StringEquals, StringLike, ArnLike, IpAddress, Bool, DateLessThan and others) applied to **condition keys**:

- \`aws:SourceIp\` and \`aws:SourceVpce\`: where the request came from.
- \`aws:MultiFactorAuthPresent\`: whether the session used MFA.
- \`aws:SecureTransport\`: whether the request used TLS.
- \`aws:PrincipalOrgID\`: which organisation the caller belongs to, ideal for resource policies.
- Tags on principals and resources, for attribute-based access control.

Beware the **Not** elements. \`NotAction\` and \`NotResource\` mean "everything except". \`Effect: Allow\` with \`NotAction: iam:*\` grants every action in every *other* service, including ones that do not exist yet. They are useful mainly in Deny statements: "deny everything except these actions outside approved regions".

The policy language is small, but its implications are not. Practise matching actions until you can predict exactly which operations a pattern covers.

\`\`\`interactive
python
{"title": "Match IAM action patterns", "caption": "IAM action matching is case-insensitive; * matches any run of characters and ? exactly one. Square brackets have no special meaning, so do not use fnmatch, which treats them as character classes. Build a regular expression instead."}
---
import re

def action_matches(pattern: str, action: str) -> bool:
    # your code here
    return False

print(action_matches("s3:Get*", "s3:GetObject"))
# --- tests ---
assert action_matches("s3:Get*", "s3:GetObject"), "s3:Get* covers s3:GetObject"
assert action_matches("s3:Get*", "S3:getobject"), "matching is case-insensitive"
assert action_matches("s3:*Object", "s3:PutObject"), "a wildcard can come first"
assert not action_matches("s3:Get*", "s3:PutObject"), "s3:Get* does not cover PutObject"
assert action_matches("*", "ec2:RunInstances"), "* covers every action"
assert action_matches("iam:?etUser", "iam:GetUser") and not action_matches("iam:?etUser", "iam:ResetUser"), "? matches exactly one character"
assert not action_matches("s3:[G]etObject", "s3:GetObject"), "brackets are literal characters"
\`\`\``,
          resources: [
            {
              title: 'IAM JSON policy elements reference',
              url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_elements.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Every element (Effect, Action, NotAction, Resource, Principal, Condition) with examples and warnings.',
              primary: true,
            },
            {
              title: 'Service Authorization Reference',
              url: 'https://docs.aws.amazon.com/service-authorization/latest/reference/reference.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'For each service: its actions, the resources each action supports, and its condition keys.',
            },
          ],
          exercises: [
            {
              slug: 'read-the-policy',
              title: 'What does this policy allow?',
              prompt: `An identity policy contains:

\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [
    { "Effect": "Allow", "NotAction": ["iam:*", "organizations:*"], "Resource": "*" },
    { "Effect": "Allow", "Action": "iam:Get*", "Resource": "*" }
  ]
}
\`\`\`

Answer each question.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Can the principal delete an S3 bucket?', answer: 'Yes. The first statement allows every action except IAM and Organizations actions, which includes s3:DeleteBucket.' },
                { prompt: 'Can it create a new IAM user?', answer: 'No. iam:CreateUser is excluded by NotAction and not covered by iam:Get*, so it is implicitly denied.' },
                {
                  prompt: 'Is this a safe "power user, but no IAM" policy?',
                  answer:
                    'No. It grants everything else, including actions that can lead to privilege escalation without direct IAM writes, for example launching EC2 instances or Lambda functions with an existing powerful role if iam:PassRole were also granted, reading secrets, or disabling logging. iam:Get* also reveals every policy in the account. Prefer explicit allow lists.',
                },
              ],
            },
            {
              slug: 'write-a-scoped-policy',
              title: 'Write a scoped policy',
              prompt:
                'Write an identity policy for a reporting job that may read objects under `reports-prod/finance/` and write objects under `reports-prod/output/`, only over TLS, only from requests arriving through the VPC endpoint `vpce-0abc1234`, and may decrypt with one KMS key. Then list what the job still cannot do, and what a stolen copy of its credentials would allow from outside the VPC.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'Use three statements: Allow s3:GetObject on arn:aws:s3:::reports-prod/finance/*; Allow s3:PutObject on arn:aws:s3:::reports-prod/output/*; Allow kms:Decrypt on that key\'s ARN (add kms:GenerateDataKey if writing with SSE-KMS). Add a condition block to each with Bool aws:SecureTransport = true and StringEquals aws:SourceVpce = vpce-0abc1234 (or one Deny with those conditions negated). Listing the bucket is not allowed unless you add s3:ListBucket with a prefix condition. Stolen credentials used from outside the VPC fail the aws:SourceVpce condition.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between identity-based and resource-based policies?',
              answerOutline:
                'Identity-based policies attach to a principal and say what it may do. Resource-based policies attach to a resource, include a Principal element, and say who may act on that resource, including principals in other accounts.',
            },
            {
              question: 'Why is Allow with NotAction dangerous?',
              answerOutline: 'It grants every action not listed, across all services, including future ones. It is usually broader than intended and is best kept for Deny statements.',
            },
            {
              question: 'Name four useful global condition keys.',
              answerOutline: 'aws:SourceIp, aws:SourceVpce, aws:MultiFactorAuthPresent, aws:SecureTransport and aws:PrincipalOrgID, plus tag keys such as aws:PrincipalTag and aws:ResourceTag.',
            },
          ],
          quiz: [
            {
              question: 'Which actions does the pattern `ec2:Describe*` match?',
              options: [
                'Only ec2:DescribeInstances',
                'Every EC2 action whose name starts with Describe, regardless of case',
                'Every read-only action in every service',
                'Nothing, because wildcards are not allowed in actions',
              ],
              answer: 1,
              explanation:
                'Action wildcards match within the given service, and action names are case-insensitive. "Read-only" is not a concept the pattern knows about: other services\' read actions need their own patterns.',
            },
            {
              question: 'A bucket policy should allow access only to principals in your organisation. Which condition key fits best?',
              options: ['aws:SourceIp', 'aws:PrincipalOrgID', 'aws:SecureTransport', 'aws:CurrentTime'],
              answer: 1,
              explanation:
                'aws:PrincipalOrgID matches the organisation of the calling principal, so you do not have to list every account. IP-based conditions break for legitimate callers from other networks.',
            },
          ],
        },
        {
          slug: 'policy-evaluation-logic',
          title: 'How policies are evaluated',
          summary:
            'The decision procedure behind every request: explicit deny, organisation policies, resource policies, identity policies, permissions boundaries and session policies, and how cross-account access differs.',
          estimatedMinutes: 210,
          objectives: [
            'State the evaluation order and the rule that an explicit deny always wins',
            'Combine identity policies with SCPs, permissions boundaries and session policies as intersections',
            'Explain when a resource-based policy alone is enough, and why cross-account access needs both sides',
            'Predict the decision for a request, and confirm it with a policy simulator or by experiment',
          ],
          concepts: [
            'Default implicit deny',
            'Explicit deny overrides any allow',
            'SCPs and RCPs: organisation-wide maxima',
            'Resource-based policies; same-account vs cross-account requests',
            'Permissions boundaries: the maximum for one user or role',
            'Session policies on assumed-role sessions',
            'Effective permissions as intersections of allows',
          ],
          explanation: `When a request arrives, AWS evaluates every applicable policy and reaches one of three outcomes: **allow**, **explicit deny** or **implicit deny**. The procedure is worth knowing exactly, because most permission surprises, in both directions, come from misunderstanding it.

1. **Everything starts denied.** With no policy allowing a request, it is implicitly denied.
2. **An explicit deny anywhere wins.** If any applicable policy (identity, resource, boundary, session, SCP or RCP) has a Deny statement that matches, the request is denied. No allow can override it. That is why guardrails are written as denies.
3. **Organisation policies must allow.** For accounts in an organisation, **service control policies** must allow the action for the calling principal, and **resource control policies** (the newer, resource-side equivalent) must allow it for the resource. Either is a ceiling.
4. **Resource-based policies.** For a request *within one account*, a resource policy that names the principal can be enough on its own. *Across accounts*, the resource policy must allow it **and** the caller's own account must allow it through an identity policy. Neither side alone is enough, which protects both owners.
5. **Identity-based policies** must allow the action, unless a same-account resource policy already did.
6. **Permissions boundaries** set the maximum for a user or role, so effective permissions are identity ∩ boundary.
7. **Session policies**, passed when assuming a role, narrow that one session further.

The way to think about steps 3, 6 and 7 is **intersection**. The effective permissions of a role session in an organisation are what the SCP allows, ∩ what the boundary allows, ∩ what its identity policies allow, ∩ what the session policy allows, minus anything explicitly denied anywhere. Each layer can only take away.

Some services add their own rules. A **KMS key policy** must itself allow access, because IAM policies alone are not enough unless the key policy delegates to IAM. **Role trust policies** decide who may assume a role, independently of anything the assumer's own policies say. Read the evaluation logic documentation's flowchart until you can reproduce it, then test your predictions with the IAM policy simulator in a real account, or with your own evaluator in MP 1.

\`\`\`interactive
python
{"title": "A tiny policy evaluator", "caption": "action_matches is done for you. Implement evaluate(): return 'ExplicitDeny' if any matching Deny exists in the identity policies, SCP or boundary; otherwise 'Allow' only if the identity policies allow, and the SCP and boundary (when given) also allow; otherwise 'ImplicitDeny'. Support Action and NotAction. Resources and conditions are left out here."}
---
import re

def action_matches(pattern, action):
    rx = "^" + re.escape(pattern).replace("\\\\*", ".*").replace("\\\\?", ".") + "$"
    return re.match(rx, action, re.IGNORECASE) is not None

def stmt_matches(stmt, action):
    if "NotAction" in stmt:
        pats = stmt["NotAction"] if isinstance(stmt["NotAction"], list) else [stmt["NotAction"]]
        return not any(action_matches(p, action) for p in pats)
    pats = stmt["Action"] if isinstance(stmt["Action"], list) else [stmt["Action"]]
    return any(action_matches(p, action) for p in pats)

def evaluate(action, identity, scp=None, boundary=None):
    # identity, scp and boundary are lists of statements (scp and boundary may be None)
    return "ImplicitDeny"

identity = [{"Effect": "Allow", "Action": "s3:*"}, {"Effect": "Deny", "Action": "s3:DeleteBucket"}]
print(evaluate("s3:GetObject", identity))
# --- tests ---
assert evaluate("s3:GetObject", identity) == "Allow", "allowed by s3:*"
assert evaluate("s3:DeleteBucket", identity) == "ExplicitDeny", "the explicit deny wins over s3:*"
assert evaluate("ec2:RunInstances", identity) == "ImplicitDeny", "nothing allows EC2"
assert evaluate("s3:GetObject", identity, scp=[{"Effect": "Allow", "Action": "ec2:*"}]) == "ImplicitDeny", "the SCP does not allow S3"
assert evaluate("s3:PutObject", identity, boundary=[{"Effect": "Allow", "Action": "s3:Get*"}]) == "ImplicitDeny", "the boundary only allows Get"
assert evaluate("s3:GetObject", identity, boundary=[{"Effect": "Allow", "Action": "s3:Get*"}]) == "Allow", "identity and boundary both allow it"
not_iam = [{"Effect": "Allow", "NotAction": "iam:*"}]
assert evaluate("ec2:RunInstances", not_iam) == "Allow" and evaluate("iam:CreateUser", not_iam) == "ImplicitDeny", "NotAction allows everything except IAM"
\`\`\``,
          resources: [
            {
              title: 'Policy evaluation logic',
              url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The decision flowchart, the same-account and cross-account rules, and worked examples. Read it twice.',
              primary: true,
            },
            {
              title: 'Permissions boundaries for IAM entities',
              url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'How boundaries intersect with identity policies, and how they enable safe delegation of role creation.',
            },
          ],
          exercises: [
            {
              slug: 'predict-the-decision',
              title: 'Predict the decision',
              prompt: 'Give the decision (allow, explicit deny or implicit deny) for each request, and say which policy decides it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A role in account A has an identity policy allowing s3:GetObject on a bucket in account B. The bucket policy in B says nothing about A.',
                  answer: 'Implicit deny. Cross-account access needs the resource owner (B) to allow it too, and the bucket policy does not.',
                },
                {
                  prompt: 'The same, but the bucket policy now allows s3:GetObject to account A\'s role ARN.',
                  answer: 'Allow: both the identity policy in A and the resource policy in B allow it (assuming no SCP, RCP or boundary blocks it).',
                },
                {
                  prompt: 'A role has an identity policy allowing iam:CreateRole, and a permissions boundary allowing only s3:* and dynamodb:*.',
                  answer: 'Implicit deny for iam:CreateRole. The effective permissions are the intersection of the identity policy and the boundary, which does not include IAM.',
                },
                {
                  prompt: 'An SCP denies all actions unless `aws:RequestedRegion` is eu-west-1. An administrator calls ec2:RunInstances in us-east-1.',
                  answer: 'Explicit deny, from the SCP. No identity policy in the account can override an SCP deny.',
                },
              ],
            },
            {
              slug: 'boundary-delegation',
              title: 'Delegate safely with a boundary',
              prompt:
                'A platform team wants developers to create IAM roles for their own Lambda functions, without being able to create a role more powerful than themselves. Design the policies: the developers\' identity policy, the permissions boundary every new role must carry, and the condition that forces it. Explain why, without the condition, developers could escalate.',
              kind: 'writing',
              difficulty: 3,
              hint: 'Allow iam:CreateRole and iam:PutRolePolicy (or iam:AttachRolePolicy) only with the condition iam:PermissionsBoundary equal to the boundary policy\'s ARN. Deny changing or deleting the boundary policy itself, and deny removing boundaries (iam:DeleteRolePermissionsBoundary). Without the condition, a developer could create a role with AdministratorAccess and pass it to a function they control.',
            },
          ],
          selfAssessment: [
            {
              question: 'State the evaluation rules in order.',
              answerOutline:
                'Default deny; an explicit deny in any policy wins; SCPs and RCPs must allow; resource policies (enough alone within an account for many cases, but both sides needed across accounts); identity policies must allow; boundaries and session policies must also allow.',
            },
            {
              question: 'Why does cross-account access need both an identity policy and a resource policy?',
              answerOutline:
                'So that neither account owner can grant access unilaterally: the resource owner decides who may use the resource, and the caller\'s account decides what its principals may do.',
            },
            {
              question: 'What does a permissions boundary do?',
              answerOutline: 'It sets the maximum permissions of a user or role. Effective permissions are identity ∩ boundary. It never grants anything by itself.',
            },
          ],
          quiz: [
            {
              question: 'An identity policy allows `s3:*`, and an SCP on the account explicitly denies `s3:DeleteBucket`. Can the principal delete a bucket?',
              options: [
                'Yes, because the identity policy is more specific',
                'No, because an explicit deny in any applicable policy overrides every allow',
                'Yes, if they are an administrator',
                'Only in the management account',
              ],
              answer: 1,
              explanation:
                'Explicit denies win everywhere. That is what makes SCP denies reliable guardrails. (SCPs do not apply to the management account itself, but the principal here is in a member account.)',
            },
            {
              question: 'A role\'s identity policy allows `kms:Decrypt` on a key, but the key policy does not mention the role or delegate to IAM. What happens?',
              options: [
                'Decrypt succeeds, because identity policies are enough',
                'Decrypt fails, because a KMS key policy must itself allow the access, directly or by delegating to IAM',
                'Decrypt succeeds only with MFA',
                'KMS ignores key policies',
              ],
              answer: 1,
              explanation:
                'KMS is one of the services where the resource policy is authoritative. The default key policy delegates to IAM, but a custom policy that does not leaves IAM grants ineffective.',
            },
          ],
        },
        {
          slug: 'roles-federation-and-temporary-credentials',
          title: 'Roles, federation and temporary credentials',
          summary:
            'Replace long-lived keys with short-lived credentials: assuming roles with STS, trust policies and the confused-deputy problem, federation for people and for CI pipelines with OIDC, and workload identity for virtual machines and pods.',
          estimatedMinutes: 180,
          objectives: [
            'Explain how AssumeRole issues temporary credentials, and how trust policies control who can assume a role',
            'Prevent the confused-deputy problem with ExternalId and source conditions',
            'Configure CI (for example GitHub Actions) to use OIDC federation instead of stored keys, with a tight subject condition',
            'Describe workload identity: instance roles, EKS pod identity and IRSA, Azure managed identities, Google Cloud service accounts',
            'Manage the long-lived credentials that remain: rotation, last-used data, MFA requirements',
          ],
          concepts: [
            'STS AssumeRole: access key, secret key, session token, expiry',
            'Trust policy: the resource policy of a role',
            'Cross-account roles and the confused deputy; sts:ExternalId',
            'Federation: SAML and OIDC identity providers, IAM Identity Center',
            'OIDC for CI: the token\'s sub and aud claims as conditions',
            'Workload identity: instance profiles, IRSA and EKS Pod Identity, managed identities',
            'Long-lived access keys: avoid, rotate, monitor',
          ],
          explanation: `The single most effective IAM practice is to **stop using long-lived credentials**. An access key that never expires, sitting in a laptop's configuration file or a CI system's secrets, is the most common way into a cloud account. **Roles** issue temporary credentials instead.

When a principal calls **sts:AssumeRole**, the Security Token Service returns an access key, a secret key and a **session token**, valid for a limited time (by default an hour). What the session can do is the role's permissions (narrowed by any session policy). *Who* may assume the role is decided by its **trust policy**, the role's resource-based policy, which names trusted principals, accounts, services or identity providers, with conditions.

**Cross-account roles** are how one account safely grants another access. They bring the **confused deputy** problem. If a third-party service assumes roles in many customers' accounts, a malicious customer could ask it to act on *your* role's ARN. The fix is an **ExternalId**: a secret value that you agree with the third party and require in your trust policy (\`sts:ExternalId\`), so that the third party only assumes your role when acting for you. Service principals have equivalents in \`aws:SourceAccount\` and \`aws:SourceArn\` conditions.

**Federation** brings in identities from elsewhere. People sign in through a SAML or OIDC identity provider, or IAM Identity Center, and receive role sessions. There are no IAM users, offboarding happens in one place, and MFA is enforced by the identity provider.

**CI pipelines** can do the same with **OIDC**. GitHub Actions, GitLab and others issue each job a signed token whose claims identify the repository, branch and environment. The cloud role trusts the CI provider's OIDC issuer, with conditions on the **aud** (audience) and, crucially, the **sub** (subject) claim, for example \`repo:example-org/payments:ref:refs/heads/main\`. Without a precise sub condition, *any* repository on that CI platform could assume your role, a mistake that has been found repeatedly in real accounts.

**Workloads** get identities without keys too:

- **Virtual machines** get an *instance profile*, whose role credentials the instance metadata service serves (module 3).
- **Kubernetes pods** on EKS get roles through *IRSA* (IAM roles for service accounts, using the cluster's OIDC issuer) or *EKS Pod Identity*.
- **Azure** has *managed identities*, and **Google Cloud** has *service accounts* attached to resources. Google Cloud recommends against downloadable service account keys, and an organisation policy can forbid them.

For the long-lived credentials that remain, such as break-glass users and legacy integrations, require MFA where possible, rotate keys, delete unused ones (IAM reports when each key was last used), and alert on their use.`,
          resources: [
            {
              title: 'The confused deputy problem',
              url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The cross-account and cross-service versions of the problem, with ExternalId, aws:SourceArn and aws:SourceAccount.',
              primary: true,
            },
            {
              title: 'Configuring OpenID Connect in Amazon Web Services (GitHub Actions)',
              url: 'https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws',
              type: 'documentation',
              cost: 'free',
              provider: 'GitHub',
              note: 'The trust policy for GitHub\'s OIDC provider, and how to restrict the sub claim to a repository, branch or environment.',
            },
            {
              title: 'Managed identities for Azure resources',
              url: 'https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'The Azure equivalent of instance roles: system-assigned and user-assigned identities for workloads.',
            },
          ],
          exercises: [
            {
              slug: 'trust-policy-review',
              title: 'Review three trust policies',
              prompt: 'Each trust policy has a problem. Explain it, and fix it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt:
                    'A role for a monitoring vendor trusts the vendor\'s AWS account `111122223333` with no conditions.',
                  answer:
                    'Confused deputy: any of the vendor\'s customers could get the vendor to act on this role. Require `sts:ExternalId` with the value the vendor issued to you, under a StringEquals condition.',
                },
                {
                  prompt:
                    'A deployment role trusts `token.actions.githubusercontent.com` with the condition StringLike `token.actions.githubusercontent.com:sub` = `repo:*`.',
                  answer:
                    'Any repository on GitHub can assume it. Pin the subject: StringEquals sub = `repo:example-org/payments:ref:refs/heads/main` (or an environment), and require aud = `sts.amazonaws.com`.',
                },
                {
                  prompt: 'A role trusts `"Principal": {"AWS": "*"}` with no conditions.',
                  answer:
                    'Anyone in any AWS account can assume it. Name the specific principals or accounts, or at least add an aws:PrincipalOrgID condition for your organisation.',
                },
              ],
            },
            {
              slug: 'oidc-ci-lab',
              title: 'Keyless CI, locally first',
              prompt:
                'Write a GitHub Actions workflow and the matching AWS trust policy (as code, for example Terraform) for a job that deploys only from the main branch of one repository, using OIDC and no stored keys. If you have an AWS account, apply it and show that a run from another branch is refused. If not, decode a sample OIDC token\'s claims (any JWT decoder works, or Python\'s base64) and show which conditions accept and reject it.',
              kind: 'coding',
              difficulty: 2,
              hint: 'The workflow needs `permissions: id-token: write` and the aws-actions/configure-aws-credentials action with role-to-assume. The trust policy\'s Principal is the federated OIDC provider ARN. Its conditions are StringEquals on aud (sts.amazonaws.com) and on sub (repo:ORG/REPO:ref:refs/heads/main).',
            },
          ],
          selfAssessment: [
            {
              question: 'What does a role\'s trust policy control, and what do its permission policies control?',
              answerOutline: 'The trust policy controls who may assume the role, and under what conditions. The permission policies control what a session of the role may do.',
            },
            {
              question: 'Explain the confused deputy problem and the ExternalId fix.',
              answerOutline:
                'A trusted third party acting for many customers can be tricked into using its access to your role on someone else\'s behalf. Requiring a per-customer ExternalId in the trust policy ensures it only assumes your role when acting for you.',
            },
            {
              question: 'Why must an OIDC trust for CI restrict the sub claim?',
              answerOutline:
                'The issuer is shared by every user of the CI platform. Without a sub condition naming your repository and branch or environment, anyone\'s workflow could assume the role.',
            },
          ],
          quiz: [
            {
              question: 'What is the main security benefit of assuming roles over using IAM users\' access keys?',
              options: [
                'Roles have more permissions',
                'Role credentials are temporary and issued on demand, so there is no long-lived secret to leak',
                'Roles cannot be logged',
                'Roles do not need policies',
              ],
              answer: 1,
              explanation:
                'Temporary credentials expire, typically within an hour, and are obtained through authenticated flows, which removes the biggest source of cloud compromise: leaked permanent keys.',
            },
            {
              question: 'A workflow in any repository of any GitHub user can deploy to your account. Which part of the trust policy is missing or wrong?',
              options: [
                'The aud condition',
                'The role\'s permission policy',
                'The condition on the token\'s sub claim, which should name your repository and branch or environment',
                'The session duration',
              ],
              answer: 2,
              explanation:
                'aud identifies the intended audience (STS), which every GitHub token for AWS carries. sub identifies the specific repository and ref, and without it the trust is open to the whole platform.',
            },
          ],
        },
        {
          slug: 'privilege-escalation-and-least-privilege',
          title: 'Privilege escalation and least privilege',
          summary:
            'How attackers turn limited cloud permissions into administrator access (policy versions, attachments, new keys, PassRole into compute, trust-policy edits), how to find those paths, and how to cut permissions down to what is used.',
          estimatedMinutes: 210,
          objectives: [
            'Recognise the main IAM privilege-escalation paths from the permissions that enable them',
            'Explain why iam:PassRole combined with compute permissions is equivalent to the passed role\'s permissions',
            'Find escalation paths with graph tools such as PMapper and Cloudsplaining',
            'Reduce permissions to what is used, with access-analyser findings, last-accessed data and policy generation',
            'Detect escalation attempts in audit logs',
          ],
          concepts: [
            'Direct IAM paths: CreatePolicyVersion, AttachUserPolicy, PutUserPolicy, AddUserToGroup',
            'Credential paths: CreateAccessKey, CreateLoginProfile or UpdateLoginProfile for other users',
            'Trust paths: UpdateAssumeRolePolicy plus sts:AssumeRole',
            'PassRole paths: into EC2, Lambda, Glue, CloudFormation and others',
            'Code paths: lambda:UpdateFunctionCode on a privileged function',
            'Graph analysis of principals and permissions (PMapper)',
            'Least privilege: Access Analyzer, last-accessed information, policy generation',
          ],
          explanation: `An attacker who gets *some* cloud credentials rarely stops there. Researchers, notably Rhino Security Labs, have catalogued dozens of ways that individually harmless-looking IAM permissions add up to full administrator access. Recognising them is essential for reviewing any policy.

**Direct paths** change the attacker's own permissions:

- **iam:CreatePolicyVersion** on a policy attached to yourself lets you write a new default version granting \`*:*\`.
- **iam:AttachUserPolicy** (or AttachRolePolicy, AttachGroupPolicy) attaches AdministratorAccess.
- **iam:PutUserPolicy** writes an inline policy granting anything.
- **iam:AddUserToGroup** joins a powerful group.

**Credential paths** take over other identities:

- **iam:CreateAccessKey** on another user mints keys for them.
- **iam:CreateLoginProfile** or **UpdateLoginProfile** sets their console password.

**Trust paths** edit who may assume a role: **iam:UpdateAssumeRolePolicy** on a powerful role, plus **sts:AssumeRole**, lets you add yourself.

**PassRole paths** are the subtlest. **iam:PassRole** lets a principal hand a role to a service. Combined with a way to run code under that role, it grants the role's full permissions:

- **ec2:RunInstances** with an instance profile, then read the credentials from the instance.
- **lambda:CreateFunction** plus **lambda:InvokeFunction**.
- The equivalents in Glue, CloudFormation, ECS, SageMaker and others.

So "can pass any role" plus "can create functions" is equivalent to "is any role". Scope PassRole to specific role ARNs, and use the \`iam:PassedToService\` condition. Similarly, **lambda:UpdateFunctionCode** on an existing function with a privileged role lets you run your own code as that role.

**Finding paths** by hand does not scale, so model the account as a **graph**. Principals are nodes, and an edge means "can become". **PMapper** (Principal Mapper) builds this graph and answers "who can become an administrator?". **Cloudsplaining** flags policies that allow escalation, data exfiltration or resource exposure. Run them against your own policies, and in CI against policies in infrastructure code.

**Least privilege** is the long-term fix, and it is achieved by removing what is not used, not by guessing what is needed:

- IAM's **last-accessed** information shows which services and actions each role actually used.
- **IAM Access Analyzer** finds resources shared outside your organisation and unused access, and can *generate* a policy from the actions a role used according to CloudTrail.
- Attach permissions boundaries to delegated roles, and put SCP denies on the most dangerous IAM actions outside a small administrative group.

**Detect** what remains: alert on CreatePolicyVersion, AttachUserPolicy, CreateAccessKey for other users, UpdateAssumeRolePolicy, and any PassRole into compute by principals that do not normally do so.

\`\`\`interactive
python
{"title": "Find escalation paths in a permission set", "caption": "Each path needs every listed action. Given the patterns a principal is allowed, return the names of the complete paths, sorted. Use action_matches from earlier: a required action is covered if any allowed pattern matches it."}
---
import re

def action_matches(pattern, action):
    rx = "^" + re.escape(pattern).replace("\\\\*", ".*").replace("\\\\?", ".") + "$"
    return re.match(rx, action, re.IGNORECASE) is not None

PATHS = {
    "CreatePolicyVersion": ["iam:CreatePolicyVersion"],
    "AttachUserPolicy": ["iam:AttachUserPolicy"],
    "CreateAccessKey": ["iam:CreateAccessKey"],
    "UpdateAssumeRolePolicy": ["iam:UpdateAssumeRolePolicy", "sts:AssumeRole"],
    "PassRole to Lambda": ["iam:PassRole", "lambda:CreateFunction", "lambda:InvokeFunction"],
    "PassRole to EC2": ["iam:PassRole", "ec2:RunInstances"],
}

def escalation_paths(allowed):
    # your code here
    return []

print(escalation_paths(["lambda:*", "iam:PassRole", "s3:*"]))
# --- tests ---
assert escalation_paths(["lambda:*", "iam:PassRole", "s3:*"]) == ["PassRole to Lambda"], "lambda:* plus PassRole is a full path"
assert escalation_paths(["ec2:*", "iam:Pass*"]) == ["PassRole to EC2"], "iam:Pass* covers PassRole"
assert escalation_paths(["iam:*"]) == ["AttachUserPolicy", "CreateAccessKey", "CreatePolicyVersion"], "iam:* alone gives three paths; the trust path also needs sts:AssumeRole"
assert escalation_paths(["s3:*", "dynamodb:*"]) == [], "data permissions alone are not an IAM escalation path"
\`\`\``,
          resources: [
            {
              title: 'AWS IAM privilege escalation: methods and mitigation (Rhino Security Labs)',
              url: 'https://rhinosecuritylabs.com/aws/aws-privilege-escalation-methods-mitigation/',
              type: 'article',
              cost: 'free',
              provider: 'Rhino Security Labs',
              note: 'The original catalogue of IAM escalation methods, each with the permissions required and mitigations.',
              primary: true,
            },
            {
              title: 'PMapper (Principal Mapper)',
              url: 'https://github.com/nccgroup/PMapper',
              type: 'tool',
              cost: 'free',
              provider: 'NCC Group',
              note: 'Builds a graph of who can become whom in an account, and queries for paths to administrator.',
            },
            {
              title: 'Cloudsplaining',
              url: 'https://github.com/salesforce/cloudsplaining',
              type: 'tool',
              cost: 'free',
              provider: 'Salesforce',
              note: 'Scans policies (including policy files, without an account) for escalation, exfiltration and exposure risks.',
            },
          ],
          exercises: [
            {
              slug: 'spot-the-escalation',
              title: 'Spot the escalation',
              prompt: 'Each principal looks limited. Explain how it can become an administrator, and how to prevent it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A "deployment" role may iam:PassRole on `*` and ecs:RegisterTaskDefinition and ecs:RunTask. An administrator role exists in the account.',
                  answer:
                    'Register a task definition whose task role is the administrator role, run it, and read the credentials from inside the container. Fix: scope PassRole to the specific task roles (and add iam:PassedToService = ecs-tasks.amazonaws.com).',
                },
                {
                  prompt: 'A support user may iam:CreateAccessKey on `arn:aws:iam::*:user/*`.',
                  answer: 'Create access keys for an administrator user and use them. Fix: limit CreateAccessKey to the caller\'s own user, with the resource `arn:aws:iam::*:user/${aws:username}` (AWS\'s policy-variable syntax for "the caller\'s own user").',
                },
                {
                  prompt: 'A developer may lambda:UpdateFunctionCode on all functions, and one function runs with a role that has AdministratorAccess.',
                  answer: 'Replace that function\'s code with code that uses its role (for example, creating a new admin user), then invoke or wait for it. Fix: scope UpdateFunctionCode to the developer\'s own functions, and never give functions administrator roles.',
                },
              ],
            },
            {
              slug: 'cloudsplaining-lab',
              title: 'Scan policies for risk',
              prompt:
                'Collect five IAM policies: two AWS managed policies (for example PowerUserAccess and AWSLambda_FullAccess), two you write that contain deliberate escalation paths, and one least-privilege policy. Run Cloudsplaining on them as local files, and compare its findings with your own analysis using the escalation-path function above. Explain any finding you disagree with.',
              kind: 'coding',
              difficulty: 2,
              hint: 'Cloudsplaining can scan a single policy file with `cloudsplaining scan-policy-file --input-file policy.json`. PowerUserAccess denies IAM writes, but check what it allows through PassRole-adjacent services. Your own tool will miss paths that depend on resource scoping or conditions, which is a useful limitation to document.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why is iam:PassRole plus lambda:CreateFunction and lambda:InvokeFunction equivalent to the passed role\'s permissions?',
              answerOutline:
                'The principal creates a function that runs with the passed role, puts its own code in it, and invokes it, so the code acts with the role\'s full permissions.',
            },
            {
              question: 'Name four IAM actions that directly enable escalation.',
              answerOutline:
                'iam:CreatePolicyVersion, iam:AttachUserPolicy (or AttachRolePolicy or PutUserPolicy), iam:CreateAccessKey for other users, and iam:UpdateAssumeRolePolicy with sts:AssumeRole.',
            },
            {
              question: 'How do you move a role towards least privilege?',
              answerOutline:
                'Use last-accessed data and CloudTrail-based policy generation to see what it actually uses, remove the rest, scope resources and PassRole tightly, add boundaries for delegated roles, and review again regularly.',
            },
          ],
          quiz: [
            {
              question: 'Which permission set gives the strongest path to administrator access, if an administrator role exists?',
              options: [
                's3:* and dynamodb:*',
                'iam:PassRole on all roles, plus ec2:RunInstances',
                'ec2:Describe* only',
                'cloudwatch:GetMetricData',
              ],
              answer: 1,
              explanation:
                'Launching an instance with the administrator role\'s instance profile and reading its credentials gives the role\'s permissions. The data permissions in the first option are dangerous for confidentiality but are not an IAM escalation path.',
            },
            {
              question: 'What is the most reliable way to discover a role\'s truly necessary permissions?',
              options: [
                'Ask the developers what they need',
                'Grant AdministratorAccess and wait',
                'Use last-accessed information and policy generation from the actions recorded in CloudTrail, then test',
                'Copy the policy of a similar role',
              ],
              answer: 2,
              explanation: 'Observed usage is evidence. Requested permissions are usually far broader than needed, and copying policies spreads excess privilege.',
            },
          ],
        },
      ],
    },
    {
      slug: 'cloud-workloads',
      title: 'Securing Cloud Workloads',
      description:
        'Protect what runs in the cloud and how it gets there: instance metadata and compute, serverless functions and managed services, infrastructure as code with policy checks, and posture management and threat detection.',
      lessons: [
        {
          slug: 'compute-and-instance-metadata',
          title: 'Compute and the instance metadata service',
          summary:
            'Secure virtual machines in the cloud: how instance roles deliver credentials through the metadata service, how SSRF steals them, how IMDSv2 and hop limits stop it, and patching and access without SSH.',
          estimatedMinutes: 180,
          objectives: [
            'Explain how an instance role\'s credentials reach code on the instance through the metadata service',
            'Trace an SSRF attack against IMDSv1, and explain exactly which properties of IMDSv2 defeat it',
            'Set the metadata hop limit correctly for hosts and for containers on them',
            'Replace SSH with session managers, and keep images patched through golden-image pipelines',
            'Detect credentials from an instance role being used from outside that instance',
          ],
          concepts: [
            'Instance profiles and role credentials',
            'The metadata service at 169.254.169.254',
            'IMDSv1: plain GET; vulnerable to SSRF',
            'IMDSv2: a session token from a PUT request, sent in a header; a hop limit of 1',
            'Requiring IMDSv2 (HttpTokens required) through settings and SCPs',
            'Session Manager instead of SSH; no inbound ports',
            'Golden images and immutable replacement; patch baselines',
          ],
          explanation: `A virtual machine in the cloud often needs to call cloud APIs, for example to read from a bucket or write to a queue. The safe way is an **instance role** (an *instance profile*). The role's temporary credentials are served to code on the instance by the **instance metadata service** (IMDS), at the link-local address \`169.254.169.254\`, under \`/latest/meta-data/iam/security-credentials/<role-name>\`. SDKs fetch and refresh them automatically, so no keys ever sit on disk.

The weakness of the original design, **IMDSv1**, is that any HTTP GET from the instance returns the credentials. A **server-side request forgery** (SSRF) bug lets an attacker make the application fetch a URL of their choosing. Point it at the metadata URL and the credentials come back in the response. This is how the 2019 Capital One breach worked: a misconfigured proxy, the metadata service, then a role that could read many buckets.

**IMDSv2** fixes this with a session. A client must first send an HTTP **PUT** to \`/latest/api/token\` with a header giving a token lifetime (\`X-aws-ec2-metadata-token-ttl-seconds\`), and then present the returned token in the \`X-aws-ec2-metadata-token\` header on every request. Typical SSRF bugs can only make GET requests, without custom headers, so they fail. The token response also has an IP **hop limit** (its TTL), set to 1 by default, so it cannot travel past the instance itself. That defeats open reverse proxies and, for containers using bridge networking, means a container cannot obtain a token unless the hop limit is raised to 2. Raise it only if containers truly need the host's role, and prefer giving each container its own identity.

**Require IMDSv2** on every instance (the setting *HttpTokens: required*), make it the account default, and enforce it with an SCP condition on \`ec2:RunInstances\` (\`ec2:MetadataHttpTokens\`). If an instance does not need a role at all, give it none. If it does, give it the smallest possible role.

**Administrative access** should not need open ports. **Session Manager** (part of AWS Systems Manager) and its Azure and Google Cloud equivalents give audited shell access through the provider's API, governed by IAM. No SSH keys to manage, and port 22 can be closed everywhere. **Patching** works best as *immutable infrastructure*: build hardened, patched **golden images** in a pipeline, roll them out by replacing instances, and never patch by hand. Long-lived, hand-maintained servers drift from any baseline.

Finally, **detect misuse**. Role credentials are issued for one instance. If CloudTrail shows them being used from an IP that is not that instance's, they have been stolen. GuardDuty has a finding for exactly this. You can practise the attack and the defence safely with AWS's metadata mock, and with flaws.cloud, a public, free set of challenges built around these mistakes.`,
          resources: [
            {
              title: 'Configure the instance metadata service options',
              url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'IMDSv2 sessions, requiring tokens, and the hop limit, with the account-level default setting.',
              primary: true,
            },
            {
              title: 'Amazon EC2 Metadata Mock (AEMM)',
              url: 'https://github.com/aws/amazon-ec2-metadata-mock',
              type: 'tool',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'A local metadata service for testing, with IMDSv2 behaviour, for the SSRF lab without an AWS account.',
            },
            {
              title: 'flaws.cloud',
              url: 'http://flaws.cloud/',
              type: 'interactive',
              cost: 'free',
              provider: 'Scott Piper',
              note: 'Free, public AWS security challenges (no account needed) covering public buckets, leaked keys and metadata credentials. flaws2.cloud adds attacker and defender tracks.',
            },
          ],
          exercises: [
            {
              slug: 'ssrf-imds-lab',
              title: 'Steal and protect metadata credentials, locally',
              prompt:
                'Run AEMM in Docker. Write a small vulnerable web app (Flask) with an endpoint `/fetch?url=` that fetches any URL with a GET request and returns the body. Show that, against AEMM in IMDSv1 mode, `/fetch?url=http://<aemm>/latest/meta-data/iam/security-credentials/<role>` returns credentials. Then switch AEMM to require IMDSv2 and show that the same attack fails, while a client that does the PUT and header dance still works. Finally, fix the app with an allow-list of destinations.',
              kind: 'coding',
              difficulty: 2,
              hint: 'AEMM serves on port 1338 by default. Check its flags for IMDSv2-only mode. A legitimate IMDSv2 client sends `PUT /latest/api/token` with `X-aws-ec2-metadata-token-ttl-seconds: 21600`, then sends the token in `X-aws-ec2-metadata-token`. The fix should reject link-local and private destinations after resolving DNS, not just by string matching the URL.',
            },
            {
              slug: 'imds-questions',
              title: 'Hop limits and containers',
              prompt: 'Answer each question.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'With HttpTokens required and a hop limit of 1, can a process in a Docker container (bridge networking) on the instance get the instance role\'s credentials?',
                  answer: 'No. The token response would need two hops (instance to container bridge to container), and with a limit of 1 it is dropped, so the container cannot get a session token. Raise the limit to 2 only if that container really needs the host role.',
                },
                {
                  prompt: 'An attacker finds an SSRF that lets them choose the HTTP method and add arbitrary headers. Does IMDSv2 still protect the credentials?',
                  answer:
                    'Not fully: a full-control request primitive can perform the PUT and header exchange. IMDSv2 defeats the common GET-only SSRF. Defence in depth still needs a least-privilege role, egress restrictions, and detection of credential use from elsewhere.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Explain how IMDSv2 defeats a typical SSRF attack.',
              answerOutline:
                'Credentials require a session token obtained with an HTTP PUT and sent in a custom header. Typical SSRF can only make GET requests without custom headers, and the token\'s hop limit of 1 stops it crossing proxies or container bridges.',
            },
            {
              question: 'Why use Session Manager instead of SSH?',
              answerOutline: 'There are no inbound ports to open and no keys to manage. Access is controlled by IAM, every session is logged, and it works for instances in private subnets.',
            },
            {
              question: 'How can you detect stolen instance-role credentials?',
              answerOutline: 'Their API calls in CloudTrail come from an IP address or network other than the instance\'s own. GuardDuty reports credential exfiltration for exactly this.',
            },
          ],
          quiz: [
            {
              question: 'Why can a typical SSRF vulnerability not retrieve credentials from IMDSv2?',
              options: [
                'IMDSv2 requires a session token obtained with a PUT request and sent in a custom header, which GET-only SSRF cannot do',
                'IMDSv2 encrypts the credentials with the instance\'s key',
                'IMDSv2 only works over HTTPS',
                'IMDSv2 does not serve credentials at all',
              ],
              answer: 0,
              explanation:
                'IMDSv2 still serves the credentials over HTTP at the same address. What changed is the session requirement. A request primitive that can do arbitrary methods and headers is not stopped, which is why least privilege still matters.',
            },
            {
              question: 'An instance runs a web app that never calls any cloud API. What is the best instance-role configuration?',
              options: [
                'A read-only role, just in case',
                'The same role as the other web servers',
                'An administrator role, to simplify deployments',
                'No instance role at all',
              ],
              answer: 3,
              explanation:
                'With no role, a metadata-service compromise yields no credentials. "Just in case" read-only access to everything can still expose data and configuration across the account.',
            },
          ],
          relatedLessons: ['cybersecurity/web-security/csrf-ssrf-and-access-control'],
        },
        {
          slug: 'serverless-and-managed-services',
          title: 'Serverless and managed services',
          summary:
            'Security for functions, APIs and managed data services: execution roles, event-data injection, function URLs and API authorisation, secrets and dependencies, and cost-based denial of service.',
          estimatedMinutes: 150,
          objectives: [
            'Give each function its own least-privilege execution role, and explain why shared roles are dangerous',
            'Treat every event source (HTTP, queues, storage notifications) as untrusted input',
            'Secure function URLs and API gateways with authentication and authorisation',
            'Manage function secrets and dependencies safely',
            'Recognise and limit denial-of-wallet attacks with concurrency and budget controls',
          ],
          concepts: [
            'Execution roles: one per function, least privilege',
            'Event-data injection from any trigger',
            'Function URLs with AuthType NONE',
            'API gateway authorisers (JWT, IAM, Lambda authorisers)',
            'Secrets in a secrets manager, not environment variables',
            'Dependencies and layers as supply-chain risk',
            'Denial of wallet: reserved concurrency, throttling, budgets',
          ],
          explanation: `Serverless platforms (AWS Lambda, Azure Functions, Google Cloud Run functions) take operating-system patching off your hands, but not security. Your code, its permissions, its inputs and its dependencies remain your problem, and the platform's convenience makes some mistakes very easy.

**Permissions.** Each function runs with an **execution role**. Give every function its *own* role with exactly what that function needs: read from one table, write to one queue. A single shared "lambda role" with broad permissions means that a bug in the least important function exposes everything any function can do. Function-level resource policies decide *who can invoke* a function, so check them as well.

**Inputs.** A function's input is whatever its trigger delivers: an HTTP request, a message from a queue, an object name from a storage notification, a record from a stream. All of it is attacker-influenced somewhere upstream. An object key containing shell metacharacters, a queue message with an SQL fragment, a deserialisation payload in an event body: the classic injection flaws all apply. They are just less visible, because the input does not look like a web form. Validate and encode as you would for any web application.

**Exposure.** A **function URL** with \`AuthType: NONE\` is a public HTTPS endpoint that anyone can call. Sometimes that is intended, often it is not. API gateways should authenticate callers (JWT authorisers against your identity provider, IAM authorisation, or custom authorisers) and authorise each operation, not merely check that a token exists.

**Secrets and dependencies.** Function configuration, including environment variables, is visible to anyone who can read the function's configuration, and it is copied into deployment tooling. Fetch secrets from a secrets manager at start-up and cache them. Functions also pull in large dependency trees and shared *layers*, so scan them and pin their versions as you would for any application.

**Cost as an attack surface.** Serverless scales automatically, so an attacker who can trigger a function at high volume, especially one that calls other paid services, can run up enormous bills without ever "breaking in". This is **denial of wallet**. Set *reserved concurrency* limits, throttle at the API layer, use timeouts and sensible memory sizes, and configure **budgets with alerts**.

The same thinking applies to **managed data services**. A managed database, search cluster or cache is secure only if it is not publicly reachable, requires authentication, encrypts data, and is reached only by the identities that need it. Internet-exposed managed databases and search clusters with authentication disabled remain one of the most common sources of large data leaks.`,
          resources: [
            {
              title: 'Security in AWS Lambda',
              url: 'https://docs.aws.amazon.com/lambda/latest/dg/lambda-security.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Execution roles, resource policies, function URL authentication, encryption and code signing.',
              primary: true,
            },
            {
              title: 'OWASP Serverless Top 10 (project page)',
              url: 'https://owasp.org/www-project-serverless-top-10/',
              type: 'documentation',
              cost: 'free',
              provider: 'OWASP',
              note: 'The common serverless risks, including event injection, broken authentication and over-privileged functions.',
            },
          ],
          exercises: [
            {
              slug: 'event-injection',
              title: 'Injection through an event',
              prompt:
                'In LocalStack, create an S3 bucket and a Lambda function triggered by object uploads. The function makes a thumbnail by building a shell command from the object key (`convert /tmp/<key> ...`). Upload an object whose key contains `; touch /tmp/pwned;` and show the command runs. Then fix the function without a shell, using subprocess with an argument list and validating the key. Explain why the trigger made this easy to miss.',
              kind: 'coding',
              difficulty: 2,
              hint: 'LocalStack runs Lambda in Docker. Use awslocal (or the AWS CLI with --endpoint-url) to create the bucket notification. In the vulnerable version, `subprocess.run(f"convert ...", shell=True)` is the bug. The fix is `subprocess.run(["convert", path, out], check=True)` with a key allow-list such as `^[A-Za-z0-9._/-]+$`.',
            },
            {
              slug: 'serverless-review',
              title: 'Review a serverless design',
              prompt: 'Identify the risk in each design choice, and how to fix it.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'Twelve functions share one execution role with dynamodb:* and s3:* on all resources.',
                  answer: 'A compromise of any function exposes all tables and buckets. Give each function its own role scoped to its own resources.',
                },
                {
                  prompt: 'An internal reporting function has a function URL with AuthType NONE.',
                  answer: 'Anyone on the internet can invoke it. Use AuthType AWS_IAM, or put it behind an authenticated API gateway, or remove the URL if it is only called internally.',
                },
                {
                  prompt: 'A function that calls a paid AI API per request has no concurrency limit and no budget alert.',
                  answer: 'Denial of wallet: a flood of requests multiplies the cost. Set reserved concurrency, throttle at the gateway, require authentication, and configure budget alerts.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why should each function have its own execution role?',
              answerOutline: 'To limit the blast radius. A compromised function can only do what its own role allows, not what every function in the application needs.',
            },
            {
              question: 'What is event-data injection?',
              answerOutline:
                'Untrusted data arriving through a trigger (queue messages, object names, stream records, HTTP events) that is used unsafely in commands, queries or deserialisation inside the function.',
            },
            {
              question: 'What is denial of wallet, and how do you limit it?',
              answerOutline:
                'An attacker drives up costs by triggering auto-scaling resources. Limit it with authentication, throttling, concurrency limits, timeouts and budget alerts.',
            },
          ],
          quiz: [
            {
              question: 'A Lambda function URL is configured with `AuthType: NONE`. What does this mean?',
              options: [
                'Anyone on the internet who knows the URL can invoke the function',
                'The function cannot be invoked',
                'Only principals in the same account can call it',
                'Calls must be signed with IAM credentials',
              ],
              answer: 0,
              explanation: 'NONE means no authentication at the URL. AWS_IAM is the setting that requires signed requests. Any application-level checks must then be in the code.',
            },
            {
              question: 'Where should a function keep its database password?',
              options: [
                'In the function\'s code',
                'In an environment variable, in plain text',
                'In the deployment package\'s configuration file',
                'In a secrets manager, fetched at start-up with the function\'s own role',
              ],
              answer: 3,
              explanation:
                'A secrets manager gives scoped, audited, rotatable access. Code, packages and environment variables are visible to everyone who can read the function or its deployment pipeline.',
            },
          ],
        },
        {
          slug: 'infrastructure-as-code-security',
          title: 'Infrastructure as code and policy as code',
          summary:
            'Build cloud environments from reviewed code: Terraform plans and state, secrets and drift, static analysis with Checkov and Trivy, custom rules with OPA and conftest, and gates in CI that stop misconfiguration before it is deployed.',
          estimatedMinutes: 180,
          objectives: [
            'Explain why infrastructure as code improves security, and the new risks it brings (state files, pipeline credentials, modules)',
            'Scan Terraform with Checkov or Trivy, and triage the findings',
            'Write custom policies in Rego and test them against Terraform plans with conftest',
            'Put policy checks in CI so that misconfigurations are blocked before deployment',
            'Detect drift between the code and the deployed environment',
          ],
          concepts: [
            'Terraform plan and apply; the plan as JSON',
            'State files contain secrets: encrypt them, restrict access',
            'Pipeline credentials: OIDC, least privilege, separate plan and apply roles',
            'Third-party modules as supply-chain risk; pin versions',
            'Static IaC scanners: Checkov, Trivy config',
            'Policy as code: OPA, Rego, conftest',
            'Drift detection and guarding against manual changes',
          ],
          explanation: `**Infrastructure as code** (IaC) means describing your cloud environment in files (Terraform, CloudFormation, Bicep, Pulumi) that are reviewed, versioned and applied by automation. For security, that is a huge gain. Every change is visible in a pull request, environments are reproducible, and the configuration can be *checked automatically before it exists*. But it moves risk to new places.

**State.** Terraform keeps a **state file** mapping code to real resources, and it records attribute values in plain text, including database passwords and keys generated during apply. Store state in a remote backend with encryption, versioning and tight access control, and never commit it to Git.

**Pipelines.** The CI job that runs \`terraform apply\` holds powerful credentials. Use OIDC federation (module 2), separate a read-only *plan* role from the *apply* role, run apply only on protected branches after review, and treat the pipeline as production infrastructure.

**Modules.** Third-party modules from registries are code you run with those powerful credentials. Pin them to exact versions and review them.

**Static analysis** catches misconfigurations in the code itself. **Checkov** and **Trivy** (its config scanning) ship hundreds of rules: public buckets, security groups open to 0.0.0.0/0 on administrative ports, unencrypted volumes, logging disabled, overly broad IAM. Run them in CI and in editors. Triage findings like any scanner's: fix, suppress with a written justification, or accept the risk explicitly.

**Policy as code** goes further, with *your* rules. **Open Policy Agent** (OPA) evaluates policies written in **Rego** against structured input. **conftest** runs Rego against files. The most reliable input for Terraform is the **plan in JSON** (\`terraform show -json plan.out\`), because it contains the resolved values of every resource about to be created or changed. A Rego rule then says, for example: *deny any security group ingress on port 22 from 0.0.0.0/0*, *deny any S3 public-access block with a setting of false*, *deny resources without an owner tag*. In CI, a failing policy fails the pull request.

**Drift** is the gap between code and reality, caused by someone changing a setting in the console during an outage, or by an attacker. Detect it by running \`terraform plan\` on a schedule and alerting when it is not empty, by using configuration-recording services, and by restricting console write access in production to break-glass roles.

\`\`\`interactive
python
{"title": "Check a Terraform plan", "caption": "plan is a trimmed 'terraform show -json' output. Return sorted (address, finding) pairs: 'open-admin-port' for a security group ingress covering 22 or 3389 from 0.0.0.0/0, and 'public-access-not-blocked' for a public access block with any of its four settings false."}
---
plan = {"resource_changes": [
    {"address": "aws_security_group.web", "type": "aws_security_group",
     "change": {"after": {"ingress": [
         {"from_port": 443, "to_port": 443, "protocol": "tcp", "cidr_blocks": ["0.0.0.0/0"]},
         {"from_port": 0, "to_port": 1024, "protocol": "tcp", "cidr_blocks": ["0.0.0.0/0"]}]}}},
    {"address": "aws_security_group.db", "type": "aws_security_group",
     "change": {"after": {"ingress": [
         {"from_port": 5432, "to_port": 5432, "protocol": "tcp", "cidr_blocks": ["10.0.0.0/16"]}]}}},
    {"address": "aws_s3_bucket_public_access_block.logs", "type": "aws_s3_bucket_public_access_block",
     "change": {"after": {"block_public_acls": True, "block_public_policy": False,
                          "ignore_public_acls": True, "restrict_public_buckets": True}}},
]}

def check(plan):
    findings = []
    # your code here
    return sorted(findings)

print(check(plan))
# --- tests ---
assert check(plan) == [("aws_s3_bucket_public_access_block.logs", "public-access-not-blocked"), ("aws_security_group.web", "open-admin-port")], "the 0-1024 range from anywhere covers SSH, and one public-access setting is false"
assert check({"resource_changes": []}) == [], "an empty plan has no findings"
\`\`\``,
          resources: [
            {
              title: 'Open Policy Agent documentation',
              url: 'https://www.openpolicyagent.org/docs/latest/',
              type: 'documentation',
              cost: 'free',
              provider: 'Open Policy Agent (CNCF)',
              note: 'Rego, policy testing, and the Terraform plan examples.',
              primary: true,
            },
            {
              title: 'conftest',
              url: 'https://www.conftest.dev/',
              type: 'tool',
              cost: 'free',
              provider: 'Open Policy Agent',
              note: 'Runs Rego policies against configuration files and plans, with output suited to CI.',
            },
            {
              title: 'Sensitive data in state',
              url: 'https://developer.hashicorp.com/terraform/language/state/sensitive-data',
              type: 'documentation',
              cost: 'free',
              provider: 'HashiCorp',
              note: 'Why state can contain secrets, and how to protect it.',
            },
          ],
          exercises: [
            {
              slug: 'rego-policies',
              title: 'Write and test Rego policies',
              prompt:
                'Write Terraform for LocalStack with deliberate problems: a security group with SSH open to the world, an S3 bucket without a public access block, an unencrypted EBS volume, and resources missing an `owner` tag. Generate the plan JSON, and write conftest Rego policies that deny each problem with a clear message. Add a unit test for each policy (`opa test`), and a GitHub Actions job that fails the build on any denial.',
              kind: 'coding',
              difficulty: 2,
              hint: 'Iterate over `input.resource_changes[r]` and inspect `r.change.after`. For buckets without a public access block you must look for the absence of a matching aws_s3_bucket_public_access_block resource, which is harder than checking a flag. Write that rule last.',
            },
            {
              slug: 'iac-pipeline-threats',
              title: 'Threat-model an IaC pipeline',
              prompt:
                'Draw the path from a developer\'s commit to resources in production for a Terraform pipeline: repository, pull request, CI runner, plan, approval, apply, state backend, provider credentials, modules. For each element, name one way an attacker could abuse it, and the control that stops it.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Examples: a malicious pull request whose plan step runs untrusted code with credentials (run plan with a read-only role, and do not run untrusted pull requests with secrets); a stolen state file (encrypted backend, restricted access); a compromised module version (pin and review); apply credentials stolen from the runner (OIDC, short-lived, protected branches only).',
            },
          ],
          selfAssessment: [
            {
              question: 'Why must Terraform state be protected like a secret?',
              answerOutline: 'It records resource attributes in plain text, including generated passwords, keys and connection strings, and it shows the whole architecture.',
            },
            {
              question: 'Why test policies against the plan JSON rather than the .tf files?',
              answerOutline: 'The plan contains resolved values after variables, modules and expressions are evaluated, so policies see what will actually be deployed.',
            },
            {
              question: 'What is drift, and how do you detect it?',
              answerOutline: 'Differences between the code and the deployed environment, from manual or malicious changes. Detect it with scheduled plans that should be empty, configuration recording, and restricted console write access.',
            },
          ],
          quiz: [
            {
              question: 'Where should an organisation run its "deny SSH from 0.0.0.0/0" policy check to stop the mistake earliest?',
              options: [
                'On the infrastructure code and plan, in CI before the change is merged and applied',
                'In a monthly manual audit',
                'Only in the cloud console after deployment',
                'In the incident-response playbook',
              ],
              answer: 0,
              explanation:
                'Checking the plan in CI blocks the misconfiguration before it exists. Detective controls after deployment are still needed for drift and console changes, but they catch problems later.',
            },
            {
              question: 'A team commits its terraform.tfstate file to the repository. What is the main risk?',
              options: [
                'Terraform will refuse to run',
                'The repository becomes larger',
                'Merge conflicts',
                'Secrets and resource details in plain text become readable by anyone with repository access',
              ],
              answer: 3,
              explanation: 'State stores attribute values, including secrets, in plain text. It belongs in an encrypted, access-controlled remote backend.',
            },
          ],
        },
        {
          slug: 'posture-and-threat-detection',
          title: 'Posture management and threat detection',
          summary:
            'Keep watch continuously: configuration recording and posture rules, benchmark scanners such as Prowler, managed threat detection such as GuardDuty, alerts on high-risk API calls, and safe attack simulation to test that detections fire.',
          estimatedMinutes: 180,
          objectives: [
            'Explain cloud security posture management (CSPM) and how configuration rules find misconfigurations continuously',
            'Run Prowler against an account, and prioritise its findings',
            'Describe what managed threat detection (GuardDuty and equivalents) detects, from which data sources',
            'Write detections for high-risk API calls from CloudTrail',
            'Test detections with attack simulation tools in accounts you own',
          ],
          concepts: [
            'CSPM: configuration recording and rules (AWS Config, Security Hub CSPM, Azure Defender for Cloud, Security Command Center)',
            'Benchmark scanners: Prowler',
            'Managed threat detection: GuardDuty and its data sources',
            'Finding types: credential exfiltration, crypto-mining, unusual API activity',
            'Detections on CloudTrail: StopLogging, CreateAccessKey, AttachUserPolicy, PutBucketPolicy',
            'Automated response: quarantine, revoke, notify',
            'Attack simulation: Stratus Red Team',
          ],
          explanation: `Prevention through code and guardrails is never complete: consoles exist, emergencies happen, attackers use legitimate credentials. So you also need continuous **detection**, of misconfiguration (*posture*) and of malicious activity (*threats*).

**Cloud security posture management** (CSPM) records the configuration of every resource and evaluates it against rules continuously:

- AWS Config records configuration changes, and Security Hub CSPM evaluates them against benchmarks such as the CIS AWS Foundations Benchmark.
- Azure has Defender for Cloud, and Google Cloud has Security Command Center.
- **Prowler** is a widely used open-source scanner that runs hundreds of checks across AWS, Azure, Google Cloud and Kubernetes and maps them to frameworks.

The hard part is not finding issues but **prioritising**. Rank by exposure (internet-reachable first) and by sensitivity (production, personal data), and look for *toxic combinations*: a public instance with a vulnerable service and a powerful role is far worse than any of those alone.

**Managed threat detection** services analyse the provider's own telemetry. GuardDuty uses CloudTrail management and data events, VPC flow logs, DNS query logs and, optionally, EKS audit logs and runtime agents. It reports findings such as:

- instance credentials used from outside AWS;
- an instance talking to known crypto-mining pools or command-and-control servers;
- unusual API activity for a principal;
- calls from anonymising networks;
- S3 data being read in unusual volumes.

Turn it on in every account and region, delegate administration to the security tooling account, and route findings to your alerting.

**Your own detections** fill the gaps, built from the CloudTrail logs collected in the log archive account. High-value API calls deserve near-real-time alerts:

- \`StopLogging\` and \`DeleteTrail\`;
- \`CreateAccessKey\` for another user, \`AttachUserPolicy\`, \`CreatePolicyVersion\` and \`UpdateAssumeRolePolicy\` (the escalation paths of module 2);
- \`PutBucketPolicy\` or \`PutBucketAcl\` making data public;
- \`AuthorizeSecurityGroupIngress\` from 0.0.0.0/0;
- console logins without MFA, and any use of the root user.

**Respond automatically** where the action is safe: revoke a leaked key's sessions, quarantine an instance by swapping its security group, re-enable logging.

Finally, **test** that the detections work. **Stratus Red Team** executes individual, documented cloud attack techniques (for example "stop a CloudTrail trail" or "exfiltrate an EBS snapshot by sharing it") in an account you own, and cleans up afterwards. Each technique should produce the alert you expect, and if it does not, you have found a gap before an attacker did. Never run these tools against accounts you do not own.`,
          resources: [
            {
              title: 'Prowler',
              url: 'https://github.com/prowler-cloud/prowler',
              type: 'tool',
              cost: 'free',
              provider: 'Prowler',
              note: 'Open-source posture scanner for AWS, Azure, Google Cloud and Kubernetes, with compliance mappings.',
              primary: true,
            },
            {
              title: 'GuardDuty finding types',
              url: 'https://docs.aws.amazon.com/guardduty/latest/ug/guardduty_finding-types-active.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Every finding type, with its data source. Read the IAM and EC2 credential exfiltration findings.',
            },
            {
              title: 'Stratus Red Team',
              url: 'https://stratus-red-team.cloud/',
              type: 'tool',
              cost: 'free',
              provider: 'Datadog',
              note: 'Granular cloud attack techniques for testing detections, mapped to ATT&CK. Run only in accounts you own.',
            },
          ],
          exercises: [
            {
              slug: 'detection-rules',
              title: 'Write CloudTrail detections',
              prompt:
                'Write detection logic (as Sigma rules, or Python over CloudTrail JSON) for: the trail being stopped or deleted; an access key created by one user for another; a bucket policy containing `"Principal": "*"` without a condition; a security group ingress rule from 0.0.0.0/0 on port 22 or 3389; and a console login without MFA. Build a small JSON file of sample events (true positives and benign look-alikes) and show each rule fires exactly where it should.',
              kind: 'coding',
              difficulty: 2,
              hint: 'CreateAccessKey for another user shows `requestParameters.userName` different from the caller\'s user name in `userIdentity`. Console logins have eventName ConsoleLogin, with `additionalEventData.MFAUsed` set to "No" or "Yes". Bucket policies arrive as a JSON string in requestParameters, so parse it before checking principals and conditions.',
            },
            {
              slug: 'prioritise-findings',
              title: 'Prioritise posture findings',
              prompt: `Rank these five findings from most to least urgent, and justify the order.

- A. An S3 bucket without default encryption, in a development account with no sensitive data.
- B. An access key belonging to an administrator user, unused for 400 days.
- C. An internet-facing instance with a known exploited vulnerability, whose instance role has s3:*.
- D. A resource missing its cost-centre tag.
- E. CloudTrail data events disabled for the bucket that holds customer data.`,
              kind: 'problem',
              difficulty: 2,
              answer:
                'A sensible order is C, B, E, A, D. C is a toxic combination: reachable, exploitable and high impact. B is a long-lived, powerful, unmonitored credential. E blinds any investigation into the most sensitive data. A is low risk given the data. D is hygiene only. Tool severity labels are a starting point. Context (exposure, privilege, data) decides.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between posture management and threat detection?',
              answerOutline:
                'Posture management continuously checks configuration against rules (what could go wrong). Threat detection analyses activity (API calls, network, DNS) for signs that something is going wrong.',
            },
            {
              question: 'Name five CloudTrail events worth alerting on immediately.',
              answerOutline:
                'StopLogging or DeleteTrail; CreateAccessKey for another user; AttachUserPolicy or CreatePolicyVersion; PutBucketPolicy making a bucket public; security group ingress from 0.0.0.0/0 on administrative ports; root-user activity; console login without MFA.',
            },
            {
              question: 'Why run attack simulations such as Stratus Red Team?',
              answerOutline: 'To verify, in your own account, that each detection actually fires for the technique it is meant to catch, and to find gaps before an attacker does.',
            },
          ],
          quiz: [
            {
              question: 'Which combination of findings should be fixed first?',
              options: [
                'An internet-reachable instance with an exploitable vulnerability and a powerful instance role',
                'An untagged development bucket',
                'A missing description on a security group',
                'A log group with 400-day retention instead of 365',
              ],
              answer: 0,
              explanation:
                'Exposure, exploitability and privilege together form a path to serious damage. The others are hygiene issues with little direct risk.',
            },
            {
              question: 'GuardDuty reports that an instance role\'s credentials were used from an IP address outside AWS. What does this most likely mean?',
              options: [
                'The instance was rebooted',
                'The region was changed',
                'Normal SDK behaviour',
                'The credentials were stolen from the instance (for example through SSRF or malware) and used elsewhere',
              ],
              answer: 3,
              explanation:
                'Instance role credentials are meant to be used from the instance. Use from elsewhere is a strong sign of exfiltration. Revoke the role\'s sessions and investigate the instance.',
            },
          ],
        },
      ],
    },
    {
      slug: 'container-security',
      title: 'Container Security',
      description:
        'Containers from image to runtime: how images are built and what they leak, vulnerability scanning and triage, what actually isolates a container and how it escapes, securing hosts and registries, and detecting attacks at run time.',
      lessons: [
        {
          slug: 'container-images',
          title: 'Container images: building, leaking and scanning',
          summary:
            'How images are made of layers and why deleted files stay in them, choosing minimal base images, multi-stage builds and non-root users, digests versus tags, SBOMs, and scanning and triaging vulnerabilities.',
          estimatedMinutes: 210,
          objectives: [
            'Explain the layered structure of OCI images and how whiteouts hide, but do not remove, files',
            'Write a Dockerfile with a minimal base, a multi-stage build, a non-root user and no secrets',
            'Pin images by digest, and explain why tags are not a security boundary',
            'Generate an SBOM and scan an image with Trivy or Grype',
            'Triage vulnerability findings by fix availability, exploitability and reachability',
          ],
          concepts: [
            'OCI image: manifest, config, layers (tar archives)',
            'Whiteouts (.wh.name) and opaque directories (.wh..wh..opq)',
            'Secrets leaking through layers, build arguments and history',
            'Minimal and distroless base images; Alpine and musl',
            'Multi-stage builds; USER with a non-root UID',
            'Tags vs digests (sha256:...)',
            'SBOMs (Syft) and scanners (Trivy, Grype); triage and VEX',
          ],
          explanation: `An **OCI image** is a manifest pointing to a configuration (the default user, entry point, environment variables and history) and an ordered list of **layers**. Each layer is a tar archive of file changes. A container's file system is those layers stacked, with a writable layer on top. Each Dockerfile instruction that changes files (RUN, COPY, ADD) produces a new layer.

That has a crucial consequence: **deleting a file in a later layer does not remove it from the image.** The later layer only adds a *whiteout*, an empty marker named \`.wh.<name>\`, which hides the file in the stacked view. The original bytes are still in the earlier layer's tar, and anyone who pulls the image can extract them. An *opaque whiteout* (\`.wh..wh..opq\`) hides everything below it in a directory. So this:

\`\`\`dockerfile
COPY .env /app/.env
RUN ./build.sh && rm /app/.env
\`\`\`

ships your secrets to everyone with pull access. So do \`ARG\` values used in RUN commands (they appear in the image history), and \`ENV\` lines (they are in the configuration). Pass build secrets with BuildKit's \`--mount=type=secret\`, which never writes them into a layer, and never copy credentials into images.

**Build small images.** Every package in an image is attack surface and scanner noise. Use **multi-stage builds**: compile in a full build image, then copy only the artefact into a minimal runtime image. *Distroless* images contain only your application and its runtime libraries, with no shell and no package manager, which also frustrates attackers who get code execution. Alpine is small, but uses musl rather than glibc, which some software does not expect. Set **USER** to a non-root numeric UID, so the process does not run as root inside the container.

**Pin by digest.** A tag such as \`nginx:1.27\` or \`latest\` is a movable pointer: the image behind it can change, and anyone who can push to the repository can change it. A **digest** (\`nginx@sha256:...\`) names exact content. Pin base images and deployments by digest, and update them deliberately, with tools such as Renovate or Dependabot opening pull requests.

**Know what is inside.** An **SBOM** (software bill of materials) lists the packages in an image. **Syft** generates one, and **Trivy** and **Grype** scan images against vulnerability databases. Scans of real images return dozens or hundreds of findings, so **triage**:

- Is a fixed version available?
- Is the vulnerability known to be exploited (CISA's KEV catalogue) or likely to be (EPSS)?
- Is the vulnerable code reachable in *your* use, or just present in an unused library?
- Is the component even at run time, or only in a build stage?

Record decisions that a vulnerability does not affect you as **VEX** statements, so scanners stop reporting them. Rebuilding often on fresh, minimal bases fixes more than any amount of triage.

\`\`\`interactive
python
{"title": "What does the image really contain?", "caption": "Apply layers in order. A file named .wh.NAME deletes NAME in the same directory. A file named .wh..wh..opq hides everything from lower layers in its directory, but not files added in the same layer. Return the final file system, and the files that are hidden but still recoverable from earlier layers."}
---
layers = [
    [("etc/os-release", "debian"), ("app/config.yaml", "db: prod")],
    [("app/.env", "API_KEY=sk_live_123"), ("app/main.py", "print('hi')")],
    [("app/.wh..env", None)],
    [("app/cache/a.tmp", "x"), ("app/cache/b.tmp", "y")],
    [("app/cache/.wh..wh..opq", None), ("app/cache/c.tmp", "z")],
]

def flatten(layers) -> dict:
    fs = {}
    # your code here
    return fs

def hidden(layers) -> list:
    # paths that appear in some layer but not in the final file system (whiteout markers excluded)
    return []

print(sorted(flatten(layers)), hidden(layers))
# --- tests ---
assert sorted(flatten(layers)) == ["app/cache/c.tmp", "app/config.yaml", "app/main.py", "etc/os-release"], "the final view after whiteouts"
assert hidden(layers) == ["app/.env", "app/cache/a.tmp", "app/cache/b.tmp"], "the deleted .env is still in layer 2: anyone can recover it"
assert "API_KEY=sk_live_123" not in flatten(layers).values(), "the secret is hidden from the running container, but not from the image"
\`\`\``,
          resources: [
            {
              title: 'OCI image layer specification (whiteouts)',
              url: 'https://github.com/opencontainers/image-spec/blob/main/layer.md',
              type: 'documentation',
              cost: 'free',
              provider: 'Open Container Initiative',
              note: 'How layers are applied, and the exact rules for whiteouts and opaque whiteouts.',
              primary: true,
            },
            {
              title: 'Docker build best practices',
              url: 'https://docs.docker.com/build/building/best-practices/',
              type: 'documentation',
              cost: 'free',
              provider: 'Docker',
              note: 'Multi-stage builds, choosing base images, pinning by digest, and USER.',
            },
            {
              title: 'Trivy',
              url: 'https://github.com/aquasecurity/trivy',
              type: 'tool',
              cost: 'free',
              provider: 'Aqua Security',
              note: 'Scans images, file systems, repositories and IaC for vulnerabilities, misconfigurations and secrets, and produces SBOMs.',
            },
          ],
          exercises: [
            {
              slug: 'recover-a-deleted-secret',
              title: 'Recover a "deleted" secret',
              prompt:
                'Build an image whose Dockerfile copies a fake `.env` file containing `API_KEY=test-not-real` and then deletes it in a later RUN. Run the container and show the file is gone. Then `docker save` the image to a tar file, inspect manifest.json and the layer archives with Python\'s tarfile module, and recover the file. Finally, rebuild with a BuildKit secret mount and show that no layer contains it.',
              kind: 'coding',
              difficulty: 2,
              hint: 'In the saved archive, manifest.json lists the layer tar files in order. Search each layer for app/.env, and later layers for app/.wh..env. The fixed Dockerfile uses `RUN --mount=type=secret,id=env ./build.sh`, with `docker build --secret id=env,src=.env .`.',
            },
            {
              slug: 'harden-a-dockerfile',
              title: 'Harden a Dockerfile and measure it',
              prompt:
                'Take a simple Python web application. Write a naive Dockerfile (`FROM python:3.12`, copy everything, pip install, run as root) and a hardened one (multi-stage build, a slim or distroless runtime pinned by digest, a non-root UID, no build tools, a .dockerignore). Compare the two with Trivy: image size, number of packages, and vulnerabilities by severity. Explain where the reduction came from.',
              kind: 'coding',
              difficulty: 2,
              hint: 'Expect the full python image to show several hundred OS packages and many findings, and a slim or distroless runtime far fewer. Use `trivy image --format table` and `syft <image>` to count packages, and check `docker inspect` for the User field.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does `RUN rm secret.txt` in a later layer not remove a secret from an image?',
              answerOutline: 'Layers are immutable and additive. The later layer only adds a whiteout marker that hides the file from the stacked view, while the earlier layer still contains its bytes for anyone who pulls the image.',
            },
            {
              question: 'Why pin images by digest instead of by tag?',
              answerOutline: 'Tags are mutable pointers that can be moved, deliberately or maliciously, to different content. A digest identifies exact content, so what you tested is what runs.',
            },
            {
              question: 'Which questions do you ask when triaging a scanner finding?',
              answerOutline:
                'Is a fix available? Is it known or likely to be exploited (KEV, EPSS)? Is the vulnerable code reachable or even present at run time? What is the exposure of the workload? Record "not affected" decisions as VEX.',
            },
          ],
          quiz: [
            {
              question: 'A Dockerfile copies `id_rsa` into the image, uses it to clone a private repository, and deletes it in the next RUN instruction. Who can read the key?',
              options: [
                'Anyone who can pull the image, by extracting the layer that added it',
                'Nobody, because the file was deleted',
                'Only processes running as root in the container',
                'Only the registry administrator',
              ],
              answer: 0,
              explanation:
                'The key sits in the earlier layer\'s tar. The deletion only adds a whiteout in a later layer. The running container cannot see it, but the image still contains it.',
            },
            {
              question: 'What is the main security advantage of a distroless runtime image?',
              options: [
                'It encrypts the file system',
                'It runs faster',
                'It is signed automatically',
                'It contains no shell, package manager or unneeded packages, so there is less to exploit and less for an attacker to use',
              ],
              answer: 3,
              explanation:
                'Fewer packages means fewer vulnerabilities and less scanner noise, and no shell makes post-exploitation harder. Signing and encryption are separate concerns.',
            },
          ],
          relatedLessons: ['cybersecurity/secure-development-and-incident-response/software-supply-chain-security'],
        },
        {
          slug: 'runtime-isolation-and-escapes',
          title: 'Runtime isolation and container escapes',
          summary:
            'What really separates a container from its host (namespaces, cgroups, capabilities, seccomp, LSMs and the shared kernel), the configurations that break that separation, runtime vulnerabilities, and stronger options: rootless, user namespaces and sandboxed runtimes.',
          estimatedMinutes: 210,
          objectives: [
            'List the kernel mechanisms that isolate a container, and what each one restricts',
            'Explain why --privileged, a mounted Docker socket, sensitive hostPath mounts and CAP_SYS_ADMIN each give host access',
            'Describe how runtime vulnerabilities such as CVE-2019-5736 and CVE-2024-21626 (Leaky Vessels) allowed escapes',
            'Choose between default runtimes, rootless containers, user namespaces and sandboxed runtimes (gVisor, Kata) by risk',
          ],
          concepts: [
            'Namespaces (PID, mount, network, UTS, IPC, user), cgroups',
            'Capabilities: the default set; CAP_SYS_ADMIN is nearly root',
            'Seccomp profiles and the default profile; AppArmor and SELinux',
            'The shared kernel: one kernel bug can break every container',
            'Escape configurations: --privileged, /var/run/docker.sock, hostPath to / or /etc, host PID and network',
            'Runtime CVEs: runc CVE-2019-5736, CVE-2024-21626',
            'Rootless containers, user namespaces, gVisor and Kata Containers',
          ],
          explanation: `A container is not a virtual machine. It is an ordinary Linux process that the kernel shows a restricted view of the system. Cybersecurity introduced the mechanisms. Here the question is how strong they are and how they fail.

- **Namespaces** give the process its own view of process IDs, mounts, network interfaces, hostname, IPC and, optionally, user IDs.
- **cgroups** limit its CPU, memory and process count.
- **Capabilities** split root's powers into pieces, and containers get a reduced default set.
- **Seccomp** filters which system calls it may make. Docker's default profile blocks dozens of dangerous ones.
- **AppArmor** or **SELinux** confine which files and operations it may touch.

Underneath all of them, every container on a host shares **one kernel**. A kernel vulnerability reachable from inside a container can break all of them at once.

Most real escapes, though, come from **configuration**, where someone has switched these protections off:

- **\`--privileged\`** gives the container all capabilities, access to host devices and no seccomp or LSM confinement. Root in a privileged container can mount the host's disks or load kernel modules, which is equivalent to root on the host.
- **Mounting the Docker socket** (\`/var/run/docker.sock\`) into a container lets anything inside ask the daemon to start a new privileged container with the host's root file system mounted: instant host root. Monitoring and CI tools commonly ask for this, so treat any such container as fully trusted.
- **Sensitive host mounts**: \`/\`, \`/etc\`, \`/root\`, \`/var/lib/kubelet\` or a host's container runtime directories, mounted writable, let a process change the host directly.
- **\`CAP_SYS_ADMIN\`** permits mounting and many other operations, and has enabled escapes such as the cgroup release_agent technique. **Host PID or network namespaces** let a container see and signal host processes, or sniff host traffic.

**Runtime vulnerabilities** add risk even with sensible settings:

- **CVE-2019-5736** let a malicious container overwrite the host's runc binary when someone exec'd into it.
- **CVE-2024-21626** (*Leaky Vessels*) leaked a file descriptor to the host's file system through a crafted working directory, so that a malicious image could escape at start-up.

Keep runtimes patched, and only run images you trust.

When you must run untrusted code, strengthen the boundary:

- **Rootless** containers run the runtime itself as an ordinary user.
- **User namespaces** map root inside the container to an unprivileged ID on the host, so an escape lands as nobody.
- **Sandboxed runtimes** give each container its own kernel boundary: **gVisor** intercepts system calls in a user-space kernel, and **Kata Containers** runs each pod in a lightweight virtual machine. They cost some performance and compatibility, and buy isolation close to that of virtual machines.`,
          resources: [
            {
              title: 'Docker Engine security',
              url: 'https://docs.docker.com/engine/security/',
              type: 'documentation',
              cost: 'free',
              provider: 'Docker',
              note: 'Kernel namespaces, cgroups, capabilities, seccomp and the daemon attack surface (including the socket).',
              primary: true,
            },
            {
              title: 'runc advisory GHSA-xr7r-f8xq-vfvv (CVE-2024-21626)',
              url: 'https://github.com/opencontainers/runc/security/advisories/GHSA-xr7r-f8xq-vfvv',
              type: 'documentation',
              cost: 'free',
              provider: 'Open Container Initiative',
              note: 'The Leaky Vessels advisory: how a leaked file descriptor gave access to the host file system, and the fixed versions.',
            },
            {
              title: 'gVisor',
              url: 'https://gvisor.dev/',
              type: 'tool',
              cost: 'free',
              provider: 'Google',
              note: 'A user-space application kernel that adds a strong boundary between containers and the host kernel.',
            },
          ],
          exercises: [
            {
              slug: 'escape-lab',
              title: 'Escape your own container, three ways',
              prompt:
                'In a disposable Linux VM that you own (not your daily machine), demonstrate, then document: (1) from a `--privileged` container, mounting the host\'s root disk and reading /etc/shadow; (2) from a container with /var/run/docker.sock mounted, starting a new container that mounts the host\'s / and writing a file to the host; (3) from a container with the host\'s /etc mounted writable, adding a user. For each, show the configuration change that prevents it, and that the attack then fails.',
              kind: 'simulation',
              difficulty: 3,
              hint: 'For (1), list block devices with `fdisk -l` or `lsblk` inside the privileged container, then mount one. For (2), install the docker CLI in the container (or use curl on the socket) and run `docker run -v /:/host ...`. Prevention: drop --privileged (add only the specific capabilities needed), never mount the socket, mount host paths read-only and only where unavoidable.',
            },
            {
              slug: 'which-isolation',
              title: 'Choose the isolation',
              prompt: 'Recommend a runtime configuration for each workload, and justify it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'An internal web service built by your team from a hardened base image.',
                  answer: 'The default runtime with the default seccomp profile, all capabilities dropped except any specifically needed, a non-root user, a read-only root file system and no host mounts.',
                },
                {
                  prompt: 'A platform that runs customer-submitted code (for example, a code-evaluation service).',
                  answer:
                    'A sandboxed runtime (gVisor or Kata), plus user namespaces, no network or tightly restricted egress, strict resource limits, and dedicated nodes, because the code is hostile by assumption.',
                },
                {
                  prompt: 'A CI runner that must build container images.',
                  answer:
                    'Avoid mounting the Docker socket or running privileged. Use rootless builders (BuildKit rootless, Kaniko or Buildah) on isolated, ephemeral runners, and treat the runners as trusted infrastructure.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is mounting the Docker socket into a container equivalent to giving it root on the host?',
              answerOutline: 'Anything that can talk to the daemon can ask it to start a privileged container with the host\'s file system mounted, and the daemon runs as root.',
            },
            {
              question: 'What does the shared kernel mean for container isolation?',
              answerOutline: 'All containers on a host run on the same kernel, so a kernel vulnerability reachable through allowed system calls can let one container compromise the host and every other container.',
            },
            {
              question: 'How do user namespaces reduce the impact of an escape?',
              answerOutline: 'Root inside the container is mapped to an unprivileged user ID on the host, so code that escapes has no special host privileges.',
            },
          ],
          quiz: [
            {
              question: 'Which container configuration is closest to giving away root on the host?',
              options: [
                'Running with the default seccomp profile',
                'Running as a non-root user',
                'A read-only root file system',
                'Running with --privileged',
              ],
              answer: 3,
              explanation:
                '--privileged grants all capabilities and device access, and removes seccomp and LSM confinement. The other three options are hardening measures.',
            },
            {
              question: 'What does a sandboxed runtime such as gVisor add over the default runtime?',
              options: [
                'A separate boundary between the container and the host kernel, by handling system calls in its own user-space kernel',
                'Faster start-up times',
                'Automatic image scanning',
                'Encryption of container memory',
              ],
              answer: 0,
              explanation: 'gVisor implements much of the Linux system-call interface itself, so container code mostly talks to gVisor rather than directly to the host kernel. Kata Containers achieves a similar effect with lightweight virtual machines.',
            },
          ],
          relatedLessons: ['cybersecurity/network-and-system-security/os-hardening-and-privilege'],
        },
        {
          slug: 'hosts-and-registries',
          title: 'Container hosts, registries and admission of images',
          summary:
            'Secure the machines that run containers and the registries that store images: CIS benchmarks and docker-bench, daemon configuration, registry access and immutability, and verifying signatures before images run.',
          estimatedMinutes: 150,
          objectives: [
            'Harden a container host with the CIS Docker Benchmark, and audit it with docker-bench-security',
            'Configure the daemon securely: no TCP socket without TLS, user namespace remapping, logging, live restore',
            'Control who can push and pull images, and make release tags immutable',
            'Verify image signatures at deployment time, so that only signed images from trusted builders can run',
          ],
          concepts: [
            'Minimal, dedicated hosts; container-optimised operating systems',
            'CIS Docker Benchmark; docker-bench-security',
            'The daemon: socket permissions, no unauthenticated TCP API, userns-remap',
            'Registry access control: push vs pull, per repository',
            'Immutable tags; retention and scanning on push',
            'Image signing with cosign; keyless signing with OIDC',
            'Deployment-time verification (Kyverno verifyImages, Sigstore policy-controller)',
          ],
          explanation: `The host and the registry are the two pieces of infrastructure every container depends on. If either is compromised, every container on it can be too.

**Hosts.** Run containers on dedicated, minimal machines, ideally a *container-optimised* operating system (Bottlerocket, Flatcar, Container-Optimized OS) with little else installed, automatic updates, and a read-only system partition. The **CIS Docker Benchmark** lists the hardening settings, and **docker-bench-security** checks a host against it automatically. Settings that matter most:

- **The daemon's API must never be exposed** over TCP without mutual TLS. An unauthenticated Docker API on port 2375 is a well-known, constantly scanned path to host takeover, and crypto-mining gangs exploit it at scale.
- **Membership of the docker group** is equivalent to root, so treat it that way.
- **User namespace remapping** (\`userns-remap\`) maps container root to an unprivileged range.
- **Logging** to a central destination, and **live restore**, so that daemon restarts do not kill containers.
- Limits on container resources by default.

**Registries.** The registry is where your supply chain is either protected or not.

- **Separate push and pull**: CI pushes, clusters only pull, and humans rarely do either directly in production.
- Use **per-repository** permissions, so that one team's credentials cannot overwrite another's images.
- Make release tags **immutable**, so that \`v1.4.2\` cannot be silently replaced.
- **Scan on push** and keep scanning, because new CVEs appear for old images.
- Restrict network access to the registry where you can, and pull public images through a cache or mirror that you control and scan, rather than directly from the internet at deployment time.

**Verify before running.** Signing proves who built an image, and *verification* is what makes that useful. Cybersecurity introduced signing and provenance as part of the supply chain. The cloud-native step is to *enforce* them at deployment:

1. **cosign** (from Sigstore) signs images. In *keyless* mode, it uses the CI system's OIDC identity and records the signature in a public transparency log, so there are no long-lived signing keys to steal.
2. An admission controller in the cluster then refuses any image that does not carry a valid signature from your build pipeline's identity, for example "signed by the release workflow of repository example-org/payments on the main branch". **Kyverno**'s verifyImages rules and the **Sigstore policy-controller** both do this.

Combined with digests and provenance attestations, it means an attacker who pushes a malicious image, or edits a manifest to point somewhere else, still cannot get it to run.`,
          resources: [
            {
              title: 'docker-bench-security',
              url: 'https://github.com/docker/docker-bench-security',
              type: 'tool',
              cost: 'free',
              provider: 'Docker',
              note: 'Checks a host against the CIS Docker Benchmark. Run it before and after hardening a test VM.',
              primary: true,
            },
            {
              title: 'cosign',
              url: 'https://github.com/sigstore/cosign',
              type: 'tool',
              cost: 'free',
              provider: 'Sigstore (OpenSSF)',
              note: 'Sign and verify images, including keyless signing with OIDC identities and the Rekor transparency log.',
            },
            {
              title: 'Kyverno: verify images',
              url: 'https://kyverno.io/docs/',
              type: 'documentation',
              cost: 'free',
              provider: 'Kyverno (CNCF)',
              note: 'The verifyImages rule type: require signatures and attestations from specific identities before pods are admitted.',
            },
          ],
          exercises: [
            {
              slug: 'bench-a-host',
              title: 'Benchmark and harden a host',
              prompt:
                'On a Linux VM with Docker installed, run docker-bench-security and record the warnings. Fix at least eight of them: daemon configuration (userns-remap, no-new-privileges, live-restore, logging), audit rules for Docker files, and restricted socket permissions. Run it again, and explain any warning you decided not to fix.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Most daemon settings go in /etc/docker/daemon.json, followed by a daemon restart. Audit rules use auditd (/etc/audit/rules.d). userns-remap breaks some volume permissions, so note what changes for your containers.',
            },
            {
              slug: 'sign-and-verify',
              title: 'Sign, then enforce',
              prompt:
                'In a kind cluster with a local registry, build an image, sign it with cosign using a key pair (and, if you have a GitHub repository, keyless from a GitHub Actions workflow). Install Kyverno and write a verifyImages policy that admits only images signed by your key. Show that a signed image runs, while an unsigned image, and the signed image retagged and modified, are both rejected.',
              kind: 'coding',
              difficulty: 3,
              hint: 'kind\'s documentation describes a local registry set-up. Sign by digest (cosign sign <registry>/<image>@sha256:...). The policy matches image references, gives the public key under attestors, and should require digests (mutateDigest and verifyDigest) so that tags cannot be swapped after verification.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why is an exposed Docker API on TCP 2375 critical?',
              answerOutline: 'It is unauthenticated, and controlling the daemon means starting privileged containers with the host mounted. Attackers scan for it constantly.',
            },
            {
              question: 'What registry controls protect your images?',
              answerOutline: 'Separate push and pull permissions per repository, immutable release tags, scanning on push and continuously, network restrictions, and mirroring public images through a controlled cache.',
            },
            {
              question: 'Why does signing only help if verification is enforced?',
              answerOutline: 'A signature nobody checks changes nothing. Admission control that rejects unsigned or wrongly signed images is what stops a malicious or tampered image from running.',
            },
          ],
          quiz: [
            {
              question: 'Which user should never be added to the docker group on a shared host?',
              options: [
                'Anyone who should not have root on that host',
                'The CI service account that builds images',
                'The host\'s administrators',
                'Nobody: the docker group is harmless',
              ],
              answer: 0,
              explanation:
                'The docker group can talk to the daemon, which can start privileged containers, so membership is equivalent to root. Even CI accounts should use rootless builders instead.',
            },
            {
              question: 'What does keyless signing with cosign remove?',
              options: [
                'The need for a registry',
                'The need to verify signatures',
                'The transparency log',
                'Long-lived signing keys that could be stolen, by using the CI system\'s short-lived OIDC identity instead',
              ],
              answer: 3,
              explanation:
                'Keyless signing binds the signature to an identity (such as a workflow in a repository) through a short-lived certificate, and records it in a transparency log. Verification is still required at deployment.',
            },
          ],
        },
        {
          slug: 'runtime-detection',
          title: 'Runtime detection for containers',
          summary:
            'Detect attacks inside running containers: immutable containers and drift, Falco rules on system calls and Kubernetes audit events, the behaviours worth alerting on, and how to tune and respond.',
          estimatedMinutes: 180,
          objectives: [
            'Explain why immutable containers make attacks easier to detect',
            'Read and write Falco rules on system-call events and on Kubernetes audit events',
            'Choose high-signal behaviours to alert on: shells, credential reads, unexpected network, writes to binaries',
            'Tune rules with exceptions, and plan responses such as isolating or killing the pod',
          ],
          concepts: [
            'Immutability: read-only root file systems; drift = an attack signal',
            'Falco: rules, macros, lists, priorities',
            'Event sources: system calls (kernel drivers or modern eBPF) and the Kubernetes audit log',
            'High-signal detections: a terminal shell in a container, reading service-account tokens, contacting the metadata service, package managers at run time',
            'Exceptions and tuning',
            'Response: isolate with a network policy, kill, preserve for forensics',
          ],
          explanation: `Containers are supposed to be predictable. They run one process, from a known image, with known behaviour, and nobody logs into them. That predictability is a gift to defenders: almost anything *unexpected* in a container is worth looking at.

Start with **immutability**. Run containers with a **read-only root file system** (writable space only in explicit volumes), and never patch or change running containers; rebuild and redeploy instead. Then any new executable, changed binary or installed package (**drift**) is a signal of attack, not of routine maintenance.

**Falco** (a CNCF project) watches events and evaluates rules against them. It has two main **event sources**:

- **System calls**, captured with a kernel module or, increasingly, a *modern eBPF* probe. These show process execution, file access and network connections inside every container, labelled with the container and Kubernetes metadata.
- The **Kubernetes audit log**, through its k8saudit plugin. This shows API actions such as exec into a pod, creating privileged pods, reading secrets and changing RBAC. It needs no kernel driver, which makes it easy to run in a local kind cluster.

A rule has a *condition* written in Falco's filter language, an *output* message and a *priority*:

\`\`\`yaml
- rule: Shell in a production container
  desc: A shell was started in a container in a production namespace
  condition: >
    spawned_process and container and proc.name in (bash, sh, zsh, ash)
    and k8s.ns.name startswith "prod"
  output: Shell in container (user=%user.name pod=%k8s.pod.name cmd=%proc.cmdline)
  priority: WARNING
\`\`\`

Behaviours with high signal and low noise include:

- a terminal shell spawned in a container;
- reads of **service-account tokens** or cloud credential files by unexpected processes;
- connections to the **metadata service** (169.254.169.254) from pods that should not use it;
- **package managers** running in a container;
- writes under /bin, /usr or /etc;
- outbound connections to unusual destinations, and crypto-mining pool ports;
- the API-side equivalents: exec or attach into pods, privileged pods being created, secrets being listed, new ClusterRoleBindings.

Falco ships default rules for most of these.

Every environment has legitimate exceptions, such as a debugging sidecar or an init container that installs packages. **Tune** with exceptions scoped to the specific image and namespace, never by disabling the rule.

Plan the **response** in advance. Isolate the pod by applying a deny-all network policy to it, preserve evidence (a snapshot of the container's file system, its logs, and if possible its memory), then kill and replace it. Investigate how it was compromised, because a replacement from the same vulnerable image will be compromised again.`,
          resources: [
            {
              title: 'Falco documentation',
              url: 'https://falco.org/docs/',
              type: 'documentation',
              cost: 'free',
              provider: 'Falco (CNCF)',
              note: 'Rules syntax, the default rules, event sources (drivers and plugins), and outputs.',
              primary: true,
            },
            {
              title: 'Falco plugins (including k8saudit)',
              url: 'https://github.com/falcosecurity/plugins',
              type: 'tool',
              cost: 'free',
              provider: 'Falco (CNCF)',
              note: 'The k8saudit plugin reads Kubernetes audit events, so you can detect API-level attacks without a kernel driver.',
            },
          ],
          exercises: [
            {
              slug: 'falco-k8saudit-lab',
              title: 'Detect API-level attacks in kind',
              prompt:
                'Create a kind cluster with an audit policy that sends audit events to a webhook. Run Falco with the k8saudit plugin as that webhook. Then perform, as an attacker would: kubectl exec into a pod; create a pod with privileged: true; list secrets in kube-system; and create a ClusterRoleBinding to cluster-admin for a new service account. Show the Falco alert for each, and write one custom rule for something the default rules miss.',
              kind: 'simulation',
              difficulty: 3,
              hint: 'kind accepts kubeadm configuration patches for the API server\'s audit-policy-file and audit-webhook-config-file flags, with extraMounts for the files. Falco\'s k8saudit rules include alerts for attach and exec, privileged pods and cluster-admin bindings. Check that your audit policy logs at the RequestResponse or Request level for those resources.',
            },
            {
              slug: 'tune-a-noisy-rule',
              title: 'Tune a noisy rule',
              prompt:
                'The rule "Package management process launched" fires 400 times a day. 395 alerts come from an init container named `bootstrap` in the image `registry.example/tools/bootstrap` in the namespace `platform`, and 5 from various application pods. Write an exception that suppresses the expected alerts without hiding the others, and explain why you must not suppress by process name alone.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'Add an exception that matches the image repository and the namespace together (container.image.repository = registry.example/tools/bootstrap and k8s.ns.name = platform, ideally also that it is an init container), leaving the rule active for everything else. Suppressing by process name (apt, apk, pip) would also hide attackers running the same tools in application pods, which are the 5 alerts that matter.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does immutability make detection easier?',
              answerOutline: 'If containers are never changed in place, any new executable, modified file or installed package is abnormal, so drift itself becomes a reliable attack signal.',
            },
            {
              question: 'What are Falco\'s two main event sources, and what does each see?',
              answerOutline:
                'System calls (through a kernel driver or eBPF): process, file and network activity inside containers. The Kubernetes audit log (k8saudit plugin): API actions such as exec, pod creation, secret access and RBAC changes.',
            },
            {
              question: 'Name four high-signal container behaviours.',
              answerOutline:
                'A shell spawned in a container; a read of a service-account token or credentials file; a connection to the metadata service; a package manager running; writes to system binaries; exec or attach into pods through the API.',
            },
          ],
          quiz: [
            {
              question: 'Which event is the strongest signal of compromise in an immutable production container?',
              options: [
                'The application writing to its own log volume',
                'A health-check request',
                'The container being rescheduled to another node',
                'A new executable being written to /usr/local/bin and run',
              ],
              answer: 3,
              explanation: 'In an immutable container nothing should add binaries. The others are normal operations.',
            },
            {
              question: 'How should you suppress expected alerts from one known tool without creating a blind spot?',
              options: [
                'Add an exception scoped to that tool\'s image and namespace',
                'Disable the rule',
                'Lower the rule\'s priority to DEBUG',
                'Exclude the process name everywhere',
              ],
              answer: 0,
              explanation: 'Narrow exceptions keep the rule working everywhere else. Disabling it, or excluding by process name, would also hide attackers who use the same commands.',
            },
          ],
        },
      ],
    },
    {
      slug: 'kubernetes-security',
      title: 'Kubernetes Security',
      description:
        'Securing the most common container platform: its components and attack surface, authentication and RBAC, Pod Security Standards and admission control, and network policies, secrets and multi-tenancy.',
      lessons: [
        {
          slug: 'kubernetes-attack-surface',
          title: 'Kubernetes architecture and attack surface',
          summary:
            'The control plane and node components and what each one exposes, the common entry points into a cluster, and the threat matrix that organises how attackers move from one pod to the whole cluster.',
          estimatedMinutes: 180,
          objectives: [
            'Describe the API server, etcd, scheduler, controller manager, kubelet and container runtime, and what compromise of each means',
            'List the classic exposures: an open API server or dashboard, anonymous kubelet access, an exposed etcd',
            'Trace an attack from a compromised pod to cluster administrator through service-account tokens, RBAC and nodes',
            'Use the Kubernetes threat matrix to organise threats and defences',
          ],
          concepts: [
            'The API server: the front door; authentication, authorisation, admission',
            'etcd: all cluster state, including secrets',
            'kubelet on each node (port 10250); anonymous auth and authorization mode',
            'Service-account tokens mounted into pods',
            'Node compromise: kubelet credentials, other pods\' secrets',
            'Exposed dashboards and management tools',
            'The Microsoft threat matrix for Kubernetes',
          ],
          explanation: `Kubernetes turns a group of machines into one platform, managed through one API, which makes that API the most important thing to protect.

The **control plane** has four parts:

- The **API server** is the front door. Every action by users, controllers and nodes is a request that passes through **authentication** (who are you?), **authorisation** (usually RBAC: may you do this?) and **admission control** (should this object be allowed, or changed?).
- **etcd** stores the entire cluster state, *including every Secret*. Anyone who can read etcd directly, or its backups, has everything.
- The **scheduler** places pods on nodes.
- The **controller manager** runs the control loops.

Each **node** runs the **kubelet**, which takes instructions from the API server and drives the **container runtime**. The kubelet serves its own API on port **10250**. If anonymous authentication is enabled and authorisation is permissive, anyone who can reach that port can run commands in any pod on the node.

The classic **entry points** are:

- An API server or **dashboard** exposed to the internet with weak or no authentication.
- An exposed kubelet API.
- An exposed etcd (port 2379) without client certificates.
- Most often: an **application vulnerability** in one pod.

From that one pod, the attack usually proceeds like this:

1. Read the **service-account token** that Kubernetes mounts into the pod by default, at \`/var/run/secrets/kubernetes.io/serviceaccount/token\`.
2. Use it against the API server. Whatever RBAC grants that service account, the attacker now has. Too often, that is permission to read secrets, create pods or more.
3. If they can **create pods**, they create one that is privileged or mounts the node's file system, and escape to the **node**.
4. A node holds the kubelet's credentials and every secret of every pod scheduled on it, so pivot from there. In the cloud, the node's instance role may also be reachable through the metadata service.

The **Microsoft threat matrix for Kubernetes** organises these techniques by tactic, in the style of ATT&CK: initial access, execution, persistence, privilege escalation, credential access, lateral movement, impact. Use it to check that each technique has a defence: no public endpoints, no automounted tokens where none are needed, least-privilege RBAC, Pod Security admission, network policies, blocked metadata access, and runtime detection. Each of those is a lesson in this module or the previous one.`,
          resources: [
            {
              title: 'Threat Matrix for Kubernetes',
              url: 'https://microsoft.github.io/Threat-Matrix-for-Kubernetes/',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'Kubernetes attack techniques by tactic, each with a description and mitigations.',
              primary: true,
            },
            {
              title: 'Kubernetes security concepts',
              url: 'https://kubernetes.io/docs/concepts/security/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'The overview of cloud-native security, and the security checklist for clusters.',
            },
            {
              title: 'Kubernetes security checklist',
              url: 'https://kubernetes.io/docs/concepts/security/security-checklist/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'A baseline checklist covering authentication, network security, pod security, logs, secrets and images. (The NSA and CISA Kubernetes Hardening Guide is a longer companion.)',
            },
          ],
          exercises: [
            {
              slug: 'pod-to-cluster',
              title: 'From one pod to the cluster',
              prompt:
                'In a kind cluster, deploy a pod whose service account is bound to a Role allowing create on pods in its namespace (and nothing else). From inside it, use the mounted token with curl or kubectl to create a second pod that is privileged and mounts the node\'s / as hostPath, then read a file from the node. Then apply three defences (automountServiceAccountToken: false, Pod Security admission at "restricted", and removing the create permission) and show which one stops which step.',
              kind: 'simulation',
              difficulty: 3,
              hint: 'Inside the pod, the API server is at https://kubernetes.default.svc, and the CA certificate is next to the token. Pod Security admission (restricted) rejects the privileged hostPath pod even though RBAC allows creating pods. Without the token, the API calls fail to authenticate.',
            },
            {
              slug: 'component-compromise',
              title: 'What does each compromise give?',
              prompt: 'Say what an attacker gains in each case.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Read access to etcd\'s backups.', answer: 'All cluster state, including every Secret (base64-encoded, and plain text unless encryption at rest is enabled with a key the attacker does not have).' },
                { prompt: 'Root on one worker node.', answer: 'Every pod on that node, the secrets and tokens mounted into them, the kubelet\'s credentials, and possibly the node\'s cloud instance role.' },
                { prompt: 'A service-account token with permission to create pods in one namespace.', answer: 'Unless admission control prevents it, the ability to run privileged or host-mounting pods, and so the node, plus any secret in that namespace mounted into a pod they create.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Which three stages does every API request pass through?',
              answerOutline: 'Authentication (identifying the caller), authorisation (usually RBAC), and admission control (validating and possibly mutating the object).',
            },
            {
              question: 'Why is "create pods" such a powerful permission?',
              answerOutline:
                'A pod can mount any secret in its namespace and use any service account there. Without Pod Security admission, it can also be privileged or mount the host, which is node compromise.',
            },
            {
              question: 'What is the default path from a compromised pod to the API server?',
              answerOutline: 'The service-account token automatically mounted into the pod, used against the API server with whatever RBAC permissions that service account has.',
            },
          ],
          quiz: [
            {
              question: 'Where does Kubernetes store Secret objects?',
              options: ['In etcd, with the rest of the cluster state', 'Only in memory on each node', 'In the container image', 'In the kubelet\'s configuration file'],
              answer: 0,
              explanation: 'Secrets are API objects stored in etcd, base64-encoded and unencrypted unless encryption at rest is configured. Nodes receive them only for pods scheduled there.',
            },
            {
              question: 'An attacker has code execution in a pod. What do they look for first to reach the Kubernetes API?',
              options: [
                'The node\'s SSH keys',
                'The etcd backup',
                'The cluster\'s TLS certificate',
                'The service-account token mounted into the pod',
              ],
              answer: 3,
              explanation:
                'Tokens are mounted by default, and they authenticate to the API server with the service account\'s RBAC permissions. Setting automountServiceAccountToken to false where it is not needed removes the path.',
            },
          ],
        },
        {
          slug: 'authentication-and-rbac',
          title: 'Authentication and RBAC',
          summary:
            'Who can do what in a cluster: users and service accounts, bound tokens, Roles and ClusterRoles and their bindings, the verbs that amount to privilege escalation, and auditing effective permissions.',
          estimatedMinutes: 210,
          objectives: [
            'Explain how users (certificates, OIDC) and service accounts (bound, projected tokens) authenticate',
            'Write Roles, ClusterRoles, RoleBindings and ClusterRoleBindings, and predict their scope',
            'Recognise the dangerous permissions: secrets, pod creation, escalate, bind, impersonate, nodes/proxy and wildcards',
            'Audit effective permissions with kubectl auth can-i and RBAC analysis tools',
          ],
          concepts: [
            'Users: client certificates, OIDC tokens (no User objects)',
            'Service accounts and bound, projected, expiring tokens',
            'Role (namespaced) vs ClusterRole (cluster-wide or reusable)',
            'RoleBinding referencing a ClusterRole grants it within one namespace only',
            'Dangerous: get or list secrets, create pods, escalate, bind, impersonate, nodes/proxy, "*"',
            'Default ClusterRoles: cluster-admin, admin, edit, view',
            'Auditing: kubectl auth can-i --list, rbac-tool, kubectl-who-can',
          ],
          explanation: `Kubernetes has no user database. **Users** authenticate with something the API server trusts, usually **OIDC** tokens from your identity provider (best, because they are short-lived, centrally managed and support MFA) or **client certificates** (hard to revoke, so avoid them for people). **Service accounts** are the identities of workloads. Since Kubernetes 1.22, pods receive **bound, projected tokens** that expire and are tied to the pod. Since 1.24, long-lived token Secrets are no longer created automatically. Make sure legacy ones are gone.

**RBAC** grants permissions with four objects:

- A **Role** lists rules (API groups, resources, verbs) within one namespace.
- A **ClusterRole** lists rules that can apply cluster-wide or be reused across namespaces.
- A **RoleBinding** grants a Role, *or a ClusterRole*, to subjects **within one namespace**.
- A **ClusterRoleBinding** grants a ClusterRole **across the whole cluster**.

The subtle case is a RoleBinding that references a ClusterRole: it grants that ClusterRole's rules only in the RoleBinding's namespace. That is how the built-in \`admin\`, \`edit\` and \`view\` roles are reused per namespace. RBAC is purely additive: there are no deny rules, so the only way to reduce access is to remove grants.

Some permissions are far more powerful than they look:

- **get, list or watch on secrets** reveals every secret in scope. Note that *list* returns their contents too.
- **create on pods** (or on deployments, jobs and other workload controllers) lets the holder run a pod that mounts any secret or uses any service account in the namespace, and, without admission control, run privileged pods.
- **escalate** and **bind** on roles let a subject grant permissions it does not itself have.
- **impersonate** lets a subject act as another user, group or service account.
- **nodes/proxy** gives access to the kubelet API, and so to commands in pods.
- **Wildcards** (\`*\`) in resources or verbs grant today's and tomorrow's resources.
- **cluster-admin** bound to a service account is a cluster takeover waiting for one vulnerable pod.

**Audit** effective permissions, not just individual objects. \`kubectl auth can-i --list --as=system:serviceaccount:<ns>:<sa>\` shows what a service account can do, and tools such as rbac-tool and kubectl-who-can answer "who can read secrets in kube-system?". Do it regularly, because RBAC accumulates.

\`\`\`interactive
python
{"title": "Who can read secrets?", "caption": "Implement can() with Kubernetes semantics: a RoleBinding grants its role only in its own namespace, even when it references a ClusterRole, and a ClusterRoleBinding grants everywhere. '*' matches any verb or resource. Then who_can() lists the subjects allowed in a namespace. (view-all here is custom; the built-in view role deliberately excludes secrets.)"}
---
roles = {
    "Role/dev/pod-reader": [{"resources": ["pods"], "verbs": ["get", "list", "watch"]}],
    "Role/dev/secret-admin": [{"resources": ["secrets"], "verbs": ["*"]}],
    "ClusterRole/view-all": [{"resources": ["*"], "verbs": ["get", "list"]}],
}
bindings = [
    {"kind": "RoleBinding", "namespace": "dev", "role": "Role/dev/pod-reader", "subjects": ["user:alice"]},
    {"kind": "RoleBinding", "namespace": "dev", "role": "Role/dev/secret-admin", "subjects": ["sa:dev:ci"]},
    {"kind": "RoleBinding", "namespace": "prod", "role": "ClusterRole/view-all", "subjects": ["user:bob"]},
    {"kind": "ClusterRoleBinding", "role": "ClusterRole/view-all", "subjects": ["group:auditors"]},
]

def can(subject, verb, resource, namespace):
    # your code here
    return False

def who_can(verb, resource, namespace):
    subjects = {s for b in bindings for s in b["subjects"]}
    return sorted(s for s in subjects if can(s, verb, resource, namespace))

print(who_can("get", "secrets", "dev"))
# --- tests ---
assert can("user:alice", "get", "pods", "dev") and not can("user:alice", "get", "pods", "prod"), "alice reads pods only in dev"
assert not can("user:alice", "get", "secrets", "dev"), "pod-reader does not include secrets"
assert can("sa:dev:ci", "delete", "secrets", "dev"), "the * verb covers delete"
assert can("user:bob", "get", "secrets", "prod") and not can("user:bob", "get", "secrets", "dev"), "a RoleBinding to a ClusterRole applies only in its namespace"
assert who_can("get", "secrets", "dev") == ["group:auditors", "sa:dev:ci"], "auditors (cluster-wide) and the CI service account can read dev secrets"
assert who_can("list", "secrets", "kube-system") == ["group:auditors"], "only the ClusterRoleBinding reaches kube-system"
\`\`\``,
          resources: [
            {
              title: 'Using RBAC authorization',
              url: 'https://kubernetes.io/docs/reference/access-authn-authz/rbac/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'Roles, bindings, aggregation, default roles, and the rules about escalate and bind.',
              primary: true,
            },
            {
              title: 'Role-based access control good practices',
              url: 'https://kubernetes.io/docs/concepts/security/rbac-good-practices/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'The list of privilege-escalation risks: secrets, workload creation, nodes/proxy, escalate, bind, impersonate and more.',
            },
          ],
          exercises: [
            {
              slug: 'rbac-review',
              title: 'Review RBAC grants',
              prompt: 'Explain the risk of each grant, and propose a narrower one.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A ClusterRoleBinding gives the CI service account `cluster-admin`, "because deployments kept failing".',
                  answer:
                    'Any compromise of CI, or of a pod that can use that service account, owns the cluster. Give CI a Role per target namespace with exactly the resources and verbs its manifests need, and use a separate, more privileged path for cluster-level changes.',
                },
                {
                  prompt: 'A Role in namespace `apps` allows `get` and `list` on `secrets` to a monitoring service account.',
                  answer: 'It can read every secret in the namespace, including other applications\' credentials. Monitoring rarely needs secrets. Remove it, or give it access to one named secret with resourceNames.',
                },
                {
                  prompt: 'A developer group has a ClusterRole with `create` on `pods` and `pods/exec` in all namespaces.',
                  answer:
                    'They can run any pod (and, without admission control, privileged ones) and exec into any pod, including in kube-system. Scope it to their namespaces with RoleBindings, enforce Pod Security admission, and audit exec use.',
                },
              ],
            },
            {
              slug: 'audit-a-cluster',
              title: 'Audit a cluster\'s RBAC',
              prompt:
                'In a kind cluster, install a few common charts (for example an ingress controller, cert-manager and a monitoring stack). Using `kubectl auth can-i --list` for each service account, and an RBAC tool such as rbac-tool, list every subject that can read secrets cluster-wide, create pods, or escalate or bind roles. For each, decide whether the permission is necessary for that component, and write a short report.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Some components legitimately read secrets across namespaces (cert-manager writes certificates as Secrets, and ingress controllers read TLS secrets). The goal is to know and justify each one, and to notice the ones that are broader than their function needs.',
            },
          ],
          selfAssessment: [
            {
              question: 'What scope does a RoleBinding referencing a ClusterRole have?',
              answerOutline: 'Only the RoleBinding\'s own namespace. The ClusterRole is used as a reusable list of rules, not as a cluster-wide grant.',
            },
            {
              question: 'Name five RBAC permissions that amount to privilege escalation.',
              answerOutline:
                'get, list or watch on secrets; create on pods or workload controllers; escalate or bind on roles; impersonate; nodes/proxy; wildcards; cluster-admin.',
            },
            {
              question: 'Why are OIDC tokens preferred to client certificates for human users?',
              answerOutline: 'They are short-lived and issued by a central identity provider with MFA and offboarding. Client certificates are long-lived and Kubernetes cannot revoke them individually.',
            },
          ],
          quiz: [
            {
              question: 'A RoleBinding in namespace `team-a` grants the ClusterRole `admin` to a user. Where can the user act as admin?',
              options: ['Only in namespace team-a', 'In every namespace', 'Nowhere, because RoleBindings cannot reference ClusterRoles', 'Only in kube-system'],
              answer: 0,
              explanation: 'A RoleBinding always grants within its own namespace. That is exactly how the built-in admin, edit and view ClusterRoles are reused per namespace.',
            },
            {
              question: 'Why does `list` on secrets expose their contents?',
              options: [
                'It does not: list returns only names',
                'list only works in kube-system',
                'Secrets are encrypted in list responses',
                'A list request returns the full objects, including their data',
              ],
              answer: 3,
              explanation: 'The list verb returns complete objects. A subject that may list secrets can read all of them, which is why list is as sensitive as get.',
            },
          ],
        },
        {
          slug: 'pod-security-and-admission',
          title: 'Pod Security Standards and admission control',
          summary:
            'Control what pods may do: the security context, the privileged, baseline and restricted Pod Security Standards, Pod Security admission, and policy engines (Kyverno, Gatekeeper, ValidatingAdmissionPolicy) for everything else.',
          estimatedMinutes: 210,
          objectives: [
            'Set a pod\'s and container\'s security context for least privilege',
            'State what the baseline and restricted Pod Security Standards forbid and require',
            'Enforce the standards per namespace with Pod Security admission (enforce, audit, warn)',
            'Write custom admission policies with Kyverno, Gatekeeper or ValidatingAdmissionPolicy',
          ],
          concepts: [
            'securityContext: runAsNonRoot, runAsUser, allowPrivilegeEscalation, capabilities, readOnlyRootFilesystem, seccompProfile',
            'Pod Security Standards: privileged, baseline, restricted',
            'Baseline: no privileged containers, host namespaces, hostPath, host ports or added capabilities',
            'Restricted adds: runAsNonRoot, allowPrivilegeEscalation false, drop ALL capabilities, a RuntimeDefault or Localhost seccomp profile, limited volume types',
            'Pod Security admission labels: enforce, audit, warn',
            'Policy engines: Kyverno, OPA Gatekeeper, ValidatingAdmissionPolicy (CEL)',
            'Validating vs mutating admission',
          ],
          explanation: `RBAC decides *who* may create pods. **Admission control** decides *what* those pods may be. Without it, permission to create a pod in one namespace is permission to take over a node.

Each pod and container has a **security context**, set at the pod level, the container level or both, with container settings taking precedence:

- \`runAsNonRoot: true\` (with a non-zero \`runAsUser\`): refuse to start as root.
- \`allowPrivilegeEscalation: false\`: no gaining privileges through setuid binaries.
- \`capabilities: {drop: [ALL]}\`: no Linux capabilities, adding back only what is truly needed.
- \`readOnlyRootFilesystem: true\`: immutability, as in the runtime lesson.
- \`seccompProfile: {type: RuntimeDefault}\`: the runtime's default system-call filter. Kubernetes does not apply it unless asked.
- \`privileged\`, \`hostNetwork\`, \`hostPID\`, \`hostIPC\` and \`hostPath\` volumes: the escape hatches of the runtime lesson, which should almost never appear.

The **Pod Security Standards** define three levels:

- **Privileged** allows anything, for trusted system components only.
- **Baseline** blocks known privilege escalations: no privileged containers, no host namespaces, no hostPath volumes, no host ports, no added capabilities beyond a safe default set, and no unconfined AppArmor or unsafe sysctls.
- **Restricted** adds current hardening practice: \`runAsNonRoot\`, \`allowPrivilegeEscalation: false\`, all capabilities dropped (only NET_BIND_SERVICE may be added back), a seccomp profile of RuntimeDefault or Localhost, and only safe volume types (configMap, secret, emptyDir, projected, downwardAPI, persistentVolumeClaim, ephemeral and csi).

**Pod Security admission**, built in since Kubernetes 1.25 (replacing the removed PodSecurityPolicy), enforces them per namespace with labels, for example \`pod-security.kubernetes.io/enforce: restricted\`. There are three modes: *enforce* rejects, *audit* records, *warn* tells the user. Roll out by setting *warn* and *audit* first, fixing the workloads they flag, then *enforce*. Label every namespace, and keep exemptions for system namespaces explicit.

Pod Security admission only knows these standards. **Policy engines** handle everything else: images only from your registry and pinned by digest, signatures verified (previous module), required labels, no \`latest\` tags, resource limits present, ingress hosts unique. **Kyverno** writes policies as Kubernetes YAML and can validate, mutate and generate. **OPA Gatekeeper** uses Rego. **ValidatingAdmissionPolicy**, built in since 1.30, uses CEL expressions with no extra component. Policies that *mutate* (adding defaults such as seccomp) are convenient, but validation is what guarantees the rule.

\`\`\`interactive
python
{"title": "Check a pod against the restricted standard", "caption": "Return the sorted set of violations: privileged, host-namespaces, hostpath-volume, allow-privilege-escalation (must be explicitly false), run-as-non-root (container setting overrides the pod's), capabilities (must drop ALL; may add only NET_BIND_SERVICE), and seccomp (RuntimeDefault or Localhost, at the container or pod level)."}
---
good = {"spec": {
    "securityContext": {"runAsNonRoot": True, "seccompProfile": {"type": "RuntimeDefault"}},
    "containers": [{"name": "app", "securityContext": {
        "allowPrivilegeEscalation": False, "capabilities": {"drop": ["ALL"]}}}]}}
bad = {"spec": {"hostNetwork": True,
    "volumes": [{"name": "host", "hostPath": {"path": "/"}}],
    "containers": [{"name": "app", "securityContext": {"privileged": True}}]}}

def violations(pod) -> list:
    found = set()
    # your code here
    return sorted(found)

print(violations(good), violations(bad))
# --- tests ---
import copy
assert violations(good) == [], "the good pod meets the restricted standard"
assert violations(bad) == ["allow-privilege-escalation", "capabilities", "host-namespaces", "hostpath-volume", "privileged", "run-as-non-root", "seccomp"], "the bad pod breaks every rule"
p = copy.deepcopy(good); p["spec"]["containers"][0]["securityContext"]["capabilities"]["add"] = ["SYS_ADMIN"]
assert violations(p) == ["capabilities"], "adding SYS_ADMIN is not allowed"
p = copy.deepcopy(good); p["spec"]["containers"][0]["securityContext"]["runAsNonRoot"] = False
assert violations(p) == ["run-as-non-root"], "the container's runAsNonRoot false overrides the pod's true"
\`\`\``,
          resources: [
            {
              title: 'Pod Security Standards',
              url: 'https://kubernetes.io/docs/concepts/security/pod-security-standards/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'The exact controls of the baseline and restricted levels, field by field.',
              primary: true,
            },
            {
              title: 'Pod Security Admission',
              url: 'https://kubernetes.io/docs/concepts/security/pod-security-admission/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'Namespace labels, modes, versions and exemptions.',
            },
            {
              title: 'Validating Admission Policy',
              url: 'https://kubernetes.io/docs/reference/access-authn-authz/validating-admission-policy/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'Built-in admission policies written in CEL, with parameters and bindings.',
            },
          ],
          exercises: [
            {
              slug: 'roll-out-restricted',
              title: 'Roll out the restricted standard',
              prompt:
                'In a kind cluster, deploy three workloads into a namespace: a well-behaved web app, a pod running as root, and a pod requesting hostPath. Label the namespace with warn and audit at restricted, and record the warnings. Fix the web app\'s manifest until it produces no warnings, then switch the namespace to enforce and show which pods are now rejected on re-creation. Explain why existing pods kept running.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Labels: pod-security.kubernetes.io/warn=restricted and audit=restricted, then enforce=restricted. kubectl prints warnings on apply. Enforcement applies at admission, so running pods are not evicted; the change shows when they are recreated (for example after a rollout restart).',
            },
            {
              slug: 'custom-policies',
              title: 'Write custom admission policies',
              prompt:
                'Write the same two rules three ways (Kyverno, Gatekeeper and ValidatingAdmissionPolicy): (1) images must come from `registry.example.internal` and be pinned by digest; (2) every container must set CPU and memory limits. Test each with one compliant and two non-compliant pods, and compare the three approaches for readability, testability and operational cost.',
              kind: 'coding',
              difficulty: 3,
              hint: 'In CEL, `object.spec.containers.all(c, c.image.startsWith("registry.example.internal/") && c.image.contains("@sha256:"))`. Remember initContainers and ephemeralContainers, or an attacker will use them to slip past the rule.',
            },
          ],
          selfAssessment: [
            {
              question: 'What does the restricted standard require beyond baseline?',
              answerOutline:
                'runAsNonRoot; allowPrivilegeEscalation false; all capabilities dropped (only NET_BIND_SERVICE may be added); a RuntimeDefault or Localhost seccomp profile; and only safe volume types.',
            },
            {
              question: 'How do you roll out Pod Security admission without breaking workloads?',
              answerOutline: 'Start with warn and audit at the target level, fix the flagged workloads, then switch on enforce. Label every namespace and make exemptions explicit.',
            },
            {
              question: 'Why is admission control needed even with good RBAC?',
              answerOutline:
                'RBAC decides who may create pods, but not what those pods do. Anyone allowed to create pods could otherwise create privileged or host-mounting pods and take over the node.',
            },
          ],
          quiz: [
            {
              question: 'A namespace has the label `pod-security.kubernetes.io/enforce: restricted`. Which pod is rejected?',
              options: [
                'A pod with runAsNonRoot true, allowPrivilegeEscalation false, capabilities drop ALL and a RuntimeDefault seccomp profile',
                'A pod using a configMap volume',
                'A pod that does not set allowPrivilegeEscalation',
                'A pod with a secret volume',
              ],
              answer: 2,
              explanation:
                'Restricted requires allowPrivilegeEscalation to be explicitly false. configMap and secret volumes are allowed, and the first pod is exactly what restricted asks for.',
            },
            {
              question: 'Which built-in Kubernetes feature lets you write custom admission rules in CEL without installing anything?',
              options: ['ValidatingAdmissionPolicy', 'PodSecurityPolicy', 'NetworkPolicy', 'ResourceQuota'],
              answer: 0,
              explanation: 'ValidatingAdmissionPolicy runs CEL expressions in the API server. PodSecurityPolicy was removed in 1.25, and the other two are not admission policy mechanisms of this kind.',
            },
          ],
        },
        {
          slug: 'network-policies-secrets-and-multitenancy',
          title: 'Network policies, secrets and multi-tenancy',
          summary:
            'Limit what pods can talk to with default-deny network policies, protect Secrets with encryption at rest and external secret stores, and decide how far namespaces can safely separate teams or customers.',
          estimatedMinutes: 180,
          objectives: [
            'Write default-deny network policies, and then allow exactly the flows an application needs, including DNS and egress',
            'Block pod access to the cloud metadata service',
            'Explain why base64 is not encryption, and enable encryption at rest for Secrets with a KMS provider',
            'Choose between native Secrets and external secret stores',
            'Judge which isolation (namespaces, node pools, separate clusters) each multi-tenancy case needs',
          ],
          concepts: [
            'NetworkPolicy: pod selectors, ingress and egress rules',
            'Default allow-all; default-deny policies; enforcement depends on the CNI plugin',
            'Allowing DNS; egress control; blocking 169.254.169.254',
            'Secrets are base64-encoded, not encrypted',
            'Encryption at rest: EncryptionConfiguration and KMS providers',
            'External Secrets Operator and the Secrets Store CSI driver',
            'Soft multi-tenancy (namespaces) vs hard (separate nodes or clusters)',
          ],
          explanation: `By default, **every pod can talk to every other pod** in the cluster, and to anything outside it. A compromised pod can then scan and attack every service, database and control-plane endpoint. **NetworkPolicy** objects change that, provided your **CNI plugin enforces them**: Calico, Cilium and most managed offerings do. Check yours, because a policy that is not enforced fails silently.

Policies select pods by label and list the allowed ingress and egress. Once *any* policy selects a pod for a direction, everything not explicitly allowed in that direction is denied. The pattern is:

1. A **default-deny** policy per namespace (an empty pod selector, both directions).
2. Explicit allows for each real flow: frontend to API on 8080, API to database on 5432, everything to cluster DNS on port 53.
3. Tightly controlled egress to the outside, including a **block on 169.254.169.254**, so that pods cannot steal the node's cloud credentials from the metadata service. Pods that need cloud access get their own workload identity instead (module 6).

**Secrets** are not secret by default. A Secret's data is **base64-encoded**, which is an encoding, not encryption, and it is stored as such in etcd. Protect them in layers:

- Enable **encryption at rest** in the API server with an EncryptionConfiguration. The best form uses a **KMS provider**, so the data encryption keys are wrapped by a key in your cloud KMS (envelope encryption again) and an etcd backup alone reveals nothing. Managed clusters offer this as an option.
- **Restrict access** with RBAC: get, list and watch on secrets only where necessary (previous lesson).
- Mount secrets as files rather than environment variables, which leak more easily.
- For many organisations, keep the source of truth outside the cluster. The **External Secrets Operator** syncs from a cloud secrets manager into Kubernetes Secrets, and the **Secrets Store CSI driver** mounts them directly from the external store, with access tied to the pod's workload identity.

**Multi-tenancy** asks how far namespaces can separate teams or customers. Namespaces with RBAC, network policies, resource quotas and Pod Security admission give **soft multi-tenancy**, which is reasonable between trusted internal teams. But every tenant still shares the API server, the nodes and the kernel. For **untrusted tenants**, such as customers running their own code, use **hard multi-tenancy**: dedicated node pools with taints and tolerations, sandboxed runtimes, or separate clusters. The cost of a separate cluster is usually far smaller than the cost of one tenant reading another's data.`,
          resources: [
            {
              title: 'Network Policies',
              url: 'https://kubernetes.io/docs/concepts/services-networking/network-policies/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'Selectors, default-deny examples and the behaviour of ingress and egress rules.',
              primary: true,
            },
            {
              title: 'Encrypting confidential data at rest',
              url: 'https://kubernetes.io/docs/tasks/administer-cluster/encrypt-data/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'EncryptionConfiguration, providers (including KMS v2), and how to verify that data in etcd is encrypted.',
            },
            {
              title: 'Good practices for Kubernetes Secrets',
              url: 'https://kubernetes.io/docs/concepts/security/secrets-good-practices/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Kubernetes project',
              note: 'Encryption, least-privilege access, and options for external secret stores.',
            },
          ],
          exercises: [
            {
              slug: 'default-deny-lab',
              title: 'Default deny, then allow',
              prompt:
                'In a kind cluster with a CNI that enforces NetworkPolicy (install Calico, or check that your kind version\'s CNI enforces policies), deploy frontend, api and db pods. First show that frontend can reach db directly. Apply a default-deny policy, then allow only frontend to api:8080, api to db:5432 and all pods to DNS. Show that every intended flow works and every other one fails, including from a new "attacker" pod in the same namespace.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Test each flow with a short-lived pod running `nc -zv` or `curl`. Forgetting DNS egress (UDP and TCP 53 to the kube-dns pods in kube-system) is the most common mistake: name lookups fail before any connection is attempted.',
            },
            {
              slug: 'secret-questions',
              title: 'Is the secret safe?',
              prompt: 'Answer each question about Kubernetes Secrets.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A manifest contains `password: cGFzc3dvcmQxMjM=`. Is the password protected?',
                  answer: 'No. It is base64 for "password123", readable by anyone who sees the manifest. Do not commit Secret manifests. Use a secrets manager with External Secrets, or encrypted manifests (for example Sealed Secrets or SOPS).',
                },
                {
                  prompt: 'Encryption at rest with a local aescbc key in the API server\'s configuration file is enabled. An attacker gets an etcd backup and the control-plane node\'s disk. Can they read Secrets?',
                  answer: 'Yes. The key sits on the same node, so they can decrypt. A KMS provider keeps the key-encryption key in an external KMS that the attacker would also have to compromise.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What happens to a pod\'s traffic once any NetworkPolicy selects it?',
              answerOutline: 'For each direction the policy covers (ingress, egress), only explicitly allowed traffic is permitted and everything else is denied, provided the CNI enforces policies.',
            },
            {
              question: 'Why block 169.254.169.254 from pods?',
              answerOutline:
                'Pods could otherwise query the node\'s metadata service and obtain the node\'s cloud credentials, which are usually far more powerful than the pod needs. Give pods their own workload identity instead.',
            },
            {
              question: 'When are namespaces not enough for multi-tenancy?',
              answerOutline:
                'When tenants are untrusted or run arbitrary code. They still share nodes, the kernel and the API server, so use dedicated nodes, sandboxed runtimes or separate clusters.',
            },
          ],
          quiz: [
            {
              question: 'You apply a NetworkPolicy, but traffic it should block still flows. What is the most likely cause?',
              options: [
                'The policy needs a restart',
                'The cluster\'s CNI plugin does not enforce NetworkPolicy',
                'NetworkPolicies only work in kube-system',
                'Policies only apply to new pods after a day',
              ],
              answer: 1,
              explanation: 'NetworkPolicy is an API that the network plugin must implement. Without an enforcing CNI, policies are accepted by the API server and silently ignored.',
            },
            {
              question: 'What does Kubernetes do to Secret data by default before storing it in etcd?',
              options: [
                'Encrypts it with AES-256',
                'Hashes it',
                'Nothing beyond base64 encoding in the API representation, so it is effectively plain text in etcd',
                'Splits it across nodes',
              ],
              answer: 2,
              explanation: 'Base64 is a reversible encoding. Encryption at rest must be configured explicitly, preferably with a KMS provider.',
            },
          ],
        },
      ],
    },
    {
      slug: 'platforms-and-assurance',
      title: 'Managed Platforms, Other Clouds and Assurance',
      description:
        'Bring it together: managed Kubernetes and workload identity, the Azure and Google Cloud equivalents of everything in the course, benchmarks and continuous compliance, and attack-path analysis across a whole cloud-native environment.',
      lessons: [
        {
          slug: 'managed-kubernetes',
          title: 'Managed Kubernetes: EKS, AKS and GKE',
          summary:
            'What the provider secures in managed Kubernetes and what you still own: API endpoint exposure, cluster access mapping, node roles and metadata access, workload identity for pods, upgrades and audit logs.',
          estimatedMinutes: 180,
          objectives: [
            'Divide responsibility for a managed cluster between provider and customer',
            'Restrict the cluster\'s API endpoint, and map cloud identities to cluster permissions safely',
            'Prevent pods from using the node\'s cloud role, and give them their own workload identity',
            'Keep clusters and nodes upgraded, and send control-plane audit logs to your logging',
          ],
          concepts: [
            'Managed control plane; customer-managed nodes, add-ons and workloads',
            'Public vs private API endpoints; authorised networks',
            'EKS access entries (formerly aws-auth); AKS with Entra ID; GKE with Google identities',
            'Node roles and the metadata service; IMDSv2 hop limit 1 on nodes',
            'Workload identity: EKS Pod Identity and IRSA, AKS workload identity, GKE Workload Identity Federation',
            'Version support windows and upgrade cadence',
            'Control-plane audit logs to the provider\'s logging',
          ],
          explanation: `With managed Kubernetes (Amazon EKS, Azure AKS, Google GKE), the provider runs the control plane: the API server, etcd and the controllers, including their availability, patching and backups. You still own almost everything that attackers use: who can reach the API, who has which permissions, what runs on the nodes, what identities pods have, and whether anyone is watching.

**The API endpoint.** Managed clusters often start with a **public** endpoint, protected only by authentication. Restrict it to **authorised networks** (your offices, VPN and CI), or make it **private**, reachable only from your network. An internet-reachable API server is an invitation to credential attacks and to exploits of any future API-server vulnerability.

**Cluster access.** Cloud identities must be mapped to Kubernetes permissions:

- On EKS, **access entries** now replace the older, error-prone \`aws-auth\` ConfigMap, and the identity that created the cluster should not keep hidden permanent admin rights.
- AKS integrates with **Entra ID**, so cluster roles can be granted to Entra groups.
- GKE uses Google identities together with Kubernetes RBAC.

In every case, apply the RBAC lessons of module 5: groups rather than individuals, no cluster-admin for daily work, and regular review.

**Nodes and their roles.** Worker nodes are cloud instances with an instance role that lets them join the cluster and pull images. By default, a pod that reaches the metadata service can use that role. Set **IMDSv2 with a hop limit of 1** on nodes, so that pods on the pod network cannot get a token, and block 169.254.169.254 with network policy as a second layer. Pods that need cloud access get their **own identity**:

- **EKS Pod Identity** or **IRSA** (IAM roles for service accounts) map a Kubernetes service account to an IAM role, through an OIDC token projected into the pod.
- **AKS workload identity** federates service accounts to Entra managed identities.
- **GKE Workload Identity Federation** maps service accounts to Google service accounts or principals.

Each pod then gets exactly its own role's permissions, which are auditable per workload.

**Upgrades and logs.** Providers support each Kubernetes minor version for a limited window, often around 14 months of standard support, followed by costly or unsupported extended periods. Plan regular upgrades of the control plane, the node images and add-ons, and test them in staging. Turn on **control-plane audit logging** to the provider's log service and forward it to your detection pipeline, because every attack through the API appears there first.

The provider's own guides, especially the EKS Best Practices guide, go further on each point and are worth reading in full.`,
          resources: [
            {
              title: 'Amazon EKS best practices: security',
              url: 'https://docs.aws.amazon.com/eks/latest/best-practices/security.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'Identity and access, pod security, multi-tenancy, detection, network security, data encryption and infrastructure security for EKS.',
              primary: true,
            },
            {
              title: 'kind: Kubernetes in Docker',
              url: 'https://kind.sigs.k8s.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Kubernetes SIGs',
              note: 'The free local cluster used throughout this course, including the final project.',
            },
          ],
          exercises: [
            {
              slug: 'managed-cluster-review',
              title: 'Review a managed cluster\'s configuration',
              prompt: 'Each configuration has a problem. Explain the risk, and give the fix.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'An EKS cluster has a public API endpoint open to 0.0.0.0/0.',
                  answer: 'Anyone can attempt authentication and exploit any API-server flaw. Restrict public access CIDRs to known networks, or use a private endpoint only.',
                },
                {
                  prompt: 'Nodes use IMDSv2 but with a hop limit of 2, and pods use the node role to read from S3.',
                  answer:
                    'Every pod on the node can obtain the node role\'s credentials, including compromised ones. Set the hop limit to 1, and give the pods that need S3 their own role through EKS Pod Identity or IRSA.',
                },
                {
                  prompt: 'Control-plane audit logging is disabled to save money.',
                  answer: 'API-level attacks (exec, secret reads, RBAC changes) leave no record. Enable at least the audit log, and forward it to detection.',
                },
              ],
            },
            {
              slug: 'workload-identity-design',
              title: 'Design workload identity for an application',
              prompt:
                'An application on EKS has three services: one reads from an S3 bucket, one writes to an SQS queue, and one calls no cloud APIs. Design their identities: service accounts, IAM roles with trust policies (Pod Identity or IRSA), permission policies, and the node configuration. Show how a compromise of each service is contained.',
              kind: 'writing',
              difficulty: 2,
              hint: 'One service account and one role per service; the third gets no role and automountServiceAccountToken: false. For IRSA, trust the cluster\'s OIDC provider with conditions on `sub` (system:serviceaccount:<ns>:<sa>) and `aud` (sts.amazonaws.com). Nodes get hop limit 1, plus a network policy blocking 169.254.169.254.',
            },
          ],
          selfAssessment: [
            {
              question: 'What does the provider secure in managed Kubernetes, and what remains yours?',
              answerOutline:
                'The provider runs and patches the control plane (API server, etcd, controllers). You own endpoint exposure, identity mapping and RBAC, nodes and their roles, workloads, admission and network policies, upgrades and logging.',
            },
            {
              question: 'Why give pods their own cloud identity instead of using the node\'s role?',
              answerOutline: 'Each pod gets only its own permissions, compromises are contained, and access is auditable per workload. With the node role, every pod on the node has the union of all their needs.',
            },
            {
              question: 'How do you stop pods using the node\'s metadata credentials?',
              answerOutline: 'Require IMDSv2 with a hop limit of 1 on nodes, and block 169.254.169.254 with network policies, then give pods workload identity.',
            },
          ],
          quiz: [
            {
              question: 'On EKS, how should a pod that needs to read one S3 bucket get its credentials?',
              options: [
                'Through EKS Pod Identity or IRSA, mapping its service account to a role that can read only that bucket',
                'From the node\'s instance role',
                'From an access key stored in a Secret',
                'From an access key baked into the image',
              ],
              answer: 0,
              explanation: 'Workload identity gives short-lived, pod-scoped credentials with no stored keys. The node role is shared by every pod on the node, and keys in Secrets or images are long-lived and leak.',
            },
            {
              question: 'Which part of a managed cluster does the provider not secure for you?',
              options: ['etcd\'s availability', 'Patching the API server', 'Running the controller manager', 'The RBAC permissions granted to your users and service accounts'],
              answer: 3,
              explanation: 'The provider runs the control plane components. What permissions you grant inside the cluster is always yours to configure.',
            },
          ],
        },
        {
          slug: 'azure-and-google-cloud',
          title: 'Azure and Google Cloud equivalents',
          summary:
            'Transfer everything to the other two major clouds: Entra ID and Azure RBAC, managed identities and Azure Policy; Google Cloud IAM, service accounts and their keys, the actAs permission, and organisation policy constraints.',
          estimatedMinutes: 180,
          objectives: [
            'Map the course\'s AWS concepts to their Azure and Google Cloud equivalents',
            'Distinguish Microsoft Entra ID roles from Azure RBAC roles, and assign Azure RBAC at the right scope',
            'Explain Google Cloud IAM roles, service accounts, why service account keys are risky, and the actAs permission',
            'Use Azure Policy and Google Cloud organisation policies as guardrails',
          ],
          concepts: [
            'Azure: tenant, management groups, subscriptions, resource groups',
            'Entra ID roles (directory) vs Azure RBAC roles (resources); scope inheritance',
            'Managed identities; Key Vault; network security groups',
            'Azure Policy (deny, audit, modify)',
            'Google Cloud: organisation, folders, projects; basic, predefined and custom roles',
            'Service accounts, keys and impersonation; iam.serviceAccounts.actAs (like PassRole)',
            'Organisation policy constraints; VPC firewall rules; Cloud KMS',
          ],
          explanation: `The concepts in this course carry over between clouds. The names, and a few important details, change.

| Concept | AWS | Azure | Google Cloud |
|---|---|---|---|
| Isolation unit | Account | Subscription | Project |
| Hierarchy | Organisation, OUs | Tenant, management groups | Organisation, folders |
| Guardrails | SCPs and RCPs | Azure Policy | Organisation policies |
| Workload identity | Roles, instance profiles | Managed identities | Service accounts attached to resources |
| Network filtering | Security groups, NACLs | Network security groups | VPC firewall rules and policies |
| Keys and secrets | KMS, Secrets Manager | Key Vault | Cloud KMS, Secret Manager |
| Audit log | CloudTrail | Activity log, Entra logs | Cloud Audit Logs |

**Azure** has two permission systems that are often confused. **Entra ID roles** (Global Administrator, User Administrator and so on) control the *directory*: users, groups, applications. **Azure RBAC roles** (Owner, Contributor, Reader and many specific ones) control *resources*. They are assigned at a **scope** (management group, subscription, resource group or resource) and inherited downwards. An Owner assignment at a management group therefore covers every subscription beneath it. Assign at the narrowest scope that works, and use Privileged Identity Management for just-in-time elevation. Workloads use **managed identities** rather than secrets. **Azure Policy** can *deny* non-compliant resources, *audit* them, or *modify* them to add settings, and is assigned at the same scopes.

**Google Cloud** grants **roles** (collections of permissions) to principals on resources in the hierarchy, and they are also inherited. Avoid the **basic roles** (Owner, Editor, Viewer), which are broad. Use **predefined** or **custom** roles. Workloads run as **service accounts**. Two details matter most:

- **Service account keys** are long-lived credentials, exactly the problem module 2 warned about. Google recommends avoiding them, and the organisation policy constraint \`iam.disableServiceAccountKeyCreation\` can forbid them.
- The permission **iam.serviceAccounts.actAs** lets a principal attach a service account to a resource it creates, such as a VM or a function, so it is Google Cloud's equivalent of **iam:PassRole**, with the same escalation risks. **Impersonation** permissions (\`iam.serviceAccounts.getAccessToken\` and the Token Creator role) let one principal mint tokens for another, so treat them as highly privileged.

**Organisation policies** enforce constraints across the hierarchy, such as no external IPs, no public buckets, restricted regions and no service account keys.

The attacks transfer too: public storage, over-privileged identities, leaked keys, metadata-service credential theft (each cloud's metadata service has its own protection header requirement), and privilege escalation through role-passing permissions. When you work in a new cloud, find the equivalent of each control in this course before anything else.`,
          resources: [
            {
              title: 'What is Azure role-based access control (Azure RBAC)?',
              url: 'https://learn.microsoft.com/en-us/azure/role-based-access-control/overview',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'Role assignments, scopes and inheritance, and the difference from Entra ID roles.',
              primary: true,
            },
            {
              title: 'IAM overview (Google Cloud)',
              url: 'https://cloud.google.com/iam/docs/overview',
              type: 'documentation',
              cost: 'free',
              provider: 'Google Cloud',
              note: 'Principals, roles, policies and the resource hierarchy.',
            },
            {
              title: 'Best practices for using service accounts securely',
              url: 'https://cloud.google.com/iam/docs/best-practices-service-accounts',
              type: 'documentation',
              cost: 'free',
              provider: 'Google Cloud',
              note: 'Avoiding keys, limiting impersonation and actAs, and one service account per workload.',
            },
          ],
          exercises: [
            {
              slug: 'translate-controls',
              title: 'Translate the controls',
              prompt:
                'Take the guardrails you designed in module 1 (the organisation and SCPs) and the workload-identity design from the managed Kubernetes lesson, and write their equivalents for Azure and for Google Cloud. Name the exact service or feature for each control (for example, the Azure Policy definition or Google organisation policy constraint), and note anything that has no direct equivalent.',
              kind: 'writing',
              difficulty: 2,
              hint: 'For example: "deny disabling audit logs" becomes an Azure Policy with a deny effect on diagnostic settings, and Google Cloud audit logs whose Admin Activity logs cannot be disabled. "Deny public storage" becomes the policy disallowing public blob access, and the constraint storage.publicAccessPrevention.',
            },
            {
              slug: 'cross-cloud-escalation',
              title: 'Escalation in Google Cloud',
              prompt:
                'A Google Cloud principal has roles that include `iam.serviceAccounts.actAs` on all service accounts in a project and `compute.instances.create`. A service account in the project has the Owner role. Explain how the principal can escalate, which AWS path this mirrors, and how to prevent it.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'It creates a VM that runs as the Owner service account (actAs allows attaching it), then fetches that service account\'s token from the VM\'s metadata server, gaining Owner. This mirrors iam:PassRole with ec2:RunInstances in AWS. Prevent it by granting actAs only on specific, low-privilege service accounts, never giving service accounts basic Owner or Editor roles, and alerting on service-account attachment by unusual principals.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between Entra ID roles and Azure RBAC roles?',
              answerOutline:
                'Entra ID roles govern the directory (users, groups, applications, tenant settings). Azure RBAC roles govern Azure resources, assigned at scopes from management groups down to single resources and inherited.',
            },
            {
              question: 'Why is iam.serviceAccounts.actAs dangerous?',
              answerOutline:
                'It lets a principal attach a service account to resources it creates, and so act with that service account\'s permissions. It is the Google Cloud equivalent of iam:PassRole.',
            },
            {
              question: 'Name the guardrail mechanism in each of the three clouds.',
              answerOutline: 'AWS: service control policies (and resource control policies). Azure: Azure Policy. Google Cloud: organisation policies (constraints).',
            },
          ],
          quiz: [
            {
              question: 'An Azure user is granted Owner at a management group. What can they manage?',
              options: [
                'Only the management group object itself',
                'Only their own resources',
                'Everything in every subscription and resource group under that management group, through inheritance',
                'Only Entra ID users',
              ],
              answer: 2,
              explanation:
                'Azure RBAC assignments are inherited down the hierarchy. Owner at a management group is Owner of everything beneath it, which is why assignments should be made at the narrowest scope.',
            },
            {
              question: 'Which Google Cloud practice best matches the course\'s advice on long-lived credentials?',
              options: [
                'Download a key for each service account',
                'Grant the basic Editor role to service accounts',
                'Share one service account between all workloads',
                'Avoid service account keys, and forbid their creation with an organisation policy',
              ],
              answer: 3,
              explanation:
                'Service account keys are long-lived secrets that leak. Attached service accounts and workload identity federation provide credentials without keys, and the constraint iam.disableServiceAccountKeyCreation enforces that.',
            },
          ],
        },
        {
          slug: 'benchmarks-and-continuous-compliance',
          title: 'Benchmarks and continuous compliance',
          summary:
            'Measure security against shared standards: the CIS benchmarks for clouds and Kubernetes, kube-bench and Prowler, mapping technical checks to frameworks, collecting evidence automatically, and managing exceptions honestly.',
          estimatedMinutes: 150,
          objectives: [
            'Use the CIS benchmarks for a cloud provider and for Kubernetes as a baseline, and know their limits',
            'Run kube-bench against a cluster and Prowler against an account, and interpret the results',
            'Map technical checks to compliance frameworks, and produce evidence automatically',
            'Run an exception process that records risk, ownership and expiry',
          ],
          concepts: [
            'CIS Benchmarks: AWS, Azure, Google Cloud Foundations; Kubernetes; Docker',
            'kube-bench (control plane and nodes)',
            'Prowler compliance outputs',
            'Frameworks: SOC 2, ISO 27001, PCI DSS (control objectives vs technical checks)',
            'Continuous compliance vs point-in-time audits',
            'Automated evidence collection',
            'Exceptions: risk acceptance with an owner, compensating controls and an expiry date',
          ],
          explanation: `Security teams need a way to say "our configuration is good" that others accept. **Benchmarks** provide it.

The **CIS Benchmarks** are consensus hardening guides with specific, checkable recommendations:

- **CIS Foundations Benchmarks** for AWS, Azure and Google Cloud: identity, logging, monitoring, networking, storage.
- The **CIS Kubernetes Benchmark**: API server, etcd, kubelet and policy settings.
- Benchmarks for Docker and the operating systems.

They are free to download, and automated by scanners. **kube-bench** checks a cluster's control plane and nodes against the CIS Kubernetes Benchmark. On managed clusters it checks the node-level items, since the provider controls the rest. **Prowler** checks cloud accounts and maps results to CIS and many other frameworks.

Know their **limits**. A benchmark is a baseline, not a security programme. It cannot know which of your buckets holds customer data, whether a role's permissions are excessive *for its job*, or which application has an exploitable bug. A clean benchmark report with an over-privileged CI role is still one compromise away from disaster. Use benchmarks to remove known-bad configurations at scale, and the rest of this course for everything they cannot see.

**Compliance frameworks**, such as SOC 2, ISO 27001 and PCI DSS, define *control objectives* ("access is restricted to authorised users", "changes are reviewed", "data is encrypted"). They rarely say how to meet them technically. In cloud environments, most objectives map to checks you can automate: MFA enforced, logging enabled and immutable, encryption on, changes made only through reviewed pipelines. That allows **continuous compliance**: rather than gathering screenshots once a year, scanners and policy engines run constantly, results are stored, and auditors are given **automated evidence**, such as reports of each check over the audit period, pipeline logs showing reviews, and configuration history. The governance course covers frameworks in depth. Here the point is to make the technical evidence a by-product of the controls.

Every real environment has **exceptions**: a legacy system that cannot use IMDSv2 yet, a vendor that requires a public bucket. Handle them honestly. Record the exception, the risk, the **owner**, any **compensating controls** (tighter monitoring, network restrictions) and an **expiry date**, and make the scanners aware of it, so that it shows as "accepted until March" rather than as noise. Exceptions without expiry dates become permanent risks nobody remembers accepting.`,
          resources: [
            {
              title: 'CIS Benchmarks',
              url: 'https://www.cisecurity.org/cis-benchmarks',
              type: 'documentation',
              cost: 'free',
              provider: 'Center for Internet Security',
              note: 'Free PDF downloads (after registration) of the cloud Foundations, Kubernetes and Docker benchmarks.',
              primary: true,
            },
            {
              title: 'kube-bench',
              url: 'https://github.com/aquasecurity/kube-bench',
              type: 'tool',
              cost: 'free',
              provider: 'Aqua Security',
              note: 'Runs the CIS Kubernetes Benchmark checks as a job in the cluster, with versions for managed providers.',
            },
          ],
          exercises: [
            {
              slug: 'kube-bench-lab',
              title: 'Benchmark a kind cluster',
              prompt:
                'Run kube-bench as a job in a kind cluster, and record the failures. Fix at least five (for example audit logging, kubelet anonymous authentication and authorisation mode, profiling disabled, and encryption at rest), using kind\'s configuration patches. Re-run and explain which remaining failures do not apply to a local development cluster, and why.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'kind accepts kubeadmConfigPatches for the API server\'s and kubelet\'s flags. Some checks concern file ownership on control-plane nodes, which in kind are containers. Note those as not applicable to the environment, rather than "fixing" them.',
            },
            {
              slug: 'exception-register',
              title: 'Write an exception register',
              prompt:
                'Create an exception register template, and fill it in for three realistic exceptions: a legacy instance that cannot use IMDSv2 for two months, a public bucket for a static marketing website, and a vendor integration that requires a long-lived access key. For each, record the risk, owner, compensating controls, expiry and review date, and how scanners will be told about it.',
              kind: 'writing',
              difficulty: 1,
              hint: 'Compensating controls might be a WAF and no instance role for the legacy instance; Block Public Access exceptions limited to one bucket, with CloudFront in front, for the marketing site; and key rotation, an IP condition and alerts on use for the vendor key. Scanners such as Prowler support allow-lists or mutelists with justification.',
            },
          ],
          selfAssessment: [
            {
              question: 'What can a CIS benchmark not tell you about your security?',
              answerOutline:
                'Whether permissions are excessive for each identity\'s job, where sensitive data is, whether applications are vulnerable, and how controls combine into attack paths. It checks configuration against a generic baseline.',
            },
            {
              question: 'What is continuous compliance?',
              answerOutline: 'Controls are checked automatically and constantly, results are stored, and evidence for auditors is generated from that record, rather than collected manually at audit time.',
            },
            {
              question: 'What must every exception record?',
              answerOutline: 'The risk, a named owner, compensating controls, an expiry date and a review date, plus how scanners are configured to recognise it.',
            },
          ],
          quiz: [
            {
              question: 'An account passes every CIS Foundations check, but a CI role has AdministratorAccess. What does this show?',
              options: [
                'The account is secure',
                'Benchmarks check generic configuration and cannot judge whether a role\'s permissions fit its job, so other analysis is needed',
                'The benchmark is out of date',
                'CI roles are exempt from benchmarks',
              ],
              answer: 1,
              explanation:
                'Benchmarks catch known-bad settings such as root keys, missing MFA and disabled logging. Least privilege for each identity needs the IAM analysis from module 2.',
            },
            {
              question: 'Which exception record is acceptable?',
              options: [
                '"Public bucket needed by marketing."',
                '"Ignore all S3 findings in this account."',
                '"Legacy server can\'t use IMDSv2, permanent."',
                '"Public bucket for the static site; owner J. Rivera; CloudFront only, no sensitive data, Block Public Access exception for this bucket only; expires 2027-01-31; reviewed quarterly."',
              ],
              answer: 3,
              explanation: 'A good exception names the scope, owner, compensating controls, expiry and review. The others are open-ended, unowned or far too broad.',
            },
          ],
        },
        {
          slug: 'attack-paths',
          title: 'Attack paths across cloud and cluster',
          summary:
            'Think like an attacker about the whole environment: chain small weaknesses into paths from the internet to your crown jewels, map them to ATT&CK\'s cloud and container techniques, and find the cheapest controls that break the most paths.',
          estimatedMinutes: 180,
          objectives: [
            'Model an environment as a graph of footholds, identities and data, with edges for each technique',
            'Find the shortest and most likely paths from an entry point to a critical asset',
            'Map path steps to ATT&CK\'s cloud and container techniques',
            'Choose controls by how many paths they break (choke points), and verify them by testing',
          ],
          concepts: [
            'Attack graphs: nodes (footholds, identities, data) and edges (techniques)',
            'Crown jewels and entry points',
            'Toxic combinations: exposure plus vulnerability plus privilege',
            'Choke points: controls that cut many paths',
            'ATT&CK cloud (IaaS, SaaS, identity) and containers matrices',
            'Purple-team exercises in owned environments',
            'Architecture review with attack paths',
          ],
          explanation: `Real breaches are rarely one dramatic flaw. They are **chains** of individually modest weaknesses. A web app with a deserialisation bug; a pod whose mounted token can create pods; a node whose metadata hop limit is 2; a node role that can read every bucket. Each finding alone might be rated "medium". Together they are a path from the internet to your customer data.

Model your environment as an **attack graph**:

- **Nodes** are footholds an attacker can hold: the internet, a pod, a node, a service-account token, a cloud role, a CI runner, a developer laptop, a bucket of data.
- **Edges** are techniques that move from one to another: exploiting a vulnerability, reading a mounted token, creating a privileged pod, querying the metadata service, assuming a role, passing a role to a function.

Mark your **crown jewels** (customer data, production databases, signing keys, the management account) and your **entry points** (internet-facing services, leaked credentials, phishing of developers, compromised dependencies). Then ask graph questions: what is the *shortest* path from each entry point to each crown jewel, and which edges appear on the *most* paths?

That last question finds **choke points**, the controls with the best return. Requiring IMDSv2 with a hop limit of 1, removing pod-creation rights from application service accounts, and enforcing Pod Security admission each cut dozens of paths at once. Fixing the one medium-severity CVE in an isolated batch job may cut none. Prioritise by paths broken, not by individual severity.

Commercial cloud security platforms now compute such graphs automatically, but the reasoning is what matters, and you can do it for a design on a whiteboard. Map each edge to **MITRE ATT&CK**'s cloud and containers matrices: Valid Accounts, Unsecured Credentials (including the cloud instance metadata API), Container Administration Command, Escape to Host, Account Manipulation, Data from Cloud Storage. That gives shared language with detection engineers, and a checklist of where detections are needed.

Finally, **test** the paths in environments you own. A purple-team exercise walks each path step by step with defenders watching: did the control stop it, did the detection fire, how fast did response begin? The final project of this course does exactly that against a platform you build.

\`\`\`interactive
python
{"title": "Find the shortest attack path", "caption": "Each edge is (from, to, technique). Implement shortest_path with breadth-first search, returning the list of nodes from start to goal, or None. Then remove edges, as a defender fixing a choke point would, and watch the path change."}
---
from collections import deque

edges = [
    ("internet", "pod:web", "exploit RCE in the web app"),
    ("pod:web", "sa:web-token", "read the mounted service-account token"),
    ("sa:web-token", "pods:create", "RBAC allows creating pods"),
    ("pods:create", "node:worker-1", "privileged pod with hostPath /"),
    ("node:worker-1", "role:node", "query the metadata service from the node"),
    ("pod:web", "role:node", "metadata service reachable from pods (hop limit 2)"),
    ("role:node", "data:customer-bucket", "node role has s3:GetObject on *"),
]

def shortest_path(edges, start, goal):
    # your code here
    return None

print(shortest_path(edges, "internet", "data:customer-bucket"))
# --- tests ---
assert shortest_path(edges, "internet", "data:customer-bucket") == ["internet", "pod:web", "role:node", "data:customer-bucket"], "the hop-limit shortcut gives a 3-step path"
fixed = [e for e in edges if e[:2] != ("pod:web", "role:node")]
assert shortest_path(fixed, "internet", "data:customer-bucket") == ["internet", "pod:web", "sa:web-token", "pods:create", "node:worker-1", "role:node", "data:customer-bucket"], "with hop limit 1, the attacker needs the longer path through the node"
fixed2 = [e for e in fixed if e[:2] != ("sa:web-token", "pods:create")]
assert shortest_path(fixed2, "internet", "data:customer-bucket") is None, "removing pod creation rights breaks the last path"
\`\`\``,
          resources: [
            {
              title: 'MITRE ATT&CK: Cloud matrix',
              url: 'https://attack.mitre.org/matrices/enterprise/cloud/',
              type: 'documentation',
              cost: 'free',
              provider: 'MITRE',
              note: 'Techniques for IaaS, SaaS, Office Suite and identity providers, with detections and mitigations.',
              primary: true,
            },
            {
              title: 'MITRE ATT&CK: Containers matrix',
              url: 'https://attack.mitre.org/matrices/enterprise/containers/',
              type: 'documentation',
              cost: 'free',
              provider: 'MITRE',
              note: 'Container and orchestration techniques: deploying containers, escaping to the host, container administration commands and more.',
            },
          ],
          exercises: [
            {
              slug: 'graph-your-design',
              title: 'Graph your own design',
              prompt:
                'Draw the attack graph for the platform you are building in the final project (or the capstone design): at least 15 nodes and 25 edges, labelled with techniques and ATT&CK IDs. Identify the three shortest paths to your crown jewels and the three choke points that cut the most paths. Then encode the graph and verify your answer with the shortest_path function, extended to count how many simple paths each edge appears on.',
              kind: 'writing',
              difficulty: 3,
              hint: 'Include non-obvious entry points: a compromised dependency in an image, a CI runner, a developer\'s kubeconfig, and a leaked cloud key. Count paths with a depth-first search that enumerates simple paths up to a length limit, then tally each edge.',
            },
            {
              slug: 'choke-point-choice',
              title: 'Choose the choke point',
              prompt:
                'You can make only one change this week. Option A fixes a high-severity CVE in an internal batch job with no network exposure and no cloud role. Option B sets IMDSv2 with hop limit 1 on all cluster nodes, which appear on 14 of the 18 paths to customer data in your attack graph. Which do you choose, and how do you justify it to someone who prioritises by CVE severity?',
              kind: 'problem',
              difficulty: 1,
              answer:
                'Option B. It breaks most of the paths to the crown jewels, while the CVE in A is not reachable on any path. Severity scores describe a flaw in isolation, whereas risk depends on exposure and what the flaw leads to. Schedule A next, since it may matter if the batch job\'s exposure changes.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why analyse attack paths instead of individual findings?',
              answerOutline:
                'Breaches chain modest weaknesses. Paths show which combinations reach critical assets, and which controls (choke points) cut the most paths, which a ranking of individual findings cannot.',
            },
            {
              question: 'What is a toxic combination? Give an example.',
              answerOutline:
                'Several weaknesses that together create a path to serious harm: an internet-exposed, vulnerable workload with a powerful role, or a pod that can create pods in a namespace without Pod Security admission.',
            },
            {
              question: 'How do you verify that a control breaks a path?',
              answerOutline: 'Test it in an environment you own: walk the path step by step (a purple-team exercise), confirm the step now fails and that detection fires, and record the result.',
            },
          ],
          quiz: [
            {
              question: 'Which change is most likely to be a choke point in a cloud-native environment?',
              options: [
                'Removing pods\' access to the node\'s cloud credentials (IMDSv2 hop limit 1 plus a network policy)',
                'Renaming the production namespace',
                'Patching a vulnerability in an offline batch job',
                'Adding a tag to every resource',
              ],
              answer: 0,
              explanation:
                'Pod-to-node-credential edges sit on many paths from a compromised pod to cloud data. The other changes break few or no paths.',
            },
            {
              question: 'An attack graph shows the shortest path from the internet to customer data is 3 steps. What does that tell you?',
              options: [
                'The environment is secure',
                'An attacker needs three separate zero-day vulnerabilities',
                'Only internal users can reach the data',
                'Three weaknesses chained together lead from an entry point to the data, so breaking any one of them lengthens or removes that path',
              ],
              answer: 3,
              explanation: 'Each step is an existing weakness or permission, not necessarily a zero-day. Short paths are the priority, and removing any edge on them forces a longer path or none.',
            },
          ],
        },
      ],
    },
  ],
  capstone: {
    slug: 'capstone-secure-platform',
    title: 'Capstone: design, build and attack a secure cloud-native platform',
    description:
      'Design a small multi-account, Kubernetes-based platform for a three-service application, build it locally (kind and LocalStack) from code, enforce its guardrails automatically, then attack your own build along the paths taught in the course and show which controls stopped each step.',
    deliverables: [
      'An architecture document: accounts, networks, identities, keys, clusters and the trust relationships between them',
      'Infrastructure as code for the cloud side and manifests for the cluster, passing your own policy checks in CI',
      'Least-privilege IAM policies and Kubernetes RBAC, with an analysis showing no escalation paths',
      'Hardened, scanned, signed images and admission policies that reject anything that is not',
      'An attack-path exercise: at least five attack steps attempted against your own build, each with the control that stopped or detected it',
    ],
    estimatedHours: 35,
    stretchGoals: [
      'Deploy the same design to a real cloud account with free-tier resources, and compare its findings with the local build',
      'Add runtime detection with Falco and show alerts for each simulated attack step',
    ],
  },
  masteryChecklist: [
    'I can explain the shared responsibility model for any cloud service and say which security controls are mine',
    'I can design an organisation with accounts, guardrails and central logging that limits the blast radius of any compromise',
    'I can read and write IAM policies, evaluate any request against identity, resource, boundary and organisation policies, and find privilege-escalation paths',
    'I can replace long-lived keys with roles, federation and workload identity, and protect instance metadata',
    'I can secure data with KMS, bucket policies and a secrets manager, and find leaked secrets',
    'I can build minimal, non-root, scanned container images, and explain how containers are isolated and how they escape',
    'I can secure a Kubernetes cluster with RBAC, Pod Security Standards, admission policies, network policies and encrypted secrets',
    'I can enforce all of this as code in CI, detect drift and abuse at run time, and analyse attack paths across cloud and cluster',
  ],
});
