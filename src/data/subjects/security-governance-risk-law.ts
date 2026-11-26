import { defineSubject } from '../define';

export default defineSubject({
  id: 'security-governance-risk-law',
  title: 'Security Governance, Risk, Compliance and Law',
  category: 'misc',
  tagline:
    'The side of security that decides what gets protected and why: governance and policy, risk management, frameworks and audits, privacy law, computer-crime and disclosure law, ethics, and leading a security programme.',
  description: `Technical controls only matter if someone decides which risks to address, funds the work, proves it was done, and stays within the law while doing it. This subject covers that half of the field. It is what security managers, auditors, privacy and compliance professionals, and consultants do every day, and it is what engineers need to understand to work well with them.

It starts with **governance**: who is accountable for security, how policies and standards are written, and how frameworks such as the NIST Cybersecurity Framework 2.0, the CIS Controls and ISO/IEC 27001 organise a programme. It then treats **risk** properly, both the familiar risk matrix and its weaknesses, and quantitative methods such as annualised loss expectancy and FAIR-style Monte Carlo simulation, before covering risk treatment, insurance and third-party risk. **Compliance and assurance** follow: the regulatory landscape, ISO 27001 certification, SOC 2 reports and how to read them, and how audits test controls.

The second half covers **privacy and data protection** (principles, the GDPR, US and global laws, and privacy engineering), **cyber law and ethics** (computer-crime statutes such as the CFAA and the UK Computer Misuse Act, breach notification and vulnerability disclosure, contracts and intellectual property, professional codes of ethics), and **security leadership**: metrics, business continuity, budgets and roadmaps, and governing a major incident.

The technical courses on cybersecurity, forensics and cloud security tell you *how* to protect systems. This one tells you how organisations decide *what* to protect, prove that they did, and stay on the right side of the law. Nothing here is legal advice. The law lessons teach you to recognise issues and ask the right questions of qualified counsel, in your own jurisdiction.`,
  difficulty: 'intermediate',
  estimatedHours: 64,
  prerequisites: ['cybersecurity'],
  recommendedBackground: [
    'A general understanding of security controls (access control, encryption, logging, incident response)',
    'Comfort with spreadsheets and basic probability, for the quantitative risk lessons',
  ],
  tags: ['security', 'governance', 'risk', 'compliance', 'privacy', 'law', 'audit', 'leadership'],
  core: false,
  modules: [
    {
      slug: 'security-governance',
      title: 'Security Governance',
      description:
        'Who is accountable for security and how decisions are made, how policies and standards are written, the frameworks that organise a security programme, and the roles and culture that make it work.',
      lessons: [
        {
          slug: 'what-governance-is',
          title: 'What security governance is',
          summary:
            'The difference between governing and managing security, who is accountable from the board down, the three lines model, and how security strategy follows business objectives.',
          estimatedMinutes: 150,
          objectives: [
            'Distinguish governance (direction and oversight) from management (planning and running the controls)',
            'Describe the roles of the board, executives, the CISO and system owners in security decisions',
            'Explain the IIA three lines model and why independence matters for assurance',
            'Connect a security strategy to the organisation\'s objectives, risk appetite and obligations',
          ],
          concepts: [
            'Governance: direction, accountability, oversight',
            'Management: planning, building, running, monitoring',
            'The board and its committees; executive accountability',
            'The CISO: role, reporting line, independence',
            'Risk owners and system owners',
            'Three lines model: management, risk and compliance functions, internal audit',
            'Strategy aligned to business objectives',
          ],
          explanation: `Security **governance** is how an organisation directs and oversees security: who decides how much risk is acceptable, who is accountable when things go wrong, and how leaders know whether the security programme is working. **Management** is the work of planning, building, running and monitoring the controls that carry out those decisions. The distinction matters because the two fail differently. A technically excellent team with no governance protects the wrong things, while good governance with poor management produces policies nobody follows.

**Accountability runs from the top.** The **board** oversees risk, including cyber risk, and many regulators now expect directors to understand it. The EU's NIS2 directive makes management bodies approve security measures and take training, and US-listed companies must describe board oversight of cybersecurity in their annual reports. **Executives** own the business risks in their areas. The **chief information security officer** (CISO) leads the security programme, advises on risk and reports on it. The CISO's reporting line affects independence: reporting to the CIO can create pressure to understate risks in the CIO's own systems, which is why some CISOs report to the CEO, the general counsel or a risk function. **Risk owners** and **system owners** are the managers who accept or treat specific risks. Security teams advise them, but do not own those decisions.

The Institute of Internal Auditors' **three lines model** describes how assurance is organised:

- The **first line** is operational management, which owns and runs the controls.
- The **second line** is specialist functions such as risk management, compliance and often parts of security, which set frameworks, advise and monitor.
- The **third line** is **internal audit**, which gives the board independent assurance that the first two lines work.

Auditors must be independent of what they audit, so the team that runs a control should not be the one certifying it.

A **security strategy** starts from the organisation's objectives (entering a new market, moving to the cloud, handling payments), its risk appetite and its legal and contractual obligations, and works back to the capabilities needed. "Buy the latest tool" is not a strategy. "Reduce the likelihood of a ransomware outage longer than 24 hours, because our customers' contracts demand it" is a strategic objective, and controls, budgets and metrics follow from it.

The rest of this module covers the instruments of governance: policies, frameworks, roles and culture.`,
          resources: [
            {
              title: 'The IIA\'s Three Lines Model',
              url: 'https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/',
              type: 'documentation',
              cost: 'free',
              provider: 'Institute of Internal Auditors',
              note: 'The 2020 update of the three lines of defence: principles, roles and the relationship with the governing body.',
              primary: true,
            },
            {
              title: 'NIST Cybersecurity Framework 2.0 (the Govern function)',
              url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'CSF 2.0 added Govern as a sixth function. Read its categories: context, risk strategy, roles, policy, oversight and supply chain.',
            },
          ],
          exercises: [
            {
              slug: 'governance-or-management',
              title: 'Governance or management?',
              prompt: 'Classify each activity as governance or management, and say who should do it.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'Deciding that the company will not accept more than four hours of outage for its payment platform.',
                  answer: 'Governance: setting risk appetite. Executives and the board decide it, advised by the CISO and the business owner.',
                },
                {
                  prompt: 'Configuring backups so that the payment platform can be restored within four hours.',
                  answer: 'Management: implementing a control. The platform\'s operations team, the first line, does it.',
                },
                {
                  prompt: 'Independently testing whether the restore really works within four hours, and reporting to the audit committee.',
                  answer: 'Assurance under governance: internal audit, the third line, independent of the team that runs the backups.',
                },
              ],
            },
            {
              slug: 'reporting-line-essay',
              title: 'Where should the CISO report?',
              prompt:
                'Write a one-page recommendation on where a CISO should report in a 2,000-person software company whose main risks are customer-data breaches and service outages. Compare reporting to the CIO, the CTO, the CEO and the general counsel, considering independence, influence, conflicts of interest and access to the board.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Weigh how close each option is to the systems being protected (good for influence, bad for independence) against access to decision makers. Many organisations combine a reporting line with a dotted line to the board\'s risk or audit committee. Say how you would guard against the weaknesses of your choice.',
            },
          ],
          selfAssessment: [
            {
              question: 'Explain the difference between governance and management in security.',
              answerOutline:
                'Governance sets direction, risk appetite, accountability and oversight. Management plans, implements, runs and monitors the controls that carry out those decisions.',
            },
            {
              question: 'Describe the three lines model.',
              answerOutline:
                'First line: operational management, which owns and runs controls. Second line: risk, compliance and specialist functions, which set frameworks, advise and monitor. Third line: internal audit, giving independent assurance to the board.',
            },
            {
              question: 'Who owns a business risk: the security team or the business manager?',
              answerOutline: 'The business manager (the risk owner) decides whether to accept or treat it. The security team advises and reports.',
            },
          ],
          quiz: [
            {
              question: 'Which activity belongs to the third line in the three lines model?',
              options: [
                'An independent audit of access-review controls, reported to the audit committee',
                'Running the quarterly access review',
                'Writing the access-control standard',
                'Approving a new administrator account',
              ],
              answer: 0,
              explanation:
                'Internal audit gives independent assurance to the board. Running reviews and approving accounts are first-line operations, and writing the standard is usually a second-line function.',
            },
            {
              question: 'A security team decides on its own to accept the risk of an unpatched server because patching would break a sales application. What is wrong with that?',
              options: [
                'Nothing: security teams own all security risks',
                'The server should have been patched anyway',
                'Patching decisions belong to auditors',
                'Accepting a business risk is the risk owner\'s decision, made with the security team\'s advice and recorded',
              ],
              answer: 3,
              explanation:
                'The business owner of the sales application must weigh the risk against the business impact and own the decision. The security team informs and records it. Auditors check, but do not decide.',
            },
          ],
        },
        {
          slug: 'policies-and-standards',
          title: 'Policies, standards, procedures and guidelines',
          summary:
            'The documents that turn decisions into rules: the hierarchy from policy to procedure, how to write rules people can follow and auditors can test, the policy lifecycle, and exception handling.',
          estimatedMinutes: 150,
          objectives: [
            'Distinguish policies, standards, procedures and guidelines, and give an example of each',
            'Write policy statements that are clear, enforceable and testable',
            'Run the policy lifecycle: drafting, approval, communication, review and retirement',
            'Handle exceptions through a documented, time-limited process',
          ],
          concepts: [
            'Policy: high-level, mandatory intent, approved by leadership',
            'Standard: specific mandatory requirements (for example a password or encryption standard)',
            'Procedure: step-by-step instructions',
            'Guideline: recommended, not mandatory',
            'Testable wording: "must" and "must not", measurable criteria',
            'Ownership, approval, review cycle, version control',
            'Exceptions: risk, owner, compensating controls, expiry',
          ],
          explanation: `Policies are how governance decisions become rules that people can follow and auditors can check. They form a hierarchy, and mixing up the levels is the most common reason policy documents fail.

- A **policy** states intent and principles at a high level, is mandatory, and is approved by senior leadership: "Access to company information is granted on the basis of least privilege and business need." It changes rarely.
- A **standard** turns policy into specific, mandatory requirements: "Privileged accounts must use phishing-resistant multi-factor authentication", "Data at rest in production must be encrypted with AES-256 or equivalent". It changes as technology does.
- A **procedure** gives step-by-step instructions to meet a standard: how to request privileged access, how to run the quarterly access review.
- A **guideline** recommends good practice without mandating it: tips for choosing a password manager.

Keeping detail out of policies means they stay stable and readable, while standards and procedures change as often as they need to.

**Write rules that can be tested.** Use "must" and "must not" for requirements, and keep "should" for genuine recommendations. Make criteria measurable: "patched promptly" cannot be audited, but "critical vulnerabilities on internet-facing systems must be remediated within 14 days" can. Say who the rule applies to and what is in scope. Avoid rules nobody can follow, because a policy that is routinely ignored teaches people that all policies are optional, and it fails every audit.

**Policies have a lifecycle.** Each document needs an **owner**, an **approver** and a **review date** (typically annual), and must be under version control. Publishing is not communicating: people need to know which rules apply to them, through onboarding, training and the tools themselves, for example a password standard enforced by the identity provider rather than merely written down. Retire documents that no longer apply, because stale policies create false assurance.

**Exceptions are inevitable**, so make them visible. A good exception process records the rule being excepted, the business reason, the risk, the risk owner who accepts it, any **compensating controls**, and an **expiry date** after which the exception must be renewed or closed. The register of exceptions is itself a valuable view of where the organisation's real risks sit.

Finally, most organisations do not need dozens of policies. A small set (information security, acceptable use, access control, data classification and handling, incident response, business continuity, supplier security) backed by focused standards is easier to keep current, and far more likely to be read.`,
          resources: [
            {
              title: 'SANS security policy templates',
              url: 'https://www.sans.org/information-security-policy/',
              type: 'documentation',
              cost: 'free',
              provider: 'SANS Institute',
              note: 'Free templates for common policies and standards. Use them to study structure and wording, not to copy wholesale.',
              primary: true,
            },
            {
              title: 'CIS Controls',
              url: 'https://www.cisecurity.org/controls',
              type: 'documentation',
              cost: 'free',
              provider: 'Center for Internet Security',
              note: 'Specific, testable safeguards that make good source material for standards.',
            },
          ],
          exercises: [
            {
              slug: 'level-sorting',
              title: 'Which level is it?',
              prompt: 'Say whether each statement belongs in a policy, a standard, a procedure or a guideline, and fix any wording problem.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: '"The company protects customer data in accordance with applicable law and contractual commitments."',
                  answer: 'Policy: a high-level statement of intent. It is fine as written.',
                },
                {
                  prompt: '"Laptops should probably be encrypted."',
                  answer: 'It is meant as a standard, but it is untestable. Rewrite: "All company laptops must use full-disk encryption (BitLocker or FileVault), with recovery keys escrowed in the device-management system."',
                },
                {
                  prompt: '"To revoke a leaver\'s access: 1. disable the account in the identity provider; 2. revoke sessions; 3. ..."',
                  answer: 'Procedure: step-by-step instructions supporting the access-control standard.',
                },
                {
                  prompt: '"Consider using a passphrase of four or more random words."',
                  answer: 'Guideline: a recommendation, correctly worded as non-mandatory.',
                },
              ],
            },
            {
              slug: 'write-a-standard',
              title: 'Write a standard and its audit test',
              prompt:
                'Write a one-page vulnerability management standard for a mid-sized company, covering scope, scanning frequency, remediation deadlines by severity and exposure, exceptions and reporting. Then write, for each requirement, the test an auditor would perform and the evidence they would ask for.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Make each requirement measurable: for example, "internet-facing systems are scanned at least weekly" (evidence: scan schedules and reports) and "critical vulnerabilities on internet-facing systems are remediated within 14 days of detection" (evidence: a sample of findings with detection and closure dates). Link exceptions to the exception register.',
            },
          ],
          selfAssessment: [
            {
              question: 'Explain the difference between a policy, a standard, a procedure and a guideline.',
              answerOutline:
                'Policy: high-level mandatory intent, approved by leadership. Standard: specific mandatory requirements. Procedure: step-by-step instructions. Guideline: non-mandatory recommendations.',
            },
            {
              question: 'What makes a policy requirement testable?',
              answerOutline: 'Mandatory language (must or must not), a defined scope, and measurable criteria such as times, frequencies or specific configurations, so that evidence can show compliance or not.',
            },
            {
              question: 'What does a good exception record contain?',
              answerOutline: 'The rule excepted, the business reason, the risk, the accepting risk owner, compensating controls, and an expiry date with a review.',
            },
          ],
          quiz: [
            {
              question: 'Which statement is written as a testable standard?',
              options: [
                '"Systems should be kept reasonably secure."',
                '"Patches are important."',
                '"Critical vulnerabilities on internet-facing systems must be remediated within 14 days of detection."',
                '"Staff are encouraged to report suspicious emails."',
              ],
              answer: 2,
              explanation: 'It has mandatory wording, a scope and a measurable deadline, so an auditor can sample findings and check. The others are vague or only recommendations.',
            },
            {
              question: 'Why keep technical details such as key lengths out of the top-level policy?',
              options: [
                'Policies should be kept secret',
                'Auditors do not read standards',
                'Technical details are never mandatory',
                'Details change often, so they belong in standards that can be updated without re-approving the policy, keeping the policy stable',
              ],
              answer: 3,
              explanation: 'The hierarchy separates stable intent (policy) from changeable specifics (standards and procedures). Both are mandatory, and both can be audited.',
            },
          ],
        },
        {
          slug: 'frameworks-and-programmes',
          title: 'Frameworks: NIST CSF 2.0, CIS Controls and ISO 27001',
          summary:
            'The frameworks that organise security programmes, what each one is for, how they relate, and how to use one to assess where you are and plan where to go.',
          estimatedMinutes: 180,
          objectives: [
            'Describe the six functions of the NIST Cybersecurity Framework 2.0 and use profiles and tiers',
            'Explain the CIS Controls and their implementation groups as a prioritised list of safeguards',
            'Describe ISO/IEC 27001 as a certifiable management system with an Annex A control set',
            'Choose a framework for a given organisation, and map controls between frameworks',
          ],
          concepts: [
            'NIST CSF 2.0: Govern, Identify, Protect, Detect, Respond, Recover',
            'CSF profiles (current and target) and tiers',
            'CIS Controls v8.1: 18 controls, implementation groups IG1 to IG3',
            'ISO/IEC 27001:2022: management system clauses and 93 Annex A controls in four themes',
            'Outcome frameworks vs control catalogues vs management systems',
            'Control mapping and crosswalks',
            'Maturity assessment and gap analysis',
          ],
          explanation: `Security frameworks give a programme structure, shared vocabulary and a way to measure progress. The three you meet most often do different jobs.

The **NIST Cybersecurity Framework** (CSF) **2.0**, published in 2024, is an **outcomes** framework. It describes *what* a programme should achieve, not exactly how, in six **functions**:

- **Govern**, new in 2.0: strategy, roles, policy, oversight and supply-chain risk management.
- **Identify**: assets and risks.
- **Protect**: safeguards.
- **Detect**: finding attacks.
- **Respond**: handling incidents.
- **Recover**: restoring operations.

Each function has categories and subcategories. Organisations write a **current profile** (where they are) and a **target profile** (where they need to be), and the gap between them becomes the roadmap. **Tiers** describe how rigorous and integrated risk management is, from partial to adaptive. The CSF is voluntary, flexible and widely used to communicate with boards.

The **CIS Controls** (version 8.1) are a **prioritised catalogue** of concrete safeguards in 18 controls: asset inventory, software inventory, data protection, secure configuration, account and access management, vulnerability management, logging, email and browser protection, malware defences, backups, and so on. Their **implementation groups** say what to do first. **IG1** is basic cyber hygiene that every organisation should have, and IG2 and IG3 add safeguards for larger or more targeted organisations. They are the best answer to "we have little money and staff: where do we start?"

**ISO/IEC 27001** specifies an **information security management system** (ISMS): a managed process for setting scope, assessing risk, choosing controls, operating them, measuring and improving. Its clauses define the management system. Its **Annex A** lists 93 controls, grouped since the 2022 revision into four themes (organisational, people, physical and technological), from which the organisation selects according to its risk assessment, justifying each choice in a **Statement of Applicability**. Unlike the other two, ISO 27001 is **certifiable**: an accredited body audits the ISMS and issues a certificate that customers recognise internationally. It is covered in detail in module 3.

They combine well. Many organisations run an ISO 27001 management system, use the CIS Controls as the source of concrete standards, and report to the board in CSF terms. **Mappings** (crosswalks), published by NIST, CIS and others, link controls between frameworks, so that one control can satisfy several requirements and evidence is collected once. Picking a framework is less important than picking one, assessing honestly against it, and using the gaps to drive decisions.`,
          resources: [
            {
              title: 'NIST Cybersecurity Framework',
              url: 'https://www.nist.gov/cyberframework',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'CSF 2.0 itself, quick-start guides, profile templates and informative references to other frameworks.',
              primary: true,
            },
            {
              title: 'CIS Critical Security Controls',
              url: 'https://www.cisecurity.org/controls',
              type: 'documentation',
              cost: 'free',
              provider: 'Center for Internet Security',
              note: 'The 18 controls, the safeguards in each implementation group, and mappings to other frameworks (free download).',
            },
            {
              title: 'ISO/IEC 27001 (standard page)',
              url: 'https://www.iso.org/standard/27001',
              type: 'documentation',
              cost: 'paid',
              provider: 'International Organization for Standardization',
              note: 'The standard is sold by ISO and national bodies. The free NIST and CIS resources cover the ideas, and the page summarises scope and structure.',
            },
          ],
          exercises: [
            {
              slug: 'csf-profile',
              title: 'Write a current and target profile',
              prompt:
                'For a fictional 150-person online retailer (card payments through a provider, customer accounts, a cloud-hosted shop, laptops for staff), write a short current profile and a target profile against the six CSF 2.0 functions, choosing three subcategories per function. Rate each from 1 (not in place) to 4 (fully in place), and turn the five largest gaps into a prioritised roadmap with reasons.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Prioritise gaps by the risks they leave open and by cost. For a small retailer, likely early priorities are MFA everywhere, tested backups, asset inventory, an incident-response plan with contacts, and supplier security for the payment provider and hosting.',
            },
            {
              slug: 'which-framework',
              title: 'Which framework fits?',
              prompt: 'Recommend a primary framework for each organisation, and say why.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A 40-person charity with no security staff wants to know where to start.',
                  answer: 'The CIS Controls, implementation group 1: a short, concrete, prioritised list of essential safeguards that a small IT team or provider can implement.',
                },
                {
                  prompt: 'A software company selling to European enterprises that ask for a recognised certification.',
                  answer: 'ISO/IEC 27001: a certifiable management system that international customers recognise (often alongside SOC 2 for US customers).',
                },
                {
                  prompt: 'A large company\'s board wants a clear picture of cyber maturity and priorities.',
                  answer: 'NIST CSF 2.0: its six functions and current and target profiles communicate outcomes and gaps at board level, with detailed frameworks underneath.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Name the six functions of NIST CSF 2.0.',
              answerOutline: 'Govern, Identify, Protect, Detect, Respond, Recover. Govern was added in version 2.0.',
            },
            {
              question: 'What are the CIS Controls\' implementation groups for?',
              answerOutline: 'To prioritise: IG1 is essential hygiene for every organisation, and IG2 and IG3 add safeguards for organisations with more resources, more sensitive data or more capable adversaries.',
            },
            {
              question: 'What makes ISO 27001 different from the CSF and the CIS Controls?',
              answerOutline:
                'It specifies a management system (risk assessment, control selection, operation, measurement, improvement) and is certifiable by accredited auditors, with Annex A controls selected and justified in a Statement of Applicability.',
            },
          ],
          quiz: [
            {
              question: 'Which function did NIST add to the Cybersecurity Framework in version 2.0?',
              options: ['Govern', 'Recover', 'Detect', 'Identify'],
              answer: 0,
              explanation: 'CSF 2.0 (2024) added Govern, covering strategy, roles, policy, oversight and supply-chain risk. The other five existed in version 1.1.',
            },
            {
              question: 'An ISO 27001 auditor asks why a particular Annex A control has not been implemented. Which document should answer that?',
              options: ['The incident-response plan', 'The CSF target profile', 'The asset inventory', 'The Statement of Applicability, which justifies the inclusion or exclusion of each Annex A control'],
              answer: 3,
              explanation:
                'The Statement of Applicability lists every Annex A control, whether it applies, why, and its implementation status, linked to the risk assessment. Excluding a control is allowed if it is justified.',
            },
          ],
        },
        {
          slug: 'roles-culture-and-awareness',
          title: 'Roles, culture and security awareness',
          summary:
            'How security is organised (structures, responsibilities and RACI), why culture matters more than rules, how to run awareness programmes that change behaviour, and how to measure and defend against social engineering ethically.',
          estimatedMinutes: 150,
          objectives: [
            'Assign security responsibilities clearly, using a RACI matrix',
            'Explain what a healthy security culture looks like and how to build one',
            'Design an awareness programme based on behaviour change rather than annual compliance videos',
            'Measure phishing resilience with the right metrics, and run simulations ethically',
            'Recognise common social-engineering patterns and the process controls that defeat them',
          ],
          concepts: [
            'Security organisation models: central, federated, embedded champions',
            'RACI: responsible, accountable, consulted, informed',
            'Security culture: psychological safety, reporting without blame',
            'Awareness vs training vs behaviour change (NIST SP 800-50)',
            'Phishing metrics: reporting rate and time to report, not only click rate',
            'Ethics of phishing simulations',
            'Social engineering: pretexting, phishing, vishing, payment-change fraud; verification as a process control',
          ],
          explanation: `Security is done by people across the whole organisation, so how it is organised and how people feel about it matter as much as any technology.

**Structure.** Some organisations centralise all security work. Others federate it, with a central team setting standards and business units running their own. Many add **security champions**: engineers or staff in each team who get extra training and act as the first point of contact. Whatever the model, write down responsibilities. A **RACI** matrix shows for each activity who is **Responsible** for doing it, who is **Accountable** (exactly one person), who must be **Consulted**, and who is **Informed**. Most failures in incidents and audits trace back to an activity everyone assumed someone else owned.

**Culture.** In a healthy security culture, people report mistakes quickly (clicking a link, losing a laptop, misconfiguring a bucket) because they expect help rather than blame. Security is seen as part of doing the job well, and the secure way is also the easy way. Punishing people who report incidents teaches everyone to hide them, which turns a contained mistake into a breach discovered months later. Make secure defaults automatic (single sign-on, password managers, managed devices) so that good behaviour needs no willpower.

**Awareness programmes.** NIST SP 800-50 distinguishes *awareness* (attention to issues), *training* (skills for a role) and *education*. An annual video satisfies auditors and changes little. Programmes that work are short, frequent and relevant to each role. Developers learn secure coding, finance staff learn payment fraud, and executives learn targeted attacks. The programme measures behaviour, not completion.

**Phishing simulations** are useful if run well. The most meaningful metric is the **reporting rate** and the **time to first report**, since one early report can let the security team block a campaign for everyone. Click rate alone rewards making simulations easy and tells you little. Run simulations *ethically*: no humiliation, no lures exploiting real distress (fake bonuses, layoffs or health scares), no publishing individuals' failures, and with clear agreement from leadership, HR and, where applicable, works councils or unions.

**Social engineering** succeeds by exploiting trust, urgency and authority:

- *pretexting*: a believable story ("I'm from IT, I need to verify your account");
- *phishing* and *vishing*: email and voice, increasingly with convincing AI-generated voices;
- *business email compromise*: an email from a supplier or executive asking for a payment to new bank details.

Training helps, but **process controls** defeat these attacks reliably. Verify any change to payment details by calling a number already on file, never one given in the request. Require two people for large transfers. Verify identity through a separate channel before resetting credentials. A process that does not depend on someone noticing the lie is a control, while asking people to be vigilant is only a hope.`,
          resources: [
            {
              title: 'NIST SP 800-50 Rev. 1: Building a Cybersecurity and Privacy Learning Program',
              url: 'https://csrc.nist.gov/pubs/sp/800/50/r1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'How to plan, run and evaluate awareness and training as a programme, with role-based training and measurement.',
              primary: true,
            },
            {
              title: 'CISA: Avoiding social engineering and phishing attacks',
              url: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks',
              type: 'article',
              cost: 'free',
              provider: 'CISA',
              note: 'A concise description of common social-engineering techniques and defences, suitable as awareness material.',
            },
          ],
          exercises: [
            {
              slug: 'raci-incident',
              title: 'Write a RACI for incident response',
              prompt:
                'Write a RACI matrix for six incident-response activities (declaring an incident, technical containment, deciding whether to notify a regulator, communicating with customers, deciding on a ransom demand, and the post-incident review) across these roles: incident lead, CISO, IT operations, legal counsel, communications, CEO, board. Exactly one Accountable role per activity. Explain the two choices you found hardest.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Regulatory notification is usually decided by legal counsel or an executive (accountable), with the CISO responsible for the facts. Ransom decisions sit with the CEO or board, with legal, the CISO and insurers consulted. Make sure no activity has two Accountable roles, or none.',
            },
            {
              slug: 'phishing-metrics',
              title: 'Read the phishing results',
              prompt:
                'Two simulations went to 1,000 staff. Simulation A: 120 clicked, 90 reported, and the first report came after 3 minutes. Simulation B: 60 clicked, 20 reported, and the first report came after 4 hours. Which result is better for the organisation\'s defence, and why? What would you change in the programme?',
              kind: 'problem',
              difficulty: 1,
              answer:
                'A is better for defence. A report after 3 minutes lets the security team block the campaign and pull the email for everyone, and a 9% reporting rate shows people know how and are willing to report. B\'s lower click rate may just mean an easier lure, and a first report after 4 hours means a real attack would have run unchecked. Focus training and tooling (a one-click report button, quick feedback) on raising and speeding up reporting.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why is reporting rate a better phishing metric than click rate?',
              answerOutline:
                'Early reports let defenders stop a campaign for everyone. Click rates depend heavily on how hard the lure was, and do not measure the behaviour that actually limits damage.',
            },
            {
              question: 'Give two process controls against payment-change fraud.',
              answerOutline:
                'Verify any bank-detail change by calling a number already on file (never one in the request), and require dual approval for new payees or large payments, with a waiting period for changed details.',
            },
            {
              question: 'Why does blaming people for reported mistakes weaken security?',
              answerOutline: 'People stop reporting, so incidents are discovered late, after much more damage. Fast, blame-free reporting is one of the most effective controls.',
            },
          ],
          quiz: [
            {
              question: 'In a RACI matrix, how many roles should be Accountable for a single activity?',
              options: ['Exactly one', 'At least two, for redundancy', 'Every role involved', 'None: accountability is shared'],
              answer: 0,
              explanation: 'One accountable owner prevents both gaps and disputes. Many people can be responsible, consulted or informed.',
            },
            {
              question: 'A supplier emails finance asking that future invoices be paid to a new bank account. What is the best control?',
              options: [
                'Reply to the email asking for confirmation',
                'Check that the email has the supplier\'s logo',
                'Pay, if the amount is small',
                'Call the supplier on a number already held on file to confirm the change before updating any payment details',
              ],
              answer: 3,
              explanation:
                'Replies go to the attacker, logos are easy to copy, and small payments add up. Out-of-band verification using known contact details defeats payment-change fraud without anyone having to detect the deception.',
            },
          ],
        },
      ],
    },
    {
      slug: 'risk-management',
      title: 'Risk Management',
      description:
        'Assess, quantify and treat security risk: the vocabulary and process of risk assessment, the weaknesses of risk matrices, quantitative methods from annualised loss expectancy to Monte Carlo, treatment and appetite, and the risks that come from suppliers.',
      lessons: [
        {
          slug: 'risk-assessment',
          title: 'Risk assessment',
          summary:
            'The vocabulary and process of risk assessment (assets, threats, vulnerabilities, likelihood and impact), qualitative risk matrices and their pitfalls, and keeping a risk register that people actually use.',
          estimatedMinutes: 150,
          objectives: [
            'Use the terms asset, threat, vulnerability, likelihood, impact and risk precisely',
            'Run a risk assessment following NIST SP 800-30: prepare, conduct, communicate, maintain',
            'Rate risks on a matrix, and explain its weaknesses (range compression, ambiguity, false precision)',
            'Write risk statements and keep a risk register with owners and treatment decisions',
          ],
          concepts: [
            'Asset, threat (source and event), vulnerability, likelihood, impact',
            'Risk = likelihood of a loss event × its impact',
            'Inherent risk vs residual risk',
            'NIST SP 800-30: prepare, conduct, communicate, maintain',
            'Qualitative matrices (for example 5 × 5) and their weaknesses',
            'Risk statements: cause, event, consequence',
            'The risk register: owner, rating, treatment, review date',
          ],
          explanation: `**Risk** is the possibility that something you value is harmed, weighted by how likely it is and how bad it would be. Precise vocabulary prevents confused assessments:

- An **asset** is anything of value: data, systems, people, reputation.
- A **threat** is a potential cause of harm. It has a *source* (a criminal group, an insider, a flood) and an *event* (ransomware, data theft, an outage).
- A **vulnerability** is a weakness the threat could exploit.
- **Likelihood** is how probable the event is, over a stated period.
- **Impact** is the harm if it happens: financial, operational, legal, reputational and to people.

**Inherent risk** is the risk before controls, and **residual risk** is what remains after them.

NIST SP 800-30 describes the process in four steps:

1. **Prepare**: purpose, scope, assumptions, sources of information.
2. **Conduct**: identify threats and vulnerabilities, determine likelihood and impact, determine risk.
3. **Communicate**: the results, to the people who decide.
4. **Maintain**: update as things change.

The output is useful only if it supports decisions, so write each risk as a clear **risk statement**: *cause, event, consequence*. For example: "Because staff can approve payments by email alone (cause), a business-email-compromise fraud (event) could send up to 500,000 euros to criminals (consequence)." That is far more useful than "phishing: high".

Most organisations rate risks on a **qualitative matrix**, typically 5 × 5, multiplying a likelihood score by an impact score. Matrices are quick and widely understood, but they have well-documented weaknesses:

- **Range compression**: a 5 can mean anything from a 20% to a 99% chance, or impacts from one million to a billion, so very different risks get the same score.
- **Ambiguity**: people read "likely" or "high impact" very differently unless the scales are defined in numbers ("likely" meaning more than once in five years; "high" meaning over 1 million euros).
- **False arithmetic**: multiplying ordinal scores (3 × 4 = 12) implies a precision that is not there, and can rank risks in the wrong order.

Use matrices for triage, *define the scales numerically*, and use the quantitative methods of the next lesson for the risks that drive big decisions.

The **risk register** records each risk with its statement, owner, inherent and residual ratings, treatment decision, actions with dates, and next review. A register that sits untouched in a spreadsheet is worthless. Review the top risks at a regular management meeting, link them to projects and budgets, and update them when incidents, audits or changes reveal something new.`,
          resources: [
            {
              title: 'NIST SP 800-30 Rev. 1: Guide for Conducting Risk Assessments',
              url: 'https://csrc.nist.gov/pubs/sp/800/30/r1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Chapter 3 gives the process; the appendices give threat-source taxonomies and rating scales.',
              primary: true,
            },
            {
              title: 'NIST SP 800-37 Rev. 2: Risk Management Framework',
              url: 'https://csrc.nist.gov/pubs/sp/800/37/r2/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The full lifecycle (prepare, categorise, select, implement, assess, authorise, monitor) into which risk assessment fits.',
            },
          ],
          exercises: [
            {
              slug: 'risk-statements',
              title: 'Write proper risk statements',
              prompt: 'Rewrite each vague register entry as a risk statement (cause, event, consequence), with a numeric likelihood and impact estimate.',
              kind: 'writing',
              difficulty: 1,
              parts: [
                {
                  prompt: '"Ransomware: HIGH."',
                  answer:
                    'For example: "Because backups of the order system are online and writable from the domain (cause), a ransomware attack (event) could stop order processing for over five days, costing about 2 million euros in lost sales and recovery. Estimated likelihood: about 10% per year."',
                },
                {
                  prompt: '"Insider threat: MEDIUM."',
                  answer:
                    'For example: "Because sales staff can export the full customer database without approval or monitoring (cause), a departing employee could take it to a competitor (event), causing loss of customers and a GDPR breach notification. Estimated likelihood: about 5% per year; impact: 300,000 to 1 million euros."',
                },
              ],
            },
            {
              slug: 'matrix-flaw',
              title: 'Where the matrix misleads',
              prompt:
                'Risk A: a 30% annual chance of a 50,000-euro loss. Risk B: a 2% annual chance of a 10-million-euro loss. On a matrix where likelihood 4 means 20 to 50% a year and 2 means 1 to 5%, and impact 2 means 10,000 to 100,000 euros and 5 means more than 5 million, compute both matrix scores and both expected annual losses. What does the comparison show?',
              kind: 'problem',
              difficulty: 2,
              answer:
                'Matrix scores: A = 4 × 2 = 8, B = 2 × 5 = 10, so they look similar. Expected annual loss: A = 0.3 × 50,000 = 15,000 euros; B = 0.02 × 10 million = 200,000 euros, more than 13 times larger. B is also a potentially existential loss. The matrix compresses a large difference into a small one, which is why big decisions need numbers.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define threat, vulnerability and risk, and give an example of each for one system.',
              answerOutline:
                'Threat: a potential cause of harm (a criminal group deploying ransomware). Vulnerability: a weakness it could exploit (internet-facing RDP without MFA). Risk: the likelihood and impact of the resulting loss (about 10% a year of a week-long outage costing 2 million euros).',
            },
            {
              question: 'Name three weaknesses of qualitative risk matrices.',
              answerOutline: 'Range compression (very different risks get the same score), ambiguous verbal scales, and meaningless arithmetic on ordinal numbers that can mis-rank risks.',
            },
            {
              question: 'What does a useful risk register contain?',
              answerOutline: 'A risk statement, owner, inherent and residual ratings, the treatment decision, actions with dates and owners, and a review date, reviewed regularly by management.',
            },
          ],
          quiz: [
            {
              question: 'Which is the best risk statement?',
              options: [
                '"Cloud risk: high"',
                '"Because a storage bucket holding customer records allows public listing, an internet scan could expose 200,000 records, triggering breach notifications and fines"',
                '"Hackers"',
                '"We might get breached"',
              ],
              answer: 1,
              explanation: 'It names the cause, the event and the consequence, so an owner knows what to fix and why it matters. The others give no basis for action.',
            },
            {
              question: 'What is residual risk?',
              options: [
                'The risk before any controls',
                'Risk that has been transferred to an insurer',
                'The risk remaining after current controls are taken into account',
                'Risk that cannot be measured',
              ],
              answer: 2,
              explanation:
                'Inherent risk is before controls, and residual risk is after them. Decisions to accept a risk should be made on the residual risk.',
            },
          ],
        },
        {
          slug: 'quantitative-risk',
          title: 'Quantitative risk analysis',
          summary:
            'Put numbers on risk: single and annualised loss expectancy, return on security investment, the FAIR model of loss event frequency and loss magnitude, and Monte Carlo simulation with ranges instead of point estimates.',
          estimatedMinutes: 210,
          objectives: [
            'Compute single loss expectancy, annualised rate of occurrence and annualised loss expectancy',
            'Compare a control\'s cost with the reduction in expected loss (return on security investment)',
            'Describe the FAIR decomposition of risk into loss event frequency and loss magnitude',
            'Run a Monte Carlo simulation from calibrated ranges, and read a loss exceedance curve',
          ],
          concepts: [
            'SLE = asset value × exposure factor',
            'ALE = SLE × ARO (annualised rate of occurrence)',
            'ROSI = (risk reduction - control cost) / control cost',
            'FAIR: loss event frequency × loss magnitude; threat event frequency and vulnerability',
            'Ranges and calibrated estimates instead of single numbers',
            'Monte Carlo simulation of annual loss',
            'Loss exceedance curves and percentiles (for example the 95th)',
          ],
          explanation: `Qualitative ratings tell you which risks look biggest. **Quantitative** analysis tells you *how big*, in the currency the business already uses to make decisions, so that security spending can be compared with everything else the organisation could do with the money.

The classic formulas are simple:

- **Single loss expectancy**: SLE = asset value × exposure factor (the fraction of the value lost in one event).
- **Annualised rate of occurrence** (ARO): the expected number of events per year. 0.25 means once in four years.
- **Annualised loss expectancy**: ALE = SLE × ARO.
- **Return on security investment**: if a control reduces ALE at a cost, then ROSI = (ALE before - ALE after - cost) / cost. A positive ROSI means the expected savings exceed the cost.

**FAIR** (Factor Analysis of Information Risk) refines this. Risk is **loss event frequency** × **loss magnitude**:

- Frequency breaks down into how often threats act against an asset (*threat event frequency*) and how often they succeed (*vulnerability*, meaning susceptibility).
- Magnitude separates *primary* loss (response, replacement, lost productivity) from *secondary* loss (fines, lawsuits, customers leaving).

The decomposition makes estimates easier to defend, because each factor can be informed by data: incident history, industry reports, control test results.

The most important improvement is to use **ranges**, not single numbers. Nobody knows the ARO of a breach to two decimal places, but a team can say "between 5% and 20% a year, most likely 10%", and loss "between 200,000 and 3 million euros". People can be *calibrated* with practice to give ranges that contain the truth as often as they claim. **Monte Carlo simulation** then samples thousands of possible years from those ranges and gives a *distribution* of annual loss. From it you read the mean, the chance of losing more than any amount (the **loss exceedance curve**) and high percentiles such as the 95th, which describe a bad year rather than an average one. That is exactly what boards and insurers ask about.

Quantitative analysis is not more *certain* than qualitative analysis. It is more *honest* about its uncertainty, and it allows comparison: "this 300,000-euro control cuts the 95th-percentile loss from 8 million to 2 million euros" is a decision a board can make.

\`\`\`interactive
python
{"title": "ALE, ROSI and a Monte Carlo year", "caption": "Implement sle, ale and rosi, then simulate years in which each month has probability p of a loss event costing uniform(low, high). Compare the simulated mean with 12 x p x the average loss, and look at the 95th percentile."}
---
import random

def sle(asset_value, exposure_factor):
    return 0.0

def ale(single_loss, aro):
    return 0.0

def rosi(ale_before, ale_after, cost):
    return 0.0

def simulate_year(p=0.1, low=20_000, high=180_000):
    # 12 months; each month a loss event happens with probability p
    return 0.0

random.seed(1)
years = sorted(simulate_year() for _ in range(20_000))
mean = sum(years) / len(years)
print("mean", round(mean), "p95", round(years[int(0.95 * len(years))]))
# --- tests ---
assert sle(500_000, 0.4) == 200_000, "SLE = 500,000 x 0.4"
assert ale(200_000, 0.25) == 50_000, "ALE = 200,000 x 0.25"
assert round(rosi(50_000, 10_000, 15_000), 2) == 1.67, "ROSI = (50,000 - 10,000 - 15,000) / 15,000"
assert abs(mean - 120_000) / 120_000 < 0.05, "the mean annual loss is close to 12 x 0.1 x 100,000 = 120,000"
assert abs(sum(1 for y in years if y == 0) / len(years) - 0.9 ** 12) < 0.02, "about 28% of years have no loss at all (0.9 to the power 12)"
assert years[int(0.95 * len(years))] > 2 * mean, "a bad year (95th percentile) is far worse than the average"
\`\`\``,
          resources: [
            {
              title: 'FAIR Institute',
              url: 'https://www.fairinstitute.org/',
              type: 'documentation',
              cost: 'freemium',
              provider: 'FAIR Institute',
              note: 'Introductory material on the FAIR model and its factors. Membership is free, and some tools and training are paid.',
              primary: true,
            },
            {
              title: 'How to Measure Anything in Cybersecurity Risk (Hubbard and Seiersen)',
              url: 'https://www.wiley.com/en-us/How+to+Measure+Anything+in+Cybersecurity+Risk%2C+2nd+Edition-p-9781119892304',
              type: 'textbook',
              cost: 'paid',
              provider: 'Wiley',
              note: 'The case against risk matrices, calibration of experts, and simple Monte Carlo models in spreadsheets. The FAIR Institute material covers the core ideas for free.',
            },
          ],
          exercises: [
            {
              slug: 'rosi-decision',
              title: 'Is the control worth it?',
              prompt:
                'A customer database is worth 2 million euros to the business in breach costs if fully exposed. A breach is expected to expose 30% of it (exposure factor 0.3), and is estimated to happen once every five years. A data-loss-prevention and access-monitoring project costing 60,000 euros a year is expected to cut the rate to once every 20 years.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'What are the SLE and the ALE today?', answer: 'SLE = 2,000,000 × 0.3 = 600,000 euros. ARO = 0.2, so ALE = 120,000 euros a year.' },
                { prompt: 'What is the ALE with the control, and the ROSI?', answer: 'ARO = 0.05, so ALE = 30,000 euros. ROSI = (120,000 - 30,000 - 60,000) / 60,000 = 0.5, or 50%.' },
                {
                  prompt: 'What does this calculation leave out?',
                  answer:
                    'The uncertainty in every input (it should be ranges), secondary losses such as fines and lost customers, the effect on bad years rather than the average, other benefits of the control, and whether cheaper controls achieve the same reduction.',
                },
              ],
            },
            {
              slug: 'monte-carlo-model',
              title: 'Build a Monte Carlo model of your top risk',
              prompt:
                'Pick one risk (for example ransomware at a 500-person company). Elicit 90% ranges for the annual probability of a successful attack and for the loss magnitude (from at least two sources: your judgement, an industry report, a colleague). Simulate 10,000 years in Python or a spreadsheet using a lognormal distribution for loss, and plot the loss exceedance curve. Then model one control that reduces the probability and one that reduces the magnitude, and compare their effect on the mean and on the 95th percentile.',
              kind: 'data-analysis',
              difficulty: 3,
              hint: 'For a lognormal from a 90% range [a, b], use mu = (ln a + ln b) / 2 and sigma = (ln b - ln a) / 3.29. Plot the fraction of simulated years whose loss exceeds each amount. Controls such as immutable backups mostly cut magnitude, while MFA and patching mostly cut probability.',
            },
          ],
          selfAssessment: [
            {
              question: 'Write the formulas for SLE, ALE and ROSI.',
              answerOutline: 'SLE = asset value × exposure factor. ALE = SLE × ARO. ROSI = (ALE before - ALE after - control cost) / control cost.',
            },
            {
              question: 'How does FAIR decompose risk?',
              answerOutline:
                'Risk = loss event frequency × loss magnitude. Frequency = threat event frequency × vulnerability (susceptibility). Magnitude = primary loss plus secondary loss.',
            },
            {
              question: 'Why use Monte Carlo simulation with ranges rather than single estimates?',
              answerOutline:
                'Inputs are uncertain, and ranges express that honestly. Simulation turns them into a distribution of annual loss, showing the chance of bad years (percentiles, exceedance) as well as the average.',
            },
          ],
          quiz: [
            {
              question: 'An asset is worth 1,000,000 euros, one event destroys 25% of its value, and events happen on average once every 10 years. What is the ALE?',
              options: ['250,000 euros', '100,000 euros', '25,000 euros', '2,500 euros'],
              answer: 2,
              explanation: 'SLE = 1,000,000 × 0.25 = 250,000, ARO = 0.1, so ALE = 25,000 euros a year. 250,000 is the SLE, a common half-finished answer.',
            },
            {
              question: 'Why do boards and insurers care about the 95th percentile of simulated annual loss?',
              options: [
                'It describes a bad but plausible year, which determines whether the organisation can survive it and how much cover it needs',
                'It is always equal to the ALE',
                'It is the most likely loss',
                'Regulations require it',
              ],
              answer: 0,
              explanation:
                'The mean hides how much worse bad years are. The 95th percentile (a one-in-twenty-year loss) speaks directly to solvency, capital and insurance limits.',
            },
          ],
        },
        {
          slug: 'risk-treatment-and-appetite',
          title: 'Risk treatment, appetite and insurance',
          summary:
            'Decide what to do about each risk: mitigate, transfer, avoid or accept. Set risk appetite and tolerances, choose controls by cost and effect, and understand what cyber insurance does and does not cover.',
          estimatedMinutes: 150,
          objectives: [
            'Choose between mitigating, transferring, avoiding and accepting a risk, and justify the choice',
            'Express risk appetite and tolerances in terms that guide decisions',
            'Select controls by their effect on likelihood or impact, relative to their cost',
            'Explain what cyber insurance covers, typical exclusions and conditions, and what it cannot replace',
          ],
          concepts: [
            'Treatment options: mitigate (reduce), transfer (share), avoid, accept',
            'Risk appetite (the amount sought or tolerated) and tolerance (acceptable variation)',
            'Preventive, detective and corrective controls',
            'Control selection by cost-effectiveness',
            'Formal risk acceptance: owner, duration, review',
            'Cyber insurance: first-party and third-party cover',
            'Insurance conditions and exclusions (for example MFA requirements, war exclusions)',
          ],
          explanation: `Once a risk is assessed, someone must decide what to do about it. There are four options:

- **Mitigate**: reduce the likelihood or impact with controls. MFA reduces the likelihood of account takeover, and tested offline backups reduce the impact of ransomware.
- **Transfer**, or share: move part of the financial impact to another party, through insurance or contracts with suppliers. Transfer moves money, not harm. The breach still happens to you, and your reputation and legal obligations stay with you.
- **Avoid**: stop the activity that creates the risk, such as not storing card numbers when a payment provider can tokenise them, or retiring an internet-facing legacy system.
- **Accept**: knowingly tolerate the risk, because treatment costs more than the risk or because it is within appetite. Acceptance must be a decision by the risk owner, recorded with a review date, not the default outcome of ignoring a finding.

**Risk appetite** is the amount and type of risk the organisation is willing to pursue or tolerate to achieve its objectives, and it is set by the board. To be useful it must be concrete. "We have a low appetite for cyber risk" guides nobody. Statements such as these do:

- "No single incident should be able to stop order processing for more than 24 hours."
- "We accept no known critical vulnerabilities on internet-facing systems beyond 14 days."
- "Annual cyber losses above 5 million euros at the 95th percentile are unacceptable."

**Tolerances** say how far actual results may deviate before escalation.

**Control selection** weighs effect against cost. Controls are *preventive* (stop the event), *detective* (find it) or *corrective* (limit and recover). A balanced set covers all three, because prevention eventually fails. Cheap controls with large effects come first: MFA, patching internet-facing systems, removing local administrator rights, offline backups, email filtering. Quantitative analysis from the last lesson shows which expensive controls are worth it.

**Cyber insurance** is a common transfer mechanism:

- *First-party* cover pays your own costs: incident response, forensics, data restoration, business interruption, and sometimes extortion payments where lawful.
- *Third-party* cover pays claims against you: privacy liability, regulatory defence and, where insurable, fines.

Insurers now require controls before they will offer cover (MFA, endpoint detection, backups, patching) and can deny claims if those controls were misrepresented. Policies have **exclusions**: war and state-sponsored attacks under specific wording, prior known incidents, failure to maintain stated controls, and often betterment, meaning improvements made after the incident. Read the policy with counsel *before* an incident, involve the insurer early when one happens (many require you to use their panel of response firms), and remember that insurance pays for some losses but restores neither customers' trust nor lost data.`,
          resources: [
            {
              title: 'NIST SP 800-39: Managing Information Security Risk',
              url: 'https://csrc.nist.gov/pubs/sp/800/39/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Risk framing, assessment, response (accept, avoid, mitigate, share or transfer) and monitoring at organisation level.',
              primary: true,
            },
            {
              title: 'NIST Cybersecurity Framework 2.0 (GV.RM: risk management strategy)',
              url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The Govern function\'s risk management strategy category, including appetite and tolerance statements.',
            },
          ],
          exercises: [
            {
              slug: 'choose-treatment',
              title: 'Choose a treatment',
              prompt: 'Recommend a treatment for each risk, and justify it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'The company stores full card numbers to support refunds, creating a large PCI DSS scope and breach impact.',
                  answer:
                    'Avoid: use the payment provider\'s tokens for refunds, and stop storing card numbers. That removes the risk and most of the compliance scope, which is better than mitigating it.',
                },
                {
                  prompt: 'A ransomware outage of the warehouse system would cost about 1.5 million euros, and you have already deployed EDR, MFA and offline backups.',
                  answer:
                    'Transfer the remaining financial impact with cyber insurance (checking the business-interruption terms and exclusions), while continuing to test recovery. Accept the residual risk formally if it is within appetite.',
                },
                {
                  prompt: 'A minor internal wiki has a low-severity information-disclosure bug, and the fix costs more than any plausible loss.',
                  answer: 'Accept: a recorded decision by the wiki\'s owner, with a review date, possibly with a cheap compensating control such as restricting access to the affected pages.',
                },
              ],
            },
            {
              slug: 'appetite-statements',
              title: 'Write risk appetite statements',
              prompt:
                'Write five risk appetite statements for an online retailer (covering availability, data confidentiality, fraud, third parties and compliance), each concrete enough to decide whether a given risk is acceptable. For each, give one metric and a tolerance that would trigger escalation.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Example: "Availability: the shop must not be unavailable for more than 4 hours in any single incident. Metric: the longest outage per quarter. Escalate to the executive committee if any outage exceeds 2 hours." Keep each tied to a business consequence.',
            },
          ],
          selfAssessment: [
            {
              question: 'List the four risk treatment options with an example of each.',
              answerOutline:
                'Mitigate (MFA against account takeover), transfer (cyber insurance), avoid (stop storing card numbers), accept (a documented decision for a low risk with an expensive fix).',
            },
            {
              question: 'What makes a risk appetite statement useful?',
              answerOutline: 'It is concrete and measurable, tied to business consequences, with metrics and tolerances, so it can decide whether a specific risk is acceptable.',
            },
            {
              question: 'Name three things cyber insurance cannot do.',
              answerOutline:
                'Prevent the incident, restore lost trust or reputation, or remove legal obligations. It may not pay at all if conditions were not met or an exclusion applies, and it does not cover improvements after an incident.',
            },
          ],
          quiz: [
            {
              question: 'Which is an example of avoiding a risk?',
              options: [
                'Buying cyber insurance',
                'Adding MFA',
                'Retiring an internet-facing legacy system instead of securing it',
                'Documenting a risk acceptance',
              ],
              answer: 2,
              explanation: 'Avoidance removes the activity that creates the risk. Insurance transfers it, MFA mitigates it, and documentation records an acceptance.',
            },
            {
              question: 'A company told its insurer that MFA was enforced on all remote access, but a breach began through a VPN account without MFA. What is the main risk to the claim?',
              options: [
                'None: insurers always pay',
                'The insurer may deny or reduce the claim for misrepresentation or failure to maintain a required control',
                'Only the fine is excluded',
                'The insurer will pay twice',
              ],
              answer: 1,
              explanation: 'Insurers price and condition cover on stated controls. Misrepresenting them can void cover, which is why applications must be accurate and controls must actually be in place.',
            },
          ],
        },
        {
          slug: 'third-party-risk',
          title: 'Third-party and supply-chain risk',
          summary:
            'Manage the risk that comes from suppliers: tiering vendors, due diligence with questionnaires and assurance reports, security clauses in contracts, ongoing monitoring, concentration risk and the suppliers of your suppliers.',
          estimatedMinutes: 150,
          objectives: [
            'Tier suppliers by the data and access they have and the services they provide',
            'Run proportionate due diligence: questionnaires, assurance reports, technical evidence',
            'Write the security clauses a contract needs, including breach notification and the right to audit',
            'Monitor suppliers over time, and plan for concentration risk and supplier failure',
          ],
          concepts: [
            'Supplier inventory and tiering (critical, high, moderate, low)',
            'Due diligence: questionnaires (SIG, CAIQ), SOC 2 and ISO 27001 evidence',
            'Contract clauses: security requirements, breach notification time, subprocessors, right to audit, data return and deletion',
            'Ongoing monitoring: reassessment, external ratings, news, incidents',
            'Concentration risk: many functions depending on one provider',
            'Fourth parties: suppliers\' suppliers',
            'Exit plans',
          ],
          explanation: `Modern organisations depend on dozens to thousands of suppliers: cloud and SaaS platforms, payment processors, managed service providers, software vendors, consultants. Many of the largest breaches of recent years started with a supplier: a compromised software update, a managed service provider's remote-management tool, or a file-transfer product's vulnerability exploited at hundreds of customers at once. **Third-party risk management** (TPRM) extends your security programme to the parts of your environment you do not control.

**Know and tier your suppliers.** Keep an inventory recording what each supplier does, what data it holds, what access it has to your systems, and what would happen if it failed. Then **tier** suppliers. A critical tier (holds sensitive data, has privileged access, or runs a service you cannot operate without) gets deep scrutiny. A low tier (a catering company) needs little. Effort should match risk, because sending the same 300-question questionnaire to everyone wastes everyone's time.

**Due diligence** before signing collects evidence in proportion to the tier:

- standard **questionnaires**, such as the Shared Assessments SIG or the Cloud Security Alliance's CAIQ;
- independent assurance reports, such as a **SOC 2 Type II** report or an **ISO 27001** certificate with its scope (module 3 shows how to read them critically);
- for critical suppliers, technical evidence such as penetration-test summaries, architecture reviews and calls with their security team.

Look for gaps that matter to *your* use of the service, not for perfect answers.

**Contracts** turn expectations into obligations. Typical security clauses cover:

- the security requirements the supplier must meet;
- **breach notification** within a fixed time, such as 24 to 72 hours, with cooperation in the investigation;
- notice and approval of **subprocessors** (fourth parties);
- data location, encryption and handling;
- the **right to audit**, or to receive assurance reports annually;
- vulnerability and patch obligations;
- return and certified deletion of data at the end;
- liability and indemnities appropriate to the risk.

Data-protection law adds required terms of its own, such as a GDPR data processing agreement.

**Monitor continuously.** Reassess critical suppliers at least annually. Watch for incidents and news, and use external security ratings with caution: they see only the outside. Track whether contractual obligations are met.

Finally, plan for the supplier failing or being breached. Understand **concentration risk** (how many critical functions depend on one cloud region, one identity provider or one managed service provider), keep **exit plans** for critical suppliers, and include supplier compromise scenarios in incident-response exercises.`,
          resources: [
            {
              title: 'NIST SP 800-161 Rev. 1: Cybersecurity Supply Chain Risk Management Practices',
              url: 'https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Supply-chain risk management at enterprise, mission and operational levels, with example controls and contract considerations.',
              primary: true,
            },
            {
              title: 'NIST Cybersecurity Framework 2.0 (GV.SC: supply chain risk management)',
              url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The supply-chain category of the Govern function: a compact list of what a TPRM programme should achieve.',
            },
          ],
          exercises: [
            {
              slug: 'tier-suppliers',
              title: 'Tier the suppliers',
              prompt: 'Assign each supplier a tier (critical, high, moderate or low) and list the evidence you would require.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A managed service provider with domain-admin access to all servers.',
                  answer:
                    'Critical: privileged access to everything. Require a SOC 2 Type II report or ISO 27001 certificate covering the service, a review of how they protect remote-management tooling (MFA, segmentation, logging), contractual breach notification within 24 hours, and the right to audit.',
                },
                {
                  prompt: 'A SaaS survey tool used by marketing, holding customer email addresses.',
                  answer: 'Moderate: personal data but limited sensitivity and no system access. Require a short questionnaire, a data processing agreement, SSO support, and deletion at contract end.',
                },
                { prompt: 'An office plant-care company with no system access.', answer: 'Low: no data or access. Standard contract terms only.' },
              ],
            },
            {
              slug: 'contract-clauses',
              title: 'Draft security clauses',
              prompt:
                'Draft plain-language security clauses for a contract with a payroll SaaS provider holding employee bank and tax details: security requirements, breach notification (with a time and the information to be provided), subprocessors, assurance (annual SOC 2 Type II), data location, termination (return and deletion), and liability. Mark which clauses you would refuse to drop in negotiation.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Non-negotiables for this kind of data are usually: notification of a suspected breach within 24 to 72 hours with ongoing cooperation, annual independent assurance, notice of new subprocessors, encryption, and certified deletion. Liability caps are commonly negotiated; argue for a higher cap for data breaches than for general claims.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why tier suppliers?',
              answerOutline:
                'To focus effort on the suppliers whose failure or compromise would hurt most (sensitive data, privileged access, critical services), instead of spreading the same effort thinly over all of them.',
            },
            {
              question: 'Name five security clauses for a critical supplier\'s contract.',
              answerOutline:
                'Security requirements; breach notification within a fixed time; subprocessor notice and approval; annual assurance or the right to audit; data location and encryption; return and deletion at the end; liability.',
            },
            {
              question: 'What is concentration risk?',
              answerOutline: 'Many critical functions depending on one supplier, region or component, so a single failure or compromise has widespread impact.',
            },
          ],
          quiz: [
            {
              question: 'Which supplier needs the deepest security due diligence?',
              options: [
                'A managed service provider with administrative access to your servers',
                'An office cleaning company',
                'A conference venue for the annual party',
                'A courier delivering paper mail',
              ],
              answer: 0,
              explanation: 'Privileged access to your systems makes a compromise of the provider a compromise of you, as several large supply-chain attacks through managed service providers have shown.',
            },
            {
              question: 'What does transferring risk to a supplier through a contract not do?',
              options: [
                'Create legal obligations for the supplier',
                'Allow you to claim damages',
                'Require breach notification',
                'Remove your own legal and reputational responsibility when your customers\' data is breached at the supplier',
              ],
              answer: 3,
              explanation: 'Contracts allocate obligations and money. Regulators, customers and the press still hold you responsible for data you entrusted to the supplier.',
            },
          ],
          relatedLessons: ['cybersecurity/secure-development-and-incident-response/software-supply-chain-security'],
        },
      ],
    },
    {
      slug: 'compliance-and-assurance',
      title: 'Compliance, Audit and Assurance',
      description:
        'The obligations organisations must meet and how they prove it: laws, regulations, industry standards and contracts, ISO 27001 management systems, SOC 2 reports, and how auditors test controls.',
      lessons: [
        {
          slug: 'compliance-landscape',
          title: 'The compliance landscape',
          summary:
            'Where security obligations come from (laws, regulations, industry standards and contracts), the main regimes by sector (PCI DSS, HIPAA, SOX, NIS2, DORA), and how to manage overlapping requirements with one control set.',
          estimatedMinutes: 150,
          objectives: [
            'Distinguish obligations from laws, regulations, contractual standards and voluntary frameworks',
            'Summarise PCI DSS, HIPAA\'s Security Rule, SOX IT general controls, NIS2 and DORA, and who each applies to',
            'Explain why compliance is necessary but not sufficient for security',
            'Map overlapping requirements to one set of controls and evidence',
          ],
          concepts: [
            'Sources: laws and regulations, industry standards, contracts, voluntary frameworks',
            'PCI DSS v4.0.1: contractual, for card payments; scope reduction',
            'HIPAA Security Rule: administrative, physical and technical safeguards for health data in the US',
            'SOX IT general controls: access, change management, operations, for financial reporting',
            'NIS2 (EU, essential and important entities) and DORA (EU financial sector)',
            'Compliance vs security',
            'Unified control frameworks and mapping',
          ],
          explanation: `Security obligations come from several sources, with different force:

- **Laws and regulations** are imposed by governments, with regulators and penalties.
- **Industry standards** are often enforced by contract. PCI DSS is not a law, but card brands and banks require it.
- **Contracts** with customers and partners add their own security terms, often by reference to a framework or audit.
- **Voluntary frameworks**, such as NIST CSF and the CIS Controls, are adopted by choice, though contracts or regulators sometimes point to them.

The first job of a compliance programme is to know exactly which apply, to which parts of the business.

The main regimes you will meet:

- **PCI DSS** (version 4.0.1 is current) applies to anyone who stores, processes or transmits payment card data. Its twelve requirements cover network security, secure configuration, protecting stored data, encryption in transit, malware protection, secure development, access control, authentication, physical security, logging, testing and policy. Its most useful lesson is **scope reduction**. Every system that touches card data is in scope, so using a payment provider's hosted fields or tokenisation keeps card data off your systems and shrinks compliance enormously.
- **HIPAA** (in the US) requires covered entities, such as healthcare providers and insurers, and their *business associates* to protect electronic health information. Its **Security Rule** sets administrative, physical and technical safeguards based on risk analysis, and its breach notification rule follows module 5's pattern.
- **SOX** (the US Sarbanes-Oxley Act) requires public companies to maintain controls over financial reporting, including **IT general controls**: access to financial systems, change management, operations and backups. These are tested by external auditors every year.
- **NIS2** (EU) imposes risk-management measures, incident reporting and management accountability on "essential" and "important" entities across many sectors, from energy to digital infrastructure and managed services.
- **DORA** (the EU Digital Operational Resilience Act, applying since January 2025) does the same for the financial sector, including oversight of critical ICT providers.

Others are sector-specific (for example FedRAMP for US government cloud services) or national.

**Compliance is not security.** A regime sets a floor, written for many organisations and updated slowly. An organisation can pass an audit and still be breached through a risk the standard does not address, or through a control that passed on the audit day and failed the week after. Treat compliance requirements as a minimum within a risk-driven programme, and never as the goal.

**Overlaps are the norm.** One company may face PCI DSS, SOC 2 for customers, GDPR and NIS2 at once, with requirements that mostly say the same things in different words. Build **one control set** (often based on ISO 27001 Annex A, the CIS Controls or NIST SP 800-53), **map** each requirement to the controls that satisfy it, and collect evidence once. Governance, risk and compliance (GRC) tools exist largely to manage these mappings.`,
          resources: [
            {
              title: 'PCI Security Standards Council: document library',
              url: 'https://www.pcisecuritystandards.org/document_library/',
              type: 'documentation',
              cost: 'free',
              provider: 'PCI Security Standards Council',
              note: 'PCI DSS v4.0.1, its summary of changes, and the self-assessment questionnaires, which show how scope determines requirements.',
              primary: true,
            },
            {
              title: 'HIPAA Security Rule (HHS)',
              url: 'https://www.hhs.gov/hipaa/for-professionals/security/index.html',
              type: 'documentation',
              cost: 'free',
              provider: 'US Department of Health and Human Services',
              note: 'The rule\'s safeguards, guidance on risk analysis, and resources for small organisations.',
            },
            {
              title: 'NIS2 Directive (EU) 2022/2555',
              url: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj',
              type: 'documentation',
              cost: 'free',
              provider: 'EUR-Lex',
              note: 'Article 21 lists the required risk-management measures, and Article 23 the incident reporting obligations.',
            },
          ],
          exercises: [
            {
              slug: 'which-regimes',
              title: 'Which regimes apply?',
              prompt: 'List the main security and privacy obligations for each organisation, and say where each comes from.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A US online shop selling to customers in the EU, taking card payments on its own checkout page.',
                  answer:
                    'PCI DSS (contractual, through its acquiring bank), with a large scope because card data passes through its page; the GDPR (it targets EU customers); US state breach and privacy laws; and any customer contracts. Moving to a hosted payment page would greatly reduce PCI DSS scope.',
                },
                {
                  prompt: 'A US company providing billing software to hospitals, with access to patient records.',
                  answer: 'HIPAA as a business associate (with a business associate agreement), state privacy and breach laws, and customer contracts, which typically demand a SOC 2 report or HITRUST certification.',
                },
                {
                  prompt: 'A German managed service provider running IT for mid-sized manufacturers.',
                  answer: 'NIS2 as implemented in German law (managed service providers are in scope), the GDPR as a processor for customers\' personal data, and customer contracts (often ISO 27001).',
                },
              ],
            },
            {
              slug: 'control-mapping',
              title: 'Map requirements to one control',
              prompt:
                'Choose one control, "multi-factor authentication for all remote and privileged access". Find the requirement it helps satisfy in PCI DSS v4.0.1 (requirement 8), the HIPAA Security Rule (person or entity authentication), ISO 27001 Annex A (secure authentication), NIST CSF 2.0 (PR.AA) and SOC 2\'s common criteria (CC6). Write one control description and an evidence list that would satisfy all five.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Evidence typically includes the identity provider\'s policy configuration, a report of users and their enrolled MFA methods, a list of exceptions with approvals, and a sample of logons showing MFA. Note where one framework is stricter than the others (for example PCI DSS on MFA into the cardholder data environment).',
            },
          ],
          selfAssessment: [
            {
              question: 'Is PCI DSS a law? Who enforces it, and how?',
              answerOutline: 'No. It is an industry standard enforced through contracts with card brands, acquiring banks and payment processors, with fines, higher fees or loss of card acceptance for non-compliance.',
            },
            {
              question: 'Why is compliance necessary but not sufficient for security?',
              answerOutline:
                'Regimes set generic minimum controls, update slowly, and are checked at points in time. Risks specific to the organisation, and controls that fail between audits, are outside what a pass guarantees.',
            },
            {
              question: 'How do organisations handle overlapping requirements efficiently?',
              answerOutline: 'One unified control set, mapped to each regime\'s requirements, with evidence collected once and reused across audits.',
            },
          ],
          quiz: [
            {
              question: 'What is the most effective way to reduce PCI DSS effort for an online shop?',
              options: [
                'Encrypt the card database with a stronger key',
                'Keep card data off your systems entirely, using a payment provider\'s hosted payment page or tokenisation',
                'Store card numbers only for 30 days',
                'Buy more firewalls',
              ],
              answer: 1,
              explanation:
                'Scope is every system that stores, processes or transmits card data (or can affect its security). Keeping card data out of your environment removes most requirements. The other options keep you fully in scope.',
            },
            {
              question: 'Which EU regulation specifically targets the digital operational resilience of financial entities and their ICT providers?',
              options: ['NIS2', 'The GDPR', 'DORA', 'The ePrivacy Directive'],
              answer: 2,
              explanation:
                'DORA applies to banks, insurers, investment firms and others, and to oversight of their critical ICT providers. NIS2 covers many sectors more broadly, and the GDPR concerns personal data.',
            },
          ],
        },
        {
          slug: 'iso-27001-isms',
          title: 'ISO/IEC 27001 and the ISMS',
          summary:
            'How an information security management system works: scope, context, leadership, risk assessment and treatment, the Statement of Applicability, operation and monitoring, internal audit and management review, and the certification cycle.',
          estimatedMinutes: 180,
          objectives: [
            'Describe the ISO 27001 clauses 4 to 10 as a plan-do-check-act management cycle',
            'Define an ISMS scope that is meaningful to customers and achievable',
            'Produce a risk treatment plan and a Statement of Applicability',
            'Explain the certification process: stage 1 and stage 2 audits, surveillance audits, recertification and nonconformities',
          ],
          concepts: [
            'ISMS: a managed system, not a set of documents',
            'Clauses: 4 context, 5 leadership, 6 planning, 7 support, 8 operation, 9 performance evaluation, 10 improvement',
            'Scope statement and interested parties',
            'Risk assessment and treatment methodology',
            'Statement of Applicability (SoA) for the 93 Annex A controls',
            'Internal audit and management review',
            'Certification: stage 1, stage 2, surveillance, recertification; major and minor nonconformities',
          ],
          explanation: `ISO/IEC 27001 does not tell you which firewall to buy. It requires an **information security management system** (ISMS): a way of running security as a managed, measured and continually improving process. Its mandatory clauses follow a plan-do-check-act cycle.

- **Context (clause 4).** Understand the organisation, the *interested parties* (customers, regulators, staff) and their requirements, and define the **scope**: which locations, services, systems and people the ISMS covers. A scope of "the SaaS platform, its supporting cloud infrastructure, and the engineering and operations teams" is specific and meaningful. Customers should check the scope of any certificate they rely on, because a certificate covering only the head office says nothing about the product.
- **Leadership (5).** Top management commits to the ISMS, sets a security policy and assigns roles and responsibilities.
- **Planning (6).** Define a **risk assessment methodology** and apply it. Decide how to treat each risk. Select the controls needed, compare them with **Annex A**, and record the result in the **Statement of Applicability**: each of the 93 Annex A controls, whether it is included, why, and its implementation status. Set measurable security objectives.
- **Support (7).** Provide resources, competence, awareness, communication and documented information.
- **Operation (8).** Carry out the plans: run the risk treatments and controls, and reassess risks when things change.
- **Performance evaluation (9).** Monitor and measure, run **internal audits** of the ISMS, and hold **management reviews** in which leadership examines results, risks and changes and makes decisions.
- **Improvement (10).** Handle **nonconformities** (failures to meet a requirement) with root-cause analysis and corrective action, and improve continually.

ISO/IEC 27002 gives guidance on implementing each Annex A control.

**Certification** is done by an accredited certification body:

1. A **stage 1** audit reviews the documentation and readiness.
2. A **stage 2** audit tests whether the ISMS actually operates as described, by sampling records, interviewing staff and observing controls.
3. **Surveillance audits** follow every year.
4. **Recertification** comes after three years.

Findings are *major nonconformities* (a requirement not met at all, or a systemic failure, which blocks certification until corrected) or *minor* ones (an isolated lapse, which needs a corrective action plan).

The common failure mode is to treat ISO 27001 as paperwork: documents written for the auditor, a risk assessment done once, management reviews held in name only. Auditors increasingly catch this, and so do incidents. The real value is the loop: risks are reassessed, controls measured, problems found by internal audit fixed, and leadership kept informed and responsible.`,
          resources: [
            {
              title: 'ISO/IEC 27001 (standard page)',
              url: 'https://www.iso.org/standard/27001',
              type: 'documentation',
              cost: 'paid',
              provider: 'International Organization for Standardization',
              note: 'The standard itself is paid. The summary page describes its scope, and the 2022 revision\'s structure is widely documented.',
              primary: true,
            },
            {
              title: 'NIST Cybersecurity Framework: informative references',
              url: 'https://www.nist.gov/cyberframework',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Free mappings between CSF 2.0 and ISO 27001 controls, useful for understanding Annex A without the standard in hand.',
            },
          ],
          exercises: [
            {
              slug: 'scope-statement',
              title: 'Write a scope and a slice of the SoA',
              prompt:
                'For a 300-person SaaS company, write an ISMS scope statement (services, locations, teams, exclusions and their justification) and a Statement of Applicability extract covering ten Annex A controls of your choice. For each control, give included or excluded, the justification (linked to a risk or requirement), the implementation status, and the evidence an auditor would look at.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Exclusions must be justified, for example physical controls for a data centre you do not operate (covered by the cloud provider\'s assurance). Do not exclude controls merely because they are not yet implemented. Mark those as included and planned, linked to the risk treatment plan.',
            },
            {
              slug: 'nonconformity-grading',
              title: 'Major or minor?',
              prompt: 'Grade each audit finding as a major or minor nonconformity, and give the corrective action.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'No management review has taken place since the ISMS was launched 14 months ago.',
                  answer:
                    'Major: a whole required process (clause 9.3) has not operated. Hold a management review covering all required inputs, set a schedule, and find out why it was missed (no owner, no time set aside).',
                },
                {
                  prompt: 'In a sample of 25 leavers, one account was disabled 9 days after departure instead of within 24 hours, as the standard requires.',
                  answer:
                    'Minor: an isolated lapse in an operating control. Investigate the cause (a missed HR notification), fix the process (automated deprovisioning from the HR system), and check other leavers for the same gap.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the Statement of Applicability?',
              answerOutline:
                'A document listing every Annex A control: whether it is included or excluded, the justification (linked to risks and requirements), and its implementation status. It links the risk assessment to the controls.',
            },
            {
              question: 'Describe the ISO 27001 certification cycle.',
              answerOutline: 'A stage 1 documentation and readiness review, a stage 2 audit of operation, annual surveillance audits, and recertification every three years. Major nonconformities block certification until corrected.',
            },
            {
              question: 'Why should customers check the scope of a supplier\'s ISO 27001 certificate?',
              answerOutline: 'A certificate only covers its stated scope. If the product, the locations or the teams that serve the customer are outside it, it gives no assurance about them.',
            },
          ],
          quiz: [
            {
              question: 'Which ISO 27001 clause requires top management to review the ISMS at planned intervals?',
              options: ['Clause 9, performance evaluation (management review)', 'Clause 7, support', 'Annex A', 'Clause 4, context'],
              answer: 0,
              explanation:
                'Management review is part of clause 9, together with monitoring and internal audit. Annex A is the list of controls, and clause 4 is about context and scope.',
            },
            {
              question: 'A supplier\'s ISO 27001 certificate covers "the head office in Lisbon". You use its SaaS product hosted in the cloud. What does the certificate tell you about the product?',
              options: [
                'That the product is fully secure',
                'That the product meets all Annex A controls',
                'Only that the cloud provider is certified',
                'Little or nothing, because the product and its operations are outside the certified scope',
              ],
              answer: 3,
              explanation: 'Certificates apply only to their scope. Ask for one covering the service you use, or for other assurance such as a SOC 2 report on the product.',
            },
          ],
        },
        {
          slug: 'soc-2-reports',
          title: 'SOC 2 reports and how to read them',
          summary:
            'What a SOC 2 attestation is: the trust services criteria, Type I and Type II reports, the auditor\'s opinion, testing exceptions, complementary user entity controls, carve-outs and bridge letters.',
          estimatedMinutes: 150,
          objectives: [
            'Explain what a SOC 2 report attests to, and the five trust services criteria',
            'Distinguish Type I (design at a point in time) from Type II (operating effectiveness over a period)',
            'Read the sections of a report critically: opinion, system description, controls, tests and exceptions',
            'Identify complementary user entity controls and carved-out subservice organisations, and what they mean for you',
          ],
          concepts: [
            'SOC 2: an attestation by a CPA firm under AICPA standards',
            'Trust services criteria: security (common criteria), availability, processing integrity, confidentiality, privacy',
            'Type I vs Type II; the audit period',
            'Opinion: unqualified, qualified, adverse',
            'Tests of controls and exceptions (deviations)',
            'Complementary user entity controls (CUECs)',
            'Subservice organisations (carve-out vs inclusive) and bridge letters',
          ],
          explanation: `When a supplier says it is "SOC 2 compliant", it usually means it has a **SOC 2 report**: an attestation by an independent CPA firm, under AICPA standards, on the supplier's controls relevant to the **trust services criteria**:

- **Security**, the common criteria, always included: governance, risk assessment, logical and physical access, system operations, change management.
- **Availability**, **processing integrity**, **confidentiality** and **privacy**, which are optional and chosen by the supplier.

There is no "SOC 2 certificate" and no pass mark. The value is in the report, which customers obtain under a non-disclosure agreement and should actually read.

**Type I or Type II.** A **Type I** report gives the auditor's opinion on whether controls were suitably *designed* and in place *at a point in time*. A **Type II** report also tests whether they *operated effectively over a period*, typically 6 to 12 months. Type II is what you want from an important supplier, because a control that existed on one day proves little.

A report has standard sections:

- The **auditor's opinion**. *Unqualified* means clean. *Qualified* means some criteria were not met, so read why. *Adverse* is rare and serious.
- **Management's assertion**.
- The **system description**: what services, infrastructure, software, people and data are in scope. Check that it covers what you buy.
- The **controls and the auditor's tests**, with results.

Read the test results closely. **Exceptions** (deviations), such as "for 3 of 40 sampled changes, approval was not documented", can be harmless or important, depending on the control and on management's response.

Two parts of the report put work back on you or on others:

- **Complementary user entity controls** (CUECs) are controls *you*, the customer, must operate for the supplier's controls to work. For example: "user entities are responsible for removing access for their own departed employees", or "for enabling MFA for their users". If you do not do them, the report's assurance does not apply to your use.
- **Subservice organisations**, such as the supplier's cloud host, are usually **carved out**: excluded from the testing, so you must obtain their reports separately. Check what the supplier says about monitoring them.

Reports cover a past period. If the latest one ended months ago, ask for a **bridge letter** (management's statement that nothing material has changed since) and note when the next report is due.

Reading a SOC 2 report well means asking whether the scope matches your use, whether the controls you care about were tested and passed, what the exceptions mean, and which obligations it hands back to you.`,
          resources: [
            {
              title: 'System and Organization Controls: the SOC suite, including SOC 2 (AICPA)',
              url: 'https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2',
              type: 'documentation',
              cost: 'free',
              provider: 'AICPA and CIMA',
              note: 'The official description of SOC 2, with links to the trust services criteria and guidance for report users.',
              primary: true,
            },
            {
              title: 'NIST SP 800-161 Rev. 1 (supplier assurance)',
              url: 'https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'How assurance reports fit into supplier risk management, alongside contracts and monitoring.',
            },
          ],
          exercises: [
            {
              slug: 'read-the-report',
              title: 'Read a SOC 2 extract',
              prompt: `A file-sharing supplier's SOC 2 Type II report (period 1 January to 31 December) contains:

- An unqualified opinion on the security and availability criteria.
- A system description covering the web application and API, hosted on a major cloud provider (carved out).
- Exception: "For 2 of 25 sampled terminated employees, access was removed 6 and 11 days after termination." Management response: "Process automated in October."
- CUEC: "User entities are responsible for configuring SSO and MFA for their users, and for reviewing their users' access."

Today is 15 May of the following year. What do you conclude, and what do you ask the supplier or do yourself?`,
              kind: 'reading',
              difficulty: 2,
              answer:
                'The security controls were tested over a full year and largely worked (unqualified opinion). The deprovisioning exception is real but was fixed in October, so ask for evidence of the automated process and whether any late removals were misused. You must obtain the cloud provider\'s own report for the carved-out hosting. You must configure SSO and MFA and review your own users, because the report assumes you do. The period ended four and a half months ago, so ask for a bridge letter and the date of the next report.',
            },
            {
              slug: 'type-i-vs-ii',
              title: 'Type I or Type II?',
              prompt: 'Answer each question.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A start-up offers a SOC 2 Type I report dated last month as evidence for a critical integration. Is that enough?',
                  answer:
                    'It shows the controls were designed and in place on that date, not that they work over time. For a critical supplier, accept it only as a start, with a commitment to a Type II report (and its date), plus your own additional checks in the meantime.',
                },
                {
                  prompt: 'What does a qualified opinion mean?',
                  answer: 'The auditor concluded that, apart from specific matters described, the criteria were met. Those matters are failures that need to be read and judged against your use of the service.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between a SOC 2 Type I and a Type II report?',
              answerOutline: 'Type I: suitability of design at a point in time. Type II: design and operating effectiveness, tested over a period (typically 6 to 12 months).',
            },
            {
              question: 'What are complementary user entity controls?',
              answerOutline:
                'Controls the customer must operate for the supplier\'s controls to achieve their objectives (for example managing their own users\' access and MFA). Without them, the report\'s assurance does not hold for that customer.',
            },
            {
              question: 'What is a carve-out, and what must you do about it?',
              answerOutline: 'A subservice organisation (such as the cloud host) excluded from the auditor\'s testing. Obtain and review that organisation\'s own assurance separately.',
            },
          ],
          quiz: [
            {
              question: 'A SOC 2 report lists, as a complementary user entity control, that customers must enable MFA for their users. You have not. What follows?',
              options: [
                'Nothing: the supplier\'s report covers it',
                'The supplier\'s controls may not achieve their objectives for your use, so you must enable MFA',
                'The report is invalid',
                'The auditor must reissue the report',
              ],
              answer: 1,
              explanation: 'CUECs are the customer\'s side of the shared controls. The report assumes you perform them, and your own gap is not covered by it.',
            },
            {
              question: 'What does a SOC 2 Type II report test that a Type I report does not?',
              options: [
                'Whether controls exist on paper',
                'Whether the supplier is profitable',
                'Whether controls operated effectively throughout a defined period',
                'Whether the supplier holds an ISO 27001 certificate',
              ],
              answer: 2,
              explanation: 'Type II adds operating effectiveness over time, through sampled testing across the period. Type I only covers design at a point in time.',
            },
          ],
        },
        {
          slug: 'audits-and-control-testing',
          title: 'Audits and control testing',
          summary:
            'How auditors test controls: design versus operating effectiveness, populations and sampling, evidence and its reliability, deviation rates, writing findings that get fixed, and continuous control monitoring.',
          estimatedMinutes: 180,
          objectives: [
            'Distinguish testing a control\'s design from testing its operating effectiveness',
            'Select a sample from a population, and evaluate the deviation rate against a tolerable rate',
            'Judge the reliability of evidence: system-generated, independent, observed or inquired',
            'Write audit findings with condition, criteria, cause, effect and recommendation',
            'Explain how continuous control monitoring replaces some sampling with testing of every item',
          ],
          concepts: [
            'Test of design vs test of operating effectiveness',
            'Population, sample, systematic and random sampling',
            'Deviation (exception) rate and tolerable deviation rate',
            'Evidence hierarchy: system-generated and independent over inquiry',
            'Walkthroughs and re-performance',
            'Findings: condition, criteria, cause, effect, recommendation',
            'Continuous control monitoring and full-population testing',
          ],
          explanation: `Audits ask two questions about each control:

- **Is it designed well?** Would it, if operated as described, meet its objective? A *walkthrough* follows one transaction end to end to confirm the design is as documented.
- **Does it operate effectively?** Did it actually work, consistently, over the period?

The second question needs **testing** against a **population**, the complete set of items the control should have covered: every change deployed to production this year, every new privileged account, every leaver.

Testing every item is often impractical by hand, so auditors **sample**. *Random* sampling picks items by chance. *Systematic* sampling picks every *k*-th item from a random start. The sample size grows with the control's frequency and importance: a few items for a control performed quarterly, 25 to 60 for one performed daily or on every transaction. For each sampled item, the auditor checks the evidence and records **deviations**, items where the control did not work. The **deviation rate** in the sample is compared with a **tolerable rate** set in advance (often zero to 5% for key controls). If the rate exceeds it, the control is judged ineffective, or the auditor extends the sample to find out whether the problem is isolated.

**Evidence** varies in reliability:

1. Most reliable: evidence the auditor obtains directly or **re-performs** (recomputing the access review, inspecting the system configuration).
2. Then **system-generated**, independent records (deployment logs showing an approval by someone other than the author).
3. Then documents prepared by the people being audited.
4. Weakest: **inquiry** (asking people), which never stands alone.

Auditors also check that the population itself is complete. A perfect sample from an incomplete list proves nothing.

A good **finding** has five parts, so that it gets fixed rather than argued about:

- **Condition**: what was found.
- **Criteria**: the requirement it was measured against.
- **Cause**: why it happened.
- **Effect**: the risk it creates.
- **Recommendation**.

For example: "2 of 20 sampled production changes were deployed without independent approval (condition); the change management standard requires approval by someone other than the author (criteria); the pipeline allows authors to approve their own pull requests (cause); untested or malicious changes can reach production (effect); enforce branch protection requiring a different approver (recommendation)."

Increasingly, controls are tested by **continuous control monitoring**. Scripts or GRC tools check the *whole* population automatically and continuously (every change, every account, every bucket), so sampling and point-in-time testing give way to evidence for 100% of items.

\`\`\`interactive
python
{"title": "Sample and test a change-management control", "caption": "Take a systematic sample (every 10th ticket from index 3), count deviations (not approved, or approved by the author), and compare the rate with the tolerable rate. Then test the whole population, as continuous monitoring would."}
---
tickets = [{"id": i, "author": f"dev{i % 5}",
            "approver": f"dev{i % 5}" if i in (77, 103) else "lead",
            "approved": i not in (13, 150)} for i in range(200)]

def is_deviation(t):
    return False  # your code here

def test_control(population, start, step, tolerable=0.05):
    sample = population[start::step]
    deviations = []  # ids of deviating items in the sample
    rate = 0.0
    effective = True
    return len(sample), deviations, rate, effective

print(test_control(tickets, 3, 10))
# --- tests ---
n, dev, rate, eff = test_control(tickets, 3, 10)
assert n == 20, "every 10th ticket from index 3 gives 20 items"
assert dev == [13, 103], "ticket 13 was not approved and ticket 103 was self-approved"
assert rate == 0.1 and eff is False, "a 10% deviation rate exceeds the 5% tolerable rate"
assert sorted(t["id"] for t in tickets if is_deviation(t)) == [13, 77, 103, 150], "testing the whole population finds all four deviations"
\`\`\``,
          resources: [
            {
              title: 'NIST SP 800-53A Rev. 5: Assessing Security and Privacy Controls',
              url: 'https://csrc.nist.gov/pubs/sp/800/53/a/r5/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Assessment methods (examine, interview, test), depth and coverage, and assessment procedures for each control.',
              primary: true,
            },
            {
              title: 'IIA: Global Internal Audit Standards',
              url: 'https://www.theiia.org/en/standards/2024-standards/global-internal-audit-standards/',
              type: 'documentation',
              cost: 'free',
              provider: 'Institute of Internal Auditors',
              note: 'The standards for internal audit, including evidence, findings and communication of results.',
            },
          ],
          exercises: [
            {
              slug: 'write-a-finding',
              title: 'Write findings that get fixed',
              prompt:
                'From the sample test above, and from one of your own: a quarterly access review that was performed for three quarters but not the fourth, write two complete findings (condition, criteria, cause, effect, recommendation). Then write management\'s response for each, with an owner and a date, and say how the auditor would verify the fix.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Find a real cause, not "human error": for the access review, perhaps the reviewer left and the task had no backup owner. Verification is usually re-testing at a later date (for example sampling the next two quarters\' reviews) or inspecting the new technical control (such as branch protection settings).',
            },
            {
              slug: 'evidence-reliability',
              title: 'Rank the evidence',
              prompt:
                'Rank these pieces of evidence for the control "privileged access is reviewed quarterly", from most to least reliable, and explain why: (a) the IT manager says the review is done every quarter; (b) a spreadsheet of reviewed accounts with a sign-off date, prepared by the IT manager; (c) the identity system\'s access-review campaign export, showing reviewers, decisions and timestamps; (d) the auditor\'s own comparison of the privileged-group membership with the approved list.',
              kind: 'problem',
              difficulty: 1,
              answer:
                'Most reliable first: (d) the auditor\'s own re-performance; (c) system-generated records from an independent system; (b) a document prepared by the control owner, which could be created after the fact; (a) inquiry, which cannot stand alone.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between testing design and testing operating effectiveness?',
              answerOutline:
                'Design: whether the control, as described, would meet its objective (often checked with a walkthrough). Operating effectiveness: whether it actually worked consistently over the period, tested on a sample or the whole population.',
            },
            {
              question: 'What are the five parts of a good audit finding?',
              answerOutline: 'Condition, criteria, cause, effect and recommendation.',
            },
            {
              question: 'Why must auditors check that the population is complete?',
              answerOutline: 'A sample only represents the population it was drawn from. If items are missing (for example changes deployed outside the pipeline), the deviations they hide are never tested.',
            },
          ],
          quiz: [
            {
              question: 'Which evidence is least reliable on its own?',
              options: [
                'The auditor re-performing the control',
                'A system-generated log from an independent system',
                'A screenshot of the configuration taken by the auditor',
                'The control owner saying the control always works',
              ],
              answer: 3,
              explanation: 'Inquiry is the weakest evidence and must be corroborated. Re-performance and independent system records are the strongest.',
            },
            {
              question: 'A sample of 40 changes finds 1 deviation, and the tolerable rate is 5%. What is the usual conclusion?',
              options: [
                'The control is ineffective',
                'The deviation rate is 2.5%, within the tolerable rate, so the control can be considered effective (while understanding the single deviation)',
                'The sample must be discarded',
                'The deviation rate is 40%',
              ],
              answer: 1,
              explanation:
                '1 / 40 = 2.5%, below 5%. Auditors still investigate the cause of the deviation, and a deviation in a critical control may call for more testing.',
            },
          ],
        },
      ],
    },
    {
      slug: 'privacy-and-data-protection',
      title: 'Privacy and Data Protection',
      description:
        'Protecting people, not only data: privacy principles, the GDPR in practice, US and other national privacy laws, and the engineering that makes privacy real (data maps, minimisation, retention, de-identification and data subject requests).',
      lessons: [
        {
          slug: 'privacy-principles',
          title: 'Privacy principles',
          summary:
            'What privacy protects and how it differs from security, what counts as personal data, the fair information practice principles, and privacy by design and by default.',
          estimatedMinutes: 120,
          objectives: [
            'Explain how privacy differs from confidentiality and security',
            'Decide whether data is personal data, including indirect identifiers and inferences',
            'Apply the fair information practice principles to a system',
            'Explain privacy by design and by default, with examples',
          ],
          concepts: [
            'Privacy: appropriate use of information about people',
            'Personal data: any information relating to an identified or identifiable person',
            'Direct and indirect identifiers; combinations; inferences',
            'Special categories (sensitive data): health, biometrics, religion, sexual orientation and others',
            'Fair information practice principles: notice, choice, purpose limitation, minimisation, accuracy, security, access, accountability',
            'Privacy by design and by default',
            'The NIST Privacy Framework',
          ],
          explanation: `Security protects information from unauthorised access. **Privacy** asks a different question: is the organisation's *authorised* use of information about people appropriate? A perfectly secure system can still violate privacy, by collecting more than it needs, using data for purposes people were never told about, keeping it forever, or sharing it with partners in ways people would not expect. Many privacy harms come from the organisation itself, not from attackers.

**Personal data** is broader than people expect. Under the GDPR it is any information relating to an identified or *identifiable* person, directly (name, email) or **indirectly**, through identifiers such as device IDs, IP addresses, cookie IDs and location traces, or through combinations: date of birth, postcode and gender together identify most people. **Inferences** count too. A model's prediction that someone is pregnant or in debt is personal data about them. Some categories are especially sensitive (health, genetic and biometric data, religion, ethnicity, sexual orientation, political opinions, union membership) and get stricter rules almost everywhere.

The **fair information practice principles** (FIPPs), developed from the 1970s onwards, underlie most privacy laws:

- **Notice**: tell people what you collect and why.
- **Choice and consent**: where appropriate, let people decide.
- **Purpose limitation**: use data only for the purposes collected, or compatible ones.
- **Data minimisation**: collect only what you need.
- **Accuracy**: keep data correct.
- **Retention limits**: keep it only as long as needed.
- **Security**.
- **Access and correction**: let people see and fix their data.
- **Accountability**: be able to show you follow the rules.

**Privacy by design** means building these principles into systems from the start rather than adding them later. Collect fewer fields. Pseudonymise analytics. Separate identity data from usage data. Delete on a schedule. Give people a clear view of their data. **Privacy by default** means the most protective settings apply unless someone chooses otherwise: profiles private, optional tracking off, the minimum data shared. Both are legal requirements under the GDPR (Article 25), and good engineering everywhere.

The **NIST Privacy Framework** organises privacy risk management much as the CSF organises security (Identify, Govern, Control, Communicate, Protect), and maps neatly onto it. The Data Ethics and Policy course explores the ethical foundations of privacy in more depth. This module focuses on what organisations must do in practice.`,
          resources: [
            {
              title: 'NIST Privacy Framework',
              url: 'https://www.nist.gov/privacy-framework',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The framework, its relationship to the CSF, and guidance on privacy risk assessment.',
              primary: true,
            },
            {
              title: 'GDPR Article 4 (definitions) and Article 25 (data protection by design and by default)',
              url: 'https://gdpr-info.eu/art-25-gdpr/',
              type: 'documentation',
              cost: 'free',
              provider: 'gdpr-info.eu',
              note: 'The legal duty to build privacy in; follow the link to Article 4 for the definition of personal data.',
            },
          ],
          exercises: [
            {
              slug: 'is-it-personal-data',
              title: 'Is it personal data?',
              prompt: 'Say whether each item is personal data (under the GDPR\'s definition), and why.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A table of website visits with a random cookie ID, pages viewed and timestamps, but no names.',
                  answer: 'Yes. A persistent cookie ID singles out one browser and, combined with other data, an identifiable person. The GDPR treats online identifiers as personal data.',
                },
                {
                  prompt: 'The total number of visitors per country per day.',
                  answer: 'No, if properly aggregated so that no individual can be identified (with care for very small counts, which can single people out).',
                },
                {
                  prompt: 'A churn model\'s score saying a named customer is 82% likely to cancel.',
                  answer: 'Yes. It is an inference about an identified person, and that is personal data, with the same obligations (accuracy, access, purpose).',
                },
              ],
            },
            {
              slug: 'privacy-by-design-review',
              title: 'Redesign for privacy',
              prompt:
                'A fitness app collects name, email, date of birth, precise GPS traces of every run, heart rate, contacts (to "find friends"), and shares activity publicly by default, keeping everything forever. Redesign it using privacy by design and by default: for each data item, decide whether to collect it, how to protect it, the default setting, and the retention period. Explain each choice.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Consider an optional year of birth instead of a full date, GPS kept on the device or trimmed near the start and end of runs (to hide home addresses), heart rate treated as health data with explicit consent, contact matching only on request and with hashing, private-by-default profiles, and deletion of raw traces after a set period.',
            },
          ],
          selfAssessment: [
            {
              question: 'How does privacy differ from security?',
              answerOutline:
                'Security protects data against unauthorised access. Privacy concerns whether authorised collection, use, sharing and retention of information about people is appropriate, fair and lawful.',
            },
            {
              question: 'Give three examples of indirect identifiers.',
              answerOutline: 'Device or cookie IDs, IP addresses, precise location traces, and combinations such as date of birth with postcode and gender.',
            },
            {
              question: 'What is privacy by default?',
              answerOutline: 'Systems apply the most privacy-protective settings automatically (minimal collection, private profiles, optional processing off) unless the person actively chooses otherwise.',
            },
          ],
          quiz: [
            {
              question: 'Which of these is most clearly a privacy problem rather than a security problem?',
              options: [
                'An attacker steals the customer database',
                'A server is unpatched',
                'A phishing email compromises an account',
                'The company uses customers\' purchase history for a new profiling purpose they were never told about',
              ],
              answer: 3,
              explanation: 'Nothing was accessed without authorisation. The harm comes from the organisation\'s own use of the data beyond its stated purpose. The others are security failures, though they cause privacy harm too.',
            },
            {
              question: 'Is a hashed email address personal data?',
              options: [
                'Usually yes, because the same hash identifies the same person across datasets and can often be matched or reversed against known addresses',
                'No, because hashing anonymises it',
                'Only if the hash is MD5',
                'Only in the United States',
              ],
              answer: 0,
              explanation:
                'Hashing is pseudonymisation, not anonymisation. A stable hash still singles out a person and links records, and email addresses are easy to guess and hash.',
            },
          ],
          relatedLessons: ['data-ethics-and-policy/privacy/what-privacy-protects'],
        },
        {
          slug: 'gdpr-in-practice',
          title: 'The GDPR in practice',
          summary:
            'What the GDPR requires: its scope, controllers and processors, the six lawful bases, data subjects\' rights, records and DPIAs, data protection officers, international transfers, breach notification and enforcement.',
          estimatedMinutes: 210,
          objectives: [
            'Decide whether the GDPR applies to an organisation, including outside the EU',
            'Distinguish controllers from processors and their obligations',
            'Choose the correct lawful basis for a processing activity',
            'Handle data subjects\' rights requests within the required time',
            'Know when a DPIA, a DPO and transfer safeguards are required, and the breach notification rules',
          ],
          concepts: [
            'Territorial scope: EU establishment, or offering goods and services to or monitoring people in the EU',
            'Controller vs processor; Article 28 processing agreements',
            'Six lawful bases: consent, contract, legal obligation, vital interests, public task, legitimate interests',
            'Rights: access, rectification, erasure, restriction, portability, objection, and rights about automated decisions',
            'Records of processing (Article 30) and DPIAs (Article 35)',
            'Data protection officer (Article 37)',
            'Transfers: adequacy (including the EU-US Data Privacy Framework), standard contractual clauses',
            'Breach notification: 72 hours to the authority; individuals when high risk; fines up to 20 million euros or 4% of turnover',
          ],
          explanation: `The EU **General Data Protection Regulation** (GDPR), in force since 2018, is the most influential privacy law in the world, and its structure has been copied widely. The UK applies an almost identical version, the UK GDPR.

**Scope.** It applies to organisations established in the EU, and to organisations anywhere that **offer goods or services to people in the EU** or **monitor their behaviour** (for example by tracking and profiling). A US company with an EU-facing website, EU prices and shipping falls under it.

**Controllers and processors.** The **controller** decides why and how personal data is processed, and carries primary responsibility. A **processor** processes on the controller's behalf, as a cloud provider or payroll service does. Processors must act only on documented instructions, under a contract with the terms Article 28 requires (a data processing agreement), with security measures, confidentiality and approval of sub-processors.

**Lawful basis.** Every processing activity needs one of **six lawful bases**:

1. **Consent**: freely given, specific, informed and unambiguous, and as easy to withdraw as to give.
2. **Contract**: necessary to perform a contract with the person.
3. **Legal obligation**.
4. **Vital interests**: protecting someone's life.
5. **Public task**.
6. **Legitimate interests**: balanced against the person's interests and rights.

Choose the basis *before* processing and record it. Consent is not always best: if processing is genuinely needed to deliver what someone signed up for, *contract* is the honest basis, and consent that cannot really be refused is not valid. Special-category data needs an additional condition, such as explicit consent.

**Rights.** People can request **access** to their data, **rectification**, **erasure** (the "right to be forgotten", with exceptions), **restriction**, **portability**, and **objection** (absolute for direct marketing), and they have rights concerning solely **automated decisions** with significant effects. Requests must normally be answered within **one month**, which can be extended by two further months for complex cases.

**Accountability** means being able to show compliance:

- **Records of processing activities** (Article 30) describe what is processed, why, about whom, with whom it is shared, where it goes and for how long.
- A **data protection impact assessment** (DPIA, Article 35) is required before processing likely to result in high risk: large-scale special-category data, systematic monitoring, new technologies, profiling with significant effects.
- A **data protection officer** (DPO) is required for public bodies, and for organisations whose core activities involve large-scale monitoring or special-category data.

**International transfers** out of the European Economic Area need a mechanism. That can be an **adequacy decision** (for example for the UK, Japan, and US companies certified under the **EU-US Data Privacy Framework** since 2023), **standard contractual clauses** with a transfer risk assessment, or binding corporate rules.

**Breaches.** Personal-data breaches must be reported to the supervisory authority **within 72 hours** of becoming aware, unless unlikely to result in risk to people, and to the affected people **without undue delay** when the risk to them is high. Every breach must be documented internally.

**Enforcement.** Fines reach **20 million euros or 4% of global annual turnover**, whichever is higher, for the most serious infringements. Regulators can also order processing to stop, which can hurt more than a fine.`,
          resources: [
            {
              title: 'General Data Protection Regulation (consolidated text)',
              url: 'https://gdpr-info.eu/',
              type: 'documentation',
              cost: 'free',
              provider: 'gdpr-info.eu',
              note: 'The full text with recitals, organised by article. Read Articles 3, 5, 6, 12 to 22, 25, 28, 30, 33 to 35 and 44 to 49.',
              primary: true,
            },
            {
              title: 'UK GDPR guidance and resources (ICO)',
              url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/',
              type: 'documentation',
              cost: 'free',
              provider: 'Information Commissioner\'s Office',
              note: 'Practical guidance on lawful bases, rights, DPIAs and breaches. The UK GDPR closely mirrors the EU text.',
            },
            {
              title: 'European Data Protection Board: guidelines',
              url: 'https://www.edpb.europa.eu/our-work-tools/general-guidance/guidelines-recommendations-best-practices_en',
              type: 'documentation',
              cost: 'free',
              provider: 'European Data Protection Board',
              note: 'Authoritative EU guidance on consent, legitimate interests, breach notification, transfers and more.',
            },
          ],
          exercises: [
            {
              slug: 'lawful-basis',
              title: 'Choose the lawful basis',
              prompt: 'Choose the most appropriate lawful basis for each processing activity, and explain why the obvious alternative is wrong.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Using a customer\'s address to deliver the goods they ordered.',
                  answer: 'Contract: it is necessary to perform the purchase. Asking for consent would be misleading, because the customer cannot meaningfully refuse and still get the delivery.',
                },
                {
                  prompt: 'Sending marketing emails to people who signed up for a newsletter.',
                  answer: 'Consent, which can be withdrawn at any time (and marketing rules such as the ePrivacy rules also apply). Legitimate interests is sometimes possible for existing customers, but objection must always be honoured.',
                },
                {
                  prompt: 'Keeping invoices for seven years, as tax law requires.',
                  answer: 'Legal obligation. Consent would be wrong, because the person cannot withdraw from a legal requirement.',
                },
                {
                  prompt: 'Analysing login patterns to detect account takeover.',
                  answer: 'Legitimate interests (fraud prevention and security), documented with a balancing test, data minimisation and limited retention.',
                },
              ],
            },
            {
              slug: 'dsar-plan',
              title: 'Handle an access request',
              prompt:
                'A former customer emails asking for "all the data you hold about me". Write the procedure your company follows: verifying identity without collecting excessive extra data, finding the data across systems (CRM, support tickets, logs, backups, analytics, suppliers), what to provide and in what form, what may be withheld and why, the deadline and extension rules, and how you record the request.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Respond within one month (extendable by two months for complexity, with the person told). Provide a copy of the data plus the purposes, recipients, retention, source and rights. Withhold others\' personal data and legally privileged material. Backups usually need not be restored for access, but say how they are handled. A data map is what makes this feasible.',
            },
          ],
          selfAssessment: [
            {
              question: 'When does the GDPR apply to a company outside the EU?',
              answerOutline: 'When it offers goods or services to people in the EU, or monitors their behaviour in the EU (for example tracking or profiling), regardless of where the company is based.',
            },
            {
              question: 'List the six lawful bases.',
              answerOutline: 'Consent, contract, legal obligation, vital interests, public task and legitimate interests.',
            },
            {
              question: 'When is a DPIA required?',
              answerOutline:
                'Before processing likely to result in a high risk to people\'s rights and freedoms, such as large-scale processing of special-category data, systematic monitoring of public areas, new technologies, or profiling with significant effects.',
            },
          ],
          quiz: [
            {
              question: 'A cloud provider stores a retailer\'s customer data and processes it only on the retailer\'s instructions. What is the cloud provider under the GDPR?',
              options: ['A controller', 'A data subject', 'A processor', 'A supervisory authority'],
              answer: 2,
              explanation:
                'It acts on the retailer\'s behalf and instructions, which makes it a processor needing an Article 28 contract. The retailer decides the purposes and means, which makes it the controller.',
            },
            {
              question: 'An organisation discovers a personal-data breach on Monday at 09:00. By when must it normally notify the supervisory authority?',
              options: ['Within 24 hours', 'Within one month', 'Only if customers complain', 'By Thursday at 09:00 (72 hours), unless the breach is unlikely to result in a risk to people'],
              answer: 3,
              explanation: 'Article 33 sets 72 hours from awareness, where feasible, with information given in phases if necessary. Notifying affected individuals is a separate test, required when the risk to them is high.',
            },
          ],
        },
        {
          slug: 'us-and-global-privacy-law',
          title: 'US and global privacy law',
          summary:
            'Privacy outside the EU: the US sectoral approach (HIPAA, GLBA, COPPA, FERPA), the FTC, California\'s CCPA and CPRA and the growing number of state laws, and major laws elsewhere (Canada, Brazil, China, India).',
          estimatedMinutes: 150,
          objectives: [
            'Explain the US sectoral model and the main federal privacy laws',
            'Describe the CCPA as amended by the CPRA, and the common shape of the newer US state laws',
            'Explain the FTC\'s role in policing unfair and deceptive privacy practices',
            'Summarise privacy law in Canada, Brazil, China and India, and the idea of data localisation',
          ],
          concepts: [
            'US sectoral laws: HIPAA (health), GLBA (finance), COPPA (children under 13), FERPA (education)',
            'The FTC Act: unfair or deceptive practices',
            'CCPA and CPRA: rights to know, delete, correct and opt out of sale or sharing; the CPPA',
            'Comprehensive state privacy laws (Virginia, Colorado, Texas and many others)',
            'Biometric laws (for example Illinois BIPA)',
            'PIPEDA (Canada), LGPD (Brazil), PIPL (China), DPDP Act (India)',
            'Data localisation and transfer restrictions',
          ],
          explanation: `The United States has no single comprehensive federal privacy law. Instead it has **sectoral** laws for particular kinds of data and organisations:

- **HIPAA** for health information held by covered entities and their business associates.
- **GLBA** for financial institutions, with its Safeguards Rule requiring a security programme.
- **COPPA** for online services directed at children under 13, which requires verifiable parental consent.
- **FERPA** for education records.

Alongside these, the **Federal Trade Commission** polices privacy and security under its power over **unfair or deceptive practices**. A company that breaks its own privacy policy, or fails to provide reasonable security, can face FTC orders, often including twenty-year compliance obligations and independent assessments.

**States** have filled the gap. California's **CCPA**, expanded by the **CPRA** and enforced by a dedicated agency (the California Privacy Protection Agency) as well as the attorney general, gives consumers rights to:

- **know** what personal information is collected, used and disclosed;
- **delete** it;
- **correct** it;
- **opt out of the sale or sharing** of it, including for cross-context behavioural advertising, honouring browser signals such as Global Privacy Control;
- **limit** the use of *sensitive* personal information.

It applies to businesses above size or data-volume thresholds, and requires contracts with service providers. Since 2021 around twenty other states have passed comprehensive laws, including Virginia, Colorado, Connecticut, Utah and Texas. They share a broad shape: consumer rights, opt-outs for targeted advertising and sale, opt-in consent for sensitive data, data protection assessments for high-risk processing, and enforcement by the attorney general. They differ in thresholds and details, which makes tracking them a job in itself. Some states add specific laws. Illinois's Biometric Information Privacy Act (BIPA), with its private right of action, is covered in the Data Ethics and Policy course. **All fifty states** have breach notification laws (module 5).

Elsewhere, most major economies have comprehensive laws of the GDPR type:

- **Canada's PIPEDA**, with provincial laws such as Quebec's Law 25.
- **Brazil's LGPD**, with its own authority (the ANPD) and lawful bases similar to the GDPR's.
- **China's PIPL**, strict on consent, sensitive data and especially cross-border transfers, with security assessments and data localisation for important data and large processors.
- **India's Digital Personal Data Protection Act** of 2023, with rules being phased in.

**Data localisation** requirements, which keep some data inside a country, are spreading. They affect cloud architecture choices, and that is where privacy law and engineering meet.

For an organisation operating internationally, the practical approach is to build one programme around the strictest common principles (data mapping, lawful basis or notice, minimisation, rights handling, security, transfers, breach response), then add jurisdiction-specific requirements on top.`,
          resources: [
            {
              title: 'California Consumer Privacy Act (CCPA)',
              url: 'https://oag.ca.gov/privacy/ccpa',
              type: 'documentation',
              cost: 'free',
              provider: 'State of California Department of Justice',
              note: 'Consumer rights and business obligations under the CCPA as amended by the CPRA, with links to the regulations.',
              primary: true,
            },
            {
              title: 'US State Privacy Legislation Tracker',
              url: 'https://iapp.org/resources/article/us-state-privacy-legislation-tracker/',
              type: 'documentation',
              cost: 'free',
              provider: 'IAPP',
              note: 'An up-to-date chart of comprehensive state privacy laws and their provisions.',
            },
            {
              title: 'FTC: Privacy and security guidance for businesses',
              url: 'https://www.ftc.gov/business-guidance/privacy-security',
              type: 'documentation',
              cost: 'free',
              provider: 'US Federal Trade Commission',
              note: 'Guidance on data security, children\'s privacy and health data, with summaries of enforcement actions.',
            },
          ],
          exercises: [
            {
              slug: 'which-law',
              title: 'Which laws apply?',
              prompt: 'Name the main privacy laws that apply to each case.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A US online game whose players include many 11-year-olds.',
                  answer: 'COPPA (verifiable parental consent for under-13s, limits on data collection), the FTC Act, and state laws, several of which add protections for teenagers.',
                },
                {
                  prompt: 'A Brazilian bank\'s mobile app.',
                  answer: 'The LGPD, plus banking secrecy and Brazil\'s central bank rules on security and cloud outsourcing.',
                },
                {
                  prompt: 'A US fitness wearable company selling in California and Texas, and collecting heart-rate data.',
                  answer:
                    'The CCPA and CPRA (health data is sensitive personal information), the Texas Data Privacy and Security Act, any state consumer health data laws (such as Washington\'s, if it sells there), and the FTC Act, including its Health Breach Notification Rule. HIPAA generally does not apply to a consumer wearable that is not working for a healthcare provider.',
                },
              ],
            },
            {
              slug: 'opt-out-design',
              title: 'Design an opt-out flow',
              prompt:
                'Design how a website meets CCPA and CPRA opt-out requirements: a "Do Not Sell or Share My Personal Information" link or equivalent, honouring Global Privacy Control signals, how the choice is propagated to advertising partners and analytics, how long it lasts, and how you prove it works. Include a test plan.',
              kind: 'writing',
              difficulty: 2,
              hint: 'GPC arrives as the `Sec-GPC: 1` request header and `navigator.globalPrivacyControl`. On seeing it, stop loading tags that share data for cross-context advertising, record the opt-out against the user if they are logged in, and pass opt-out signals to partners. Test by crawling with GPC on and off and comparing third-party requests.',
            },
          ],
          selfAssessment: [
            {
              question: 'Describe the US sectoral approach to privacy, with examples.',
              answerOutline:
                'Separate laws for specific data and sectors: HIPAA (health), GLBA (finance), COPPA (children online), FERPA (education). The FTC polices unfair and deceptive practices generally, and states add comprehensive laws.',
            },
            {
              question: 'Name four rights under the CCPA as amended by the CPRA.',
              answerOutline: 'To know, to delete, to correct, to opt out of the sale or sharing of personal information, and to limit use of sensitive personal information.',
            },
            {
              question: 'What is data localisation, and why does it matter to engineers?',
              answerOutline:
                'Legal requirements to keep certain data within a country, or to restrict its transfer. They constrain where systems, backups and support teams can be, and how cloud regions are chosen.',
            },
          ],
          quiz: [
            {
              question: 'Which US agency brings most general privacy and data-security enforcement actions against companies, using its power over unfair or deceptive practices?',
              options: ['The Federal Trade Commission', 'The Department of Homeland Security', 'The Federal Communications Commission only', 'The National Security Agency'],
              answer: 0,
              explanation:
                'The FTC enforces against broken privacy promises and unreasonable security across most industries. Sector regulators such as HHS for HIPAA handle their own areas.',
            },
            {
              question: 'Which law is notable for strict controls on transferring personal information out of the country, including security assessments?',
              options: ['Brazil\'s LGPD', 'Canada\'s PIPEDA', 'California\'s CCPA', 'China\'s PIPL'],
              answer: 3,
              explanation:
                'The PIPL requires a legal mechanism for any transfer, and a government security assessment for important data or large volumes. The others have transfer rules, but less stringent ones.',
            },
          ],
          relatedLessons: ['data-ethics-and-policy/policy-responses/state-privacy-law-and-illinois-bipa'],
        },
        {
          slug: 'privacy-engineering',
          title: 'Privacy engineering',
          summary:
            'Turn privacy obligations into systems: data inventories and maps, minimisation, retention schedules and automated deletion, pseudonymisation versus anonymisation, consent and preference management, and data subject request tooling.',
          estimatedMinutes: 180,
          objectives: [
            'Build a data inventory and map that supports records of processing and rights requests',
            'Implement retention schedules with automated deletion, including in logs and backups',
            'Distinguish pseudonymisation from anonymisation, and judge re-identification risk',
            'Design consent and preference management, and data subject request workflows',
          ],
          concepts: [
            'Data inventory and data flow maps',
            'Minimisation in schemas, logs and analytics',
            'Retention schedules; deletion jobs; legal holds',
            'Pseudonymisation (reversible with a key) vs anonymisation (irreversible); k-anonymity; linkage attacks',
            'Consent records and preference propagation',
            'Data subject request (DSAR) tooling: discovery, export, deletion',
            'Privacy reviews in the development lifecycle',
          ],
          explanation: `Privacy law makes promises on an organisation's behalf. **Privacy engineering** is how systems keep them.

**Know your data.** Nothing else is possible without a **data inventory**: which systems hold personal data, which categories, about whom, for what purposes, under which lawful basis, shared with whom, stored where, and for how long. **Data flow maps** show how data moves between systems and suppliers. Build the inventory from several sources: interviews with system owners, automated discovery tools that scan databases and storage for personal-data patterns, and infrastructure-as-code and data catalogues, so that it stays current as systems change. It feeds the records of processing, DPIAs, breach assessments and every rights request.

**Collect less.** Minimisation is the cheapest privacy control. Data you never collect cannot be breached, requested or misused. Drop fields that are "nice to have". Truncate or hash identifiers in **logs**, which quietly accumulate emails, IP addresses and tokens. Aggregate analytics where individual-level data is not needed.

**Delete on schedule.** A **retention schedule** sets how long each category is kept and why: for example job applicants for six months after the decision, support tickets for two years, invoices for the period tax law requires. Then **automate** deletion, with scheduled jobs and storage lifecycle rules. Remember logs, analytics copies, data warehouses, exports and **backups**: backups usually expire on their own cycle, and restored data must be re-pruned. **Legal holds** suspend deletion for data relevant to litigation or investigations, and must be tracked and released.

**De-identify carefully.**

- **Pseudonymisation** replaces identifiers with tokens, with a key held separately. It reduces risk, but the data is *still personal data*.
- **Anonymisation** means no one can reasonably re-identify the person, by any means likely to be used. That is much harder than it looks: famous re-identifications have linked "anonymous" search logs, film ratings and taxi trips back to individuals through other datasets. Techniques such as aggregation, generalisation (*k*-anonymity: each record indistinguishable from at least *k* - 1 others), suppression of rare values, and differential privacy for statistics reduce the risk. Treat "anonymised" claims sceptically, and test them.

**Respect choices and requests.** **Consent and preference management** records what each person agreed to and when, propagates opt-outs to every system and partner, and makes withdrawal as easy as giving consent. **Data subject request tooling** uses the inventory to find a person's data across systems, export it in a readable form, and delete or correct it within deadlines, with an audit trail.

Build privacy reviews into the development lifecycle, alongside security reviews: new data fields, new purposes, new suppliers and new data flows should trigger a check, and high-risk changes a DPIA.

\`\`\`interactive
python
{"title": "Apply a retention schedule", "caption": "Return the ids of records due for deletion as of today: past their category's retention period (in days), or, for categories kept until consent is withdrawn (None), withdrawn. Records under legal hold are never deleted."}
---
import datetime as dt

today = dt.date(2026, 11, 26)
RETENTION_DAYS = {"job-applicant": 180, "support-ticket": 730, "invoice": 3650, "marketing-consent": None}
records = [
    {"id": 1, "category": "job-applicant", "created": "2026-03-01", "withdrawn": False},
    {"id": 2, "category": "job-applicant", "created": "2026-08-01", "withdrawn": False},
    {"id": 3, "category": "support-ticket", "created": "2024-06-01", "withdrawn": False},
    {"id": 4, "category": "support-ticket", "created": "2025-06-01", "withdrawn": False},
    {"id": 5, "category": "invoice", "created": "2017-01-01", "withdrawn": False},
    {"id": 6, "category": "invoice", "created": "2016-06-01", "withdrawn": False},
    {"id": 7, "category": "marketing-consent", "created": "2020-01-01", "withdrawn": False},
    {"id": 8, "category": "marketing-consent", "created": "2021-05-05", "withdrawn": True},
]

def due_for_deletion(records, today, legal_hold=()):
    # your code here
    return []

print(due_for_deletion(records, today))
# --- tests ---
assert due_for_deletion(records, today) == [1, 3, 6, 8], "records 1, 3 and 6 are past retention, and 8 withdrew consent"
assert due_for_deletion(records, today, legal_hold={3}) == [1, 6, 8], "a legal hold stops deletion of record 3"
assert 5 not in due_for_deletion(records, today), "the 2017 invoice is 3,616 days old, within the 3,650-day period"
\`\`\``,
          resources: [
            {
              title: 'NIST Privacy Framework',
              url: 'https://www.nist.gov/privacy-framework',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The Identify-P (inventory and mapping) and Control-P (data processing management) functions describe the engineering practices in this lesson.',
              primary: true,
            },
            {
              title: 'ICO guidance on anonymisation and pseudonymisation',
              url: 'https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/anonymisation/',
              type: 'documentation',
              cost: 'free',
              provider: 'Information Commissioner\'s Office',
              note: 'How to judge identifiability, the "motivated intruder" test, and techniques for reducing re-identification risk.',
            },
          ],
          exercises: [
            {
              slug: 'data-map',
              title: 'Map a product\'s personal data',
              prompt:
                'For an application you know (your own project, or a typical e-commerce site), build a data inventory with at least 10 entries: system, data categories, data subjects, purpose, lawful basis, recipients and suppliers, location, retention, and the deletion mechanism. Draw a data flow map, then use both to list every system you would search for an access request and every place deletion must reach.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Do not forget logs, analytics tools, email and marketing platforms, support desks, data warehouses, backups, error-tracking tools and payment providers. Each should have a deletion mechanism, or a documented reason why not, such as a legal retention requirement.',
            },
            {
              slug: 'anonymised-or-not',
              title: 'Anonymised or not?',
              prompt: 'Is each dataset anonymous? Explain the re-identification risk.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Customer records with names replaced by random tokens, but date of birth, postcode and purchase history kept, and the token table kept by the analytics team.',
                  answer:
                    'Pseudonymised, not anonymous. The token table re-identifies everyone directly, and even without it, date of birth with postcode identifies most people. It is still personal data.',
                },
                {
                  prompt: 'Monthly counts of purchases by product category and country, suppressing any cell with fewer than 10 customers.',
                  answer: 'Very likely anonymous: aggregated, with small cells suppressed, so no individual can reasonably be singled out. Check for combinations of published tables that could still isolate people.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is a data inventory the foundation of a privacy programme?',
              answerOutline:
                'Records of processing, DPIAs, retention, breach assessments, transfers and rights requests all depend on knowing what personal data exists, where, why and who can access it.',
            },
            {
              question: 'What is the difference between pseudonymisation and anonymisation?',
              answerOutline:
                'Pseudonymisation replaces identifiers but can be reversed with a key or by linking other data, so it remains personal data. Anonymisation makes re-identification not reasonably possible, and then the data falls outside data-protection law.',
            },
            {
              question: 'Where does deletion commonly fail to reach?',
              answerOutline: 'Logs, analytics copies, data warehouses, exports and spreadsheets, supplier systems and backups. Each needs its own mechanism or documented expiry.',
            },
          ],
          quiz: [
            {
              question: 'A team replaces customer names with random IDs, but keeps a lookup table to map IDs back to names. What is the data now?',
              options: [
                'Anonymous data, outside the GDPR',
                'Pseudonymised personal data, still subject to the GDPR',
                'Encrypted data',
                'Public data',
              ],
              answer: 1,
              explanation: 'Anyone with the lookup table can re-identify the records, so it is pseudonymisation. It reduces risk, and is encouraged, but the obligations remain.',
            },
            {
              question: 'Which data is most often forgotten when implementing deletion?',
              options: [
                'The primary customer table',
                'The user\'s profile page',
                'Copies in logs, analytics tools, data warehouses and backups',
                'The account login record',
              ],
              answer: 2,
              explanation: 'Secondary copies accumulate quietly. A data map that lists every copy, each with its own deletion mechanism or expiry, is what makes deletion complete.',
            },
          ],
        },
      ],
    },
    {
      slug: 'cyber-law-and-ethics',
      title: 'Cyber Law and Ethics',
      description:
        'The law and ethics of security work: computer-crime statutes and what authorisation means, breach notification and vulnerability disclosure, contracts, liability and intellectual property, and professional codes of conduct.',
      lessons: [
        {
          slug: 'computer-crime-law',
          title: 'Computer-crime law and authorisation',
          summary:
            'The laws that make unauthorised access a crime (the US CFAA, the UK Computer Misuse Act, the Budapest Convention), what "authorisation" means after Van Buren, policies for good-faith security research, and why written permission defines legitimate testing.',
          estimatedMinutes: 150,
          objectives: [
            'Summarise the main offences of the CFAA and the UK Computer Misuse Act',
            'Explain how Van Buren v. United States narrowed "exceeds authorized access" in the CFAA',
            'Describe the 2022 US Department of Justice policy on good-faith security research, and its limits',
            'Explain why scope documents, written authorisation and rules of engagement are essential for security testing',
          ],
          concepts: [
            'The CFAA (18 U.S.C. 1030): access without authorisation, exceeding authorised access, damage, trafficking in passwords',
            'Van Buren (2021): the "gates-up-or-down" reading of authorisation',
            'The DOJ\'s 2022 charging policy for good-faith security research',
            'UK Computer Misuse Act 1990: unauthorised access, with intent, impairment, making or supplying tools',
            'The Budapest Convention on Cybercrime; international cooperation',
            'Authorisation in writing: scope, time window, contacts, rules of engagement',
            'Civil liability and contract terms (terms of service)',
          ],
          explanation: `Every security technique taught in this curriculum is legal when authorised and potentially a crime when not. The line is **authorisation**, so security professionals need to understand where the law draws it.

In the **United States**, the **Computer Fraud and Abuse Act** (CFAA, 18 U.S.C. section 1030) makes it a crime to access a computer **without authorisation**, or to **exceed authorised access**, to obtain information, commit fraud or cause damage. It also covers knowingly transmitting code that causes damage and trafficking in passwords. It has both criminal penalties and a civil cause of action. For years its breadth was controversial: did violating a website's terms of service, or an employer's computer-use policy, make access "unauthorised"?

In **Van Buren v. United States** (2021), the Supreme Court narrowed the "exceeds authorized access" clause. It covers someone who accesses parts of a system, such as files, folders or databases, that are *off-limits* to them, not someone who misuses information they were *entitled* to access. This is the so-called "gates-up-or-down" reading. The decision reduced the risk that ordinary policy violations become federal crimes, but access to areas you are not permitted to enter is still covered.

In 2022 the **Department of Justice** announced that it would not charge **good-faith security research** under the CFAA: access solely for testing, investigating or fixing a security flaw, carried out in a way designed to avoid harm, with the results used to improve security. This is a *charging policy*, not a change in the law. It does not bind state prosecutors, it does not stop civil lawsuits, and "research" used as a pretext for extortion is excluded. State computer-crime laws also apply.

In the **United Kingdom**, the **Computer Misuse Act 1990** creates offences of:

- unauthorised access to computer material;
- unauthorised access with intent to commit further offences;
- unauthorised acts impairing the operation of a computer;
- making, supplying or obtaining articles (tools) for use in these offences.

There is no general public-interest defence for researchers, and reform has been debated for years. Internationally, the Council of Europe's **Budapest Convention on Cybercrime** (2001) harmonises offences and cooperation among its many parties, including the US and most of Europe.

The practical lesson is simple. **Get written authorisation** before testing anything you do not own, from someone who actually has the authority to give it. The document should cover:

- the **scope**: systems, IP ranges, applications, and what is out of scope;
- the **time window**;
- permitted and forbidden techniques (social engineering, denial of service, physical access);
- contacts for emergencies;
- data handling.

Third-party systems, such as a cloud provider or a SaaS application, may need their owners' permission too, under their published testing policies. Bug bounty programmes provide authorisation through their published scope and safe-harbour terms. Stay inside them exactly. This is general information, not legal advice: when in doubt, ask counsel before acting.`,
          resources: [
            {
              title: '18 U.S.C. 1030: Fraud and related activity in connection with computers',
              url: 'https://www.law.cornell.edu/uscode/text/18/1030',
              type: 'documentation',
              cost: 'free',
              provider: 'Legal Information Institute, Cornell Law School',
              note: 'The text of the CFAA. Read subsection (a) for the offences and (e) for the definitions.',
              primary: true,
            },
            {
              title: 'Van Buren v. United States (2021), opinion of the Court',
              url: 'https://www.supremecourt.gov/opinions/20pdf/19-783_k53l.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'Supreme Court of the United States',
              note: 'The majority opinion explains the "gates-up-or-down" interpretation of exceeding authorised access.',
            },
            {
              title: 'DOJ announces new policy for charging cases under the CFAA (2022)',
              url: 'https://www.justice.gov/opa/pr/department-justice-announces-new-policy-charging-cases-under-computer-fraud-and-abuse-act',
              type: 'documentation',
              cost: 'free',
              provider: 'US Department of Justice',
              note: 'The good-faith security research policy and its limits.',
            },
          ],
          exercises: [
            {
              slug: 'authorised-or-not',
              title: 'Authorised or not?',
              prompt:
                'For each situation, say whether the activity is likely authorised, what risk it carries, and what should have been done. (This is a learning exercise, not legal advice.)',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A consultant hired to test a company\'s web application also scans the company\'s payment provider, "because it is connected".',
                  answer:
                    'Not authorised: the client cannot authorise testing of a third party\'s systems. Stop, and ask the provider for permission under its own testing policy, or keep strictly to the scoped application.',
                },
                {
                  prompt: 'A researcher finds a public storage bucket listed in a search engine, downloads the 10 GB of customer data inside to "prove the issue", then reports it.',
                  answer:
                    'High risk. Downloading all the data goes well beyond what is needed to demonstrate the flaw, and may be treated as unauthorised acquisition. Access the minimum needed (a listing, or one record), stop, and report through the company\'s disclosure channel.',
                },
                {
                  prompt: 'A bug bounty hunter tests a subdomain listed as in scope, using only the techniques the programme allows, and reports through the platform.',
                  answer: 'Authorised under the programme\'s terms. Keep records, stay within scope and rules, and avoid accessing other users\' data beyond what is needed to show the issue.',
                },
              ],
            },
            {
              slug: 'rules-of-engagement',
              title: 'Write a rules-of-engagement document',
              prompt:
                'Write a two-page rules-of-engagement document for an external penetration test of a company\'s internet-facing systems: the parties and the authorising signatory, the scope (in and out), the time windows, permitted and prohibited activities, handling of sensitive data found, emergency stop and contact procedure, notification of third parties (for example the cloud provider), and reporting.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Name who has authority to sign (someone accountable for the systems, not just an IT contact). Exclude denial-of-service and social engineering unless explicitly agreed. Require immediate notification of any critical finding or sign of a previous compromise. Check the cloud provider\'s testing policy.',
            },
          ],
          selfAssessment: [
            {
              question: 'What did Van Buren decide about "exceeds authorized access"?',
              answerOutline:
                'It covers accessing areas of a computer (files, folders, databases) that are off-limits to the person, not misusing information from areas they are allowed to access. That narrowed the CFAA\'s reach over policy violations.',
            },
            {
              question: 'What does the DOJ\'s 2022 policy do, and what does it not do?',
              answerOutline:
                'It directs federal prosecutors not to charge good-faith security research under the CFAA. It does not change the statute, bind state prosecutors, prevent civil suits, or protect research used for extortion or harm.',
            },
            {
              question: 'What must a testing authorisation document contain?',
              answerOutline: 'The authorising party with real authority, scope (in and out), the time window, permitted and prohibited techniques, data-handling rules, emergency contacts and stop procedures, and third-party considerations.',
            },
          ],
          quiz: [
            {
              question: 'Under Van Buren, which conduct is most clearly "exceeding authorised access" under the CFAA?',
              options: [
                'Using a database you are permitted to query for a purpose your employer forbids',
                'Accessing a folder of HR records that your account is not permitted to open, by using a colleague\'s session',
                'Reading a public web page',
                'Violating a website\'s terms of service by using a fake name',
              ],
              answer: 1,
              explanation:
                'Van Buren focuses on entering off-limits areas. Misusing data you may access (the first option) was the conduct the Court held was not covered. Terms-of-service violations alone are generally not treated as exceeding authorised access.',
            },
            {
              question: 'Who should sign the authorisation for a penetration test of a company\'s production systems?',
              options: [
                'Any member of the IT team',
                'The tester\'s own manager',
                'The cloud provider, on the company\'s behalf',
                'A person with authority over the systems in scope, such as the system owner or an executive, in writing',
              ],
              answer: 3,
              explanation:
                'Authorisation must come from someone entitled to give it. An IT staff member may lack that authority, and a cloud provider cannot authorise testing of its customer\'s application (although its own policy may also need to be followed).',
            },
          ],
        },
        {
          slug: 'breach-notification-and-disclosure',
          title: 'Breach notification and vulnerability disclosure',
          summary:
            'Two kinds of disclosure: notifying regulators and individuals when personal data is breached (US state laws, GDPR, HIPAA, SEC, NIS2), and handling vulnerability reports from researchers through coordinated disclosure, security.txt and bug bounties.',
          estimatedMinutes: 150,
          objectives: [
            'Describe the common elements of US state breach notification laws, and their variation',
            'Compare notification duties under the GDPR, HIPAA, the SEC\'s rules and NIS2',
            'Build a breach-notification decision process with legal counsel',
            'Run a coordinated vulnerability disclosure programme, with a security.txt file, triage, timelines and safe harbour',
          ],
          concepts: [
            'State breach laws (all 50 states): definitions of personal information, triggers, timing, regulator notice',
            'Encryption safe harbours',
            'GDPR Articles 33 and 34; HIPAA (60 days; the HHS threshold of 500); SEC Form 8-K Item 1.05; NIS2 (24 and 72 hours)',
            'A notification decision tree',
            'Coordinated vulnerability disclosure (ISO/IEC 29147 and 30111)',
            'security.txt (RFC 9116)',
            'Bug bounties and safe harbour language',
          ],
          explanation: `"Disclosure" means two different things in security, and organisations need a process for each.

**Breach notification** is the legal duty to tell regulators and affected people when certain data has been compromised.

In the **United States**, **all fifty states** have breach notification laws. They share a shape but differ in the details:

- the definition of **personal information**, typically a name plus a Social Security number, driver's licence number, financial account number with access code, and in many states health, biometric or online-account credentials;
- what counts as a breach (unauthorised acquisition, or in some states mere access);
- whether a risk-of-harm assessment can avoid notification;
- **timing** ("without unreasonable delay", and in some states a fixed number of days);
- when the attorney general or other regulators must also be told.

Most give a **safe harbour** for data that was encrypted, provided the key was not also compromised, which is one of the strongest arguments for encryption at rest.

Sector and national rules add more:

- **HIPAA**: notify individuals within 60 days of discovery, notify HHS (immediately for breaches affecting 500 or more people, annually for smaller ones), and notify the media for large breaches in a state.
- **GDPR**: notify the authority within 72 hours, and individuals when the risk is high.
- **NIS2**: an early warning within 24 hours and a notification within 72 hours for significant incidents.
- **SEC** rules: US-listed companies disclose material cybersecurity incidents on Form 8-K within four business days of determining materiality.

Contracts often add their own deadlines, which can be shorter. Because the triggers differ, organisations prepare a **decision tree** with counsel *before* an incident: what data, whose, which jurisdictions, encrypted or not, which deadlines, who decides, and who drafts the notices.

**Vulnerability disclosure** concerns the opposite direction: outsiders telling you about flaws. Researchers who find a vulnerability need a way to report it, and an assurance that they will not be threatened for doing so in good faith. A **coordinated vulnerability disclosure** (CVD) programme provides that:

- a published policy stating scope, how to report, what researchers may and may not do, response times, and **safe harbour** language committing not to pursue legal action for good-faith research within the policy;
- a contact published in a **security.txt** file at \`/.well-known/security.txt\` (RFC 9116);
- an internal process for triage, fixing and communication. ISO/IEC 29147 covers disclosure to the outside world, and ISO/IEC 30111 covers internal handling.

Typical coordinated timelines give the vendor around 90 days to fix before public disclosure, adjusted for severity and for active exploitation. A **bug bounty** adds payments, usually through a platform, for in-scope findings.

Treat researchers as allies. Reporters threatened with legal action stop reporting, or go public without warning. Several government agencies, including CISA, publish model disclosure policies.`,
          resources: [
            {
              title: 'Security breach notification laws (NCSL)',
              url: 'https://www.ncsl.org/technology-and-communication/security-breach-notification-laws',
              type: 'documentation',
              cost: 'free',
              provider: 'National Conference of State Legislatures',
              note: 'Links to every state\'s breach notification statute.',
              primary: true,
            },
            {
              title: 'RFC 9116: A File Format to Aid in Security Vulnerability Disclosure',
              url: 'https://www.rfc-editor.org/rfc/rfc9116',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'The security.txt format: Contact, Expires, Policy, Encryption and other fields.',
            },
            {
              title: 'disclose.io',
              url: 'https://disclose.io/',
              type: 'documentation',
              cost: 'free',
              provider: 'disclose.io',
              note: 'Open-source safe-harbour and disclosure policy templates for organisations of any size.',
            },
          ],
          exercises: [
            {
              slug: 'notification-decision-tree',
              title: 'Build a notification decision tree',
              prompt:
                'For a US-listed company with customers in California, New York and the EU, and employee health-plan data, build a decision tree for a suspected data breach: the questions to answer (what data, whose, which jurisdictions, encrypted and key safe, acquired or accessed, risk of harm, materiality), the regimes each answer triggers, the deadlines, and who decides and who drafts. Mark the points where legal counsel must be involved.',
              kind: 'writing',
              difficulty: 3,
              hint: 'Branches include: personal data of EU residents (GDPR, 72 hours to the lead authority); US residents\' personal information as defined by each state (the state laws, with timing and attorney-general notice); protected health information (HIPAA, 60 days, with HHS); a possibly material incident (SEC 8-K within four business days of determination); and contractual notification duties. Counsel decides on materiality, the risk-of-harm assessment and the wording of notices.',
            },
            {
              slug: 'write-security-txt',
              title: 'Write a disclosure policy and security.txt',
              prompt:
                'Write a one-page vulnerability disclosure policy for a company (scope, how to report, what researchers must not do, response times, safe harbour, recognition) and the matching security.txt file, with the Contact, Expires, Policy, Preferred-Languages and Canonical fields.',
              kind: 'writing',
              difficulty: 1,
              answer:
                'A minimal security.txt: `Contact: mailto:security@example.com`, `Expires: 2027-12-31T23:59:59Z`, `Policy: https://example.com/security/disclosure`, `Preferred-Languages: en`, `Canonical: https://example.com/.well-known/security.txt`. The policy should include scope, prohibited actions (no denial of service, no accessing others\' data beyond the minimum, no social engineering), an acknowledgement within a few business days, a target fix time, and safe-harbour language based on disclose.io templates.',
            },
          ],
          selfAssessment: [
            {
              question: 'Name three ways US state breach notification laws differ from each other.',
              answerOutline:
                'The definition of personal information, the trigger (acquisition or access, and risk-of-harm exceptions), the timing (general or fixed days), and whether the attorney general or other regulators must be notified.',
            },
            {
              question: 'What is an encryption safe harbour?',
              answerOutline: 'Many laws exempt breaches of data that was encrypted, so notification is not required, provided the encryption key was not also compromised.',
            },
            {
              question: 'What makes a vulnerability disclosure programme work?',
              answerOutline:
                'A clear published policy with scope, rules and safe harbour, an easy reporting channel (security.txt), prompt acknowledgement and triage, fixing within reasonable timelines, and respectful communication and credit.',
            },
          ],
          quiz: [
            {
              question: 'Where does RFC 9116 say a security.txt file should be published?',
              options: ['At /.well-known/security.txt', 'In the DNS TXT record only', 'In the HTML footer', 'In robots.txt'],
              answer: 0,
              explanation: 'RFC 9116 specifies the /.well-known/security.txt path, with a Contact and an Expires field required.',
            },
            {
              question: 'A stolen laptop held customer personal information on a disk encrypted with full-disk encryption, and the key was not stored with it. What is usually the effect under US state breach laws?',
              options: [
                'Notification is always required within 24 hours',
                'Only the FBI must be told',
                'Notification is required only in Europe',
                'Many state laws do not require notification, because of encryption safe harbours (subject to the specific statutes)',
              ],
              answer: 3,
              explanation: 'Most state laws exempt encrypted data when the key was not compromised. The details vary by state, and counsel should confirm. The GDPR has a similar effect through its risk assessment.',
            },
          ],
          relatedLessons: ['digital-forensics-incident-response/incident-response-operations/readiness-and-the-first-hours'],
        },
        {
          slug: 'contracts-liability-and-ip',
          title: 'Contracts, liability and intellectual property',
          summary:
            'The legal instruments around security work: security terms in contracts and SLAs, limitation of liability and indemnities, negligence and the standard of reasonable security, and intellectual property issues (copyright, licences, DMCA section 1201 and trade secrets).',
          estimatedMinutes: 150,
          objectives: [
            'Read and negotiate the security-relevant clauses of a contract, including SLAs, liability caps and indemnities',
            'Explain how "reasonable security" is judged in negligence and regulatory actions',
            'Explain the security research exemption to DMCA section 1201, and its limits',
            'Recognise licence, copyright and trade-secret issues in security and open-source work',
          ],
          concepts: [
            'Security schedules, SLAs and service credits',
            'Limitation of liability, caps and carve-outs for data breaches',
            'Indemnities',
            'Negligence and the standard of reasonable security',
            'DMCA section 1201 (anti-circumvention) and the triennial security research exemption',
            'Open-source licences (permissive vs copyleft) and compliance',
            'Trade secrets and confidentiality',
          ],
          explanation: `Security professionals work inside a web of contracts and intellectual-property law. You do not need to be a lawyer, but you do need to recognise the clauses and issues that matter, and to know when to involve one.

**Contracts.** Supplier and customer contracts usually include a **security schedule**: the measures the provider commits to, certifications and audits, breach-notification duties (as in module 2) and subprocessor rules. Availability commitments appear in **service level agreements** (SLAs), with **service credits** as the remedy. Credits are usually small and are often the *only* remedy, so they rarely match your real loss. **Limitation of liability** clauses cap what each side can recover, often at the fees paid in the last 12 months, which may be trivial next to the cost of a data breach. Negotiate a separate, higher cap (a "super-cap") for data-protection and confidentiality breaches, or carve those out of the cap. **Indemnities** commit one party to cover specific third-party claims against the other, such as claims arising from the provider's breach or from IP infringement. Read them alongside the cap that may limit them.

**Reasonable security.** When there is no specific contract term, negligence law and regulators judge security against what was *reasonable* in the circumstances: the sensitivity of the data, known threats, industry practice and the cost of precautions. Frameworks, standards and an organisation's own policies become evidence of what "reasonable" meant. Ignoring known critical vulnerabilities or basic controls such as MFA is hard to defend after a breach.

**Copyright and DMCA section 1201.** Software is protected by copyright, and licences define what you may do with it. In the US, **section 1201** of the Digital Millennium Copyright Act prohibits circumventing technical protection measures, which can affect security research on devices and software. Since 2015, the Copyright Office's **triennial rulemaking** has granted an exemption for **good-faith security research** on lawfully acquired devices and software, renewed and broadened since. It does not override other laws, such as the CFAA, or contract terms, and it is reviewed every three years. Check the current exemption before research that involves circumvention.

**Open source.** Most software includes open-source components under licences that must be complied with. *Permissive* licences (MIT, BSD, Apache 2.0) mainly require attribution. *Copyleft* licences (the GPL family) can require you to release source code when you distribute derivative works, or with the AGPL, when you offer them over a network. Your software bill of materials is also a licence inventory.

**Trade secrets** protect valuable confidential information, such as security architectures, detection rules and customer lists, as long as you take reasonable steps to keep them secret: access control, NDAs and need-to-know. Security programmes protect the organisation's trade secrets, and security staff must respect others' confidential information they encounter, including that of previous employers and clients.`,
          resources: [
            {
              title: 'Section 1201 rulemaking (US Copyright Office)',
              url: 'https://www.copyright.gov/1201/',
              type: 'documentation',
              cost: 'free',
              provider: 'US Copyright Office',
              note: 'The current triennial exemptions, including good-faith security research, with their conditions.',
              primary: true,
            },
            {
              title: 'Choose a License (open-source licence comparison)',
              url: 'https://choosealicense.com/licenses/',
              type: 'documentation',
              cost: 'free',
              provider: 'GitHub',
              note: 'A plain-language comparison of the permissions, conditions and limitations of common open-source licences.',
            },
          ],
          exercises: [
            {
              slug: 'contract-review',
              title: 'Review a SaaS contract\'s security terms',
              prompt: 'A SaaS contract for a system holding your customers\' personal data contains the clauses below. Say what is wrong with each, and what you would ask for.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: '"Supplier\'s total liability under this agreement shall not exceed the fees paid in the three months preceding the claim."',
                  answer:
                    'Far too low for a data breach, whose costs can exceed the contract\'s value many times over. Ask for a separate, much higher cap (a super-cap) for data-protection, confidentiality and security breaches, or uncapped liability for gross negligence and wilful misconduct.',
                },
                {
                  prompt: '"Supplier will notify Customer of security incidents within a commercially reasonable time."',
                  answer:
                    'Vague, and too slow for your own 72-hour GDPR duty. Ask for notice of any suspected incident affecting your data within 24 to 48 hours, with defined information and ongoing cooperation.',
                },
                {
                  prompt: '"Service credits are Customer\'s sole and exclusive remedy for any failure to meet the SLA."',
                  answer:
                    'Credits rarely reflect your actual loss. Ask for termination rights after repeated or severe failures, and make sure that security failures are not treated as SLA issues limited to credits.',
                },
              ],
            },
            {
              slug: 'licence-audit',
              title: 'Audit open-source licences',
              prompt:
                'Generate an SBOM for one of your own projects (for example with Syft, or your package manager\'s licence tool), list the licences of all dependencies, and classify them as permissive or copyleft. Identify any licence that would create obligations if you distributed the software, or offered it as a network service, and explain what you would need to do.',
              kind: 'data-analysis',
              difficulty: 2,
              hint: 'Watch for GPL and LGPL components in distributed binaries, and AGPL in network services. Note components with no licence (which means all rights reserved) and incompatible combinations. Attribution files (NOTICE, LICENSE) must ship with permissive components too.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why negotiate a separate liability cap for data breaches?',
              answerOutline:
                'General caps (often 3 to 12 months of fees) are tiny compared with breach costs (response, notification, fines, claims). A higher super-cap, or a carve-out, makes the supplier\'s promises meaningful.',
            },
            {
              question: 'What does the DMCA section 1201 security research exemption allow, and what does it not?',
              answerOutline:
                'It allows circumvention of technical protection measures for good-faith security research on lawfully acquired devices and software, under conditions. It does not override other laws such as the CFAA or contracts, and it is renewed every three years.',
            },
            {
              question: 'What is the difference between permissive and copyleft licences?',
              answerOutline:
                'Permissive licences (MIT, BSD, Apache) mainly require attribution. Copyleft licences (GPL, AGPL) require derivative works to be licensed the same way, with source code available, when distributed (or, with the AGPL, when offered over a network).',
            },
          ],
          quiz: [
            {
              question: 'A supplier\'s SLA says service credits are the sole remedy for downtime. A two-day outage costs you far more than the credits. What does the clause mean?',
              options: [
                'The supplier must pay your full loss',
                'You are probably limited to the credits for that outage, unless other contract terms or the law say otherwise',
                'The SLA is void',
                'You may withhold all future payments',
              ],
              answer: 1,
              explanation:
                '"Sole remedy" clauses are intended to limit recovery to the credits. That is why termination rights, and higher remedies for severe or repeated failures, should be negotiated before signing.',
            },
            {
              question: 'Which licence is most likely to require you to publish your source code if you modify the software and offer it to users over the internet?',
              options: ['MIT', 'Apache 2.0', 'GNU AGPL v3', 'BSD 3-Clause'],
              answer: 2,
              explanation: 'The AGPL extends copyleft to network use: users interacting with modified software over a network must be offered its source. The others are permissive.',
            },
          ],
        },
        {
          slug: 'professional-ethics',
          title: 'Professional ethics',
          summary:
            'The ethical obligations of security professionals: codes of ethics such as (ISC)²\'s and the ACM\'s, handling findings and data responsibly, conflicts of interest, dual-use knowledge, and what to do when the right thing and the instructed thing differ.',
          estimatedMinutes: 120,
          objectives: [
            'Summarise the canons of the (ISC)² code of ethics and the principles of the ACM code',
            'Handle sensitive findings and data encountered during work responsibly',
            'Recognise and manage conflicts of interest',
            'Reason through dilemmas involving dual-use knowledge, disclosure and pressure from employers or clients',
          ],
          concepts: [
            '(ISC)² canons: protect society; act honourably, honestly, justly, responsibly and legally; provide diligent and competent service; advance and protect the profession',
            'ACM Code of Ethics: contribute to society, avoid harm, be honest, respect privacy, honour confidentiality',
            'Confidentiality of client information and findings',
            'Minimal access and data handling during engagements',
            'Conflicts of interest',
            'Dual-use knowledge and tools',
            'Escalation and whistleblowing',
          ],
          explanation: `Security professionals are trusted with extraordinary access: administrator rights, other people's data, knowledge of an organisation's weaknesses, and skills that can be used to harm as easily as to protect. Professional ethics is about deserving that trust.

**Codes of ethics** set the baseline. The **(ISC)² code**, binding on its certified members, has four canons, in priority order:

1. Protect society, the common good, necessary public trust and confidence, and the infrastructure.
2. Act honourably, honestly, justly, responsibly and legally.
3. Provide diligent and competent service to principals.
4. Advance and protect the profession.

The order matters: duty to society comes before duty to a client. The **ACM Code of Ethics and Professional Conduct** applies to computing professionals generally. It asks them to contribute to society and human well-being, avoid harm, be honest and trustworthy, respect privacy and honour confidentiality, and to perform work competently, within the limits of their expertise.

**In practice**, ethics shows up in everyday choices:

- **Minimal access.** During testing or incident response, access only what the task requires. Proving a database is exposed does not require downloading it.
- **Careful handling.** Treat data you encounter (customer records, emails, credentials) as confidential. Protect it in your reports and evidence, and destroy it when the engagement ends, as agreed.
- **Honest reporting.** Report findings accurately, neither inflating them to sell more work nor softening them to please a client.
- **Competence.** Do not accept work beyond your skills without saying so, and keep learning.

**Conflicts of interest** arise when your judgement could be influenced by something other than the client's interest: auditing a system you designed, recommending a product from which you earn a commission, or testing a competitor of another client. Disclose them, and step back where they cannot be managed.

**Dual-use** knowledge and tools, such as exploit techniques, scanners and malware analysis, are what defenders need and attackers want. Share responsibly: publish to help defenders, coordinate disclosure with vendors, avoid releasing weaponised tools against unpatched systems without reason, and think about who benefits.

**Dilemmas** will come. A manager asks you to leave a critical vulnerability out of a report. A client wants to quietly not notify a breach that the law requires them to notify. You discover a colleague accessing data without authorisation. Work through them deliberately: what the law requires, what the codes say, who could be harmed, and which channels exist to escalate (your manager, legal, the board or audit committee, a regulator). Many jurisdictions protect **whistleblowers** who report legal violations through proper channels. Document what you were asked and what you did. An ethical professional is someone who is still trustworthy when it is inconvenient.`,
          resources: [
            {
              title: '(ISC)² Code of Ethics',
              url: 'https://www.isc2.org/ethics',
              type: 'documentation',
              cost: 'free',
              provider: 'ISC2',
              note: 'The preamble and the four canons, and the process for complaints.',
              primary: true,
            },
            {
              title: 'ACM Code of Ethics and Professional Conduct',
              url: 'https://www.acm.org/code-of-ethics',
              type: 'documentation',
              cost: 'free',
              provider: 'Association for Computing Machinery',
              note: 'General ethical principles, professional responsibilities and leadership principles, with guidance and case studies.',
            },
          ],
          exercises: [
            {
              slug: 'ethical-dilemmas',
              title: 'Work through three dilemmas',
              prompt: 'For each dilemma, identify the obligations involved (legal, contractual, professional), the people who could be harmed, and the action you would take.',
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Your manager asks you to remove a critical finding from a penetration-test report "until after the funding round closes".',
                  answer:
                    'Removing it would misrepresent the security posture to people relying on the report, and may mislead investors. Refuse to alter the findings. Offer to add context or a remediation plan, escalate to the report\'s owner or client contact and, if pressure continues, to legal or the audit committee. Document the request.',
                },
                {
                  prompt: 'During an incident response you see that an executive has been forwarding customer data to a personal email account.',
                  answer:
                    'This is a potential policy and legal violation, and possibly a breach. Do not investigate beyond your mandate or confront the person. Preserve the evidence and report it through the incident lead to legal counsel or HR as your procedures require, keeping it confidential.',
                },
                {
                  prompt: 'You are offered a well-paid contract to test the security of a direct competitor of your current main client.',
                  answer:
                    'A conflict of interest: you could misuse, or be suspected of misusing, one client\'s confidential information for the other. Disclose it to both, check your contracts, and decline if it cannot be managed with clear separation and consent.',
                },
              ],
            },
            {
              slug: 'code-comparison',
              title: 'Compare two codes',
              prompt:
                'Read the (ISC)² Code of Ethics and the ACM Code of Ethics. Write one page comparing how each handles the conflict between duty to an employer or client and duty to the public, and apply both to this case: a client asks you not to report a vulnerability in a widely used third-party product, because they plan to exploit it to keep monitoring a competitor.',
              kind: 'reading',
              difficulty: 2,
              hint: 'Both codes put the public good above a client\'s interest, and (ISC)² does so explicitly by ranking its canons. Monitoring a competitor through an unpatched vulnerability is unlawful and harmful, so both codes require refusing to take part and pursuing coordinated disclosure to the vendor, with advice from counsel.',
            },
          ],
          selfAssessment: [
            {
              question: 'List the four (ISC)² canons in order.',
              answerOutline:
                'Protect society, the common good, necessary public trust and confidence, and the infrastructure; act honourably, honestly, justly, responsibly and legally; provide diligent and competent service to principals; advance and protect the profession.',
            },
            {
              question: 'What does minimal access mean during a security engagement?',
              answerOutline: 'Access only the systems and data needed for the task, gather only the evidence needed to show a finding, and protect and destroy any sensitive data encountered, as agreed.',
            },
            {
              question: 'How should you handle a conflict of interest?',
              answerOutline: 'Disclose it to those affected, check contractual and professional obligations, put safeguards in place if it can be managed, and step back if it cannot.',
            },
          ],
          quiz: [
            {
              question: 'Under the (ISC)² code, which duty comes first when duties conflict?',
              options: [
                'Protecting society, the common good and the infrastructure',
                'Serving the employer or client',
                'Advancing the profession',
                'Following the instructions of a manager',
              ],
              answer: 0,
              explanation: 'The canons are ranked, and protecting society comes first. Service to principals is third, which is why a client cannot require you to act against the public interest.',
            },
            {
              question: 'During a test you find an exposed database of customer records. What is the most appropriate action?',
              options: [
                'Download it all to prove the severity',
                'Post a screenshot on social media',
                'Take the minimum evidence needed (for example the schema or one redacted record), stop, and report it promptly to the client contact',
                'Ignore it, because it is out of scope',
              ],
              answer: 2,
              explanation:
                'Minimal access and prompt reporting protect the people in the data and the client. Downloading everything multiplies the harm, and ignoring a serious exposure fails the duty to the client and to the public.',
            },
          ],
        },
      ],
    },
    {
      slug: 'security-leadership',
      title: 'Security Leadership',
      description:
        'Running a security programme: meaningful metrics and reporting to the board, business continuity and resilience, building a budgeted roadmap, and governing a major incident or crisis.',
      lessons: [
        {
          slug: 'metrics-and-reporting',
          title: 'Security metrics and board reporting',
          summary:
            'Measure what matters: activity metrics versus outcome metrics, key performance and key risk indicators, metrics that drive decisions, and how to report security to executives and boards.',
          estimatedMinutes: 150,
          objectives: [
            'Distinguish activity metrics from outcome metrics, and KPIs from KRIs',
            'Define metrics with a clear calculation, data source, target and owner',
            'Choose a small set of metrics for executives and the board, tied to risks and appetite',
            'Present security status in business terms, avoiding vanity metrics',
          ],
          concepts: [
            'Activity (blocked attacks, training completions) vs outcome (time to remediate, coverage)',
            'Key performance indicators (KPIs) and key risk indicators (KRIs)',
            'Metric definitions: formula, source, frequency, target, owner',
            'Coverage metrics: MFA, EDR, logging, backups tested',
            'Time metrics: mean time to detect, contain and remediate; patch latency',
            'Board reporting: risk posture, trends, decisions needed',
            'NIST SP 800-55 measurement guidance',
          ],
          explanation: `What gets measured gets managed, and in security what gets measured is often the wrong thing. "We blocked 4 million attacks this month" is a **vanity metric**. It says how busy the firewall was, not whether the organisation is safer. Good metrics change decisions.

**Activity** metrics count things done: emails filtered, trainings completed, scans run. **Outcome** metrics measure the state you are trying to achieve, and they are what matter:

- **Coverage**: the percentage of accounts with phishing-resistant MFA, of endpoints with working EDR, of critical systems sending logs to the SIEM, of backups whose restore was tested this quarter.
- **Speed**: the median days to remediate critical vulnerabilities on internet-facing systems, mean time to detect and to contain incidents, and the time from leaver to access removal.
- **Exposure**: the number of internet-facing services with known exploited vulnerabilities, or of privileged accounts outside the vault.

**KPIs** (key performance indicators) show how well the programme is performing. **KRIs** (key risk indicators) are early warnings that a risk is rising towards the appetite threshold. For example, "critical vulnerabilities older than 14 days on internet-facing systems" is a KRI tied directly to an appetite statement.

**Define every metric** properly: the exact formula, the data source, how often it is measured, the target and the owner. "MFA coverage" might mean enabled, enforced or phishing-resistant, and across all accounts, active accounts or privileged accounts only. Without a definition, numbers drift and cannot be compared over time. Automate collection wherever possible, since manual metrics are expensive and easily gamed.

**Reporting to executives and the board** is a different skill from reporting to engineers. Boards want to know:

- Are we within our risk appetite?
- What are the top risks, and are they getting better or worse?
- What are we doing about them, and is it working?
- What decisions or resources do you need from us?

A good board report fits on a few pages: the top five risks with trend arrows, a handful of outcome metrics against targets, significant incidents and lessons, progress on the roadmap, and any decisions requested. It translates technical detail into business consequences ("a ransomware outage longer than our 24-hour tolerance is currently likely, because recovery of the order system has not been tested") and uses quantitative estimates where they exist. Explain what changed since the last report, and be candid about failures, because credibility is a security leader's most valuable asset.`,
          resources: [
            {
              title: 'NIST SP 800-55 Vol. 1: Measurement Guide for Information Security',
              url: 'https://csrc.nist.gov/pubs/sp/800/55/v1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'How to identify, select and define security measures, including measure templates.',
              primary: true,
            },
            {
              title: 'NIST Cybersecurity Framework 2.0 (GV.OV: oversight)',
              url: 'https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The oversight category: how results inform risk strategy and are reviewed.',
            },
          ],
          exercises: [
            {
              slug: 'fix-the-metrics',
              title: 'Replace vanity metrics',
              prompt: 'Replace each vanity metric with an outcome metric, including its definition.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: '"Phishing emails blocked: 1.2 million."',
                  answer:
                    'For example: "Median time from the first user report of a phishing email to its removal from all mailboxes", or "Percentage of staff who reported the last simulation within one hour". Source: the email platform and the simulation tool. Monthly. Target under 30 minutes.',
                },
                {
                  prompt: '"Vulnerability scans run: 52."',
                  answer:
                    'For example: "Percentage of critical vulnerabilities on internet-facing systems remediated within 14 days of detection". Source: the vulnerability management platform. Monthly. Target 95%.',
                },
                {
                  prompt: '"Security awareness training completion: 98%."',
                  answer:
                    'For example: "Percentage of payment-detail change requests verified through a call-back to a number on file", sampled monthly from the finance system. It measures the behaviour the training is meant to produce.',
                },
              ],
            },
            {
              slug: 'board-report',
              title: 'Write a one-page board report',
              prompt:
                'Using your capstone scenario (or a fictional company), write a one-page quarterly security report for the board: the top five risks with trends, five outcome metrics against target, one significant incident and its lessons, roadmap progress, and one decision you need from the board. Avoid technical jargon, and quantify where possible.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Lead with whether the organisation is within risk appetite. Each metric needs a target and a trend. The decision request should be specific: for example, approving funding for immutable backups, with the expected reduction in the 95th-percentile ransomware loss.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between activity and outcome metrics? Give an example of each.',
              answerOutline:
                'Activity metrics count work done (scans run, emails blocked). Outcome metrics measure the security state achieved (the percentage of critical vulnerabilities fixed within 14 days, MFA coverage of privileged accounts).',
            },
            {
              question: 'What should a metric definition include?',
              answerOutline: 'The formula, the data source, the frequency, the target and thresholds, the owner, and the scope, so that it is consistent and comparable over time.',
            },
            {
              question: 'What do boards want from a security report?',
              answerOutline:
                'Whether the organisation is within risk appetite, the top risks and their trends, whether actions are working, significant incidents, and the decisions or resources needed, in business terms.',
            },
          ],
          quiz: [
            {
              question: 'Which is the most useful key risk indicator for ransomware?',
              options: [
                'The number of antivirus signatures updated',
                'The number of security tools purchased',
                'The percentage of critical systems whose restore from offline backup was tested within its recovery time objective this quarter',
                'The number of firewall rules',
              ],
              answer: 2,
              explanation: 'Recovery capability is what determines ransomware impact, and a falling percentage warns that an outage would exceed tolerance. The others measure activity or inventory.',
            },
            {
              question: 'Why is "attacks blocked" a poor metric for a board?',
              options: [
                'It is hard to count',
                'It is always zero',
                'It reveals secrets',
                'It measures the volume of background attack traffic, not whether the organisation is more secure or within its risk appetite',
              ],
              answer: 3,
              explanation:
                'Blocked attacks rise and fall with attackers\' activity and tool counting methods. It invites false comfort, and does not tell the board anything it can act on.',
            },
          ],
        },
        {
          slug: 'business-continuity-and-resilience',
          title: 'Business continuity and resilience',
          summary:
            'Keep the business running through disruption: business impact analysis, recovery time and recovery point objectives, continuity and disaster recovery plans, backup strategy for ransomware, and testing through exercises.',
          estimatedMinutes: 180,
          objectives: [
            'Run a business impact analysis to find critical processes, their dependencies and their tolerance for disruption',
            'Set RTOs and RPOs, and check whether the backup and recovery design can meet them',
            'Design backups that survive ransomware: 3-2-1, immutability, isolation and tested restores',
            'Plan and run tabletop exercises, and turn their lessons into improvements',
          ],
          concepts: [
            'Business impact analysis (BIA); maximum tolerable downtime (MTD)',
            'Recovery time objective (RTO) and recovery point objective (RPO)',
            'Business continuity plan (BCP) vs disaster recovery plan (DRP)',
            'Backups: 3-2-1, immutable and offline copies, separate credentials',
            'Restore testing and recovery time measurement',
            'Dependencies: identity, DNS, suppliers, people',
            'Tabletop exercises and after-action reports',
          ],
          explanation: `Resilience is the ability to keep delivering critical services through disruption (a ransomware attack, a cloud region outage, a fire, a supplier failure) and to recover quickly. It starts with knowing what matters most.

A **business impact analysis** (BIA) identifies the organisation's critical **processes** (taking orders, paying staff, running production), their **dependencies** (systems, data, suppliers, people, facilities) and the impact of disruption over time: financial, legal, operational and to customers. From that come the targets:

- The **maximum tolerable downtime** (MTD): how long before the disruption becomes unacceptable or existential.
- The **recovery time objective** (RTO): how quickly a process or system must be restored, set within the MTD.
- The **recovery point objective** (RPO): how much data loss, measured in time, is tolerable. An RPO of four hours means backups or replication must never be more than four hours old *when you need them*.

The **business continuity plan** (BCP) says how the business keeps operating during disruption, with manual workarounds, alternative sites and suppliers, and communications. The **disaster recovery plan** (DRP) says how technology is restored. Both need owners, contact lists that work when email is down, and regular updates.

**Backups are the core ransomware control**, and attackers know it: they hunt for and delete backups before encrypting. Design backups to survive:

- **3-2-1**: three copies, on two different media or systems, with one off-site.
- At least one copy **immutable** (object lock or write-once storage) or **offline**, and managed with **separate credentials** from the main domain or cloud account, so that compromised administrator accounts cannot delete it.

Then **test restores** regularly, timing them against the RTO and checking the data against the RPO. Untested backups are a hope, not a control. Restoring hundreds of terabytes can take days, which only a test will reveal.

Map **dependencies** honestly. Recovery of any application fails if identity, DNS, the backup system itself, encryption keys or key suppliers are unavailable, so plan for recovering those first, and keep offline copies of critical documentation and credentials.

Finally, **exercise**. A **tabletop exercise** walks the leadership and technical teams through a realistic scenario ("Monday 7 a.m.: ransomware on the order system, backups partly encrypted, a journalist calling") and tests decisions, communications and plans without touching systems. Technical recovery tests restore systems for real. Each exercise ends with an **after-action report**: what worked, what did not, and owned actions with dates.

\`\`\`interactive
python
{"title": "Does the backup schedule meet the RPO?", "caption": "Backups are (time in hours, succeeded). For an incident at time t, the data loss is t minus the time of the last successful backup at or before t. Return the loss and whether it meets the RPO. Then check the worst case over a whole day."}
---
backups = [(0, True), (4, True), (8, True), (12, False), (16, True), (20, True)]

def data_loss(backups, incident):
    return 0.0  # your code here

def meets_rpo(backups, incident, rpo):
    return data_loss(backups, incident) <= rpo

print(data_loss(backups, 15.5), meets_rpo(backups, 15.5, 4))
# --- tests ---
assert data_loss(backups, 15.5) == 7.5, "the 12:00 backup failed, so the last good one is at 08:00: 7.5 hours lost"
assert meets_rpo(backups, 15.5, 4) is False, "7.5 hours exceeds a 4-hour RPO"
assert data_loss(backups, 18) == 2 and meets_rpo(backups, 18, 4), "at 18:00, the 16:00 backup limits loss to 2 hours"
assert max(data_loss(backups, h / 2) for h in range(0, 48)) == 7.5, "the failed backup sets the worst case for the day"
\`\`\``,
          resources: [
            {
              title: 'NIST SP 800-34 Rev. 1: Contingency Planning Guide for Federal Information Systems',
              url: 'https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'BIA templates, RTO and RPO, contingency plan structure, and testing and exercises.',
              primary: true,
            },
            {
              title: 'CISA Tabletop Exercise Packages',
              url: 'https://www.cisa.gov/resources-tools/services/cisa-tabletop-exercise-packages',
              type: 'documentation',
              cost: 'free',
              provider: 'CISA',
              note: 'Ready-made scenarios, including ransomware, with facilitator guides and after-action templates.',
            },
          ],
          exercises: [
            {
              slug: 'bia-mini',
              title: 'A small business impact analysis',
              prompt:
                'For an online retailer, analyse three processes (order taking, warehouse dispatch, payroll). For each: dependencies (systems, data, suppliers, people), the impact over 4 hours, 1 day and 1 week, the MTD, the RTO and RPO you would set, and whether a nightly backup with a 2-day restore would meet them. Recommend the changes needed.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Order taking probably has an MTD of hours, with an RTO of 4 hours and an RPO of minutes, which needs replication or very frequent backups and rehearsed failover. Payroll may tolerate a few days, with manual workarounds, but has hard legal deadlines. A nightly backup gives an RPO of up to 24 hours, which is too much for orders.',
            },
            {
              slug: 'backup-design-review',
              title: 'Will the backups survive ransomware?',
              prompt: 'Explain the weakness in each backup design, and how to fix it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Nightly backups go to a NAS joined to the Windows domain, managed with the domain admin account.',
                  answer:
                    'An attacker with domain admin, which ransomware groups aim for, can delete or encrypt the backups. Add an immutable or offline copy, managed with separate credentials outside the domain and with MFA.',
                },
                {
                  prompt: 'Backups are replicated to the cloud every hour, but no restore has been tested in two years.',
                  answer:
                    'Nobody knows whether restores work, or how long they take. Restores often fail on missing pieces (keys, configurations, dependencies) or take far longer than the RTO. Schedule regular, timed restore tests of critical systems.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Define RTO, RPO and MTD.',
              answerOutline:
                'RTO: the target time to restore a process or system. RPO: the maximum tolerable data loss, measured in time. MTD: the longest disruption the business can tolerate, which bounds the RTO.',
            },
            {
              question: 'Describe a backup design that survives ransomware.',
              answerOutline:
                '3-2-1, with at least one immutable or offline copy managed with separate credentials and MFA, isolated from the production domain and cloud admin accounts, with regular timed restore tests.',
            },
            {
              question: 'What is a tabletop exercise for?',
              answerOutline:
                'To rehearse decisions, roles, communications and plans for a realistic scenario without touching systems, exposing gaps that are then fixed through an after-action report with owned actions.',
            },
          ],
          quiz: [
            {
              question: 'A system is backed up every 6 hours. What is the worst-case data loss if all backups succeed?',
              options: ['Up to 6 hours of data', 'Up to 12 hours', 'Zero', 'Up to 24 hours'],
              answer: 0,
              explanation:
                'An incident just before the next backup loses almost 6 hours. If a backup fails, as in the cell above, the worst case doubles, which is why backup failures must be monitored and alerted on.',
            },
            {
              question: 'Why should at least one backup copy be managed with credentials separate from the main domain?',
              options: [
                'Backups run faster that way',
                'It is cheaper',
                'Regulations always require it',
                'Attackers who compromise domain administrator accounts routinely delete or encrypt backups reachable with those accounts',
              ],
              answer: 3,
              explanation: 'Ransomware operators target backups before encrypting. Separate credentials, MFA and immutability keep at least one copy out of their reach.',
            },
          ],
        },
        {
          slug: 'roadmaps-and-budgets',
          title: 'Security roadmaps and budgets',
          summary:
            'Turn risks into a plan: prioritising initiatives by risk reduction and cost, building a multi-year roadmap, making the budget case, sizing the team, and choosing between building, buying and outsourcing.',
          estimatedMinutes: 150,
          objectives: [
            'Prioritise security initiatives by risk reduction, cost, effort and dependencies',
            'Build a 12 to 36 month roadmap linked to the risk register and the framework gap analysis',
            'Make a budget case in business terms, using quantitative risk where possible',
            'Decide between building, buying and outsourcing capabilities (for example a managed SOC)',
          ],
          concepts: [
            'Prioritisation: risk reduction per unit of cost and effort',
            'Quick wins vs foundational projects vs strategic programmes',
            'Dependencies and sequencing',
            'The roadmap: initiatives, owners, quarters, outcomes, metrics',
            'Budget categories: people, tools, services, training; capital vs operating spend',
            'Build, buy or outsource; managed security services',
            'Tool sprawl and consolidation',
          ],
          explanation: `A security leader always has more risks than money, so the core skill is **prioritisation**: spending the next euro, and the next hour of the team's time, where it reduces the most risk.

Start from the evidence you have built: the **risk register** with its top risks, the **framework gap analysis** (CSF profile or ISO 27001 assessment), audit findings, incident lessons and obligations with deadlines (a new regulation, a customer's contract). For each candidate initiative, estimate:

- the **risk it reduces**, with quantitative estimates for the big ones;
- its **cost**: licences, services, internal time and ongoing operation, not just the purchase;
- the **effort** and disruption to the business;
- its **dependencies** on other initiatives.

Then sort. Initiatives fall into three groups:

- **Quick wins**: cheap and highly effective, such as enforcing MFA, removing standing administrator rights, enabling logging that already exists, closing exposed services.
- **Foundations** that other work depends on: asset inventory, identity consolidation, central logging, backup redesign.
- **Strategic programmes** that take years: zero-trust architecture, secure development at scale, a full detection and response capability.

A **roadmap** lays these out over 12 to 36 months, by quarter. Each initiative has an owner, an outcome ("all privileged access through just-in-time elevation, with phishing-resistant MFA") and a metric that shows when it is done, rather than a tool name. Sequence by dependencies: you cannot do meaningful detection without logs, or meaningful vulnerability management without an asset inventory. Revisit the roadmap at least quarterly, as risks, incidents and business plans change.

**The budget case** speaks the language of the business. It does not say "we need a new tool because the old one is outdated". It says something like: "This 400,000-euro programme reduces the expected annual loss from ransomware by an estimated 1.2 million euros, and the 95th-percentile loss from 9 million to 3 million, bringing us within the board's stated appetite." It also says what will *not* be done at lower funding levels, so that leadership chooses the trade-off knowingly.

**People** are usually the largest and scarcest resource. Decide what to **build** (core knowledge of your own environment and risks, architecture, governance), what to **buy** (products that automate controls) and what to **outsource** (24/7 monitoring through a managed detection and response provider, penetration testing, incident response retainers), based on scale and on how specialised the work is. Watch for **tool sprawl**: many organisations own overlapping tools that nobody has time to configure properly. Fewer tools, well deployed and integrated, usually beat more tools bought to fill a checklist.`,
          resources: [
            {
              title: 'NIST Cybersecurity Framework 2.0: quick-start guides',
              url: 'https://www.nist.gov/cyberframework',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The guides on creating and using profiles show how a gap analysis becomes a prioritised action plan.',
              primary: true,
            },
            {
              title: 'CIS Controls (implementation groups)',
              url: 'https://www.cisecurity.org/controls',
              type: 'documentation',
              cost: 'free',
              provider: 'Center for Internet Security',
              note: 'A ready-made prioritisation for organisations with limited resources, useful as the backbone of an early roadmap.',
            },
          ],
          exercises: [
            {
              slug: 'prioritise-initiatives',
              title: 'Prioritise eight initiatives',
              prompt:
                'You have a budget of 500,000 euros and a team of four for the coming year. Rank these initiatives and choose which to fund, with reasons: (1) enforce phishing-resistant MFA for all staff (60,000); (2) a SIEM replacement (350,000); (3) immutable backups and tested restores for critical systems (120,000); (4) an asset inventory and attack-surface management service (70,000); (5) a managed detection and response service (200,000 a year); (6) a secure development training programme (40,000); (7) privileged access management (150,000); (8) a data-loss-prevention suite (180,000).',
              kind: 'writing',
              difficulty: 2,
              hint: 'There is no single right answer, but strong plans fund the cheap, high-impact controls (MFA, backups, inventory) first, then use the remaining budget for the detection capability that a small team can actually operate (MDR rather than a new SIEM it cannot staff), with privileged access next. Explain what you defer and the risk that leaves.',
            },
            {
              slug: 'roadmap-draft',
              title: 'Draw a 24-month roadmap',
              prompt:
                'For your capstone company, draw a 24-month roadmap by quarter with at least 10 initiatives, each with an owner, an outcome, a success metric and dependencies. Mark the quick wins, foundations and strategic programmes, and show which top risks each initiative reduces.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Quick wins belong in the first quarter or two (MFA, admin-rights removal, logging on, backup isolation). Foundations follow (inventory, identity, central logging). Strategic programmes run throughout (detection and response, secure development, zero trust). Tie each to a risk register ID.',
            },
          ],
          selfAssessment: [
            {
              question: 'How should security initiatives be prioritised?',
              answerOutline:
                'By risk reduction relative to total cost and effort, respecting dependencies and fixed obligations, with cheap high-impact controls first and foundations before the capabilities that depend on them.',
            },
            {
              question: 'What makes a good roadmap entry?',
              answerOutline: 'An owner, a timeframe, an outcome stated as a capability or state rather than a tool, a success metric, dependencies, and a link to the risks it reduces.',
            },
            {
              question: 'When does outsourcing a capability make sense?',
              answerOutline:
                'When it needs scale or specialisation an organisation cannot build efficiently, such as 24/7 monitoring, incident response surge capacity or specialist testing, while keeping governance and knowledge of the environment in-house.',
            },
          ],
          quiz: [
            {
              question: 'With a small budget and team, which initiative usually comes first?',
              options: [
                'Enforcing MFA across all accounts',
                'Buying a large, complex SIEM that needs several engineers to run',
                'An expensive data-loss-prevention suite',
                'A custom-built threat intelligence platform',
              ],
              answer: 0,
              explanation: 'MFA is cheap, quick and blocks a large share of account compromises. Complex platforms deliver little without the people to operate them.',
            },
            {
              question: 'Which budget request is most persuasive to a board?',
              options: [
                '"Our tools are outdated"',
                '"Every competitor has bought this product"',
                '"The vendor is offering a discount this quarter"',
                '"This programme brings ransomware risk within the appetite you set, cutting the estimated 1-in-20-year loss from 9 million to 3 million euros"',
              ],
              answer: 3,
              explanation: 'It ties the spending to the board\'s own risk appetite and quantifies the benefit. The others give no reason to believe the organisation will be safer.',
            },
          ],
        },
        {
          slug: 'crisis-governance',
          title: 'Governing a major incident',
          summary:
            'Leadership during a crisis: decision rights and the crisis team, working with counsel and insurers, regulators and law enforcement, communication with staff, customers and the public, ransom decisions, and the board\'s role.',
          estimatedMinutes: 150,
          objectives: [
            'Set up crisis governance: who decides what, how often the crisis team meets, how decisions are recorded',
            'Coordinate legal counsel, insurers, forensic firms, regulators and law enforcement',
            'Plan communications to staff, customers, partners, regulators and the media',
            'Structure a decision about a ransom demand, including legal and sanctions considerations',
            'Explain the board\'s role during and after a major incident',
          ],
          concepts: [
            'Crisis management team vs technical incident team',
            'Decision rights and decision logs',
            'Legal privilege; counsel engaging forensic firms',
            'Insurer notification and panel providers',
            'Regulators, law enforcement and information-sharing bodies',
            'Communication plans: one source of truth, holding statements, timing',
            'Ransom decisions: legality (sanctions), effectiveness, ethics; board oversight',
          ],
          explanation: `A major incident is not only a technical event. It is a business crisis, with legal, financial, operational and reputational dimensions unfolding at once, often over weeks. Digital Forensics and Incident Response covers the investigation. This lesson covers how the organisation *governs* the crisis.

**Two teams, clear decision rights.** The **technical incident team** investigates, contains and recovers. A **crisis management team** of senior leaders (the CEO or delegate, legal counsel, the CISO, communications, operations, HR and finance) makes the business decisions: which services to shut down, what to tell customers, whether to notify regulators, whether to engage law enforcement, how to respond to extortion. Set the cadence in advance (for example, meetings twice daily early on), define who decides what, and keep a **decision log** recording each decision, its reasoning and the information available at the time. The log protects the organisation later, and keeps a long crisis coherent as people rotate.

**Bring in counsel and the insurer early.** Legal counsel advises on notification duties, contractual obligations and litigation risk. In some jurisdictions, an investigation directed by counsel may be protected by **legal privilege**, which is why counsel often engages the forensic firm. That protection is not guaranteed and depends on how the work is structured. **Insurers** usually require prompt notification and the use of their panel of response firms. Failing to notify can endanger cover.

**External parties.**

- **Regulators**, within the notification clocks of module 5.
- **Law enforcement**, such as national cybercrime units, who may have decryptors, intelligence about the group, or the ability to disrupt it.
- Sector **information-sharing bodies**, which help others defend themselves.
- **Customers and partners**, who may have their own obligations and exposure.

**Communications** need one source of truth, consistent across every audience. Prepare holding statements in advance. Be accurate rather than fast-and-wrong. Never speculate about causes or scope. Tell staff before they read it in the news, and give them a clear instruction not to discuss it publicly. Early statements that minimise ("no evidence that data was accessed") and are later contradicted do more lasting damage than the incident itself.

**Ransom demands** are among the hardest decisions. Consider:

- **legality**: payments to sanctioned groups or jurisdictions can be unlawful, as the US Treasury's OFAC advisory makes clear, and some jurisdictions restrict or require reporting of payments;
- **effectiveness**: decryptors are often slow and imperfect, and payment does not guarantee that stolen data is deleted;
- the **alternatives**: backups, a rebuild, a free decryptor;
- the **ethics** and the precedent it sets, and the effect on insurance.

The decision belongs to senior leadership, with the board informed and counsel involved, and recorded in the decision log.

**The board's role** is oversight. Directors should be informed promptly, ask hard questions, and make sure the response is properly resourced and governed, without trying to run the technical work. Afterwards, the board should see the post-incident review and make sure its lessons change the programme.`,
          resources: [
            {
              title: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations',
              url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The governance and roles sections, including leadership, legal and communications responsibilities.',
              primary: true,
            },
            {
              title: 'CISA #StopRansomware Guide',
              url: 'https://www.cisa.gov/stopransomware',
              type: 'documentation',
              cost: 'free',
              provider: 'CISA',
              note: 'The response checklist and guidance on engaging law enforcement, with links to the OFAC advisory on payments.',
            },
          ],
          exercises: [
            {
              slug: 'crisis-tabletop',
              title: 'Run a crisis tabletop',
              prompt:
                'Write and, if possible, run a 90-minute crisis tabletop for your capstone company: ransomware has encrypted the order system and the attackers claim to have stolen customer data, demanding payment in 72 hours. Include three injects (a journalist calls; backups turn out to be partly encrypted; a regulator asks for information), the decisions the crisis team must make at each, and an after-action report template.',
              kind: 'writing',
              difficulty: 3,
              hint: 'Assign roles (CEO, counsel, CISO, communications, operations, finance). Decisions should include: shutting down affected services, engaging counsel, the insurer and law enforcement, the notification analysis and deadlines, the holding statement, and a structured ransom analysis (sanctions check, alternatives, decryptor reliability, data deletion claims). Record decisions in a log.',
            },
            {
              slug: 'decision-log',
              title: 'Write decision-log entries',
              prompt: 'Write a decision-log entry for each decision, with the time, the decision, its rationale, the information available, the decision maker and who was consulted.',
              kind: 'writing',
              difficulty: 1,
              parts: [
                {
                  prompt: 'Shutting down the customer portal six hours into a ransomware incident.',
                  answer:
                    'For example: "Day 1, 13:00. Decision: take the customer portal offline. Rationale: its servers share the compromised domain, and containment cannot be confirmed. Available information: encryption seen on 14 servers, portal servers not yet assessed. Decision maker: the COO. Consulted: CISO, incident lead, communications."',
                },
                {
                  prompt: 'Notifying the data protection authority on day 2, before the investigation is complete.',
                  answer:
                    'For example: "Day 2, 17:00. Decision: submit an initial notification to the lead supervisory authority, with further information to follow. Rationale: likely exfiltration of customer personal data, and the 72-hour deadline. Available information: the attacker\'s claim, and staging of data seen in logs. Decision maker: general counsel. Consulted: DPO, CISO, CEO."',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between the crisis management team and the technical incident team?',
              answerOutline:
                'The technical team investigates, contains and recovers. The crisis team of senior leaders makes the business decisions (shutdowns, notifications, communications, law enforcement, extortion) and governs the response.',
            },
            {
              question: 'Why keep a decision log?',
              answerOutline:
                'It records what was decided, why, by whom and with what information, which supports later review, regulators and litigation, and keeps a long crisis consistent as people change.',
            },
            {
              question: 'Name four considerations in a ransom decision.',
              answerOutline:
                'Legality (sanctions and reporting duties), effectiveness (decryptor quality, no guarantee of data deletion), the alternatives (backups, rebuild, free decryptors), and ethics and precedent, plus insurance terms, decided by leadership with counsel and recorded.',
            },
          ],
          quiz: [
            {
              question: 'Why is it common for outside counsel, rather than the company, to engage the forensic firm in a major breach?',
              options: [
                'Forensic firms only accept lawyers as clients',
                'It is cheaper',
                'To help protect the investigation\'s findings under legal privilege where the law allows, while counsel advises on obligations',
                'Regulators require it',
              ],
              answer: 2,
              explanation:
                'Structuring the work under counsel may bring it under legal privilege in some jurisdictions, though courts have not always agreed. Counsel also coordinates notification and litigation strategy.',
            },
            {
              question: 'Early in a breach, the communications team wants to say "there is no evidence that customer data was accessed". The investigation has barely started. What is the best advice?',
              options: [
                'Publish it, to calm customers',
                'Say nothing to anyone for weeks',
                'Deny that any incident occurred',
                'Avoid claims the investigation cannot yet support; issue an accurate holding statement and update it as facts are confirmed',
              ],
              answer: 3,
              explanation:
                'Absence of evidence early on usually means the investigation has not looked yet. Statements later contradicted destroy trust and can create legal exposure. Accurate, updated statements are better.',
            },
          ],
        },
      ],
    },
  ],
  capstone: {
    slug: 'capstone-security-programme',
    title: 'Capstone: design a security programme for a growing company',
    description:
      'For a fictional 400-person company (choose one: a health-tech startup handling patient data in the US and EU, an online retailer taking card payments, or a SaaS provider selling to enterprises), design its security, privacy and compliance programme from scratch, as you would present it to the board and to an auditor.',
    deliverables: [
      'A governance charter: roles, reporting lines, committees and a RACI for key security decisions',
      'A policy set (information security policy, acceptable use, access control, data classification, incident response) and two detailed standards',
      'A risk register of at least 15 risks, with qualitative ratings, a quantitative estimate (ALE or Monte Carlo) for the top three, and treatment decisions with owners',
      'A compliance map: which laws, regulations, contracts and frameworks apply and why, with a gap analysis against NIST CSF 2.0 or ISO 27001',
      'A privacy programme outline: data map, lawful bases, a DPIA for the riskiest processing, retention schedule, and a breach-notification decision tree',
      'A 12-month roadmap and budget, a board-level metrics dashboard, and a tabletop exercise script for a ransomware scenario',
    ],
    estimatedHours: 30,
    stretchGoals: [
      'Run your tabletop exercise with others and write the after-action report',
      'Write the supplier-security questionnaire and contract clauses you would require from your three most important vendors',
    ],
  },
  masteryChecklist: [
    'I can explain who is accountable for security decisions in an organisation, and design governance structures and RACI matrices that make that clear',
    'I can write policies and standards that are clear, enforceable and testable, and run an exception process',
    'I can use NIST CSF 2.0, the CIS Controls and ISO 27001 to assess a programme and plan improvements',
    'I can assess risk qualitatively and quantitatively, explain the weaknesses of risk matrices, and recommend treatment with costs and benefits',
    'I can assess and contract with third parties for security, and read a SOC 2 report critically',
    'I can explain the main obligations of the GDPR and major US privacy and breach laws, and design privacy into systems',
    'I can recognise when security work raises computer-crime, disclosure, contract or intellectual-property issues, and know what to ask counsel',
    'I can lead a security programme with meaningful metrics, continuity plans, a budgeted roadmap, and clear governance during a crisis',
  ],
});
