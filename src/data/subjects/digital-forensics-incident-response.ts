import { defineSubject } from '../define';

export default defineSubject({
  id: 'digital-forensics-incident-response',
  title: 'Digital Forensics and Incident Response',
  category: 'cs',
  tagline:
    'Reconstruct what happened on a computer from the traces it leaves: preserve evidence soundly, read file systems, Windows artefacts, memory and logs, and run an investigation from first alert to final report.',
  description: `When a security incident happens, someone has to answer precise questions: how did the attacker get in, what did they do, what did they take, are they still here, and can we prove it? Digital forensics is the discipline of answering from evidence: the file systems, registries, logs, memory and network traces that every action leaves behind. Incident response is the practice of using those answers under pressure, to scope, contain and recover from an intrusion.

This subject starts with the forensic process and the rules that make evidence trustworthy: chain of custody, hashing, write protection and the order of volatility. It then works down into the data. You will read partition tables and NTFS's Master File Table by hand, recover deleted files, and build timelines from timestamps in four different formats. Next come the Windows artefacts that record execution, logons and user activity; memory forensics with Volatility 3; network evidence from packet captures and flow logs; Linux, macOS and cloud audit logs; and finally the operational side: triage across a whole fleet, containment decisions, threat hunting, and forensic reports that hold up to scrutiny.

It builds on Cybersecurity, which introduces the incident-response lifecycle and security logging in one lesson, and on Malware Analysis and Reverse Engineering, which takes apart the programs an investigation finds. Here the focus is the *evidence* and the *investigation*: what each artefact proves, how reliable it is, and how to combine many of them into a timeline someone else can verify.

All practice uses evidence you create: disk images, memory captures and logs from virtual machines in which you stage a benign "intrusion" yourself, plus public training images. The curriculum draws on NIST SP 800-86 and SP 800-61, RFC 3227, Brian Carrier's work behind The Sleuth Kit, the Volatility 3 documentation, Eric Zimmerman's tools, plaso and Velociraptor, and Microsoft's documentation of Windows auditing.`,
  difficulty: 'advanced',
  estimatedHours: 78,
  prerequisites: ['cybersecurity', 'operating-systems', 'computer-networks'],
  recommendedBackground: [
    'Python scripting with bytes, struct and datetime',
    'Comfort on the Windows and Linux command lines, and with virtual machines',
    'Helpful: Malware Analysis and Reverse Engineering, for the memory and malware-related lessons',
  ],
  tags: ['security', 'forensics', 'incident-response', 'ntfs', 'windows', 'memory-forensics', 'timeline'],
  core: false,
  modules: [
    {
      slug: 'forensic-foundations',
      title: 'Forensic Foundations',
      description:
        'The forensic process and what makes evidence trustworthy, how to handle and document it, how to acquire it in the right order, and how storage is laid out beneath the file system.',
      lessons: [
        {
          slug: 'the-forensic-process',
          title: 'The forensic process',
          summary:
            'What digital forensics is for, the phases of an examination from identification to reporting, and the scientific habits that make conclusions defensible.',
          estimatedMinutes: 150,
          objectives: [
            'Name the phases of a forensic examination and what each one produces',
            'Explain how the goals of a legal investigation and of incident response differ, and where they conflict',
            'Work from hypotheses: state what evidence would confirm or refute each one, and look for both',
            'Describe forensic soundness: minimal change, documentation, verification and reproducibility',
          ],
          concepts: [
            'Phases: identification, preservation, collection, examination, analysis, reporting',
            'Forensic soundness and minimal alteration',
            'Locard\'s exchange principle, applied to computers',
            'Artefact: a trace that an action leaves behind',
            'Hypotheses, alternative explanations, confirmation bias',
            'Incident response vs legal investigation',
            'Reproducibility: another examiner reaches the same result',
          ],
          explanation: `Digital forensics is the application of scientific method to digital evidence, so that the answers it produces can be relied on, sometimes in court and always by the people making decisions. Locard's principle from physical forensics, "every contact leaves a trace", holds for computers too. Logging on, running a program, opening a file and connecting to a server each leave **artefacts** in file-system metadata, the registry, logs and memory. The examiner's job is to find those traces, establish what they reliably mean, and assemble them into an account of what happened.

NIST SP 800-86 describes the work in phases:

- **Identification**: find the potential sources of evidence (which machines, accounts and logs).
- **Preservation**: stop them from changing or disappearing.
- **Collection**: acquire copies in a verifiable way.
- **Examination**: extract and parse the relevant data.
- **Analysis**: interpret it and answer the questions.
- **Reporting**: present the findings, the methods and the limits.

Each phase produces a record, because an examination that cannot be retraced cannot be trusted.

**Forensic soundness** means changing the evidence as little as possible, documenting any change you could not avoid (switching on a laptop, running a tool on a live system), verifying copies with hashes, and working on copies rather than originals. The test is **reproducibility**: another competent examiner, with your evidence and your notes, should reach the same results.

The intellectual discipline matters as much as the tools. Work from **hypotheses** ("the attacker entered through the VPN with stolen credentials") and, for each one, ask what evidence would confirm it and what would refute it. Then look for both. Confirmation bias, noticing only what fits the story you already believe, is the most common serious error in investigations. Always ask what else could explain an artefact. A program in the Prefetch folder proves it ran, but not who ran it or why.

**Incident response** and **legal investigation** share these methods but not their priorities. Responders want answers fast, to stop damage. They may change systems while containing an attack, and they may never need to prove anything to a court. Legal work needs complete documentation, unbroken chain of custody, and conclusions stated no more strongly than the evidence allows. Since you rarely know at the start whether a case will end up in court, the safe default is to work to the legal standard from the first minute.

Read sections 2 and 3 of NIST SP 800-86 for the process. The rest of this course works through the data it refers to.`,
          resources: [
            {
              title: 'NIST SP 800-86: Guide to Integrating Forensic Techniques into Incident Response',
              url: 'https://csrc.nist.gov/pubs/sp/800/86/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Section 3 sets out the forensic process: collection, examination, analysis and reporting.',
              primary: true,
            },
            {
              title: 'Federal Rules of Evidence, Rule 702: Testimony by Expert Witnesses',
              url: 'https://www.law.cornell.edu/rules/fre/rule_702',
              type: 'documentation',
              cost: 'free',
              provider: 'Legal Information Institute, Cornell Law School',
              note: 'A one-page view of what US courts require of expert methods: sufficient facts, reliable methods, reliably applied.',
            },
          ],
          exercises: [
            {
              slug: 'hypotheses-and-tests',
              title: 'Hypotheses and tests',
              prompt:
                'A file server\'s finance share was copied to an external site overnight. For each hypothesis, name one artefact that would support it and one that would count against it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'An employee in finance copied the files with their own account.',
                  answer:
                    'For: logon events (4624) for that account on the server, or file-access auditing (5145) showing reads by that user, at that time, from their workstation. Against: no such logons, the employee\'s badge record or device showing them elsewhere, or the access coming from an IP address that is not theirs.',
                },
                {
                  prompt: 'An outside attacker used credentials stolen by an infostealer.',
                  answer:
                    'For: a logon from an unfamiliar IP or device (VPN or identity-provider sign-in logs), a recent infostealer infection on the user\'s machine, and impossible-travel patterns. Against: all access from the user\'s usual managed device, with that device showing no signs of compromise.',
                },
                {
                  prompt: 'A scheduled backup job sent the data to a legitimate cloud backup provider.',
                  answer:
                    'For: the backup service account in the logs, a destination that resolves to the provider, and a matching schedule. Against: a destination not owned by the provider, an unusual account, or a transfer time outside the backup window.',
                },
              ],
            },
            {
              slug: 'soundness-review',
              title: 'Review an examination for soundness',
              prompt:
                'A technician, asked to check a manager\'s laptop for evidence of data theft, logged on as the manager, browsed the Documents folder, opened three spreadsheets to see what they contained, copied the Downloads folder to a USB stick, and wrote a one-line note: "nothing suspicious, copied Downloads". List every problem with this from a forensic point of view, and describe what should have been done instead.',
              kind: 'writing',
              difficulty: 1,
              hint: 'Consider: changes to timestamps and recent-file lists caused by browsing and opening files; logging on as the suspect; copying files instead of imaging (no slack, no deleted data, no metadata, no hash); no chain of custody, notes or times; and conclusions without stated methods. The alternative starts with documenting the state, then imaging the disk with a write blocker, or doing a live acquisition if the disk is encrypted.',
            },
          ],
          selfAssessment: [
            {
              question: 'List the phases of a forensic examination.',
              answerOutline: 'Identification, preservation, collection, examination, analysis and reporting, each one documented.',
            },
            {
              question: 'What does forensic soundness mean in practice?',
              answerOutline:
                'Minimal change to the evidence; documentation of every unavoidable change and every step; verification with hashes; working on copies; and results another examiner could reproduce.',
            },
            {
              question: 'Why should you look for evidence that refutes your hypothesis?',
              answerOutline:
                'To avoid confirmation bias. A conclusion that has survived attempts to refute it is far stronger, and alternative explanations are what an opposing expert will raise.',
            },
          ],
          quiz: [
            {
              question:
                'Prefetch shows that a file-copy tool ran on a suspect\'s workstation at 02:14. What can you conclude from this artefact alone?',
              options: [
                'The tool ran at about 02:14; who ran it and what it copied need other evidence',
                'The suspect copied the stolen files',
                'Nothing, because Prefetch is unreliable',
                'The machine was compromised by malware',
              ],
              answer: 0,
              explanation:
                'Prefetch records execution, not intent or identity. Logons, the user\'s profile activity and file-access records would be needed to say who used the tool and on what. Overstating an artefact is a classic error.',
            },
            {
              question: 'Why is it wise to work to legal standards even when an incident looks purely technical?',
              options: [
                'Courts require all incidents to be reported',
                'Legal standards make tools run faster',
                'You rarely know at the start whether the case will end in litigation, regulation or prosecution, and missing documentation cannot be recreated later',
                'Incident response and forensics use different tools',
              ],
              answer: 2,
              explanation:
                'Chain of custody and contemporaneous notes cannot be reconstructed afterwards. Doing them from the start costs little, while their absence can make crucial evidence unusable.',
            },
          ],
        },
        {
          slug: 'evidence-handling',
          title: 'Evidence handling and chain of custody',
          summary:
            'Keep evidence trustworthy from seizure to report: authority to collect, write blocking, hashing, chain-of-custody records, storage and contemporaneous notes.',
          estimatedMinutes: 150,
          objectives: [
            'Explain why you need authority to collect (consent, policy, warrant) before touching evidence',
            'Use write blockers and hashes to show that evidence has not changed',
            'Keep a chain-of-custody record that accounts for every transfer of every item',
            'Take contemporaneous notes that would let someone else retrace your steps',
          ],
          concepts: [
            'Authority: consent, employer policy, legal process',
            'Hardware and software write blockers',
            'Hash verification: acquisition hash = verification hash',
            'Chain of custody: who, what, when, where, why',
            'Evidence labelling, sealing and storage',
            'Contemporaneous notes',
            'Working copies vs master copies',
          ],
          explanation: `Evidence is only as good as the record that shows it was not tampered with. The rules here are mostly procedure, and procedure is what an opposing lawyer attacks first.

**Authority comes first.** Before collecting anything, know what you are allowed to collect. An employer can usually examine company devices under its acceptable-use policy. Personal devices, personal cloud accounts and other people's communications need consent or legal process, and the rules vary by jurisdiction. Privacy and labour law can restrict even company investigations. Get the question answered by legal counsel in writing, because evidence collected without authority may be unusable, and collecting it may itself be unlawful.

**Write protection.** Connecting a disk to a computer changes it: operating systems mount volumes, update metadata and write logs. A **write blocker** sits between the evidence drive and the examination machine and passes reads but not writes. Hardware blockers are the standard. Software blockers (registry settings on Windows, read-only mounts on Linux) are acceptable when validated and documented.

**Hashes prove integrity.** Compute a cryptographic hash (SHA-256, often alongside MD5 for compatibility with older tools) of the evidence while acquiring it, and record it. Every later verification must produce the same hash. If it does not, find out why before relying on that copy. A hash shows that the copy is identical to what was acquired. It cannot show that the acquisition captured everything, which is why you also document *how* you acquired it.

**Chain of custody** is the documented history of each item:

- What it is: make, model and serial number, or file name and hash.
- Who collected it, when and where.
- Every transfer after that, with who handed it over, who received it, when and why.
- Where it was stored in between.

Each item gets a unique identifier, a label and, for physical media, a tamper-evident seal. Gaps in the chain are where doubt gets in.

**Notes** are written *as you work* (contemporaneously), with times: what you saw, what you did, what tool and version you used, and what it reported. Photograph screens and physical set-ups before you touch them.

Do all analysis on **working copies**, keeping a master copy sealed and verified. If a tool goes wrong, you make a fresh working copy from the master and lose nothing.

None of this is bureaucracy for its own sake. Each rule answers a specific challenge: "how do you know this is the same disk?", "how do you know nobody changed it?", "how do you know your tool did what you say?". Read the evidence sections of NIST SP 800-86, then practise on your own lab evidence.`,
          resources: [
            {
              title: 'NIST SP 800-86 (sections 3.1 and 3.2: data collection and examination)',
              url: 'https://csrc.nist.gov/pubs/sp/800/86/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Acquiring data, integrity verification and documentation.',
              primary: true,
            },
            {
              title: 'NIST Computer Forensics Tool Testing (CFTT) program',
              url: 'https://www.nist.gov/itl/ssd/software-quality-group/computer-forensics-tool-testing-program-cftt',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Test reports for write blockers and imaging tools: the evidence that the tools behave as claimed.',
            },
          ],
          exercises: [
            {
              slug: 'custody-form',
              title: 'Design a chain-of-custody record',
              prompt:
                'Design a chain-of-custody form (as a spreadsheet or Markdown table) for a laptop and a disk image made from it. Fill it in for a realistic sequence: seized by you at 09:12, handed to a colleague for imaging at 10:30, imaged and returned to the evidence locker at 13:05, working copy given to an analyst the next morning. Include every field you think a lawyer would ask about.',
              kind: 'writing',
              difficulty: 1,
              hint: 'Fields: a unique item ID, a description (make, model, serial number), the hash value and algorithm for digital items, the date and time of each transfer, released by, received by, purpose, storage location, seal number and condition, and signatures. The image is its own item, derived from the laptop\'s drive.',
            },
            {
              slug: 'hash-verification',
              title: 'Verify, and explain a mismatch',
              prompt: 'Answer each question about hashing evidence.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'You hash a 512 GB disk image twice, a week apart, and the SHA-256 values differ. What do you do?',
                  answer:
                    'Stop using that copy, and record the discrepancy. Re-verify the master copy against the acquisition hash. If the master matches, make a new working copy. Then find out what changed the old copy (it was mounted read-write, a tool modified it, or the storage was faulty), and record that in your notes.',
                },
                {
                  prompt: 'Why can hashing not prove that an acquisition was complete?',
                  answer:
                    'A hash only shows that two copies are identical. If the acquisition skipped unreadable sectors, or captured only one partition, both copies are identically incomplete. Completeness comes from the acquisition log (sector counts and errors) and from the method.',
                },
                {
                  prompt: 'The SHA-256 of the 8 bytes `evidence` is ee8250fb76e094b34b471f13a73dbbe51d1ae142e9df59d7c0d31ec20f0a0a8e. Compute it yourself with `sha256sum` or Python, then change one letter and compare. What does this show?',
                  answer:
                    'The value matches, and changing one character produces a completely different hash. That avalanche property is why any modification to evidence, however small, is detectable.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does a chain-of-custody record contain?',
              answerOutline:
                'For each item: a unique ID and description (and hash), who collected it, when and where, every transfer with the people, times and purpose, storage locations, and seal condition.',
            },
            {
              question: 'What does a hash prove about a disk image, and what does it not prove?',
              answerOutline: 'It proves the image is unchanged since it was hashed, and that copies are identical. It does not prove the acquisition was complete or that the right device was imaged.',
            },
            {
              question: 'Why must you settle your authority to collect before starting?',
              answerOutline:
                'Evidence collected without consent, policy or legal process may be inadmissible, and collecting it may break privacy, labour or criminal law. It is far easier to decide this before than to defend it afterwards.',
            },
          ],
          quiz: [
            {
              question: 'What is the main purpose of a write blocker?',
              options: [
                'To speed up imaging',
                'To encrypt the evidence',
                'To compute the hash automatically',
                'To let the examiner read the evidence drive while preventing any writes to it',
              ],
              answer: 3,
              explanation:
                'Simply connecting a drive lets the operating system write to it (mounting, metadata updates). A write blocker passes reads only. Many imaging set-ups also hash while reading, but that is a separate function.',
            },
            {
              question: 'Which gap in the record most weakens a piece of evidence?',
              options: [
                'The examiner used Linux instead of Windows',
                'The image was compressed',
                'Two days in which nobody can say where the disk was or who had it',
                'The report was written in Markdown',
              ],
              answer: 2,
              explanation:
                'An unexplained gap in custody lets the other side argue the evidence could have been altered or swapped. The other choices are technical details that do not affect integrity if they are documented.',
            },
          ],
        },
        {
          slug: 'acquisition',
          title: 'Acquisition and the order of volatility',
          summary:
            'Decide what to collect first and how: the order of volatility, live versus dead acquisition, disk image formats, memory capture, fast triage collection, and the effect of encryption.',
          estimatedMinutes: 180,
          objectives: [
            'Apply the RFC 3227 order of volatility to decide what to capture first',
            'Choose between live and dead acquisition, and say what each loses',
            'Compare raw and E01 image formats and verify an image',
            'Capture memory with WinPmem, LiME or AVML, and plan a triage collection with Velociraptor or KAPE',
            'Explain why full-disk encryption changes the decision about pulling the plug',
          ],
          concepts: [
            'Order of volatility (RFC 3227)',
            'Live vs dead (powered-off) acquisition',
            'Physical, logical and targeted acquisition',
            'Image formats: raw (dd) and E01 (with metadata and hashes)',
            'Memory acquisition tools: WinPmem, LiME, AVML',
            'Triage collection: Velociraptor, KAPE',
            'Full-disk encryption and the cost of switching off',
          ],
          explanation: `Evidence disappears at different speeds. **RFC 3227**'s *order of volatility* says to collect the most volatile first:

1. Registers and cache.
2. Memory: processes, network connections, encryption keys, injected code.
3. Temporary file systems and swap.
4. Disk.
5. Remote logs and monitoring data.
6. Physical configuration and network topology.
7. Archival media.

In practice, capture **memory** before anything else on a running system, because switching it off destroys everything memory holds.

**Live or dead?** A **dead acquisition** images a powered-off disk through a write blocker. It is clean and repeatable, but it loses memory, and with **full-disk encryption** (BitLocker, FileVault, LUKS) a powered-off disk may be unreadable without a recovery key. A **live acquisition** collects from the running system, which changes it slightly (your tool runs, logs are written), but captures memory and the decrypted view of the disk. A common rule: if the machine is on and might be encrypted, capture memory and a live logical image of the key data, or confirm you have the recovery key, *before* powering off.

**What to copy.** A *physical* image copies every sector of the disk, including unallocated space and slack, and is the gold standard. A *logical* image copies the files of a volume. A *targeted* collection copies only selected artefacts. **Raw** images (\`.dd\` or \`.img\`) are plain sector copies that every tool reads. **E01** (the EnCase evidence format, supported by libewf) adds compression, case metadata and embedded hashes. Verify every image against its acquisition hash before analysis.

**Memory.**

- **WinPmem** captures Windows memory.
- **LiME** is a Linux kernel module that writes memory to a file or a network socket.
- **AVML** (Microsoft) captures Linux memory without a kernel module.

Capture to external media or over the network, never onto the disk you might image later.

**Triage collection.** Imaging every machine in an incident is too slow, so responders run **targeted collections** of the artefacts that matter most: event logs, registry hives, the MFT, Prefetch, browser histories, scheduled tasks, and a memory image if possible. **Velociraptor** does this across thousands of endpoints with queries called *artifacts*. **KAPE** does it on a single machine with configurable target lists. Triage first, image selectively, is how modern investigations keep pace.

Cloud systems turn acquisition into API calls: disk snapshots, log exports and access to audit logs, each with its own retention limits. That is covered in module 5.

Work through the RFC (it is short), then capture memory and a disk image of your own lab VM with each tool.`,
          resources: [
            {
              title: 'RFC 3227: Guidelines for Evidence Collection and Archiving',
              url: 'https://www.rfc-editor.org/rfc/rfc3227',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'Section 2.1 gives the order of volatility; section 2.2 lists things to avoid. Ten pages, and still the reference.',
              primary: true,
            },
            {
              title: 'Velociraptor documentation',
              url: 'https://docs.velociraptor.app/',
              type: 'documentation',
              cost: 'free',
              provider: 'Rapid7 / Velocidex',
              note: 'Read the overview, then try the Windows.KapeFiles.Targets collection on a lab VM.',
            },
            {
              title: 'WinPmem: Windows memory acquisition',
              url: 'https://github.com/Velocidex/WinPmem',
              type: 'tool',
              cost: 'free',
              provider: 'Velocidex',
              note: 'Use it to capture your lab VM\'s memory for module 4. AVML and LiME do the same on Linux.',
            },
          ],
          exercises: [
            {
              slug: 'volatility-ordering',
              title: 'Put the collection in order',
              prompt:
                'A running Windows server with BitLocker is suspected of hosting an attacker\'s tools. You can collect: a full disk image, a memory image, the list of network connections, Windows event logs, the firewall\'s logs (kept 7 days), and a photograph of the rack. Put them in order and justify each position, including what you would do about BitLocker before powering off.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'Photograph the rack first (it takes seconds and changes nothing). Then the memory image (the most volatile; it includes network state and possibly BitLocker keys), then the network connections if your memory tool will not capture them (strictly, part of memory). Next, the event logs and a live logical copy of key data while the volume is unlocked, and confirm you have the BitLocker recovery key. Request the firewall logs early, because their 7-day retention is a deadline. Finally, power down and take the full disk image, or image it live if you cannot get the recovery key.',
            },
            {
              slug: 'image-your-vm',
              title: 'Image and verify your own VM',
              prompt:
                'Create a small Windows VM (or reuse your lab VM). Capture its memory with WinPmem, and image its virtual disk: convert it to raw with qemu-img, or use FTK Imager or ewfacquire for E01. Record the SHA-256 at acquisition, verify it on a second copy, and fill in a chain-of-custody record for both items. Note every change your acquisition made to the running system.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'For a fixed-size VHD, the raw disk is the file minus its 512-byte footer. qemu-img convert -O raw works for VHDX and VMDK. Changes on the live system include the WinPmem driver being loaded and the output file being written, so write it to a second virtual disk.',
            },
          ],
          selfAssessment: [
            {
              question: 'Give the first four items in the order of volatility, and say why memory comes before disk.',
              answerOutline:
                'Registers and cache, then memory, then temporary files and swap, then disk. Memory disappears at power-off and holds processes, connections, keys and injected code that may exist nowhere else.',
            },
            {
              question: 'When is pulling the plug a bad idea?',
              answerOutline:
                'When the disk is encrypted and you have no recovery key (it becomes unreadable), and whenever memory evidence matters (fileless malware, keys, network state).',
            },
            {
              question: 'What does an E01 image add over a raw image?',
              answerOutline: 'Compression, case metadata (examiner, notes), and embedded hashes and checksums. Raw images are simpler and universally readable.',
            },
          ],
          quiz: [
            {
              question: 'According to the order of volatility, which should you collect first on a live, compromised workstation?',
              options: ['The full disk image', 'The archived backups', 'The contents of memory', 'The domain controller\'s logs'],
              answer: 2,
              explanation:
                'Memory is lost at power-off and changes constantly, so it comes before the disk. Remote logs are less volatile, though short retention can make them urgent too.',
            },
            {
              question: 'A responder images a powered-off laptop through a write blocker, but cannot read the image. What is the most likely reason?',
              options: [
                'The disk was protected by full-disk encryption, and the key was lost when it was switched off',
                'Write blockers corrupt data',
                'Raw images cannot be read on Windows',
                'The laptop used GPT partitioning',
              ],
              answer: 0,
              explanation:
                'With BitLocker or FileVault, the image is ciphertext without the recovery key or the in-memory key. That is why live acquisition, or obtaining the recovery key, comes before powering off.',
            },
          ],
          relatedLessons: ['cybersecurity/secure-development-and-incident-response/logging-monitoring-and-incident-response'],
        },
        {
          slug: 'storage-and-partitions',
          title: 'Storage, partitions and unallocated space',
          summary:
            'How a disk is laid out beneath the file system: sectors and addressing, MBR and GPT partition tables, volumes, slack space and unallocated space, and where hidden or deleted data can survive.',
          estimatedMinutes: 180,
          objectives: [
            'Convert between sectors, logical block addresses and byte offsets',
            'Parse an MBR partition entry and recognise a GPT disk',
            'Explain allocated, unallocated and slack space, and compute file slack for a given size',
            'Use The Sleuth Kit (mmls, fsstat) to map a disk image before analysis',
          ],
          concepts: [
            'Sectors (512 or 4096 bytes) and logical block addresses (LBA)',
            'MBR: four 16-byte entries at offset 0x1BE; signature 55 AA',
            'GPT: protective MBR, header at LBA 1, 128-byte entries',
            'Partition type codes (0x07 NTFS or exFAT, 0xEE GPT protective)',
            'Clusters (allocation units) and file slack',
            'Unallocated space and gaps between partitions',
            'The Sleuth Kit: mmls, fsstat, fls, icat',
          ],
          explanation: `Before you can read files, you have to find the file system, and that means understanding how the disk is laid out.

A disk is an array of **sectors**, traditionally 512 bytes (many modern drives use 4096-byte physical sectors but still present 512-byte logical ones). Sectors are numbered by **logical block address** (LBA), so byte offset = LBA × sector size. Every structure below is located by an LBA.

The classic **MBR** (master boot record) is sector 0. It holds boot code, four 16-byte partition entries starting at offset 0x1BE, and the signature bytes 55 AA at offset 0x1FE. Each entry has:

- a status byte (0x80 means bootable);
- legacy cylinder-head-sector fields, which you ignore;
- a **type** byte, such as 0x07 for NTFS or exFAT, 0x83 for Linux, or 0xEE for a GPT protective entry;
- the starting LBA and the length in sectors, as little-endian 32-bit integers.

**GPT** (GUID partition table), standard on UEFI systems, keeps a *protective MBR* at LBA 0 (one entry of type 0xEE covering the disk), a header at LBA 1 beginning with \`EFI PART\`, and normally 128 entries of 128 bytes each, with a backup copy at the end of the disk. Modern Windows partitions start at LBA 2048, which is 1 MiB, for alignment.

Inside a volume, the file system allocates space in **clusters** of several sectors (4 KiB on most NTFS volumes). A file of 10,000 bytes therefore occupies three 4,096-byte clusters (12,288 bytes), leaving 2,288 bytes of **file slack** after the end of the file. Slack can still contain fragments of whatever occupied those clusters before. **Unallocated space**, clusters not assigned to any current file, holds deleted files' contents until they are overwritten. Gaps *between* partitions, and space after the last one, are unallocated at the disk level, and occasionally hide data deliberately. That is why physical images matter: logical copies contain none of this.

**The Sleuth Kit** (TSK), Brian Carrier's open-source toolkit, works layer by layer:

- \`mmls\` lists the partition layout with start sectors.
- \`fsstat -o <start>\` describes the file system at that offset.
- \`fls\` lists files, including deleted ones.
- \`icat\` extracts a file by its metadata address.

Autopsy is the graphical front end. Map every image with mmls before anything else, so you know exactly which byte ranges you are looking at.

\`\`\`interactive
python
{"title": "Parse an MBR partition entry", "caption": "Decode the 16-byte entry: the type byte is at offset 4, the start LBA at offset 8 and the sector count at offset 12, both little-endian. Then compute the partition's byte offset and size in GiB. Try changing the type byte to 0xEE and think about what that would mean."}
---
import struct

entry = bytes.fromhex("8020210007feffff0008000000008002")

def parse_entry(e: bytes) -> dict:
    # return {"type": ..., "start_lba": ..., "sectors": ..., "offset": ..., "size_gib": ...}
    return {}

print(parse_entry(entry))
# --- tests ---
p = parse_entry(entry)
assert p["type"] == 0x07, "the type byte 0x07 means NTFS or exFAT"
assert p["start_lba"] == 2048, "the partition starts at LBA 2048"
assert p["sectors"] == 41943040, "it is 41,943,040 sectors long"
assert p["offset"] == 1048576, "byte offset = 2048 x 512 = 1,048,576 (1 MiB)"
assert p["size_gib"] == 20.0, "41,943,040 x 512 bytes is exactly 20 GiB"
\`\`\``,
          resources: [
            {
              title: 'The Sleuth Kit',
              url: 'https://www.sleuthkit.org/sleuthkit/',
              type: 'tool',
              cost: 'free',
              provider: 'Brian Carrier / Basis Technology',
              note: 'The documentation pages for mmls, fsstat, fls and icat, used throughout the course. Install it in WSL with apt.',
              primary: true,
            },
            {
              title: 'Windows and GPT FAQ',
              url: 'https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/windows-and-gpt-faq',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'How Windows uses GPT, the protective MBR and the standard partitions (EFI system, MSR, Windows, recovery).',
            },
          ],
          exercises: [
            {
              slug: 'slack-arithmetic',
              title: 'Slack and offsets',
              prompt: 'A volume uses 512-byte sectors and 4,096-byte clusters, and begins at LBA 2048.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A file is 10,000 bytes long. How many clusters does it use, and how many bytes of file slack follow it?',
                  answer: 'Three clusters (12,288 bytes), leaving 12,288 - 10,000 = 2,288 bytes of slack.',
                },
                {
                  prompt: 'How many of those slack bytes are in the file\'s last partly used sector, and how many are in whole unused sectors?',
                  answer:
                    'The file ends 10,000 bytes in, within the sector that ends at 10,240, so 240 bytes are in that sector. The remaining 2,048 bytes are four whole sectors.',
                },
                {
                  prompt: 'What is the byte offset, from the start of the disk, of cluster 100 of the volume?',
                  answer: 'The volume starts at 2048 × 512 = 1,048,576. Cluster 100 is 100 × 4,096 = 409,600 bytes into it, so it is at 1,458,176.',
                },
              ],
            },
            {
              slug: 'map-an-image',
              title: 'Map a disk image with The Sleuth Kit',
              prompt:
                'Run mmls on the raw image of your lab VM from the previous lesson. Identify every partition (EFI, MSR, Windows, recovery) and every unallocated gap, with start sectors and lengths. Then run fsstat on the Windows partition and note the cluster size and the location of the MFT. Check one start sector by hand against the GPT entries in a hex editor.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'mmls prints a table with Start, End, Length and Description. Use `fsstat -o <start> image.raw` for the NTFS partition. GPT entries begin at LBA 2 (byte 1,024 with 512-byte sectors). Each entry\'s first LBA is the 8-byte little-endian value at offset 32 within the entry.',
            },
          ],
          selfAssessment: [
            {
              question: 'Where are the MBR partition entries, and what does each contain?',
              answerOutline:
                'Four 16-byte entries at offset 0x1BE of sector 0. Each has a status byte, legacy CHS fields, a type byte, the start LBA and the sector count (little-endian 32-bit). The signature 55 AA is at 0x1FE.',
            },
            {
              question: 'What is the difference between file slack and unallocated space?',
              answerOutline:
                'File slack is the unused end of a file\'s last allocated cluster. Unallocated space is clusters not assigned to any current file. Both can contain remnants of earlier data.',
            },
            {
              question: 'How do you recognise a GPT disk from sector 0?',
              answerOutline: 'A protective MBR with a single entry of type 0xEE spanning the disk, and the signature `EFI PART` at the start of LBA 1.',
            },
          ],
          quiz: [
            {
              question: 'A partition starts at LBA 2048 on a disk with 512-byte sectors. At what byte offset does it start?',
              options: ['2,048', '1,048,576', '524,288', '4,194,304'],
              answer: 1,
              explanation: '2048 × 512 = 1,048,576 bytes, which is 1 MiB, the standard alignment. 4,194,304 would assume 2,048-byte sectors.',
            },
            {
              question: 'Why can a logical copy of a volume miss evidence that a physical image contains?',
              options: [
                'Logical copies are compressed',
                'They cannot copy hidden files',
                'Logical copies always change timestamps',
                'They copy only current files, so slack space, unallocated space and deleted files\' contents are lost',
              ],
              answer: 3,
              explanation:
                'A logical copy follows the file system\'s view of current files. Everything outside that view, such as deleted content, slack and gaps, exists only in a sector-level image.',
            },
          ],
        },
      ],
    },
    {
      slug: 'file-system-forensics',
      title: 'File System Forensics',
      description:
        'How NTFS, ext4 and FAT record files and their history, how to recover what was deleted, and how to turn timestamps from many sources into a timeline you can trust.',
      lessons: [
        {
          slug: 'ntfs-internals',
          title: 'NTFS internals: the Master File Table',
          summary:
            'How NTFS records every file in the Master File Table: record structure, the attributes that hold names, timestamps and data, data runs, the change journal and alternate data streams, and how timestomping shows itself.',
          estimatedMinutes: 240,
          objectives: [
            'Find the MFT from the NTFS boot sector, and locate any record by number',
            'Parse an MFT record: the header, fixups, flags and attributes',
            'Explain the two sets of timestamps (in `$STANDARD_INFORMATION` and `$FILE_NAME`) and what updates each',
            'Decode resident and non-resident data, including data runs',
            'Use the `$UsnJrnl` change journal and alternate data streams such as Zone.Identifier as evidence',
          ],
          concepts: [
            'Boot sector: bytes per sector, sectors per cluster, MFT cluster number',
            'MFT records: 1,024 bytes, signature FILE, fixup array',
            '`$STANDARD_INFORMATION` (0x10): four timestamps (MACB)',
            '`$FILE_NAME` (0x30): parent reference, name, its own four timestamps',
            '`$DATA` (0x80): resident vs non-resident; data runs',
            'Timestomping: `$SI` earlier than `$FN`, zeroed fractions of a second',
            '`$UsnJrnl:$J` change journal; `$LogFile`',
            'Alternate data streams; Zone.Identifier (Mark of the Web)',
          ],
          explanation: `On NTFS, everything is a file, including the file system's own metadata, and every file has at least one record in the **Master File Table** (\`$MFT\`). The boot sector at the start of the volume says where the MFT is: bytes per sector (at offset 0x0B), sectors per cluster (0x0D) and the MFT's starting cluster (0x30). With 4,096-byte clusters and an MFT at cluster 786,432, the MFT begins 3,221,225,472 bytes into the volume. Records are normally **1,024 bytes**, so record *n* sits *n* × 1,024 bytes into the MFT, at least while the MFT is contiguous. The first records describe NTFS itself: 0 is \`$MFT\`, 2 is \`$LogFile\`, 5 is the root directory, and so on.

Each record starts with the signature \`FILE\`, a **fixup array** and flags (in use, directory). The fixups protect against torn writes: the last two bytes of each 512-byte sector are replaced by an update sequence number, and the real bytes are kept in the array. You must put them back before parsing anything. Then come **attributes**, each a typed, length-prefixed block:

- **\`$STANDARD_INFORMATION\`** (type 0x10) holds four timestamps, often abbreviated **MACB**: Modified, Accessed, MFT entry Changed, and Born (created).
- **\`$FILE_NAME\`** (0x30) holds the name, the parent directory's record number, and *its own* four timestamps.
- **\`$DATA\`** (0x80) holds the content. Small files are *resident*, stored inside the record itself. Larger ones are *non-resident*, described by **data runs**: compact length-and-offset pairs giving the clusters in use.

The two timestamp sets are the key to a classic finding. Programs change \`$STANDARD_INFORMATION\` times through ordinary APIs, and attackers use that to **timestomp** their tools, making them look old. \`$FILE_NAME\` times are set by the kernel when a file is created, renamed or moved, and ordinary APIs cannot change them. A \`$SI\` creation time *earlier* than the \`$FN\` creation time, or \`$SI\` times with a fractional second of exactly zero, suggest manipulation. Copying files and extracting archives can produce some of these patterns legitimately, so treat them as leads, not proof. Last-access times are often disabled or delayed, so check the system's settings before relying on them.

Two more sources outlive the files themselves. The **change journal**, \`$UsnJrnl:$J\` in \`$Extend\`, records each create, write, rename and delete with a timestamp and a reason code, often weeks of history, including files that no longer exist. **Alternate data streams** are extra named \`$DATA\` attributes. Browsers add one called **Zone.Identifier** to downloads (the Mark of the Web), recording the zone (3 for the internet) and often the source URL.

Data runs are worth decoding once by hand. Each run starts with a header byte: the low 4 bits give the size in bytes of the length field, and the high 4 bits the size of the offset field. The offset is a *signed* cluster offset relative to the previous run, and a header of 00 ends the list.

\`\`\`interactive
python
{"title": "Decode NTFS data runs", "caption": "Each run: header byte, then a little-endian length, then a signed little-endian offset relative to the previous run's start cluster. An offset size of 0 means a sparse run (no clusters on disk). Decode the examples, then add up the clusters."}
---
def decode_runs(b: bytes) -> list:
    """Return a list of (start_cluster or None, length_in_clusters)."""
    runs = []
    # your code here
    return runs

print(decode_runs(bytes.fromhex("3120004001" + "2110e0fe" + "00")))
# --- tests ---
assert decode_runs(bytes.fromhex("3120004001" + "2110e0fe" + "00")) == [(81920, 32), (81632, 16)], "second run's offset is -288, relative to cluster 81920"
assert decode_runs(bytes.fromhex("3108000010" + "00")) == [(1048576, 8)], "a 3-byte offset of 0x100000"
assert decode_runs(bytes.fromhex("0110" + "2108" + "0010" + "00")) == [(None, 16), (4096, 8)], "a sparse run of 16 clusters, then 8 clusters at 4096"
\`\`\`

Microsoft documents the MFT's role. The Linux-NTFS documentation describes every structure byte by byte, and Eric Zimmerman's MFTECmd parses an extracted \`$MFT\` into a CSV you can check your work against.`,
          resources: [
            {
              title: 'Linux-NTFS project: NTFS documentation',
              url: 'https://flatcap.github.io/linux-ntfs/ntfs/',
              type: 'documentation',
              cost: 'free',
              provider: 'Linux-NTFS project (Richard Russon and others)',
              note: 'Byte-level descriptions of the boot sector, MFT records, every attribute type, and data runs. The reference for MP 1.',
              primary: true,
            },
            {
              title: 'Master File Table (Local File Systems)',
              url: 'https://learn.microsoft.com/en-us/windows/win32/fileio/master-file-table',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'Microsoft\'s overview of the MFT, metadata files and how small files are stored.',
            },
            {
              title: 'Eric Zimmerman\'s tools (MFTECmd and others)',
              url: 'https://ericzimmerman.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Eric Zimmerman',
              note: 'MFTECmd parses `$MFT`, `$J` and `$LogFile` into CSV. Use it as an oracle for your own parser.',
            },
          ],
          exercises: [
            {
              slug: 'boot-sector-arithmetic',
              title: 'Locate the MFT',
              prompt:
                'An NTFS volume starts at LBA 2048 on a disk with 512-byte sectors. Its boot sector gives bytes per sector 512, sectors per cluster 8, MFT cluster 786,432, and the byte 0xF6 for "clusters per MFT record".',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'What is the cluster size?', answer: '512 × 8 = 4,096 bytes.' },
                {
                  prompt: 'At what byte offset from the start of the disk does the MFT begin?',
                  answer: '786,432 × 4,096 = 3,221,225,472 bytes into the volume, plus the volume\'s offset of 2048 × 512 = 1,048,576, which gives 3,222,274,048.',
                },
                {
                  prompt: 'What does 0xF6 mean for the record size?',
                  answer: 'As a signed byte, 0xF6 is -10. A negative value means the record size is 2 to the power of its absolute value: 2^10 = 1,024 bytes.',
                },
                {
                  prompt: 'Assuming the MFT is contiguous, where is record 42?',
                  answer: '42 × 1,024 = 43,008 bytes into the MFT, at disk offset 3,222,274,048 + 43,008 = 3,222,317,056.',
                },
              ],
            },
            {
              slug: 'spot-the-timestomp',
              title: 'Spot the timestomp',
              prompt: `A tool named \`svchelper.exe\` in a user's AppData folder has these timestamps (UTC):

| | Created | Modified | MFT changed | Accessed |
|---|---|---|---|---|
| \`$STANDARD_INFORMATION\` | 2019-02-11 08:00:00.0000000 | 2019-02-11 08:00:00.0000000 | 2026-03-14 15:09:26.4418213 | 2026-03-14 15:09:26.4418213 |
| \`$FILE_NAME\` | 2026-03-14 15:09:25.9902714 | 2026-03-14 15:09:25.9902714 | 2026-03-14 15:09:25.9902714 | 2026-03-14 15:09:25.9902714 |

What happened to this file, and when? What would you check next?`,
              kind: 'problem',
              difficulty: 2,
              answer:
                'The file was created on 2026-03-14 at about 15:09:26, as the `$FILE_NAME` times show. Within a second, its `$STANDARD_INFORMATION` created and modified times were set back to 2019 with zero fractional seconds: classic timestomping. The MFT-changed time in `$SI` records the moment of that change. Next, check the change journal for the file\'s creation (reason FILE_CREATE) and any rename, look at what process wrote it (Sysmon event 11 or EDR telemetry), and check Prefetch and Amcache for its execution.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why must you apply the fixup array before parsing an MFT record?',
              answerOutline:
                'The last two bytes of each 512-byte sector in the record have been replaced by the update sequence number. The real bytes are in the fixup array, and without restoring them, attributes that cross a sector boundary are corrupt.',
            },
            {
              question: 'What is the difference between `$STANDARD_INFORMATION` and `$FILE_NAME` timestamps, and why does it matter?',
              answerOutline:
                '`$SI` times can be changed by user-mode APIs (and so by timestomping tools). `$FN` times are set by the kernel on creation, rename and move. Comparing the two reveals manipulation.',
            },
            {
              question: 'Name two NTFS sources that record files which have since been deleted.',
              answerOutline:
                'The change journal `$UsnJrnl:$J` (creates, writes, renames and deletes, with times), and MFT records not yet reused (flag no longer in use). Also `$LogFile` for recent transactions, and volume shadow copies.',
            },
          ],
          quiz: [
            {
              question: 'A file\'s `$STANDARD_INFORMATION` creation time is 2018-05-01, but its `$FILE_NAME` creation time is 2026-01-20. What is the most likely explanation?',
              options: [
                'The disk clock was wrong in 2018',
                'The `$SI` times were changed after creation (timestomping), or the file was copied with its original times preserved',
                'NTFS stores `$FN` times in local time',
                'The file was created in 2018 and renamed in 2026',
              ],
              answer: 1,
              explanation:
                'Creation in `$FN` cannot normally be later than the real creation. An `$SI` time earlier than `$FN` means `$SI` was set backwards, deliberately or by a copy that preserved the times. A rename would update `$FN`, but it would not make `$SI` creation earlier than the original creation.',
            },
            {
              question: 'A data run starts with the header byte 0x21. How long are its length and offset fields?',
              options: ['Length 2 bytes, offset 1 byte', 'Length 21 bytes', 'Length 1 byte, no offset (a sparse run)', 'Length 1 byte, offset 2 bytes'],
              answer: 3,
              explanation:
                'The low nibble (1) is the size of the length field, and the high nibble (2) is the size of the offset field. Reading the nibbles the wrong way round is the usual mistake.',
            },
          ],
        },
        {
          slug: 'ext4-fat-and-apfs',
          title: 'ext4, FAT, exFAT and APFS',
          summary:
            'The other file systems you will meet: ext4 on Linux servers, FAT and exFAT on removable media, and APFS on Macs. How each stores metadata and timestamps, and what deletion leaves behind.',
          estimatedMinutes: 180,
          objectives: [
            'Describe ext4 structures (superblock, block groups, inodes, extents, the journal) and its four timestamps',
            'Explain what ext4 deletion destroys, and why recovery relies on the journal or on carving',
            'Decode FAT directory entries, including 0xE5 deletion markers and packed date and time fields',
            'Recognise the forensic consequences of APFS: copy-on-write, snapshots and pervasive encryption',
          ],
          concepts: [
            'ext4 superblock (1,024 bytes into the volume), block groups, inodes',
            'Extents: the extent tree in the inode, magic 0xF30A',
            'ext4 timestamps: atime, mtime, ctime (inode change), crtime (birth); nanoseconds',
            'jbd2 journal copies of metadata blocks',
            'FAT: 32-byte directory entries, the 0xE5 deleted marker, the cluster chain',
            'FAT times: local time, 2-second resolution',
            'APFS: copy-on-write, snapshots, encryption, nanosecond times',
          ],
          explanation: `Linux servers, USB sticks and Macs each bring their own file system, and the same questions apply: where is the metadata, what do the timestamps mean, and what survives deletion?

**ext4** begins with a **superblock** 1,024 bytes into the volume, describing the block size, counts and features. The volume is divided into **block groups**, each with bitmaps and a slice of the **inode table**. An inode (usually 256 bytes) holds a file's metadata, but *not its name*: names live in directory entries that point to inode numbers. Data locations are stored as **extents** (start block and length), in a small tree whose header has the magic number 0xF30A. ext4 keeps four timestamps with nanosecond precision:

- **atime**: last access, often updated lazily or not at all, depending on mount options;
- **mtime**: content modified;
- **ctime**: inode changed, *not* created, a frequent confusion;
- **crtime**: birth.

\`debugfs\` and \`istat\` from The Sleuth Kit show them all.

Deletion on ext4 is unkind to examiners. When a file is deleted, its inode's extent information is zeroed, so the metadata no longer says where the data was. Recovery relies on the **jbd2 journal**, which may still hold older copies of the inode blocks (extundelete and ext4magic exploit this), or on carving. The deleted directory entry often survives inside its parent directory, with the name still readable.

**FAT** (FAT12, 16 and 32) is simple and everywhere: SD cards, USB sticks and boot partitions. Directory entries are 32 bytes long: an 8.3 name (long names use extra entries), attributes, the starting cluster, the file size, and **dates and times in local time**. Modification times have only **2-second resolution**. They are packed into 16-bit fields:

- Date: year since 1980 (7 bits), month (4 bits), day (5 bits).
- Time: hours (5 bits), minutes (6 bits), seconds divided by 2 (5 bits).

A deleted file keeps its entry, with the first byte changed to **0xE5**. Its cluster chain is freed in the FAT, but the starting cluster and size remain, so contiguous files are easy to recover. **exFAT**, common on larger flash media, marks deletion by clearing the "in use" bit of the entry type (0x85 becomes 0x05).

**APFS**, on Apple devices, is copy-on-write: changed data is written to new blocks rather than overwriting the old ones. It supports **snapshots**, which can preserve earlier states of the volume, and timestamps are in nanoseconds since 1970. It is also usually **encrypted** (with FileVault, or by the hardware on Apple silicon and T2 Macs), so acquisition usually requires the machine unlocked or the user's credentials. In practice, forensic work on Macs relies on logical acquisition and the system's own logs, covered in module 5.

Use The Sleuth Kit on each type. It supports ext4 and FAT directly, and its \`istat\` output shows exactly the fields described here.`,
          resources: [
            {
              title: 'ext4 Data Structures and Algorithms',
              url: 'https://docs.kernel.org/filesystems/ext4/index.html',
              type: 'documentation',
              cost: 'free',
              provider: 'The Linux kernel documentation',
              note: 'The superblock, block groups, inode layout, extent tree and timestamps (in the dynamic structures chapter).',
              primary: true,
            },
            {
              title: 'The Sleuth Kit',
              url: 'https://www.sleuthkit.org/sleuthkit/',
              type: 'tool',
              cost: 'free',
              provider: 'Brian Carrier / Basis Technology',
              note: '`istat` and `fls -d` on ext4 and FAT images show inodes, deleted entries and the timestamp fields.',
            },
          ],
          exercises: [
            {
              slug: 'fat-timestamps',
              title: 'Decode FAT dates and times',
              prompt: 'A FAT directory entry has the modified-date field 0x5A6E and the modified-time field 0x6C2A.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Decode the date.',
                  answer: 'Year = 1980 + (0x5A6E >> 9) = 1980 + 45 = 2025. Month = (0x5A6E >> 5) & 0xF = 3. Day = 0x5A6E & 0x1F = 14. So 14 March 2025.',
                },
                {
                  prompt: 'Decode the time.',
                  answer: 'Hours = 0x6C2A >> 11 = 13. Minutes = (0x6C2A >> 5) & 0x3F = 33. Seconds = (0x6C2A & 0x1F) × 2 = 20. So 13:33:20.',
                },
                {
                  prompt: 'In which time zone is that, and what must you find out to put it on a UTC timeline?',
                  answer:
                    'FAT stores local time with no zone. You need the time zone of the device that wrote the entry (often the computer the stick was plugged into, and its daylight-saving state on that date) before converting to UTC.',
                },
              ],
            },
            {
              slug: 'ext4-deletion-lab',
              title: 'Delete and recover on ext4 and FAT',
              prompt:
                'In WSL, create two small image files (`truncate -s 64M`), format one as ext4 and one as FAT32, and loop-mount them. Copy in five files, sync, delete two, sync and unmount. With The Sleuth Kit, list deleted entries on each (fls -d) and try to recover both deleted files (icat). Explain why recovery succeeds on FAT and not, by metadata, on ext4, and recover the ext4 files another way.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'On FAT, the entry keeps its starting cluster and size, so icat works for contiguous files. On ext4, istat shows the deleted inode with its extents zeroed. Try carving the image (next lesson) or, if the journal still holds the old inode block, ext4magic or extundelete.',
            },
          ],
          selfAssessment: [
            {
              question: 'What does ext4 ctime mean, and why is it often misread?',
              answerOutline:
                'It is the time the inode last changed (permissions, owner, link count, or content). It is not the creation time, which is crtime on ext4.',
            },
            {
              question: 'Why is recovering deleted files harder on ext4 than on FAT?',
              answerOutline:
                'ext4 zeroes the extent information in the deleted inode, so the metadata no longer locates the data. FAT keeps the starting cluster and size in the directory entry, marked 0xE5.',
            },
            {
              question: 'Name two forensic consequences of APFS.',
              answerOutline:
                'Encryption by default means acquisition usually needs the device unlocked or credentials. Copy-on-write and snapshots can preserve earlier versions of data, and timestamps have nanosecond precision.',
            },
          ],
          quiz: [
            {
              question: 'On FAT, what does a first byte of 0xE5 in a directory entry indicate?',
              options: ['A hidden file', 'A long-file-name entry', 'The end of the directory', 'A deleted entry, whose name has lost its first character'],
              answer: 3,
              explanation:
                'Deletion overwrites the first character with 0xE5 and frees the cluster chain, but the rest of the entry, including the starting cluster and size, often survives. A first byte of 0x00 marks the end of the directory.',
            },
            {
              question: 'Two files on a FAT USB stick show modification times of 10:15:03 and 10:15:04. What can you say about their order?',
              options: [
                'The first was modified one second before the second',
                'Nothing precise: FAT stores modification times in 2-second steps, so neither value is exact',
                'They were modified at the same moment',
                'The times are in UTC, so the order is certain',
              ],
              answer: 1,
              explanation:
                'FAT modification times have 2-second resolution, so a stored time can only have an even number of seconds. An odd value such as 10:15:03 means a tool has interpreted or converted the field, so check how before ordering events this close together.',
            },
          ],
        },
        {
          slug: 'deleted-files-and-carving',
          title: 'Deleted files and carving',
          summary:
            'Recover deleted data by two routes: through surviving metadata, and by carving file signatures out of raw space. Also covered: fragmentation, validation, volume shadow copies, and why SSDs often leave nothing to find.',
          estimatedMinutes: 180,
          objectives: [
            'Recover a deleted file through its surviving MFT record or directory entry',
            'Carve files from unallocated space using header and footer signatures, and say where carving fails',
            'Use bulk_extractor to pull features such as email addresses and URLs from raw data',
            'Explain how TRIM and SSD garbage collection affect recovery, and use volume shadow copies as an alternative source',
          ],
          concepts: [
            'Recovery through metadata vs carving',
            'File signatures: JPEG FF D8 FF / FF D9; PNG 89 50 4E 47; PDF %PDF; ZIP 50 4B 03 04',
            'Header and footer carving; maximum size limits',
            'Fragmentation and validation of carved files',
            'Feature extraction (bulk_extractor)',
            'SSD TRIM and garbage collection',
            'Volume Shadow Copies as earlier versions',
          ],
          explanation: `Deleting a file normally removes its *record* of being in use, not its contents. That leaves two routes to recovery.

**Through metadata.** On NTFS, deletion clears the in-use flag in the file's MFT record and marks its clusters free in the \`$Bitmap\`. Until the record and the clusters are reused, the record still holds the name, the timestamps and the data runs, so the file can be recovered exactly, even if fragmented. The Sleuth Kit's \`fls -d\` lists deleted entries and \`icat\` extracts them. Recovery through metadata is precise and tells you the file's name and history, so always try it first.

**By carving.** When the metadata is gone or overwritten, you can still search raw space for the content itself. Most formats start with a recognisable **header**, and many end with a **footer**:

- JPEG starts with FF D8 FF and ends with FF D9.
- PNG starts with 89 50 4E 47 0D 0A 1A 0A and ends with an IEND chunk.
- PDF starts with %PDF and ends with %%EOF.
- ZIP and the Office formats built on it start with 50 4B 03 04.

A carver scans for headers and extracts up to the matching footer, or up to a maximum size. Carving has real limits. You get no names or timestamps. **Fragmented** files are carved as garbage, because the carver assumes the data is contiguous. And a header can appear by chance. So **validate** every carved file: open it, or check its internal structure. PhotoRec and scalpel are the standard carvers.

**Feature extraction** asks a different question. Instead of whole files, **bulk_extractor** scans every byte of an image (allocated, unallocated, slack, even inside compressed data) for *features*: email addresses, URLs, domain names, credit-card numbers and more, with the offset of each. That is a fast way to find out whether a domain from an incident ever appeared on a disk.

**SSDs change the picture.** When the operating system deletes a file on an SSD, it usually sends a **TRIM** command telling the drive those blocks are free. The drive's garbage collection may then erase them, and many drives return zeros for trimmed blocks almost immediately. On modern SSDs, deleted content is often gone within seconds, so do not promise recovery before you have tried. Look instead for other copies: **Volume Shadow Copies** (Windows' snapshots for restore points and backups), cloud sync history, backups, email attachments and caches.

Practise below, then carve your own test images with PhotoRec and compare the results with the files you deleted.

\`\`\`interactive
python
{"title": "A tiny header-and-footer carver", "caption": "Find each header, then the first matching footer after it, and return (start, end, kind) where end is just past the footer. The blob below holds one JPEG and one PNG among zero bytes."}
---
SIGS = {
    "jpeg": (bytes.fromhex("ffd8ff"), bytes.fromhex("ffd9")),
    "png": (bytes.fromhex("89504e470d0a1a0a"), bytes.fromhex("49454e44ae426082")),
}

def carve(data: bytes) -> list:
    found = []
    # your code here
    return sorted(found)

blob = (bytes(100) + bytes.fromhex("ffd8ffe0") + b"jpegdata" + bytes.fromhex("ffd9") + bytes(20)
        + bytes.fromhex("89504e470d0a1a0a") + b"pngdata" + bytes.fromhex("49454e44ae426082") + bytes(5))
print(carve(blob))
# --- tests ---
assert carve(blob) == [(100, 114, "jpeg"), (134, 157, "png")], "finds the JPEG at 100 to 114 and the PNG at 134 to 157"
assert carve(bytes(50)) == [], "no headers, no files"
assert carve(bytes.fromhex("ffd8ff") + bytes(10)) == [], "a header with no footer is not reported here"
\`\`\``,
          resources: [
            {
              title: 'PhotoRec',
              url: 'https://www.cgsecurity.org/wiki/PhotoRec',
              type: 'tool',
              cost: 'free',
              provider: 'CGSecurity (Christophe Grenier)',
              note: 'A signature-based carver for hundreds of formats. Run it against image files, never the original disk.',
              primary: true,
            },
            {
              title: 'bulk_extractor',
              url: 'https://github.com/simsong/bulk_extractor',
              type: 'tool',
              cost: 'free',
              provider: 'Simson Garfinkel',
              note: 'Feature extraction across a whole image. The README explains the scanners and the histogram files.',
            },
          ],
          exercises: [
            {
              slug: 'carve-your-image',
              title: 'Carve your own test image',
              prompt:
                'Create a 256 MB FAT32 or NTFS image. Copy in 20 files of mixed types (JPEG, PNG, PDF, DOCX and plain text), including one large JPEG that you fragment by deleting a file in the middle and writing another. Delete 10 of the files and quick-format the volume. Carve it with PhotoRec. Report how many of the 20 files you got back intact, which were partial or corrupt and why, and what information carving lost compared with metadata recovery.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Keep SHA-256 hashes of the originals so you can match carved files exactly. Expect plain text to be hard (no signature), DOCX to come back as ZIP files, and the fragmented JPEG to be truncated or garbled at the fragment boundary.',
            },
            {
              slug: 'ssd-expectations',
              title: 'What can you promise?',
              prompt: 'For each case, say whether deleted content is likely to be recoverable and where else you would look.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A document was deleted yesterday from a laptop with an NVMe SSD running Windows 11 (TRIM enabled).',
                  answer:
                    'Probably not by carving: TRIM and garbage collection have likely erased it, and the drive may return zeros. Look in volume shadow copies, OneDrive or other sync history, backups, email, and Office\'s auto-recovery and cache folders.',
                },
                {
                  prompt: 'A file was deleted from a USB stick formatted FAT32.',
                  answer:
                    'Likely recoverable. USB flash drives rarely support TRIM, and FAT keeps the 0xE5 entry with the starting cluster and size, unless the space has been overwritten.',
                },
                {
                  prompt: 'A file was deleted last month from a spinning hard disk in a busy file server.',
                  answer:
                    'Possibly. A hard disk keeps the data until it is overwritten, but on a busy server much free space has been reused. Try the MFT record and change journal first, then carving, then shadow copies and backups.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'When should you recover through metadata rather than carving, and why?',
              answerOutline: 'Whenever the record survives. It gives the exact file, even fragmented, with its name and timestamps. Carving gives contents only, and fails on fragmentation.',
            },
            {
              question: 'Why must carved files be validated?',
              answerOutline: 'Headers can occur by chance, fragmentation produces corrupt output, and footers may match the wrong file. Opening or structurally checking each file confirms it is real.',
            },
            {
              question: 'How does TRIM affect forensic recovery?',
              answerOutline: 'The operating system tells the SSD which blocks are free, and the drive erases them during garbage collection, often returning zeros at once. Deleted data on SSDs is often unrecoverable by carving.',
            },
          ],
          quiz: [
            {
              question: 'Which file is carving most likely to recover incorrectly?',
              options: [
                'A large video file fragmented into several pieces across the disk',
                'A small contiguous JPEG',
                'A PNG in a single cluster',
                'A PDF written once onto an empty disk',
              ],
              answer: 0,
              explanation: 'Simple carvers assume the content is contiguous between header and footer. Fragmentation mixes in unrelated data, which is why recovery through metadata, which records every fragment, is preferred.',
            },
            {
              question: 'A responder needs to know whether a phishing domain ever appeared anywhere on a disk image, including deleted space. Which tool fits best?',
              options: ['PhotoRec', 'bulk_extractor', 'mmls', 'A file-copy tool'],
              answer: 1,
              explanation: 'bulk_extractor scans every byte for features such as domains and URLs, and reports their offsets. PhotoRec recovers whole files by signature, and mmls only maps partitions.',
            },
          ],
        },
        {
          slug: 'timeline-analysis',
          title: 'Timeline analysis',
          summary:
            'Turn thousands of timestamps into a story: the timestamp formats you will meet, time zones and clock skew, super timelines with plaso and Timesketch, and how to pivot from one known event.',
          estimatedMinutes: 210,
          objectives: [
            'Convert FILETIME, Unix, WebKit, FAT and Apple timestamps to UTC',
            'Establish a system\'s time zone and clock offset before trusting its timestamps',
            'Build a super timeline with plaso (log2timeline and psort) and explore it in Timesketch',
            'Pivot from an anchor event, and separate an attacker\'s activity from background noise',
          ],
          concepts: [
            'FILETIME: 100-nanosecond intervals since 1601-01-01 UTC',
            'Unix time: seconds since 1970-01-01 UTC',
            'WebKit (Chrome): microseconds since 1601; Apple: seconds since 2001',
            'Local time sources (FAT, some logs) and the system time zone',
            'Clock skew and correcting for it',
            'Super timelines: plaso, the bodyfile, mactime',
            'Anchor events and pivoting by time window',
          ],
          explanation: `A **timeline** puts every timestamped event from every source into one sequence. It is the central product of most investigations, because it shows what happened in order, and that is usually what you were asked.

First, convert the timestamps correctly. Each source has its own format:

- **FILETIME** (NTFS, the registry, event logs): a 64-bit count of 100-nanosecond intervals since 1601-01-01 UTC. 116,444,736,000,000,000 is exactly the Unix epoch.
- **Unix time** (Linux, many applications): seconds, sometimes milliseconds, since 1970-01-01 UTC.
- **WebKit** (Chrome and Edge history): microseconds since 1601.
- **Apple** absolute time: seconds since 2001-01-01.
- **FAT** and some application logs: *local* time, with no zone at all.

A conversion off by the wrong epoch or unit lands years away and is easy to spot. An error of a few hours from a **time zone** is the dangerous kind, because it looks plausible. Before trusting a system's local times, establish its configured zone (on Windows, in the registry under TimeZoneInformation) and whether daylight saving time applied on each date. Store and present everything in UTC.

Clocks are also often wrong. Check **clock skew** by comparing the system's time with a trusted reference, for example a network log of the same event or the time of a known synchronisation, and record any correction you apply.

A **super timeline** merges file-system times, registry key write times, event logs, browser history, Prefetch and dozens of other sources. **plaso** does this. \`log2timeline.py\` parses an image into a storage file, and \`psort.py\` filters and exports it. **Timesketch** gives a shared web interface for searching, tagging and annotating timelines together. The Sleuth Kit's simpler **bodyfile** format, rendered by mactime, gives a file-system-only timeline in the classic MACB columns.

A full timeline has millions of rows, so analysis is about **pivoting**. Start from an **anchor**: an alert time, the creation of a known-bad file, a logon from a strange IP. Look at everything within a window around it, for example 10 minutes. Identify what is related, and use each new finding as the next anchor. Filter out known background activity, such as updates, antivirus scans and indexing, but record what you filtered. Mark each event as *confirmed* or *possible*, and never let a timeline's tidy order hide uncertainty in the underlying timestamps.

\`\`\`interactive
python
{"title": "Timestamp converters", "caption": "Implement the three converters, returning timezone-aware UTC datetimes. Then convert 0 and a small number with each one to see how far apart the epochs are."}
---
import datetime as dt

UTC = dt.timezone.utc
EPOCH_1601 = dt.datetime(1601, 1, 1, tzinfo=UTC)

def from_filetime(ft: int) -> dt.datetime:
    # 100-nanosecond intervals since 1601
    return EPOCH_1601

def from_webkit(us: int) -> dt.datetime:
    # microseconds since 1601
    return EPOCH_1601

def from_unix(s: int) -> dt.datetime:
    # seconds since 1970
    return EPOCH_1601

print(from_filetime(133000000000000000).isoformat())
# --- tests ---
assert from_filetime(116444736000000000) == dt.datetime(1970, 1, 1, tzinfo=UTC), "this FILETIME is exactly the Unix epoch"
assert from_filetime(133000000000000000).isoformat() == "2022-06-18T04:26:40+00:00", "FILETIME 133000000000000000 is 2022-06-18 04:26:40 UTC"
assert from_webkit(13350000000000000).isoformat() == "2024-01-17T21:20:00+00:00", "WebKit 13350000000000000 is 2024-01-17 21:20:00 UTC"
assert from_unix(1700000000).isoformat() == "2023-11-14T22:13:20+00:00", "Unix 1700000000 is 2023-11-14 22:13:20 UTC"
\`\`\``,
          resources: [
            {
              title: 'plaso (log2timeline) documentation',
              url: 'https://plaso.readthedocs.io/',
              type: 'documentation',
              cost: 'free',
              provider: 'log2timeline project',
              note: 'The user guide for log2timeline.py and psort.py, and the list of supported parsers.',
              primary: true,
            },
            {
              title: 'Timesketch',
              url: 'https://timesketch.org/',
              type: 'tool',
              cost: 'free',
              provider: 'Google',
              note: 'Collaborative timeline analysis. Run it with Docker and import a plaso storage file.',
            },
          ],
          exercises: [
            {
              slug: 'time-zone-trap',
              title: 'The time-zone trap',
              prompt: 'Answer each question about putting events on a UTC timeline.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'An application log on a New York server records an event at 2026-07-04 09:30 local time. What is that in UTC?',
                  answer: 'In July, New York is on daylight time (UTC-4), so the event is at 13:30 UTC. In January (UTC-5), the same local time would be 14:30 UTC.',
                },
                {
                  prompt: 'A workstation\'s clock was 3 minutes 20 seconds fast, according to its last synchronisation record. How do you handle its timestamps?',
                  answer:
                    'Subtract 3 min 20 s from that machine\'s timestamps before merging, record the correction and its evidence in your notes, and say in the report that this machine\'s times are adjusted. The skew can drift, so check it near the times that matter.',
                },
                {
                  prompt: 'FILETIME 0x01DCB3C48C1DD700 is stored on disk. In what byte order does it appear, and what moment is it?',
                  answer:
                    'Little-endian: the bytes 00 D7 1D 8C C4 B3 DC 01. As a number it is 134,179,745,660,000,000 intervals of 100 ns since 1601, which is 2026-03-14 15:09:26 UTC.',
                },
              ],
            },
            {
              slug: 'super-timeline-lab',
              title: 'Build a super timeline of your own actions',
              prompt:
                'On a lab VM, write down the exact times of five actions: download a file with a browser, unzip it, run the program inside, create a scheduled task, and delete the zip. Image the VM (or collect it with Velociraptor), run log2timeline.py and psort.py over it, and find all five actions in the output. For each, list every artefact that recorded it, with its timestamp, and the difference from your written time.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Filter psort output to a window of a few minutes around your notes. Expect several artefacts per action: browser history and Zone.Identifier for the download, MFT records for the unzip, Prefetch and Amcache for the run, an event 4698 and a task file for the scheduled task, and the change journal for the deletion.',
            },
          ],
          selfAssessment: [
            {
              question: 'Give the epoch and unit of FILETIME, Unix, WebKit and Apple timestamps.',
              answerOutline: 'FILETIME: 100 ns since 1601-01-01 UTC. Unix: seconds since 1970-01-01 UTC. WebKit: microseconds since 1601. Apple: seconds since 2001-01-01.',
            },
            {
              question: 'Why are time-zone errors more dangerous than epoch errors?',
              answerOutline: 'An epoch error moves events by years or decades and is obvious. A time-zone error moves them by hours, which looks plausible and silently reorders events across sources.',
            },
            {
              question: 'Describe pivoting in a timeline.',
              answerOutline:
                'Start from an anchor event, examine a window around it, identify related events, and use each one as a new anchor, recording which background activity you filtered out.',
            },
          ],
          quiz: [
            {
              question: 'What is the FILETIME value of 1970-01-01 00:00:00 UTC?',
              options: ['0', '11,644,473,600', '116,444,736,000,000,000', '1,970,010,100'],
              answer: 2,
              explanation:
                'There are 11,644,473,600 seconds between 1601 and 1970, and FILETIME counts 100-nanosecond intervals, so multiply by 10,000,000. The second option is the gap in seconds, a common half-finished conversion.',
            },
            {
              question:
                'A FAT USB stick shows a file modified at 14:00. The event log of the laptop it was plugged into shows the stick connected at 13:00 UTC, and that laptop is set to UTC+1. What is the most likely explanation?',
              options: [
                'The file was modified an hour after the stick was connected',
                'FAT stores local time, and the laptop that wrote the file was on UTC+1, so 14:00 local is 13:00 UTC',
                'The event log is wrong',
                'FAT stores times in UTC',
              ],
              answer: 1,
              explanation:
                'FAT has no time zone, so its times are whatever the writing system\'s local clock said. Converting with the laptop\'s zone gives 13:00 UTC, consistent with the event log. The zone that matters is the writing computer\'s, never the examiner\'s.',
            },
          ],
        },
      ],
    },
    {
      slug: 'windows-artefacts',
      title: 'Windows Artefacts',
      description:
        'What Windows records about users, programs and logons: the registry, the artefacts that show a program ran, the event logs, and browser, email and Office traces.',
      lessons: [
        {
          slug: 'registry-forensics',
          title: 'Registry forensics',
          summary:
            'Read the Windows registry as evidence: the hive files and their transaction logs, key last-write times, system configuration, USB device history, and the per-user keys that record what someone opened, typed and browsed.',
          estimatedMinutes: 210,
          objectives: [
            'Locate the system and user hives in an image, and replay their transaction logs',
            'Use key last-write times correctly, knowing they belong to keys, not values',
            'Establish basic system facts: computer name, time zone, network settings, last shutdown, current control set',
            'Reconstruct USB device history from the SYSTEM and SOFTWARE hives and setupapi.dev.log',
            'Read user activity from RecentDocs, RunMRU, TypedPaths, UserAssist and ShellBags',
          ],
          concepts: [
            'Hives: SYSTEM, SOFTWARE, SAM, SECURITY (System32\\config); NTUSER.DAT; UsrClass.dat',
            'Transaction logs (.LOG1, .LOG2) and dirty hives',
            'Key last-write time (FILETIME, per key)',
            'ControlSet001 and Select\\Current (no CurrentControlSet offline)',
            'USB history: Enum\\USBSTOR, MountedDevices, setupapi.dev.log',
            'UserAssist: ROT13-encoded names, run counts, last run',
            'ShellBags: folders a user browsed, including removable and deleted ones',
            'Tools: Registry Explorer, RECmd, RegRipper',
          ],
          explanation: `The registry is Windows' configuration database, and almost everything a user or program does leaves a trace in it. On disk it lives in **hive** files:

- **SYSTEM**, **SOFTWARE**, **SAM** and **SECURITY**, in \`C:\\Windows\\System32\\config\`.
- Each user's **NTUSER.DAT**, in the root of their profile.
- Each user's **UsrClass.dat**, in \`AppData\\Local\\Microsoft\\Windows\`.

Copy the **transaction logs** (.LOG1 and .LOG2) as well. A live system's hives are often "dirty", with recent changes only in the logs, and Registry Explorer and RECmd replay them for you.

Every **key** has a **last-write time**, a FILETIME updated whenever the key or any of its values changes. Values have no timestamps of their own. So a last-write time tells you *something* in that key changed at that moment, not which value, and not necessarily the one you care about.

**System facts** come first, because everything else depends on them. A live system's \`CurrentControlSet\` does not exist in an offline hive. Read \`SYSTEM\\Select\\Current\` to learn which \`ControlSet00x\` was in use, then read from that set:

- the computer name under \`Control\\ComputerName\`;
- the **time zone** under \`Control\\TimeZoneInformation\`, needed for every timeline;
- network interfaces and their IP history under \`Services\\Tcpip\\Parameters\\Interfaces\`;
- the last shutdown time under \`Control\\Windows\`.

**USB history** answers the common question "was a device connected?". \`Enum\\USBSTOR\` lists storage devices by vendor, product and serial number. \`MountedDevices\` maps them to drive letters and volume GUIDs. The user's \`MountPoints2\` key ties a volume to a particular user. \`C:\\Windows\\INF\\setupapi.dev.log\` records the first installation time of each device. Combined with the Partition/Diagnostic event log and LNK files, these show which device, when, by whom, and which files on it were opened.

**User activity** lives in NTUSER.DAT and UsrClass.dat:

- **RecentDocs**: files opened through Explorer, by extension.
- **RunMRU**: commands typed into Win+R.
- **TypedPaths**: paths typed into Explorer's address bar.
- **WordWheelQuery**: Explorer searches.
- **UserAssist**: programs launched through the shell, with a run count and last-run time. The names are ROT13-encoded, a trivial letter rotation that you must reverse.
- **ShellBags**: records of every folder a user has viewed in Explorer, with view settings and timestamps. They persist after the folder, or the USB drive holding it, is gone, and are often the only evidence that someone browsed a now-deleted folder.

Use Eric Zimmerman's Registry Explorer to browse and RECmd to batch-process, and RegRipper as a second opinion. Always state which hive, key and value a finding came from.

\`\`\`interactive
python
{"title": "Decode UserAssist names", "caption": "UserAssist value names are ROT13: each letter moves 13 places in the alphabet, and other characters are unchanged. Implement rot13 by hand (not with the codecs module), then decode the sample names."}
---
def rot13(s: str) -> str:
    # your code here
    return s

for name in ["HRZR_EHACNGU", "Zvpebfbsg.Jvaqbjf.Rkcybere", "Puebzr"]:
    print(name, "->", rot13(name))
# --- tests ---
assert rot13("HRZR_EHACNGU") == "UEME_RUNPATH", "decodes the UserAssist entry-type prefix"
assert rot13("Zvpebfbsg.Jvaqbjf.Rkcybere") == "Microsoft.Windows.Explorer", "decodes an application ID, keeping case and dots"
assert rot13(rot13("Any Text 123")) == "Any Text 123", "applying ROT13 twice gives back the original"
assert "codecs" not in _code, "written by hand, without the codecs module"
\`\`\``,
          resources: [
            {
              title: 'Registry Explorer and RECmd (Eric Zimmerman\'s tools)',
              url: 'https://ericzimmerman.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Eric Zimmerman',
              note: 'Registry Explorer browses hives (replaying dirty logs) with plugins for UserAssist, ShellBags and more. RECmd batch-processes many hives.',
              primary: true,
            },
            {
              title: 'RegRipper 3.0',
              url: 'https://github.com/keydet89/RegRipper3.0',
              type: 'tool',
              cost: 'free',
              provider: 'Harlan Carvey',
              note: 'Plugins that extract and explain forensic keys. Read the plugins for usbstor, userassist and shellbags.',
            },
            {
              title: 'python-registry',
              url: 'https://github.com/williballenthin/python-registry',
              type: 'tool',
              cost: 'free',
              provider: 'Willi Ballenthin',
              note: 'A pure-Python hive parser, for scripting your own extractions (used in the final project).',
            },
          ],
          exercises: [
            {
              slug: 'usb-story',
              title: 'Tell the story of a USB stick',
              prompt:
                'On a lab VM, plug in a USB stick (or attach a virtual disk as removable storage), open two files on it, create a folder, and remove it. Collect the SYSTEM, SOFTWARE and NTUSER.DAT hives, UsrClass.dat, setupapi.dev.log and the user\'s Recent folder. Reconstruct: the device\'s vendor, product and serial number; its first and last connection; the drive letter; which user used it; and which files and folders on it were opened, with an artefact for each claim.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'USBSTOR gives the device and serial. The device key\'s Properties subkeys hold first-install, last-arrival and last-removal times on modern Windows. setupapi.dev.log has the first install. MountedDevices and MountPoints2 tie the drive letter and the user. LNK files and ShellBags show the files and folders opened.',
            },
            {
              slug: 'last-write-reasoning',
              title: 'What does a last-write time tell you?',
              prompt: 'Answer each question about registry timestamps.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'The Run key in a user\'s hive has a last-write time of 2026-03-14 15:10:02 and contains four values. Which value was added then?',
                  answer:
                    'You cannot tell from the key alone. Any change to any value (an addition, a modification or a deletion) updates the key\'s time. Compare with an older copy of the hive (a shadow copy or backup), the file creation times of each value\'s target, and event logs.',
                },
                {
                  prompt: 'Why would you read ControlSet001 rather than CurrentControlSet from an image?',
                  answer:
                    'CurrentControlSet is a link that exists only on a running system. Offline, read Select\\Current to learn which numbered control set was in use, and read that one.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Which hives would you collect for a user-activity investigation, and why include the transaction logs?',
              answerOutline:
                'SYSTEM, SOFTWARE, SAM and SECURITY, plus the user\'s NTUSER.DAT and UsrClass.dat. The .LOG1 and .LOG2 files hold recent changes not yet written into a dirty hive.',
            },
            {
              question: 'What do ShellBags show, and why are they valuable?',
              answerOutline:
                'Folders a user viewed in Explorer, with timestamps. They persist after the folder or the device is gone, so they can prove browsing of deleted folders or of removable media.',
            },
            {
              question: 'How do you work out a system\'s time zone from an image?',
              answerOutline: 'Read Select\\Current in the SYSTEM hive, then Control\\TimeZoneInformation in that control set (the time zone name, the bias and the daylight-saving settings).',
            },
          ],
          quiz: [
            {
              question: 'A registry key\'s last-write time changed yesterday. What exactly do you know?',
              options: [
                'The value you are interested in was set yesterday',
                'The key was created yesterday',
                'Something in the key (one of its values, or the key itself) was changed yesterday',
                'The user logged on yesterday',
              ],
              answer: 2,
              explanation:
                'Last-write times belong to keys, not values. Any change to any value updates the key, so you know a change happened, not which one, and not that the key is new.',
            },
            {
              question: 'Which artefact can show that a user browsed a folder on a USB stick that has since been destroyed?',
              options: ['ShellBags in UsrClass.dat', 'The SAM hive', 'The SYSTEM hive\'s time-zone settings', 'The Prefetch folder'],
              answer: 0,
              explanation:
                'ShellBags keep a record of folders viewed in Explorer, including on removable media, long after the device is gone. Prefetch records program execution, not folder browsing.',
            },
          ],
        },
        {
          slug: 'evidence-of-execution',
          title: 'Evidence of execution',
          summary:
            'Prove that a program ran, when, and how often: Prefetch, Amcache, Shimcache, BAM, SRUM, LNK files and Jump Lists, and what each artefact does and does not prove.',
          estimatedMinutes: 210,
          objectives: [
            'Parse Prefetch files and interpret run counts, last run times and referenced files',
            'Distinguish artefacts that prove execution from those that only prove a file was present',
            'Use Amcache\'s SHA-1 hashes and SRUM\'s per-application network usage',
            'Read LNK files and Jump Lists to show which files a user opened, from where',
            'Combine several artefacts to establish execution with confidence',
          ],
          concepts: [
            'Prefetch: run count, up to 8 last run times, files referenced; often disabled on servers',
            'Amcache.hve: file path and SHA-1 (of the first 30 MiB); presence, not proof of execution',
            'Shimcache (AppCompatCache): path and file modified time; not proof of execution on Windows 10 and 11',
            'BAM: last execution time per user',
            'SRUM: hourly resource and network usage per application',
            'LNK files and Jump Lists: target path, target times, volume serial number',
            'Corroboration across artefacts',
          ],
          explanation: `"Did this program run?" is one of the most common questions in an investigation, and Windows answers it in several places, each with different strengths. The skill is knowing exactly what each one proves.

**Prefetch** (\`C:\\Windows\\Prefetch\\NAME-HASH.pf\`) exists to speed up launching programs, so it is created when a program runs. Each file records the executable's name, a **run count**, up to the **last eight run times** (on Windows 8 and later), and the files and directories it touched in its first seconds, which often reveals a tool's working files or a payload's location. Files are compressed on Windows 10 and 11, and PECmd decodes them. Prefetch is usually enabled on workstations but **disabled by default on Windows Server**, so its absence on a server proves nothing.

**Amcache** (\`C:\\Windows\\AppCompat\\Programs\\Amcache.hve\`) records executables and drivers the system has seen, with path, size, publisher and a **SHA-1 of the first 30 MiB** of the file. That hash lets you identify a tool even after it has been deleted. Amcache shows that the file was *present* and inventoried. Treat it as strong support for execution, not proof.

**Shimcache** (AppCompatCache, in the SYSTEM hive) lists executables the compatibility engine examined, with their path and the file's last-modified time. On Windows 10 and 11 it does **not** reliably prove execution, and its entries are written at shutdown, so a live system's latest entries may be in memory only.

**BAM** (Background Activity Moderator, under \`SYSTEM\\...\\Services\\bam\\State\\UserSettings\\<SID>\`) gives the last execution time of programs *per user*, which helps attribute a run to an account. **SRUM** (\`C:\\Windows\\System32\\sru\\SRUDB.dat\`) records resource usage per application in roughly hourly intervals for about a month, including **bytes sent and received**. It is one of the few host artefacts that can show a process uploading gigabytes.

**LNK files** (in the user's Recent folder) and **Jump Lists** (per application) are created when a user opens a file. They record the target's path, its timestamps, its size, the volume's serial number and type, and sometimes the machine name. They show that *this user* opened *this file*, even on a network share or a USB stick that is long gone.

No single artefact should carry a conclusion. Execution is established by **corroboration**: a Prefetch entry, a BAM time for the user, an Amcache hash matching the known tool, a Sysmon event 1 or Security event 4688 if process auditing was on, and SRUM network bytes in the same hour. When they agree, you can say it ran, when, and as whom. When they disagree, find out why before writing anything down.`,
          resources: [
            {
              title: 'PECmd (Prefetch parser)',
              url: 'https://github.com/EricZimmerman/PECmd',
              type: 'tool',
              cost: 'free',
              provider: 'Eric Zimmerman',
              note: 'Parses Prefetch, including Windows 10 and 11 compressed files, into CSV with run times and referenced files.',
              primary: true,
            },
            {
              title: 'AmcacheParser',
              url: 'https://github.com/EricZimmerman/AmcacheParser',
              type: 'tool',
              cost: 'free',
              provider: 'Eric Zimmerman',
              note: 'Extracts file entries and SHA-1 hashes from Amcache.hve. AppCompatCacheParser, in the same collection, handles Shimcache.',
            },
            {
              title: 'Eric Zimmerman\'s tools (LECmd, JLECmd, SrumECmd)',
              url: 'https://ericzimmerman.github.io/',
              type: 'tool',
              cost: 'free',
              provider: 'Eric Zimmerman',
              note: 'LECmd for LNK files, JLECmd for Jump Lists and SrumECmd for SRUM, all producing CSV for timelines.',
            },
          ],
          exercises: [
            {
              slug: 'what-does-it-prove',
              title: 'What does each artefact prove?',
              prompt: 'For each finding, say what you can conclude and what you cannot.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Shimcache on a Windows 11 workstation lists `C:\\Users\\Public\\rclone.exe`.',
                  answer:
                    'The file existed at that path and the system examined it. On Windows 10 and 11 that does not prove it ran. Look for Prefetch, BAM, Amcache and process-creation events.',
                },
                {
                  prompt: 'Prefetch shows RCLONE.EXE with a run count of 3 and last run times of 02:11, 02:14 and 02:58 on 14 March.',
                  answer:
                    'It ran three times, with those last-run times (convert and check the time zone). It does not say which user ran it, so use BAM, the logon sessions and the files it referenced.',
                },
                {
                  prompt: 'SRUM shows rclone.exe sending 2.5 GB during the hour from 02:00 on 14 March.',
                  answer:
                    'Strong evidence of a large upload by that program in that hour: 2.5 GB in one hour averages about 5.6 Mbit/s. It does not say where the data went, so correlate with firewall, proxy or flow logs.',
                },
              ],
            },
            {
              slug: 'execution-lab',
              title: 'Corroborate an execution',
              prompt:
                'On a lab workstation with Sysmon installed, run a renamed copy of a harmless tool (for example 7-Zip\'s command-line 7za.exe renamed to `svc.exe`) from a user\'s Downloads folder, use it to compress a folder, then delete it. Collect Prefetch, Amcache, the SYSTEM hive (Shimcache and BAM), SRUM, Recent LNK files and the Sysmon log. Build a table showing which artefacts recorded the run, with times, and show that Amcache\'s SHA-1 matches the original 7za.exe.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'SRUM writes to disk about once an hour, so wait or reboot cleanly before collecting. Amcache hashes the first 30 MiB, which for a small file is the whole file, so `Get-FileHash -Algorithm SHA1` on the original should match.',
            },
          ],
          selfAssessment: [
            {
              question: 'Which of Prefetch, Amcache and Shimcache prove execution on Windows 11?',
              answerOutline:
                'Prefetch does (it is created on execution). Amcache is strong support but mainly shows presence. Shimcache does not prove execution on Windows 10 and 11. Corroborate in every case.',
            },
            {
              question: 'Why might a program have no Prefetch file even though it ran?',
              answerOutline:
                'Prefetch is disabled by default on Windows Server and can be turned off. The file may have been deleted. Older files are evicted when the limit (about 1,024 on recent Windows) is reached.',
            },
            {
              question: 'What makes LNK files useful for removable media?',
              answerOutline:
                'They record the target path, the target\'s times, and the volume\'s serial number and type, showing that a user opened a particular file on a particular device, even after the device is gone.',
            },
          ],
          quiz: [
            {
              question: 'Which artefact gives the volume of network traffic sent by a specific application, hour by hour?',
              options: ['Prefetch', 'Shimcache', 'BAM', 'SRUM'],
              answer: 3,
              explanation:
                'SRUM records per-application resource use, including bytes sent and received, in roughly hourly intervals for about a month. The others record execution or presence only.',
            },
            {
              question: 'A tool was deleted after use. Which artefact is most likely to still give you its SHA-1 hash?',
              options: ['Amcache.hve', 'The Recycle Bin', 'Shimcache', 'The Security event log'],
              answer: 0,
              explanation:
                'Amcache stores a SHA-1 of the first 30 MiB of executables it inventories, and keeps the entry after the file is deleted, so you can identify the exact tool. Shimcache stores the path and modified time but no hash.',
            },
          ],
        },
        {
          slug: 'windows-event-logs',
          title: 'Windows event logs',
          summary:
            'The event IDs that reconstruct logons, privilege use, account changes, services, tasks and log clearing, how logon types reveal how someone connected, and fast tools for searching thousands of events.',
          estimatedMinutes: 240,
          objectives: [
            'Interpret 4624 and 4625 logon events, including logon types and failure codes',
            'Trace account and group changes (4720, 4722, 4724, 4728, 4732, 4756) and privilege use (4672, 4648)',
            'Recognise lateral movement and persistence in service, task and remote-desktop events',
            'Detect log clearing and gaps',
            'Search EVTX files quickly with EvtxECmd, Chainsaw or Hayabusa',
          ],
          concepts: [
            'EVTX files in System32\\winevt\\Logs; Security, System and Operational logs',
            '4624 and 4625; logon types 2, 3, 4, 5, 7, 10, 11',
            'Failure codes: 0xC000006A (wrong password), 0xC0000064 (no such user)',
            '4672 special privileges; 4648 explicit credentials; 4688 process creation',
            'Accounts and groups: 4720, 4722, 4724, 4728, 4732, 4756',
            'Services and tasks: 7045 (System), 4697, 4698; RDP: 1149, 21, 24, 25',
            'Log clearing: 1102 (Security), 104 (System)',
            'Retention, forwarding, and Sigma-based searching',
          ],
          explanation: `Windows event logs are the most detailed record of *who did what* on a system, provided the relevant auditing was enabled and the logs were large enough to keep the period you need. They are EVTX files in \`C:\\Windows\\System32\\winevt\\Logs\`: Security, System, Application, and dozens of "Operational" logs for individual components.

**Logons** are the backbone. Event **4624** records a successful logon, with the account, the source workstation and IP, the authentication package, and the **logon type**, which says *how* the account logged on:

- **2**: interactive, at the keyboard.
- **3**: network, such as file shares, PsExec or WMI.
- **4**: batch, for scheduled tasks.
- **5**: service.
- **7**: unlock.
- **10**: RemoteInteractive, which is Remote Desktop.
- **11**: cached credentials.

Event **4625** records failures, with status codes such as 0xC000006A (wrong password) and 0xC0000064 (no such user). Many failures across many accounts from one source is password spraying. Many against one account is brute force. Event **4672** marks a logon given administrative privileges. Event **4648** records a process logging on with explicitly supplied credentials, as runas and some lateral-movement tools do.

**Changes** an attacker makes are logged too:

- **4720**: a user account was created.
- **4722**: an account was enabled.
- **4724**: a password reset was attempted.
- **4728**, **4732** and **4756**: a member was added to a global, local or universal security group. A new account added to Administrators is a common finding.
- **7045** (System log) and **4697** (Security log): a service was installed. PsExec's PSEXESVC service paired with a type 3 logon is a textbook sign of lateral movement.
- **4698**: a scheduled task was created.
- **1149** (in the RemoteConnectionManager log): a user authenticated for Remote Desktop.
- **21**, **24** and **25** (in TerminalServices-LocalSessionManager): an RDP session started, disconnected and reconnected.

Process creation (**4688**) includes the command line only if that policy is enabled. Sysmon, where deployed, is richer.

Attackers clear logs. Event **1102** (Security) and **104** (System) record the clearing itself, and a gap in record numbers or times is suspicious even without them. Check retention as well: the default Security log is small, and on a busy server it may cover only hours. Logs forwarded to a SIEM may survive what local logs did not.

Do not scroll through Event Viewer. **EvtxECmd** converts EVTX to CSV for timelines. **Chainsaw** and **Hayabusa** search large collections quickly with Sigma rules, giving a first pass of suspicious events across a whole collection in minutes. Then confirm each hit in the raw event.

\`\`\`interactive
python
{"title": "Spot password spraying and brute force", "caption": "Each event is a failed logon (4625) with a time in seconds, a source IP and a target user. Flag a spray when one IP fails against at least 5 different users within 600 seconds, and brute force when one IP fails at least 5 times against one user within 600 seconds."}
---
events = (
    [{"t": 60 * i, "ip": "203.0.113.9", "user": f"user{i}"} for i in range(6)]
    + [{"t": 1000 + 30 * i, "ip": "198.51.100.4", "user": "alice"} for i in range(8)]
    + [{"t": 50, "ip": "10.0.0.5", "user": "bob"}, {"t": 4000, "ip": "10.0.0.5", "user": "bob"}]
)

def detect(events, window=600, threshold=5):
    spray, brute = set(), set()
    # your code here
    return {"spray": sorted(spray), "bruteforce": sorted(brute)}

print(detect(events))
# --- tests ---
r = detect(events)
assert r["spray"] == ["203.0.113.9"], "203.0.113.9 fails against 6 users in 5 minutes: a spray"
assert r["bruteforce"] == ["198.51.100.4"], "198.51.100.4 fails 8 times against alice in under 4 minutes: brute force"
assert "10.0.0.5" not in r["spray"] + r["bruteforce"], "two failures an hour apart are normal"
assert detect(events, threshold=7)["spray"] == [], "with a threshold of 7 users, 6 users is not a spray"
\`\`\``,
          resources: [
            {
              title: '4624(S): An account was successfully logged on',
              url: 'https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4624',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'Every field of the logon event and the table of logon types. The neighbouring pages document 4625, 4672, 4720 and the rest.',
              primary: true,
            },
            {
              title: 'Chainsaw',
              url: 'https://github.com/WithSecureLabs/chainsaw',
              type: 'tool',
              cost: 'free',
              provider: 'WithSecure Labs',
              note: 'Fast EVTX searching and Sigma-based hunting. Run `chainsaw hunt` with the bundled rules over a collection.',
            },
            {
              title: 'Hayabusa',
              url: 'https://github.com/Yamato-Security/hayabusa',
              type: 'tool',
              cost: 'free',
              provider: 'Yamato Security',
              note: 'Builds a timeline of Sigma rule hits from EVTX files, with logon summaries.',
            },
          ],
          exercises: [
            {
              slug: 'read-the-logon-story',
              title: 'Read the story in the events',
              prompt: `On a file server, the Security and System logs contain, in order:

1. 4625 × 40 from 10.1.4.22, against 40 different usernames, in 3 minutes.
2. 4624, logon type 3, account svc_backup, from 10.1.4.22.
3. 4672 for svc_backup.
4. 7045 in the System log: a service named PSEXESVC installed.
5. 4720: account helpdesk2 created by svc_backup.
6. 4732: helpdesk2 added to Administrators.
7. 1102: the Security log was cleared.

Explain what happened, step by step, and say what you would collect next.`,
              kind: 'problem',
              difficulty: 2,
              answer:
                'A password spray from 10.1.4.22 (40 users, 3 minutes) found the password of svc_backup, which then logged on over the network (type 3) with administrative privileges (4672). PsExec was used to run commands remotely (PSEXESVC service, 7045). The attacker created a backdoor account, helpdesk2, made it a local administrator, and cleared the Security log to cover their tracks. Next: investigate 10.1.4.22 as a compromised host; collect logs forwarded to the SIEM to cover the cleared period; check where else svc_backup and helpdesk2 logged on; reset svc_backup\'s credentials; and look at what PsExec ran (Prefetch, Sysmon, the service\'s command line).',
            },
            {
              slug: 'hunt-your-own-logs',
              title: 'Hunt through your own logs',
              prompt:
                'On two lab VMs, generate activity: ten failed logons, a successful network logon, an RDP session, a new local user added to Administrators, a scheduled task, a service installation (`sc create`), and clearing the Security log. Collect the EVTX files and run Hayabusa or Chainsaw over them. Report which of your actions each tool flagged, which it missed, and the raw event ID behind each finding.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Some events need audit policy enabled first: `auditpol /set /subcategory:"Logon" /success:enable /failure:enable`, and similar for "Security Group Management" and "Other Object Access Events" (needed for scheduled task event 4698). Note which defaults left gaps.',
            },
          ],
          selfAssessment: [
            {
              question: 'What do logon types 2, 3 and 10 mean?',
              answerOutline: '2: interactive at the console. 3: network (file shares, PsExec, WMI). 10: RemoteInteractive (Remote Desktop).',
            },
            {
              question: 'Which events show a new user being made a local administrator?',
              answerOutline: '4720 (user account created), then 4732 (member added to a security-enabled local group, such as Administrators). 4722 if it was enabled separately.',
            },
            {
              question: 'How can you tell a log has been cleared, even without event 1102?',
              answerOutline:
                'Gaps in event record numbers or times, a log whose first event is far more recent than retention would suggest, or events present in forwarded copies (SIEM) but missing locally.',
            },
          ],
          quiz: [
            {
              question: 'A 4624 event shows logon type 10. How did the user connect?',
              options: ['At the console keyboard', 'Over a file share', 'Through Remote Desktop', 'As a scheduled task'],
              answer: 2,
              explanation:
                'Type 10 is RemoteInteractive, which means Remote Desktop. The console is type 2, network access (including file shares) is type 3, and scheduled tasks use type 4 (batch).',
            },
            {
              question: 'Event 7045 shows a service called PSEXESVC installed, just after a type 3 logon from another workstation. What does this most likely indicate?',
              options: [
                'Lateral movement with PsExec from that workstation',
                'A Windows update',
                'A user unlocking their screen',
                'Log clearing',
              ],
              answer: 0,
              explanation:
                'PsExec copies and installs the PSEXESVC service on the target over a network logon, then runs commands through it. It has legitimate administrative uses, so check who did it and whether it was expected.',
            },
          ],
        },
        {
          slug: 'browser-email-and-office-artefacts',
          title: 'Browser, email and Office artefacts',
          summary:
            'Reconstruct online activity and document handling: Chromium and Firefox history and downloads, email headers and mailbox files, Office recent-file and trust records, and cloud-sync traces.',
          estimatedMinutes: 180,
          objectives: [
            'Query Chromium and Firefox history databases with SQL, converting their timestamps',
            'Tie a downloaded file to its source with the downloads table and Zone.Identifier',
            'Analyse email headers to trace a message\'s path, and check SPF, DKIM and DMARC results',
            'Use Office MRU and Trusted Documents records to show which documents a user opened and enabled',
          ],
          concepts: [
            'Chromium History (SQLite): urls, visits, downloads; WebKit times',
            'Firefox places.sqlite: moz_places, moz_historyvisits; microseconds since 1970',
            'Downloads and Zone.Identifier with HostUrl',
            'Email headers: Received chain, Message-ID, Authentication-Results',
            'Mailbox files: PST and OST; server-side mailbox audit',
            'Office MRU and Trusted Documents (TrustRecords)',
            'Cloud-sync clients\' logs and databases',
          ],
          explanation: `Much user activity happens in a browser or an email client, and both keep detailed records in plain SQLite databases and files.

**Chromium browsers** (Chrome, Edge, Brave) keep a profile folder under the user's AppData. Its **History** file is a SQLite database. \`urls\` holds each URL with a visit count and title. \`visits\` holds each individual visit, with a \`visit_time\` in **WebKit** time (microseconds since 1601) and a transition type (typed, link, reload). \`downloads\` records each download's target path, source URL, referrer and start and end times. Other files in the profile hold cookies, saved form data, the cache and encrypted saved passwords. **Firefox** keeps the equivalents in **places.sqlite** (\`moz_places\` and \`moz_historyvisits\`), with times in microseconds since **1970**, a different epoch. Copy the databases (and their -wal files) before querying, and never open the live profile.

Downloads leave a second trace. The **Zone.Identifier** alternate data stream on the saved file records the zone and usually the **HostUrl** and **ReferrerUrl**, so a file can be tied to its source even after browser history is cleared. Private browsing writes little to the profile, but DNS caches, memory, Prefetch for the browser and the downloaded files themselves still remain.

**Email** is the most common way in. The **headers** of a message tell its story:

- Each **Received** line is added by a server along the way, newest at the top. Read them bottom-up, trusting only those added by servers you control.
- **Message-ID** identifies the message.
- **Authentication-Results** records the receiving server's **SPF**, **DKIM** and **DMARC** checks. A failure, or a display name that does not match the sending domain, is the start of most phishing analyses.

Mail is stored in **PST** and **OST** files for Outlook, or entirely on the server. Microsoft 365's mailbox audit and message trace, covered in module 5, show server-side actions such as new inbox rules, which are a hallmark of business email compromise.

**Office** keeps per-user records in NTUSER.DAT. The **MRU** lists under \`Software\\Microsoft\\Office\\<version>\\<app>\\User MRU\` record recently opened documents. **Trusted Documents** (\`...\\Security\\Trusted Documents\\TrustRecords\`) records documents for which the user clicked *Enable Editing* or *Enable Content*. That is direct evidence that a user allowed a malicious macro to run, with a timestamp.

**Cloud-sync clients** (OneDrive, Dropbox, Google Drive) keep logs and databases of synced files and accounts in AppData. They can show files leaving through a personal account, or arriving from one.

\`\`\`interactive
python
{"title": "Query a Chromium history database", "caption": "This builds a small History-style database in memory. Write the SQL that joins visits to urls, ordered by time, and convert each visit_time (WebKit microseconds since 1601) to ISO format in UTC."}
---
import sqlite3, datetime as dt

db = sqlite3.connect(":memory:")
db.executescript("""
create table urls(id integer primary key, url text, title text);
create table visits(id integer primary key, url integer, visit_time integer);
insert into urls values (1, 'https://mail.example.com/', 'Mail'),
                        (2, 'https://files.example.net/share/q3.zip', 'Download'),
                        (3, 'https://intranet.example.org/hr', 'HR');
insert into visits values (1, 1, 13350000125000000), (2, 2, 13350000060000000),
                          (3, 3, 13350000000000000), (4, 2, 13350000300000000);
""")

QUERY = "select 1"   # replace with your query: visit_time and url, oldest first

def timeline():
    rows = db.execute(QUERY).fetchall()
    out = []
    # convert each row to (iso_time, url)
    return out

for row in timeline():
    print(row)
# --- tests ---
t = timeline()
assert len(t) == 4, "one row per visit"
assert t[0] == ("2024-01-17T21:20:00+00:00", "https://intranet.example.org/hr"), "the earliest visit is the HR page at 21:20:00 UTC"
assert t[-1] == ("2024-01-17T21:25:00+00:00", "https://files.example.net/share/q3.zip"), "the last visit is the zip file at 21:25:00"
assert [u for _, u in t].count("https://files.example.net/share/q3.zip") == 2, "the zip URL was visited twice"
\`\`\``,
          resources: [
            {
              title: 'Hindsight: browser history forensics',
              url: 'https://github.com/obsidianforensics/hindsight',
              type: 'tool',
              cost: 'free',
              provider: 'Obsidian Forensics',
              note: 'Parses a whole Chromium profile (history, downloads, cookies, cache, preferences) into a timeline.',
              primary: true,
            },
            {
              title: 'Email authentication: SPF, DKIM and DMARC (DMARC.org overview)',
              url: 'https://dmarc.org/overview/',
              type: 'article',
              cost: 'free',
              provider: 'DMARC.org',
              note: 'How the three mechanisms fit together, which is what an Authentication-Results header reports.',
            },
          ],
          exercises: [
            {
              slug: 'header-analysis',
              title: 'Analyse a phishing email\'s headers',
              prompt:
                'Send yourself an email from a free webmail account to a different account, and view the full headers. Identify each Received hop in order (bottom to top), the originating IP if shown, the Message-ID, and the SPF, DKIM and DMARC results. Then explain which of these fields a sender can forge, and which are added by servers you trust.',
              kind: 'reading',
              difficulty: 1,
              hint: 'The From, Reply-To, Subject and Date headers, and any Received lines below the first one added by your own provider, can be forged by the sender. The topmost Received lines and Authentication-Results added by your provider\'s servers are trustworthy. DKIM signatures are verifiable, but only prove the signing domain.',
            },
            {
              slug: 'macro-enabled',
              title: 'Prove a user enabled a macro',
              prompt:
                'A user says they "just opened" an invoice.docm from email and nothing happened. On the lab VM, recreate this with a harmless macro document saved from an email attachment. Show from the registry when the document was opened (Office MRU), whether and when content was enabled (TrustRecords), where it came from (Zone.Identifier on the saved file), and the process that the macro started (Sysmon or 4688 events).',
              kind: 'simulation',
              difficulty: 2,
              hint: 'The TrustRecords value name is the document\'s path, and its data includes a FILETIME of when trust was granted. The last bytes indicate whether macros were enabled, which is worth confirming against your own test.',
            },
          ],
          selfAssessment: [
            {
              question: 'How do Chromium and Firefox store visit times, and what goes wrong if you mix them up?',
              answerOutline:
                'Chromium uses microseconds since 1601 (WebKit). Firefox uses microseconds since 1970. Using the wrong epoch shifts every time by 369 years, which is obvious, but a seconds-versus-microseconds mix-up also lands far away.',
            },
            {
              question: 'Which email header fields can you trust, and why?',
              answerOutline:
                'Only those added by servers you control or trust, usually the top Received lines and Authentication-Results from your own provider. Everything the sender supplies, including lower Received lines and From, can be forged.',
            },
            {
              question: 'What does a TrustRecords entry tell you?',
              answerOutline:
                'That the user explicitly trusted a document (Enable Editing or Enable Content), with the time, which is strong evidence that a malicious macro was allowed to run.',
            },
          ],
          quiz: [
            {
              question: 'A user cleared their browser history, but a downloaded file is still on disk. Where can you find the URL it came from?',
              options: [
                'In the file\'s Zone.Identifier alternate data stream (HostUrl)',
                'In the Prefetch file for the browser',
                'In the SAM hive',
                'Nowhere: clearing history removes all traces',
              ],
              answer: 0,
              explanation:
                'The Mark of the Web stream is stored with the file itself, not in the browser profile, so clearing history does not remove it. Prefetch would show the browser ran, but not what it downloaded.',
            },
            {
              question: 'Which header should you read first to judge whether an email was really sent by the domain it claims?',
              options: ['Subject', 'Authentication-Results added by your own mail server', 'The display name in From', 'X-Mailer'],
              answer: 1,
              explanation:
                'Your server\'s Authentication-Results records the SPF, DKIM and DMARC verdicts it computed. The display name, Subject and X-Mailer are all chosen by the sender.',
            },
          ],
        },
      ],
    },
    {
      slug: 'memory-forensics',
      title: 'Memory Forensics',
      description:
        'What a memory image holds that a disk does not, how Volatility 3 finds structure in raw memory, and how to find hidden processes, network connections, injected code and rootkits.',
      lessons: [
        {
          slug: 'memory-and-volatility',
          title: 'Memory images and Volatility 3',
          summary:
            'Why memory evidence matters, the sources of memory images, and how Volatility 3 uses symbol tables to rebuild operating-system structures from raw bytes.',
          estimatedMinutes: 180,
          objectives: [
            'List the evidence that exists only in memory, and the attacks that leave little else',
            'Identify memory sources: live captures, VM snapshots, crash dumps, hibernation and page files',
            'Explain how Volatility 3 uses translation layers and symbol tables, and set it up offline',
            'Run the first plugins on an image and confirm it is complete and correctly identified',
          ],
          concepts: [
            'Memory-only evidence: running processes, connections, keys, injected and fileless code',
            'Sources: WinPmem, LiME and AVML captures; VM snapshots; crash dumps; hiberfil.sys; pagefile.sys',
            'Virtual addresses, page tables and translation layers',
            'Kernel structures: EPROCESS, the active process list, pool allocations',
            'Volatility 3 symbol tables: Windows PDB symbols, Linux ISF from dwarf2json',
            'windows.info; plugin naming (windows.*, linux.*, mac.*)',
            'Smear: inconsistency from capturing a running system',
          ],
          explanation: `A disk shows what was stored. Memory shows what was *happening*. It holds the running processes and their command lines, open network connections, loaded modules, handles to files and registry keys, clipboard and console contents, decrypted data, encryption keys, and code that was injected or loaded directly from the network and never written to disk. Modern intrusions rely heavily on exactly these fileless techniques: PowerShell run from memory, reflectively loaded DLLs, process injection. That is why a memory image is so often the most valuable single piece of evidence.

Memory images come from several sources:

- **Live captures**: WinPmem on Windows, LiME or AVML on Linux.
- **Virtual-machine snapshots**: VMware .vmem files, Hyper-V saved states, VirtualBox core dumps. These are often the cleanest captures, because the VM is paused.
- **Crash dumps**.
- **hiberfil.sys**, a compressed copy of memory from the last hibernation, which must be converted before analysis.
- **pagefile.sys** and swap, which hold pages moved out of memory and can contain fragments of anything.

A live capture is taken while the system keeps running, so different parts are captured at slightly different moments. This **smear** can produce inconsistent structures, so verify surprising findings in more than one way.

**Volatility 3** turns raw bytes back into operating-system objects. It stacks *translation layers*: the physical image, then the virtual address spaces built from the page tables it finds. It then uses **symbol tables**, which describe the layout of kernel structures for that exact operating-system build. For Windows, symbols are downloaded automatically from Microsoft's symbol server the first time a build is seen, so on an isolated analysis machine, download symbol packs in advance. For Linux, you generate an ISF file with **dwarf2json** from the debug symbols of the *exact* kernel, which is the main practical hurdle in Linux memory forensics. Unlike Volatility 2, no "profile" has to be chosen by hand.

Plugins are named by platform: \`windows.pslist\`, \`linux.pslist\`, \`mac.pslist\`. Start every image with \`windows.info\`, which confirms that Volatility recognises the kernel and reports the build, the system time of the capture and the number of processors. Check that the capture time matches your acquisition notes and that the size matches the machine's RAM. An image that does not identify cleanly may be truncated or corrupt, and every later result would be suspect.

Then take a first pass with the plugins in the next lesson. Record the Volatility version and the symbol files used, since results can differ between versions.`,
          resources: [
            {
              title: 'Volatility 3',
              url: 'https://github.com/volatilityfoundation/volatility3',
              type: 'tool',
              cost: 'free',
              provider: 'Volatility Foundation',
              note: 'Installation, symbol tables (including offline symbol packs) and the plugin list.',
              primary: true,
            },
            {
              title: 'Volatility 3 documentation',
              url: 'https://volatility3.readthedocs.io/',
              type: 'documentation',
              cost: 'free',
              provider: 'Volatility Foundation',
              note: 'The basics page explains layers and symbol tables; the Linux page covers ISF files.',
            },
            {
              title: 'dwarf2json',
              url: 'https://github.com/volatilityfoundation/dwarf2json',
              type: 'tool',
              cost: 'free',
              provider: 'Volatility Foundation',
              note: 'Generates the Linux symbol tables Volatility 3 needs, from a kernel\'s debug information.',
            },
          ],
          exercises: [
            {
              slug: 'capture-and-identify',
              title: 'Capture three ways and identify each image',
              prompt:
                'Capture the memory of your Windows lab VM three ways: with WinPmem inside the guest, as a hypervisor snapshot (for example VirtualBox `debugvm dumpvmcore`, or a VMware .vmem), and after hibernating the VM (hiberfil.sys, converted). Run windows.info on each. Compare the sizes, the capture times, the time each took, and whether windows.pslist gives the same processes. Which would you use in a real case, and why?',
              kind: 'simulation',
              difficulty: 2,
              hint: 'A hypervisor capture pauses the guest, so there is no smear and no tool running inside it, but it requires access to the host. WinPmem works anywhere but changes the system slightly. The hibernation image reflects the moment of hibernation, not of collection.',
            },
            {
              slug: 'memory-only-evidence',
              title: 'Only in memory',
              prompt: 'For each kind of evidence, say whether you would expect to find it on disk, in memory, or both.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A PowerShell script downloaded and run with `IEX (New-Object Net.WebClient).DownloadString(...)`.',
                  answer: 'Mainly in memory: the script never touches disk. Script block logging (event 4104) may record it on disk, if enabled.',
                },
                {
                  prompt: 'The TCP connection an implant currently holds to its C2 server.',
                  answer: 'Memory only, for the live connection state (netscan). Firewall or flow logs elsewhere may record it.',
                },
                {
                  prompt: 'The BitLocker volume master key of a mounted volume.',
                  answer: 'In memory while the volume is mounted (it can be extracted from the image). On disk it is only stored encrypted.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is memory often the most valuable evidence in a modern intrusion?',
              answerOutline:
                'It holds running processes and command lines, connections, keys and fileless or injected code that never touches disk, which is how much modern attacker tooling works.',
            },
            {
              question: 'What does Volatility 3 need to analyse a Linux image, and why is it harder than Windows?',
              answerOutline:
                'An ISF symbol table for the exact kernel, generated with dwarf2json from its debug symbols. Windows symbols download automatically from Microsoft, but Linux kernels vary endlessly.',
            },
            {
              question: 'What is smear, and how do you guard against it?',
              answerOutline:
                'Inconsistency caused by memory changing while it is captured. Prefer paused-VM captures when possible, and confirm surprising findings with more than one plugin or method.',
            },
          ],
          quiz: [
            {
              question: 'Which memory source avoids both smear and running a capture tool inside the suspect system?',
              options: [
                'A WinPmem capture',
                'The page file',
                'A snapshot of a paused virtual machine taken from the hypervisor',
                'A crash dump generated by the user',
              ],
              answer: 2,
              explanation: 'Pausing the VM freezes memory, and the capture happens outside the guest. WinPmem runs inside the system while it keeps changing.',
            },
            {
              question: 'You run windows.info and Volatility cannot identify the kernel. What should you check first?',
              options: [
                'Whether the image is complete (size matches RAM) and whether the needed symbols are available',
                'Whether the image is from a Linux system that needs a profile',
                'Whether you ran malfind first',
                'Whether the hash changed',
              ],
              answer: 0,
              explanation:
                'Truncated images and missing symbols (for example on an offline analysis machine) are the usual reasons. Volatility 3 does not use profiles, and running other plugins will not help until identification works.',
            },
          ],
        },
        {
          slug: 'processes-and-connections-in-memory',
          title: 'Processes, handles and connections in memory',
          summary:
            'List and compare processes in several ways to find hidden ones, check the process tree against what normal Windows looks like, and recover command lines, DLLs, handles, services and network connections.',
          estimatedMinutes: 240,
          objectives: [
            'Compare windows.pslist and windows.psscan, and explain processes that appear in only one',
            'Check a process tree against the expected parents, counts and paths of core Windows processes',
            'Recover command lines, loaded DLLs and handles for a suspicious process',
            'Use windows.netscan and windows.svcscan to find connections and services',
            'Extract files and registry data from memory',
          ],
          concepts: [
            'pslist (walks the active process list) vs psscan (scans memory for process structures)',
            'Unlinked processes (DKOM) and exited processes',
            'pstree; expected parents: smss, wininit, services, lsass, svchost',
            'cmdline, dlllist, handles',
            'netscan: sockets with the owning process',
            'svcscan, filescan, dumpfiles; registry hives in memory',
            'Know normal to find evil',
          ],
          explanation: `Process analysis starts by listing processes in more than one way. **windows.pslist** walks the kernel's doubly linked list of active processes, exactly as Task Manager would see them. **windows.psscan** ignores that list and scans memory for process structures directly. That finds processes that have **exited** (they have an exit time) and processes a rootkit has **unlinked** from the list to hide them (direct kernel object manipulation, or DKOM). A process in psscan with no exit time and missing from pslist is a serious finding.

Next, **know what normal looks like**. Core Windows processes follow strict patterns:

- **System** (PID 4) starts smss.exe.
- One **wininit.exe** and per-session **csrss.exe** processes have an smss.exe parent that has already exited, so they appear parentless.
- **services.exe** is a child of wininit.exe.
- **lsass.exe** is a child of wininit.exe, and there is exactly one.
- Every **svchost.exe** is a child of services.exe and runs from \`C:\\Windows\\System32\`.
- **explorer.exe** usually appears parentless, because its parent, userinit.exe, exits.

Attackers often give malware these names. A second lsass.exe, an svchost.exe whose parent is explorer.exe, or a csrss.exe running from a user's folder are all immediate red flags. **windows.pstree** shows the hierarchy, and image paths come from the process environment.

For each suspicious process, dig in:

- **windows.cmdline**: the full command line, often the single most informative field.
- **windows.dlllist**: loaded modules, and their paths.
- **windows.handles**: open files, registry keys, mutexes (a named mutex is a good indicator) and other processes, for example a handle to lsass.exe, which suggests credential theft.

**windows.netscan** lists TCP and UDP sockets with the owning process, so a connection to an unknown external address from notepad.exe stands out at once. **windows.svcscan** lists services, including ones whose binaries live in odd places.

Memory also contains copies of files and registry data. **windows.filescan** and **windows.dumpfiles** recover cached files, such as a script that has since been deleted. **windows.registry.hivelist** and **printkey** read the registry as it was in memory, including changes not yet written to disk.

Build the habit: list (pslist, psscan), compare, tree, then deep-dive on anything that breaks the rules of normal.

\`\`\`interactive
python
{"title": "Check a process tree against normal Windows", "caption": "Flag 'bad-parent' when svchost.exe's parent is not services.exe, or lsass.exe's or services.exe's parent is not wininit.exe; 'outside-system32' when one of those names runs from anywhere else; and 'duplicate' for every lsass.exe beyond the one whose parent is wininit.exe. Return {pid: sorted list of reasons} for flagged processes only."}
---
procs = [
    {"pid": 4, "ppid": 0, "name": "System", "dir": ""},
    {"pid": 620, "ppid": 480, "name": "wininit.exe", "dir": r"C:\\Windows\\System32"},
    {"pid": 700, "ppid": 620, "name": "services.exe", "dir": r"C:\\Windows\\System32"},
    {"pid": 712, "ppid": 620, "name": "lsass.exe", "dir": r"C:\\Windows\\System32"},
    {"pid": 900, "ppid": 700, "name": "svchost.exe", "dir": r"C:\\Windows\\System32"},
    {"pid": 3312, "ppid": 3290, "name": "explorer.exe", "dir": r"C:\\Windows"},
    {"pid": 1300, "ppid": 3312, "name": "svchost.exe", "dir": r"C:\\Windows\\System32"},
    {"pid": 4100, "ppid": 3312, "name": "lsass.exe", "dir": r"C:\\Users\\Public"},
]

def check(procs) -> dict:
    flags = {}
    # your code here
    return flags

print(check(procs))
# --- tests ---
r = check(procs)
assert r.get(1300) == ["bad-parent"], "svchost.exe started by explorer.exe has the wrong parent"
assert r.get(4100) == ["bad-parent", "duplicate", "outside-system32"], "the second lsass.exe breaks three rules"
assert all(pid in (1300, 4100) for pid in r), "the normal processes are not flagged"
\`\`\``,
          resources: [
            {
              title: 'Volatility 3 plugin reference',
              url: 'https://volatility3.readthedocs.io/en/latest/volatility3.plugins.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Volatility Foundation',
              note: 'Options for pslist, psscan, pstree, cmdline, dlllist, handles, netscan, svcscan, filescan and dumpfiles.',
              primary: true,
            },
            {
              title: 'MemLabs: memory forensics challenges',
              url: 'https://github.com/stuxnet999/MemLabs',
              type: 'problem-set',
              cost: 'free',
              provider: 'stuxnet999',
              note: 'Free Windows memory images with graded challenges. Labs 1 to 3 use exactly the plugins in this lesson.',
            },
          ],
          exercises: [
            {
              slug: 'plant-and-find',
              title: 'Plant and find',
              prompt:
                'On your lab VM, start: notepad.exe; PowerShell running an encoded command that sleeps for an hour; a Python HTTP server listening on port 8080; a copy of cmd.exe renamed svchost.exe and started from the Downloads folder; and a connection to another lab VM on port 4444 (with `Test-NetConnection` in a loop, or netcat). Capture memory, then find each one with Volatility 3 and show the plugin output that proves it, including the decoded PowerShell command.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'pstree shows the fake svchost.exe with the wrong parent and path. cmdline shows the -enc argument (decode it as base64 of UTF-16LE). netscan shows the listener on 8080 and the connection to 4444, with the owning PIDs.',
            },
            {
              slug: 'psscan-versus-pslist',
              title: 'Interpret pslist and psscan differences',
              prompt: 'Explain each difference between pslist and psscan.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A process appears in psscan with an exit time of 10 minutes before the capture, and not in pslist.',
                  answer:
                    'A process that has exited, whose structure has not yet been reused. That is normal, and often useful: short-lived attacker commands appear this way.',
                },
                {
                  prompt: 'A process appears in psscan with no exit time, has threads and open handles, and is missing from pslist.',
                  answer:
                    'A running process unlinked from the active process list, the signature of a DKOM rootkit hiding it. Investigate it, and look for the rootkit driver (modscan, driverscan).',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why compare pslist with psscan?',
              answerOutline:
                'pslist follows the kernel\'s active list, which a rootkit can unlink. psscan finds process structures by scanning memory, revealing hidden and exited processes.',
            },
            {
              question: 'Give four rules of a normal Windows process tree.',
              answerOutline:
                'Exactly one lsass.exe, child of wininit.exe. services.exe is a child of wininit.exe. svchost.exe is a child of services.exe and runs from System32. System is PID 4. explorer.exe usually has no living parent.',
            },
            {
              question: 'What can windows.handles reveal about a suspicious process?',
              answerOutline:
                'Files and registry keys it has open, named mutexes (good indicators), and handles to other processes, such as lsass.exe, which suggests credential dumping.',
            },
          ],
          quiz: [
            {
              question: 'You find two lsass.exe processes. One is a child of wininit.exe and runs from System32. The other is a child of explorer.exe. What is the most likely explanation?',
              options: [
                'Windows starts a second lsass.exe for each user',
                'The second is malware named to look like lsass.exe',
                'One of them is a crash-recovery copy',
                'lsass.exe always runs twice on multiprocessor systems',
              ],
              answer: 1,
              explanation:
                'There is exactly one genuine lsass.exe, started by wininit.exe. A second one started by explorer.exe is a classic masquerade. Check its path and command line, and dump it for analysis.',
            },
            {
              question: 'Which plugin would show that notepad.exe has a TCP connection to an external IP address?',
              options: ['windows.pslist', 'windows.dlllist', 'windows.svcscan', 'windows.netscan'],
              answer: 3,
              explanation:
                'netscan lists sockets with their owning process. A network connection from a program that should never make one, such as notepad.exe, often indicates code injected into it.',
            },
          ],
        },
        {
          slug: 'injected-code-and-rootkits',
          title: 'Injected code and rootkits in memory',
          summary:
            'Find code that does not belong: executable private memory with malfind, unlisted modules, hollowed processes, kernel hooks and hidden drivers, and how to extract what you find for analysis.',
          estimatedMinutes: 240,
          objectives: [
            'Use windows.malfind to find executable private memory, and judge its hits',
            'Detect unlisted DLLs with windows.ldrmodules, and hollowed processes by comparing image paths',
            'Look for kernel-level tampering with windows.ssdt, windows.callbacks, windows.modscan and windows.driverscan',
            'Scan memory with YARA rules and dump suspicious regions and processes for malware analysis',
          ],
          concepts: [
            'Virtual address descriptors (VADs): protection, private vs image-backed memory',
            'malfind: PAGE_EXECUTE_READWRITE private regions, an MZ header or shellcode at the start',
            'ldrmodules: modules missing from the three loader lists',
            'Hollowing: the VAD image differs from the image the process claims',
            'Kernel tampering: the SSDT, callbacks, unlinked drivers',
            'windows.vadyarascan: YARA over process memory',
            'Dumping: dumpfiles, memmap, and --dump options',
          ],
          explanation: `Injection, covered from the attacker's side in the malware course, puts code into memory regions that normal programs do not have. Memory forensics finds those regions.

Windows describes each region of a process's address space with a **VAD** (virtual address descriptor), recording its range, its protection, and whether it is backed by a mapped file (an image such as a DLL) or is **private**, allocated with VirtualAlloc. Legitimate code nearly always lives in image-backed regions. **windows.malfind** reports private regions with **executable and writable** protection (PAGE_EXECUTE_READWRITE), and shows the first bytes as hex and as disassembly. An \`MZ\` header at the start of such a region means a whole PE was loaded without the Windows loader (reflective loading). Meaningful instructions mean shellcode. False positives are common, though: just-in-time compilers in browsers, .NET and some security products legitimately create executable private memory. So judge each hit by the process, the contents and the context, and confirm it by dumping the region.

Other plugins catch other techniques:

- **windows.ldrmodules** compares the DLLs mapped in a process's VADs with the three loader lists in its PEB. A DLL that is mapped but missing from the lists was loaded unusually, or deliberately hidden.
- **Process hollowing** leaves a mismatch: the process claims one image path, but the memory at its image base holds a different executable, or one no longer backed by that file. Compare the VAD's mapped file with the PEB's image path, and dump both.
- **YARA** rules, from your own malware analysis or shared intelligence, can be run across every process with **windows.vadyarascan**. That is the quickest way to answer "is this family running anywhere in this image?"

**Kernel rootkits** call for kernel-level checks:

- **windows.ssdt**: entries in the system call table that point outside the kernel image.
- **windows.callbacks**: registered process-creation and image-load notifications from unknown drivers.
- **windows.modscan** and **windows.driverscan**: drivers found by scanning that the normal module list (**windows.modules**) does not show.

As with processes, the comparison between list-walking and scanning is what reveals hiding.

Finally, **extract** what you find. Dump the suspicious region (malfind's dump option), the whole process memory (windows.memmap with dump), or the mapped files (windows.dumpfiles), hash them, and hand them to malware analysis with the PID, the address and the plugin that found them. Memory forensics locates the code. Reverse engineering explains it.`,
          resources: [
            {
              title: 'Volatility 3 plugin reference',
              url: 'https://volatility3.readthedocs.io/en/latest/volatility3.plugins.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Volatility Foundation',
              note: 'malfind, ldrmodules, vadyarascan, ssdt, callbacks, modscan, driverscan, memmap and dumpfiles.',
              primary: true,
            },
            {
              title: 'MITRE ATT&CK T1055: Process Injection',
              url: 'https://attack.mitre.org/techniques/T1055/',
              type: 'documentation',
              cost: 'free',
              provider: 'MITRE',
              note: 'The detection notes for each sub-technique describe the memory artefacts each injection method leaves.',
            },
          ],
          exercises: [
            {
              slug: 'malfind-your-own',
              title: 'Make malfind fire, and read the result',
              prompt:
                'Write a benign C program that allocates a region with VirtualAlloc and PAGE_EXECUTE_READWRITE, copies its own first 4,096 bytes (its PE headers) into it, prints the address and sleeps. Run it in the lab VM alongside a browser, capture memory, and run windows.malfind. Show that it finds your region (address, protection, the MZ bytes), and classify every other hit as legitimate (with a reason) or suspicious.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'GetModuleHandle(NULL) gives your own image base to copy from. Expect hits in browsers and .NET processes from JIT compilers. Their contents are code without an MZ header, in processes known to use JIT, which distinguishes them from your planted region.',
            },
            {
              slug: 'which-plugin',
              title: 'Which plugin answers it?',
              prompt: 'Name the plugin, or pair of plugins, that best answers each question.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'Is the Cobalt Strike beacon your YARA rule describes running in any process?', answer: 'windows.vadyarascan with that YARA rule.' },
                { prompt: 'Has a rootkit hidden a driver?', answer: 'Compare windows.modules (the list) with windows.modscan or windows.driverscan (scanning).' },
                { prompt: 'Was a DLL loaded into explorer.exe without the Windows loader recording it?', answer: 'windows.ldrmodules: a mapped DLL missing from the PEB\'s loader lists.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does malfind look for, and why does it produce false positives?',
              answerOutline:
                'Private (not file-backed) memory regions that are executable and writable, especially starting with an MZ header or code. JIT compilers (browsers, .NET, Java) and some security tools legitimately create such regions.',
            },
            {
              question: 'How does memory analysis reveal process hollowing?',
              answerOutline: 'The executable at the process\'s image base differs from, or is no longer backed by, the file the process claims to be (the PEB\'s image path). Dump and compare them.',
            },
            {
              question: 'What links memory forensics and malware analysis in practice?',
              answerOutline: 'Memory forensics locates suspicious code (a region, process or driver), dumps it with its context (PID, address, plugin), and hands it to reverse engineering to explain.',
            },
          ],
          quiz: [
            {
              question: 'malfind reports a PAGE_EXECUTE_READWRITE private region in a browser process, starting with ordinary instructions and no MZ header. What is the most reasonable first judgement?',
              options: [
                'Definitely injected malware',
                'Possibly legitimate JIT-compiled code; check the contents and context before concluding',
                'A hidden driver',
                'Evidence that the image is corrupt',
              ],
              answer: 1,
              explanation:
                'Browsers compile JavaScript into executable private memory, so such regions are common. An MZ header, a process that has no reason for JIT, or matches against known shellcode would raise suspicion.',
            },
            {
              question: 'windows.modscan finds a driver that windows.modules does not list. What does that suggest?',
              options: [
                'The driver was unloaded normally',
                'The driver has been unlinked from the module list to hide it',
                'Volatility needs updating',
                'The driver is a user-mode DLL',
              ],
              answer: 1,
              explanation:
                'Scanning finds structures wherever they are. Listing only follows the linked list. A driver present in memory but absent from the list is what a hiding rootkit produces, though an unloaded driver whose structure lingers is the benign explanation to rule out.',
            },
          ],
          relatedLessons: ['malware-analysis-reverse-engineering/packing-obfuscation-and-evasion/persistence-injection-and-rootkits'],
        },
      ],
    },
    {
      slug: 'network-host-and-cloud-evidence',
      title: 'Network, Linux, macOS and Cloud Evidence',
      description:
        'Evidence beyond the Windows endpoint: packet captures, flow and Zeek logs, Linux and macOS artefacts, and the identity and audit logs of cloud and SaaS platforms.',
      lessons: [
        {
          slug: 'packet-capture-forensics',
          title: 'Packet capture forensics',
          summary:
            'Investigate full packet captures: reconstruct sessions, extract transferred files, analyse DNS, and learn what you can still tell from encrypted traffic through SNI, certificates and client fingerprints.',
          estimatedMinutes: 180,
          objectives: [
            'Filter large captures efficiently with Wireshark display filters and tshark',
            'Reconstruct TCP sessions and export transferred files (HTTP, SMB) with their hashes',
            'Analyse DNS for suspicious lookups, including tunnelling',
            'Extract evidence from TLS without decrypting it: SNI, certificates, JA3 and JA4 fingerprints, timing and volume',
          ],
          concepts: [
            'Capture points, ring buffers and the cost of full capture',
            'Display filters vs capture filters; tshark for scripting',
            'Follow TCP stream; Export Objects (HTTP, SMB)',
            'NetworkMiner for files and credentials in captures',
            'DNS analysis; tunnelling (long, unique subdomains)',
            'TLS metadata: SNI, certificate, JA3/JA4 client fingerprints',
            'Decrypting your own lab traffic with SSLKEYLOGFILE',
          ],
          explanation: `A full packet capture is the most complete network evidence there is: every byte that crossed the capture point, with precise timestamps. It is also expensive (a busy link fills terabytes a day), so organisations capture at chokepoints such as the internet edge or in front of key servers, usually in a **ring buffer** that keeps only the last few days. When an incident starts, preserving the relevant part of that buffer is often the first network action.

**Filter, do not scroll.** Wireshark's **display filters** select from what is already captured: \`ip.addr == 10.1.4.22\`, \`dns.qry.name contains "update"\`, \`http.request.method == "POST"\`, \`tcp.flags.syn == 1 and tcp.flags.ack == 0\`. **Capture filters** (BPF syntax) decide what gets recorded in the first place. For large files, use **tshark** from scripts, for example to extract every DNS query name with its time.

**Reconstruct.** *Follow TCP Stream* shows a whole conversation as text. *Export Objects* recovers files carried over HTTP, SMB and other protocols. Hash every exported file and record the stream it came from. **NetworkMiner** does much of this automatically, pulling files, images, credentials sent in the clear and host details from a capture.

**DNS** tells you where systems tried to go, even when the connection was encrypted, failed or was blocked. Look for newly registered or random-looking domains, lookups that match known indicators, and **DNS tunnelling**: data smuggled out as long, unique subdomains of one domain the attacker controls, such as thousands of queries like \`3f9a1c...e2.t.exfil.example\`.

**Encrypted traffic** still leaks a lot. The TLS **SNI** field usually names the server being contacted. The server's **certificate** (in TLS 1.2, or with SNI and DNS in TLS 1.3) names its owner. **JA3** and the newer **JA4** fingerprints hash the details of a client's TLS greeting, which can identify a particular malware family's TLS library. Timing and volume reveal beaconing and bulk transfers. In your lab, you can decrypt your own browser's traffic by setting the **SSLKEYLOGFILE** environment variable and giving the key file to Wireshark, which is a good way to learn what each layer contains. You will rarely have keys for an attacker's traffic, so get used to working with metadata.

Write every finding as stream or frame numbers with times, so another analyst can open the same capture and see exactly what you saw.

\`\`\`interactive
python
{"title": "Spot DNS tunnelling", "caption": "Group query names by their base domain (the last two labels), and flag a base domain when at least min_unique distinct leftmost labels of at least min_len characters were seen under it. Normal browsing has few long, unique labels."}
---
queries = (["www.example.com"] * 10 + ["mail.example.com"] * 5
           + ["a1.cdn.example.net", "a2.cdn.example.net", "a3.cdn.example.net"]
           + ["%040x.t.exfil.example" % (i * 7919) for i in range(40)])

def tunnelling(queries, min_unique=20, min_len=30):
    flagged = []
    # your code here
    return sorted(flagged)

print(tunnelling(queries))
# --- tests ---
assert tunnelling(queries) == ["exfil.example"], "40 unique 40-character labels under exfil.example look like tunnelling"
assert tunnelling(queries, min_unique=50) == [], "with a threshold of 50, 40 labels are not enough"
assert tunnelling(["www.example.com"] * 100) == [], "repeated normal lookups are not tunnelling"
\`\`\``,
          resources: [
            {
              title: 'Wireshark User\'s Guide',
              url: 'https://www.wireshark.org/docs/wsug_html_chunked/',
              type: 'documentation',
              cost: 'free',
              provider: 'Wireshark Foundation',
              note: 'The chapters on display filters, following streams, exporting objects and decrypting TLS with a key log file.',
              primary: true,
            },
            {
              title: 'NetworkMiner',
              url: 'https://www.netresec.com/?page=NetworkMiner',
              type: 'tool',
              cost: 'freemium',
              provider: 'Netresec',
              note: 'The free edition extracts files, images, credentials and host information from captures.',
            },
          ],
          exercises: [
            {
              slug: 'capture-a-download',
              title: 'Capture, reconstruct and decrypt',
              prompt:
                'In the lab, start a capture, then download a file over plain HTTP from a server you control and the same file over HTTPS with SSLKEYLOGFILE set in your browser. In Wireshark, export the HTTP object and show its SHA-256 matches the original. Then, for the HTTPS download, list what you can learn without the key file (SNI, certificate, sizes, timing), and repeat with the key file to recover the file.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Set SSLKEYLOGFILE as a user environment variable before starting the browser. In Wireshark, set the key file under the TLS protocol preferences ("(Pre)-Master-Secret log filename"). File, Export Objects, HTTP lists the recovered objects.',
            },
            {
              slug: 'tshark-questions',
              title: 'Answer with tshark',
              prompt: 'Write a tshark command for each question about capture.pcapng.',
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: 'List every DNS query name, with its time, one per line.',
                  answer: '`tshark -r capture.pcapng -Y "dns.flags.response == 0" -T fields -e frame.time_epoch -e dns.qry.name`',
                },
                {
                  prompt: 'Show every TLS server name (SNI) that clients requested, counted.',
                  answer:
                    '`tshark -r capture.pcapng -Y "tls.handshake.type == 1" -T fields -e tls.handshake.extensions_server_name | sort | uniq -c | sort -rn` (in WSL or Git Bash, for the pipes).',
                },
                {
                  prompt: 'List HTTP POST requests with the host and URI.',
                  answer: '`tshark -r capture.pcapng -Y \'http.request.method == "POST"\' -T fields -e ip.src -e http.host -e http.request.uri` (in WSL or Git Bash; in PowerShell, swap the quote styles).',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What can you learn about a TLS connection without decrypting it?',
              answerOutline:
                'The SNI (server name), the certificate (in TLS 1.2), the client\'s JA3 or JA4 fingerprint, the IPs and ports, timing, and the volume in each direction, which together reveal destinations, client software, beaconing and bulk transfers.',
            },
            {
              question: 'How does DNS tunnelling look in a capture?',
              answerOutline: 'Many queries, often TXT or NULL records, with long, random-looking, unique subdomains under one domain, with steady timing and unusual volume to one name server.',
            },
            {
              question: 'Why record frame or stream numbers in your findings?',
              answerOutline: 'So that anyone with the same capture can go straight to the evidence and verify it, which is reproducibility applied to network data.',
            },
          ],
          quiz: [
            {
              question: 'Traffic to a server is TLS 1.3, and you have no keys. Which field most often still names the site being contacted?',
              options: ['The HTTP Host header', 'The TLS Server Name Indication (SNI) in the client hello', 'The URL path', 'The cookie'],
              answer: 1,
              explanation:
                'In TLS 1.3 the certificate is encrypted, but the SNI in the client hello is normally sent in the clear. The HTTP headers, path and cookies are all inside the encryption. Encrypted Client Hello hides SNI too, where it is deployed.',
            },
            {
              question: 'Which pattern most suggests DNS tunnelling?',
              options: [
                'Thousands of queries for long, unique subdomains under a single domain',
                'Repeated lookups of www.example.com',
                'A failed lookup of a mistyped domain',
                'An AAAA query following an A query for the same name',
              ],
              answer: 0,
              explanation: 'Tunnelling encodes data in the query names themselves, so each query is new and long. Repeated or paired lookups of ordinary names are normal resolver behaviour.',
            },
          ],
        },
        {
          slug: 'flow-and-log-evidence',
          title: 'Flow records and network logs',
          summary:
            'Investigate at scale with metadata: NetFlow and IPFIX, Zeek\'s connection, DNS, HTTP and TLS logs, and proxy, firewall and DNS-resolver logs, to find exfiltration, lateral movement and beaconing.',
          estimatedMinutes: 180,
          objectives: [
            'Read NetFlow/IPFIX and Zeek conn.log records, and know what each field means',
            'Find large outbound transfers by aggregating bytes sent to external hosts',
            'Find lateral movement in east-west traffic over SMB, RDP, WinRM and SSH',
            'Use proxy, firewall and DNS-resolver logs to cover periods with no packet capture',
          ],
          concepts: [
            'Flow records: the 5-tuple, bytes, packets, start and end times',
            'Zeek: conn.log (uid, orig_bytes, resp_bytes, conn_state), dns.log, http.log, ssl.log, files.log',
            'Direction: orig and resp, inbound and outbound',
            'East-west traffic: 445 (SMB), 3389 (RDP), 5985 and 5986 (WinRM), 22 (SSH)',
            'Exfiltration by volume and by destination',
            'Proxy, firewall and DNS resolver logs',
            'Beacon analysis at scale (RITA)',
          ],
          explanation: `Full packet capture is rare and short-lived. **Flow records** and **network logs** are common and kept for months, so they are what most network investigations actually rely on.

A **flow record** (NetFlow, IPFIX, cloud VPC flow logs) summarises one conversation: source and destination IP and port, the protocol (together, the *5-tuple*), start and end times, and the bytes and packets in each direction. There is no content, but the record is enough to see who talked to whom, when, for how long and how much.

**Zeek** goes further. It watches traffic and writes structured logs, with every connection given a **uid** that links its entries across logs:

- **conn.log**: every connection, with duration, \`orig_bytes\` and \`resp_bytes\`, and a \`conn_state\` showing how it ended.
- **dns.log**: every query and answer.
- **http.log**: methods, hosts, URIs, user agents.
- **ssl.log**: SNI, certificate subjects, JA3/JA4.
- **files.log**: files seen in transfers, with hashes.

Many organisations run Zeek specifically so that, when an incident happens, months of this metadata exist.

Three questions come up in nearly every case.

**Exfiltration.** Sum the bytes sent from each internal host to each external destination over the period, and sort. A workstation that sent 2.5 GB to a cloud storage address it has never used before stands out at once. Remember the direction: in Zeek, \`orig_bytes\` is what the side that opened the connection sent.

**Lateral movement.** Look at traffic *between internal hosts* on administrative protocols: SMB (445), RDP (3389), WinRM (5985 and 5986), SSH (22). A workstation that suddenly connects to dozens of others over SMB, or to a server it never talks to over RDP, marks the path of an intruder. Correlate each connection with the type 3 and type 10 logons on the destination's event logs.

**Command and control.** Periodic connections with small, regular sizes to one external host are beaconing. **RITA** scores beaconing and long connections across large Zeek datasets.

Where there is no capture, use the other logs. **Proxy logs** record URLs and user agents for web traffic. **Firewall logs** record allowed and denied connections. **DNS resolver logs** record every lookup by every client, which is often the best record of what a machine tried to reach. Each covers a different slice, and each has its own retention, so request them early.

\`\`\`interactive
python
{"title": "Find the biggest outbound transfers", "caption": "Sum orig_bytes for each (src, dst) pair where dst is external, and return the top n as (src, dst, total), largest first. Treat only 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 as internal: Python's is_private also counts documentation ranges like 203.0.113.0/24 as private."}
---
import ipaddress

conn = [
    {"src": "10.0.0.5", "dst": "203.0.113.50", "dport": 443, "orig_bytes": 1_000_000_000},
    {"src": "10.0.0.5", "dst": "203.0.113.50", "dport": 443, "orig_bytes": 900_000_000},
    {"src": "10.0.0.5", "dst": "203.0.113.50", "dport": 443, "orig_bytes": 600_000_000},
    {"src": "10.0.0.7", "dst": "198.51.100.20", "dport": 443, "orig_bytes": 40_000_000},
    {"src": "10.0.0.7", "dst": "198.51.100.20", "dport": 443, "orig_bytes": 10_000_000},
    {"src": "10.0.0.5", "dst": "10.0.0.9", "dport": 445, "orig_bytes": 5_000_000_000},
    {"src": "10.0.0.8", "dst": "192.0.2.10", "dport": 80, "orig_bytes": 1_000_000},
]

INTERNAL = [ipaddress.ip_network(n) for n in ("10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16")]

def top_outbound(conn, n=3):
    totals = {}
    # your code here
    return []

print(top_outbound(conn))
# --- tests ---
assert top_outbound(conn) == [("10.0.0.5", "203.0.113.50", 2_500_000_000), ("10.0.0.7", "198.51.100.20", 50_000_000), ("10.0.0.8", "192.0.2.10", 1_000_000)], "sums by pair, largest first, internal traffic excluded"
assert top_outbound(conn, n=1) == [("10.0.0.5", "203.0.113.50", 2_500_000_000)], "n limits the list"
assert all(dst != "10.0.0.9" for _, dst, _ in top_outbound(conn, n=10)), "the internal 5 GB SMB transfer is not outbound"
\`\`\``,
          resources: [
            {
              title: 'Zeek documentation',
              url: 'https://docs.zeek.org/',
              type: 'documentation',
              cost: 'free',
              provider: 'The Zeek Project',
              note: 'The log file reference describes every field of conn.log, dns.log, http.log, ssl.log and files.log.',
              primary: true,
            },
            {
              title: 'RITA: Real Intelligence Threat Analytics',
              url: 'https://github.com/activecm/rita',
              type: 'tool',
              cost: 'free',
              provider: 'Active Countermeasures',
              note: 'Scores beaconing, long connections and DNS tunnelling across Zeek logs.',
            },
          ],
          exercises: [
            {
              slug: 'zeek-your-lab',
              title: 'Run Zeek over your lab traffic',
              prompt:
                'Capture an hour of lab traffic that includes: normal browsing, a 500 MB upload from one VM to a server you run, an SMB file copy and an RDP session between two VMs, and a script that connects to a server every 30 seconds. Run Zeek over the capture (in WSL or Docker). Using only the Zeek logs, find each activity and give the log lines (with uids) that prove it.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Run `zeek -r capture.pcap` in an empty directory to get the logs. The upload shows as one conn.log entry with a large orig_bytes. SMB and RDP appear by service and port. The 30-second script shows as a series of short connections to one destination at regular intervals.',
            },
            {
              slug: 'which-log',
              title: 'Which log answers it?',
              prompt: 'Name the best source for each question, assuming no packet capture.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'Which internal machines looked up the phishing domain last month?', answer: 'The DNS resolver logs (or Zeek dns.log), which record each client\'s lookups.' },
                { prompt: 'How many bytes did the file server send to an external IP over the weekend?', answer: 'Flow records or Zeek conn.log, summing bytes for that source and destination.' },
                { prompt: 'What URL did a user\'s browser fetch the malicious document from?', answer: 'The web proxy logs, which record full URLs (and, for TLS, the host if the proxy decrypts or sees the CONNECT).' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does a flow record contain, and what does it lack?',
              answerOutline: 'The 5-tuple, start and end times, and bytes and packets in each direction. It lacks content: no payloads, URLs or file names.',
            },
            {
              question: 'How do you find exfiltration in conn.log?',
              answerOutline:
                'Sum orig_bytes (bytes sent by the side that opened the connection) per internal source and external destination over the period, then look at the largest, especially to new destinations.',
            },
            {
              question: 'Which ports point to lateral movement in east-west traffic?',
              answerOutline: 'SMB 445, RDP 3389, WinRM 5985 and 5986, and SSH 22, between internal hosts, especially new pairs or one host fanning out to many.',
            },
          ],
          quiz: [
            {
              question: 'In a Zeek conn.log record for a connection that a workstation opened to a cloud server, which field gives the bytes the workstation uploaded?',
              options: ['resp_bytes', 'duration', 'orig_bytes', 'missed_bytes'],
              answer: 2,
              explanation: 'orig is the side that opened the connection, here the workstation, so orig_bytes is what it sent. resp_bytes is what the server sent back.',
            },
            {
              question: 'A workstation that normally talks only to the file server suddenly makes SMB connections to 60 other workstations in ten minutes. What does this most suggest?',
              options: ['A Windows update', 'Lateral movement or worm-like scanning from that workstation', 'Normal printing', 'DNS tunnelling'],
              answer: 1,
              explanation: 'Workstations rarely talk to each other over SMB. Fanning out to many peers is how attackers and worms move laterally. Check logons on the targets for type 3 logons from it.',
            },
          ],
        },
        {
          slug: 'linux-and-macos-artefacts',
          title: 'Linux and macOS artefacts',
          summary:
            'The equivalents of Windows artefacts on Linux servers and Macs: authentication and system logs, login records, shell history, persistence locations, live /proc triage, and macOS unified logs, FSEvents and the quarantine database.',
          estimatedMinutes: 210,
          objectives: [
            'Reconstruct logons from auth.log or secure, the systemd journal, and wtmp, btmp and lastlog',
            'Use shell history and its limits, and find signs of history tampering',
            'Triage a live Linux system through /proc, including processes running from deleted binaries',
            'Use macOS unified logs, FSEvents, the quarantine database and launch agents as evidence',
            'Collect these artefacts with UAC (Linux and Unix) or Aftermath (macOS)',
          ],
          concepts: [
            'auth.log (Debian, Ubuntu) and secure (RHEL); sshd accepted and failed lines',
            'systemd journal (journalctl); volatile vs persistent storage',
            'wtmp, btmp, utmp, lastlog: last, lastb, lastlog',
            'Shell history: written on exit, no timestamps by default, easily disabled',
            '/proc: exe (including "(deleted)"), cmdline, environ, maps',
            'macOS: unified logging, FSEvents, QuarantineEventsV2, LaunchAgents and LaunchDaemons',
            'Collection tools: UAC, Aftermath',
          ],
          explanation: `Servers in incidents are often Linux, and many users are on Macs. The investigative questions are the same as on Windows (who logged on, what ran, what persisted, what changed); only the artefacts differ.

**Linux logons.** sshd writes to \`/var/log/auth.log\` on Debian and Ubuntu, or \`/var/log/secure\` on Red Hat-based systems: "Accepted publickey" or "Accepted password" lines, with user and source IP, and "Failed password" for attempts. On systemd systems the same messages, and most others, are in the **journal**. Read it with \`journalctl\`, for example \`journalctl -u ssh --since ...\`. Check whether it is *persistent* (\`/var/log/journal\`) or *volatile* (\`/run/log/journal\`, lost at reboot). Binary login records add history: **wtmp** (logins and logouts, read with \`last\`), **btmp** (failed logins, \`lastb\`) and **lastlog** (each user's last login).

**Shell history** (\`~/.bash_history\`, \`~/.zsh_history\`) shows commands typed, which is often the clearest evidence of what an intruder did. But it has limits. Bash writes history when the shell *exits*, and without HISTTIMEFORMAT it records no timestamps. It is trivially disabled (\`unset HISTFILE\`) or deleted, so a missing or suspiciously short history is itself a finding.

Check **persistence** in the places from the malware course: crontabs, systemd units, shell start-up files, \`/etc/ld.so.preload\` and \`~/.ssh/authorized_keys\`. Check account changes in \`/etc/passwd\`, \`/etc/shadow\` and \`/etc/sudoers\`, package installs in \`/var/log/dpkg.log\` or the yum and dnf history, and web server logs on any exposed service. If **auditd** was configured, its execve records are the Linux equivalent of process-creation events.

**Live triage** on Linux uses \`/proc\`. Each process has a directory there:

- \`exe\` links to its binary, and shows \`(deleted)\` if the file was removed after starting, a classic sign of malware. You can still copy the binary from \`/proc/<pid>/exe\`.
- \`cmdline\` and \`environ\` give its arguments and environment.
- \`maps\` lists its memory regions.

Collect these before anything else, along with \`ss -tanp\` output. **UAC** (Unix-like Artifacts Collector) automates collection across Linux, BSD and other Unix systems.

**macOS** has its own sources:

- **Unified logging** (\`log show\` and \`log collect\`, which produces a .logarchive) holds system and application events.
- **FSEvents** records file-system changes over long periods.
- The **quarantine database** (\`QuarantineEventsV2\`) records downloaded files with their source URL and the application that downloaded them, much like the Mark of the Web.
- **LaunchAgents** and **LaunchDaemons** property lists are the main persistence locations.
- **TCC.db** records which applications were granted privacy permissions, such as screen recording or full disk access.
- Zsh history is the default shell history since macOS Catalina.

Full-disk images of modern Macs are rarely possible because of hardware encryption, so collection is usually logical, with a tool such as **Aftermath**, on an unlocked machine.`,
          resources: [
            {
              title: 'UAC: Unix-like Artifacts Collector',
              url: 'https://github.com/tclahr/uac',
              type: 'tool',
              cost: 'free',
              provider: 'Thiago Canozzo Lahr',
              note: 'A collection script for Linux, macOS, BSD and other Unix systems. Read the artifact list to see what it gathers.',
              primary: true,
            },
            {
              title: 'journalctl(1)',
              url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html',
              type: 'documentation',
              cost: 'free',
              provider: 'man7.org',
              note: 'Filtering by unit, time and boot, reading journals from another system with --directory, and output formats.',
            },
            {
              title: 'Aftermath: macOS incident response collection',
              url: 'https://github.com/jamf/aftermath',
              type: 'tool',
              cost: 'free',
              provider: 'Jamf',
              note: 'Collects and analyses macOS artefacts, including unified logs, FSEvents, persistence items and the quarantine database.',
            },
          ],
          exercises: [
            {
              slug: 'ssh-intrusion-lab',
              title: 'Investigate an SSH intrusion on your own server',
              prompt:
                'On a Linux lab VM, simulate an intrusion: 30 failed SSH password attempts from a second VM, then a successful login as a test user, `sudo` to root, creation of a new user, a cron job that runs `curl http://<your second VM>/x.sh` every 10 minutes (serving a harmless script), and `unset HISTFILE` before some commands. Collect with UAC and reconstruct the timeline from auth.log or the journal, wtmp and btmp, cron, /etc/passwd and the shell history. State which commands you could not recover, and why.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Failed attempts appear in btmp (lastb) and auth.log. The successful login appears in wtmp (last) and as an Accepted line. sudo commands are logged with the command line. Commands typed after unset HISTFILE are missing from history, but sudo logs and process accounting (if enabled) may still show them.',
            },
            {
              slug: 'deleted-binary',
              title: 'A process running from a deleted file',
              prompt:
                'On a Linux VM, copy /bin/sleep to /tmp/kworker, run `/tmp/kworker 3600 &`, and delete /tmp/kworker. What does `ls -l /proc/<pid>/exe` show? How do you recover the binary, and how do you prove the recovered file is the one that ran?',
              kind: 'problem',
              difficulty: 2,
              answer:
                'The link points to `/tmp/kworker (deleted)`. Copy it with `cp /proc/<pid>/exe recovered.bin`, which reads the still-open inode, then hash it: it matches /bin/sleep\'s hash. Record the PID, command line (/proc/<pid>/cmdline), start time and the copy command in your notes.',
            },
          ],
          selfAssessment: [
            {
              question: 'Where do you look for SSH logons on Debian and on RHEL, and with which commands do you read the binary login records?',
              answerOutline: '/var/log/auth.log on Debian and Ubuntu, /var/log/secure on RHEL, or journalctl on systemd. last reads wtmp, lastb reads btmp, and lastlog shows each user\'s last login.',
            },
            {
              question: 'Why is shell history weak evidence on its own?',
              answerOutline: 'It is written on shell exit, has no timestamps by default, and is easily disabled or deleted, so absence proves little and content needs corroboration.',
            },
            {
              question: 'What is the macOS equivalent of the Mark of the Web?',
              answerOutline: 'The quarantine extended attribute on the file, recorded in the QuarantineEventsV2 database with the source URL and the downloading application.',
            },
          ],
          quiz: [
            {
              question: 'On a Linux server, `ls -l /proc/2731/exe` shows `/var/tmp/.x (deleted)`. What does this tell you?',
              options: [
                'The process has exited',
                'The binary was deleted after the process started; it is still running and can be copied from /proc',
                'The file system is corrupt',
                'The process is a kernel thread',
              ],
              answer: 1,
              explanation:
                'Linux keeps a deleted file\'s inode while a process holds it open, so /proc/<pid>/exe still reads the binary. Deleting a running binary, especially from a hidden file in /var/tmp, is typical of malware.',
            },
            {
              question: 'A Linux server rebooted after the incident, and `journalctl` shows nothing before the reboot. What is the most likely reason?',
              options: [
                'The attacker cleared every log',
                'The journal was stored in volatile memory (/run/log/journal) and was lost at reboot',
                'journalctl only shows the current day',
                'The server uses UTC',
              ],
              answer: 1,
              explanation:
                'Without a persistent /var/log/journal directory, systemd keeps the journal in /run, which is cleared at boot. Check /var/log for rsyslog files, which may still hold the same messages.',
            },
          ],
        },
        {
          slug: 'cloud-and-saas-evidence',
          title: 'Cloud and SaaS evidence',
          summary:
            'Investigate where there is no disk to image: identity-provider sign-in and audit logs, the Microsoft 365 unified audit log, AWS CloudTrail and Google Cloud audit logs, their retention gaps, and how to preserve them.',
          estimatedMinutes: 210,
          objectives: [
            'Read identity-provider sign-in logs for location, client, multi-factor and conditional-access results',
            'Investigate business email compromise with the Microsoft 365 unified audit log (inbox rules, mail access, file downloads)',
            'Trace actions in AWS with CloudTrail, and know which events are not logged by default',
            'Know the default retention of each source and preserve logs before they expire',
            'Acquire cloud evidence soundly: API exports, hashes, disk snapshots and documentation',
          ],
          concepts: [
            'Identity as the perimeter: sign-in logs and directory audit logs',
            'Consent phishing: malicious OAuth application grants',
            'Microsoft 365 unified audit log: New-InboxRule, MailItemsAccessed, FileDownloaded',
            'AWS CloudTrail: management events (90-day event history) vs data events (off by default)',
            'Google Cloud audit logs: Admin Activity (always on) vs Data Access (off by default)',
            'High-risk actions: CreateAccessKey, AttachUserPolicy, StopLogging, GetSecretValue',
            'Acquisition by API, hashing exports, disk snapshots',
          ],
          explanation: `More and more incidents happen where there is no disk to image: a mailbox in Microsoft 365, files in a SaaS tool, keys and buckets in a cloud account. Evidence there is the provider's **logs**, and the investigation depends on knowing what each platform records, for how long, and what it does not record unless you turned it on beforehand.

**Identity is the new perimeter.** Most cloud intrusions start with a stolen password, a stolen session token or a malicious OAuth consent. The identity provider's **sign-in logs** (Microsoft Entra ID, Okta, Google) record each sign-in with the user, the application, the IP and its location, the client and device, the multi-factor result and the conditional-access decision. A sign-in from a new country with a successful MFA check right after a phishing email often marks the start of the intrusion. **Directory audit logs** record changes: new MFA methods registered, role assignments, and **application consent grants**, where a user is tricked into granting a malicious app access to their mail or files without the attacker ever needing the password.

**Microsoft 365** gathers activity from Exchange, SharePoint, OneDrive, Teams and Entra into the **unified audit log**, searched in Purview or through PowerShell. In **business email compromise** look for:

- **New-InboxRule** and Set-InboxRule: rules that forward or delete mail, often hiding replies from finance.
- **MailItemsAccessed**: messages read through which client and session.
- **FileDownloaded** and **FileAccessed**: activity in SharePoint and OneDrive.

**AWS CloudTrail** records API calls with \`eventTime\`, \`eventName\`, \`userIdentity\` (the ARN and access key), \`sourceIPAddress\`, the user agent and any error code. **Management events** are kept for 90 days in Event history by default. Longer retention needs a *trail* writing to S3. **Data events**, such as S3 object reads, are **not** logged unless enabled. Attacker actions to look for include \`CreateAccessKey\` and \`AttachUserPolicy\` (persistence and privilege), \`GetSecretValue\` and bulk \`GetObject\` (theft), and \`StopLogging\` or \`DeleteTrail\` (covering tracks). **Google Cloud** works the same way: Admin Activity audit logs are always on, Data Access logs are off by default.

**Retention is the enemy.** Every source has a default retention period, and some detail depends on licence tier, so **preserve first**. Export the relevant logs through the API as raw JSON, record the query and the time, hash the export, and store it with your other evidence. For cloud virtual machines, take **disk snapshots** (and memory, if the platform allows) before anyone "fixes" the instance, and copy them to a separate forensic account the attacker cannot reach.

\`\`\`interactive
python
{"title": "Triage CloudTrail events", "caption": "Return (eventTime, eventName, sourceIPAddress) for every event that is either a high-risk action or comes from an IP outside known_ips, sorted by time. Look at what the attacker did after creating a key."}
---
events = [
    {"eventTime": "2026-03-14T09:02:11Z", "eventName": "ConsoleLogin", "sourceIPAddress": "198.51.100.7"},
    {"eventTime": "2026-03-14T09:05:40Z", "eventName": "ListBuckets", "sourceIPAddress": "198.51.100.7"},
    {"eventTime": "2026-03-14T22:41:03Z", "eventName": "ConsoleLogin", "sourceIPAddress": "203.0.113.66"},
    {"eventTime": "2026-03-14T22:43:19Z", "eventName": "CreateAccessKey", "sourceIPAddress": "203.0.113.66"},
    {"eventTime": "2026-03-14T22:47:52Z", "eventName": "GetSecretValue", "sourceIPAddress": "203.0.113.66"},
    {"eventTime": "2026-03-14T22:50:05Z", "eventName": "StopLogging", "sourceIPAddress": "203.0.113.66"},
]
known_ips = {"198.51.100.7"}
HIGH_RISK = {"CreateAccessKey", "AttachUserPolicy", "GetSecretValue", "StopLogging", "DeleteTrail"}

def triage(events, known_ips):
    out = []
    # your code here
    return out

for row in triage(events, known_ips):
    print(row)
# --- tests ---
r = triage(events, known_ips)
assert len(r) == 4, "the four events from the unknown IP, all after 22:41"
assert r[0] == ("2026-03-14T22:41:03Z", "ConsoleLogin", "203.0.113.66"), "the first suspicious event is the login from the unknown IP"
assert r[-1][1] == "StopLogging", "the attacker stopped logging last"
assert all(ip != "198.51.100.7" for _, _, ip in r), "the user's own morning activity is not flagged"
\`\`\``,
          resources: [
            {
              title: 'AWS CloudTrail User Guide',
              url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html',
              type: 'documentation',
              cost: 'free',
              provider: 'Amazon Web Services',
              note: 'The record contents page lists every field. Read the pages on event history (90 days) and on data events.',
              primary: true,
            },
            {
              title: 'Microsoft Purview: search the audit log',
              url: 'https://learn.microsoft.com/en-us/purview/audit-search',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'How to search and export the unified audit log, and the pages listing audited activities in Exchange, SharePoint and Entra.',
            },
            {
              title: 'Sign-in logs in Microsoft Entra ID',
              url: 'https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins',
              type: 'documentation',
              cost: 'free',
              provider: 'Microsoft',
              note: 'The fields of interactive and non-interactive sign-ins, including location, client, MFA and conditional-access results.',
            },
          ],
          exercises: [
            {
              slug: 'bec-reconstruction',
              title: 'Reconstruct a business email compromise',
              prompt: `A finance clerk's mailbox sent three payment-change emails to suppliers. The logs show, in order:

1. Entra ID sign-in for the clerk from an IP in another country, MFA satisfied by a push the clerk approved.
2. New-InboxRule: messages containing "invoice" or "payment" are moved to RSS Subscriptions and marked read.
3. MailItemsAccessed: 300 items in 20 minutes, from the same IP.
4. Send: three messages to suppliers.

Explain what happened, which artefacts prove each step, what else you would check, and what you would preserve first.`,
              kind: 'problem',
              difficulty: 2,
              answer:
                'The attacker had the clerk\'s password and won an MFA-fatigue push (or a phishing-proxy session), signed in, created a rule to hide replies about payments, read the mailbox to learn the context, and sent fraudulent change requests. Check other sign-ins from that IP and other users, new MFA methods or app consents, mail forwarding settings and OAuth grants, and other inbox rules. Preserve first: export the unified audit log and sign-in logs for the period (they have limited retention), the mailbox rules and the sent items, with hashes.',
            },
            {
              slug: 'retention-plan',
              title: 'Write a cloud-evidence readiness plan',
              prompt:
                'For an organisation using Microsoft 365, Entra ID and one AWS account, write a one-page plan listing each log source, its default retention, what is not logged by default, and what the organisation should enable or export now so that an investigation six months from today would have the evidence it needs.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Cover the Entra sign-in and audit logs (retention depends on licence; export to a SIEM or storage account), the Microsoft 365 unified audit log (check that it is on and its retention for your licence), mailbox auditing, a CloudTrail trail to S3 in a separate account with log file validation, S3 data events for sensitive buckets, and VPC flow logs.',
            },
          ],
          selfAssessment: [
            {
              question: 'What are the warning signs of business email compromise in Microsoft 365 logs?',
              answerOutline: 'Sign-ins from unusual locations or clients, new or changed inbox rules that move, delete or forward mail, bulk MailItemsAccessed, new MFA methods or app consents, and unusual sent mail.',
            },
            {
              question: 'Which AWS activity is not in CloudTrail by default?',
              answerOutline: 'Data events, such as S3 object-level reads and writes and Lambda invocations. Only management events are recorded by default, and only for 90 days in Event history without a trail.',
            },
            {
              question: 'Why preserve cloud logs before analysing them?',
              answerOutline: 'Retention is limited, and sometimes short, so evidence expires during the investigation. An attacker with access may also delete or stop logs. Export to storage you control, with hashes.',
            },
          ],
          quiz: [
            {
              question: 'An attacker used stolen AWS keys to download objects from an S3 bucket. CloudTrail shows nothing about the downloads. What is the most likely reason?',
              options: [
                'CloudTrail never records S3 activity',
                'S3 data events (object-level operations) were not enabled; only management events are logged by default',
                'The attacker used a VPN',
                'CloudTrail keeps only 24 hours of history',
              ],
              answer: 1,
              explanation:
                'Bucket-level management actions are logged, but GetObject is a data event and must be enabled on a trail. This is one of the most common gaps found in cloud investigations. Default Event history keeps 90 days, not 24 hours.',
            },
            {
              question: 'Which Microsoft 365 audit operation is the most characteristic sign of business email compromise?',
              options: ['Creating an inbox rule that hides or forwards messages about payments', 'Opening a Teams meeting', 'Uploading a profile photo', 'Changing the language setting'],
              answer: 0,
              explanation:
                'Rules that move, delete or forward replies let the attacker keep the fraud hidden from the real user. They appear as New-InboxRule or Set-InboxRule in the unified audit log.',
            },
          ],
        },
      ],
    },
    {
      slug: 'incident-response-operations',
      title: 'Incident Response in Practice',
      description:
        'Running a real investigation: readiness and the first hours, scoping across a whole fleet, containment and recovery decisions, proactive threat hunting, and forensic reports that hold up.',
      lessons: [
        {
          slug: 'readiness-and-the-first-hours',
          title: 'Readiness and the first hours',
          summary:
            'What has to exist before an incident (contacts, authority, logs, tools, playbooks), how to run the first hours without destroying evidence or alerting the attacker, and the legal notification clocks that start ticking.',
          estimatedMinutes: 180,
          objectives: [
            'List the preparations that decide how an incident goes: roles, authority, out-of-band communication, retained logs and pre-deployed tools',
            'Run the first hours: confirm, preserve, scope roughly, and avoid tipping off the attacker',
            'Classify an incident\'s severity and decide whom to involve, including legal counsel',
            'Work out notification deadlines under GDPR, NIS2, the SEC\'s rules and HIPAA',
          ],
          concepts: [
            'Readiness: roles, authority, contacts, retainers, playbooks',
            'Evidence readiness: log sources, retention, pre-deployed agents',
            'Out-of-band communication when email or chat may be compromised',
            'Legal privilege and the role of counsel',
            'Severity classification and escalation',
            'Notification clocks: GDPR 72 h, NIS2 24 h and 72 h, SEC 4 business days, HIPAA 60 days',
            'NIST SP 800-61 Rev. 3 and the CSF 2.0 functions',
          ],
          explanation: `The outcome of an incident is largely decided before it starts. Cybersecurity introduced the response lifecycle. This lesson is about what makes it work in practice.

**Readiness** means having, in advance:

- named **roles**: an incident lead, technical leads, a communications owner, and legal and executive contacts;
- written **authority** for responders to isolate machines and disable accounts without convening a meeting;
- an **out-of-band channel** (phones, a separate chat tenant), because an attacker in your email can read your response plan;
- a retainer with an outside response firm, if you will need one;
- **playbooks** for common cases: ransomware, business email compromise, a compromised cloud account.

Above all, it means **evidence readiness**. The logs you need must already be collected and kept long enough: endpoint telemetry, the Security log forwarded off the host, DNS, proxy and VPN logs, and cloud audit logs with the right features enabled. Tools such as Velociraptor or EDR should already be on the endpoints. Most investigations that fail do so because the evidence was never recorded.

**The first hours** follow a pattern. Confirm the incident is real. Preserve what is volatile or short-lived: memory on key machines, logs near their retention limit, a cloud account's audit trail. Do a quick, rough **scoping** of which accounts, hosts and data are involved. Avoid the reflexes that destroy evidence or warn the attacker:

- wiping or re-imaging machines before collection;
- shutting everything down before memory is captured;
- emailing about the incident on a compromised mail system;
- resetting one password while the attacker still holds five other footholds.

**Severity** decides who is involved and how fast. Bring in **legal counsel** early. Counsel coordinates notifications and regulators, and in some jurisdictions involving them can bring investigation work under legal privilege.

Regulators set **notification clocks**, and you need to know them before you need them:

- **GDPR** (Article 33): notify the supervisory authority within **72 hours** of becoming aware of a personal-data breach, where feasible.
- **NIS2**, for essential and important entities in the EU: an early warning within **24 hours** and a fuller notification within **72 hours**.
- The US **SEC** requires listed companies to disclose a material cybersecurity incident on Form 8-K within **four business days** of determining that it is material.
- **HIPAA** requires notifying affected individuals without unreasonable delay, and within **60 days** of discovering a breach.

These apply to legal entities in specific circumstances, so counsel makes the calls. Responders must give them accurate facts and timestamps fast.

NIST SP 800-61 Rev. 3 (2025) reorganises incident-response guidance around the NIST Cybersecurity Framework 2.0 functions, emphasising that preparation and improvement are continuous, not phases you visit once.

\`\`\`interactive
python
{"title": "Notification deadlines", "caption": "Compute the GDPR deadline (72 hours after awareness) and the SEC Form 8-K deadline (the fourth business day after the materiality determination, counting Monday to Friday only and ignoring holidays). Try a determination made on a Friday."}
---
import datetime as dt

def gdpr_deadline(aware: dt.datetime) -> dt.datetime:
    return aware  # your code here

def sec_deadline(determined: dt.date) -> dt.date:
    return determined  # your code here

aware = dt.datetime(2026, 3, 12, 16, 0, tzinfo=dt.timezone.utc)
print("GDPR:", gdpr_deadline(aware).isoformat())
print("SEC:", sec_deadline(dt.date(2026, 3, 12)))
# --- tests ---
assert gdpr_deadline(aware).isoformat() == "2026-03-15T16:00:00+00:00", "72 hours after Thursday 16:00 is Sunday 16:00"
assert sec_deadline(dt.date(2026, 3, 12)) == dt.date(2026, 3, 18), "four business days after Thursday 12 March is Wednesday 18 March"
assert sec_deadline(dt.date(2026, 3, 13)) == dt.date(2026, 3, 19), "from Friday 13 March, the weekend does not count"
\`\`\``,
          resources: [
            {
              title: 'NIST SP 800-61 Rev. 3: Incident Response Recommendations and Considerations for Cybersecurity Risk Management',
              url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The 2025 revision, aligned with CSF 2.0. Read the sections on preparation and on the roles involved.',
              primary: true,
            },
            {
              title: 'GDPR Article 33: Notification of a personal data breach to the supervisory authority',
              url: 'https://gdpr-info.eu/art-33-gdpr/',
              type: 'documentation',
              cost: 'free',
              provider: 'gdpr-info.eu',
              note: 'The 72-hour rule and what a notification must contain.',
            },
            {
              title: 'CISA incident and vulnerability response playbooks',
              url: 'https://www.cisa.gov/resources-tools/resources/federal-government-cybersecurity-incident-and-vulnerability-response-playbooks',
              type: 'documentation',
              cost: 'free',
              provider: 'CISA',
              note: 'A complete, public example of an incident-response playbook with checklists for each phase.',
            },
          ],
          exercises: [
            {
              slug: 'first-hour-plan',
              title: 'Plan the first hour',
              prompt:
                'At 07:40 on a Monday, the help desk reports that three finance users see a ransom note and their shared drive files have a new extension. You lead the response. Write the actions for the first hour in order, with who does each and why, and list three things you will deliberately not do yet.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Typical order: confirm and declare the incident; open an out-of-band bridge; isolate the affected hosts at the network (with EDR) rather than powering them off; capture memory on at least one; protect backups (isolate them, check their integrity); find the encrypting process and account on the file server; preserve logs near their retention limit; inform counsel and leadership. Not yet: re-imaging, paying or contacting the attacker, and broad password resets before scoping.',
            },
            {
              slug: 'readiness-gaps',
              title: 'Find the readiness gaps',
              prompt: 'Each of these was discovered during a real-world style investigation. Say what readiness measure would have prevented the problem.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'The domain controllers\' Security logs covered only the last 9 hours.',
                  answer: 'Forward Security logs to a SIEM or collector with months of retention, and enlarge the local logs.',
                },
                {
                  prompt: 'The response team coordinated by email, and later found the attacker had been reading the incident lead\'s mailbox.',
                  answer: 'Plan an out-of-band communication channel (separate tenant or phone bridge) in advance, and use it whenever the corporate mail system is in scope.',
                },
                {
                  prompt: 'Responders spent two days getting approval to install a collection agent on the servers.',
                  answer: 'Pre-deploy the agent (EDR or Velociraptor) and give responders written authority in the incident policy to collect and isolate.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does evidence readiness mean?',
              answerOutline:
                'The logs and telemetry an investigation will need are collected, centralised and retained long enough before any incident, and collection tools are already deployed with the authority to use them.',
            },
            {
              question: 'Name three first-hour mistakes that destroy evidence or alert the attacker.',
              answerOutline:
                'Re-imaging or powering off before capturing memory; discussing the response on compromised email or chat; resetting a single password or blocking one IP before scoping, which warns the attacker while leaving other footholds.',
            },
            {
              question: 'State the GDPR and SEC notification deadlines.',
              answerOutline: 'GDPR: notify the supervisory authority within 72 hours of becoming aware, where feasible. SEC: Form 8-K within four business days of determining that a cybersecurity incident is material.',
            },
          ],
          quiz: [
            {
              question: 'Why should incident communications move to an out-of-band channel early?',
              options: [
                'It is faster than email',
                'Regulators require it',
                'The attacker may have access to the organisation\'s email or chat and could read the response plan',
                'Out-of-band channels are encrypted and email is not',
              ],
              answer: 2,
              explanation: 'Intruders commonly read mail, especially in business email compromise and ransomware cases. A separate channel keeps them from watching the response.',
            },
            {
              question: 'A company becomes aware of a personal-data breach at 10:00 UTC on Tuesday. Under GDPR, by when should it normally notify the supervisory authority?',
              options: ['By 10:00 UTC on Friday', 'By the end of the following week', 'Within 30 days', 'Only after the investigation is complete'],
              answer: 0,
              explanation:
                'Article 33 sets 72 hours from awareness, where feasible, which is Friday at 10:00. Notification can be made in phases, so waiting for the investigation to finish is not required, and not acceptable.',
            },
          ],
        },
        {
          slug: 'scoping-and-enterprise-triage',
          title: 'Scoping and enterprise triage',
          summary:
            'Find every affected machine and account: indicator sweeps, fleet-wide collection with Velociraptor, prioritising what to examine, and tracing lateral movement through logon records to the first compromised host.',
          estimatedMinutes: 210,
          objectives: [
            'Turn findings from one machine into indicators and sweep the whole fleet for them',
            'Run targeted collections and queries across many endpoints with Velociraptor',
            'Prioritise hosts for deep examination by evidence and business value',
            'Trace lateral movement through logon records to establish the order of compromise and the first host',
          ],
          concepts: [
            'Scope: hosts, accounts, data, time window',
            'Indicator sweeps: hashes, paths, mutexes, domains, services, tasks',
            'Velociraptor hunts and artifacts (VQL)',
            'Triage collections vs full images',
            'Lateral-movement graphs from logons (type 3, type 10, service installs)',
            'Patient zero and the initial access vector',
            'Iterating: new findings feed new sweeps',
          ],
          explanation: `An investigation of one machine answers "what happened here?". An incident needs **scope**: every host, every account, all the data and the full time window involved. Under-scoping is the classic cause of failed responses. You clean three machines, the attacker still controls a fourth, and they are back next week.

Scoping is a loop. Each finding on one machine becomes an **indicator**: a file hash or path, a service or task name, a mutex, a registry value, a domain or IP, an account, a command-line pattern. **Sweep the fleet** for those indicators, examine the new hits, extract new indicators from them, and sweep again, until a pass turns up nothing new. Prefer behavioural indicators over hashes, because attackers recompile and rename between machines. A scheduled task with a random name running from AppData catches variants that a hash misses.

**Velociraptor** makes sweeps practical across thousands of endpoints. A *hunt* runs an *artifact*, a packaged query in its VQL language, on every connected client: list all services with binaries outside System32, collect Prefetch and Amcache, search for a file by hash, or run a YARA rule over process memory. Results come back centrally, within minutes for an online fleet. EDR platforms offer similar searches over the telemetry they already hold. Use **triage collections** (event logs, registry, MFT, Prefetch) for breadth, and reserve full disk and memory images for the handful of machines that matter most.

**Prioritise** by evidence (confirmed attacker activity first), by role (domain controllers, identity systems, file servers, backup servers, any system the attacker used as a hub), and by business impact.

**Lateral movement** joins the hosts into a story. Every type 3 logon, RDP session (type 10, with 1149 on the destination), PsExec service installation and WinRM connection is an edge from one host to another, with a time and an account. Build these into a **graph** in time order. A host can only spread the compromise *after* it was compromised itself, so following edges forward in time from a known-bad host gives the order of compromise. Following them backwards leads towards **patient zero**, the first host, where the initial access vector (a phishing email, an exposed service, a stolen VPN credential) is found. Without finding it, the attacker can simply come back the same way.

\`\`\`interactive
python
{"title": "Trace the spread", "caption": "Each logon is (time, source, destination, account). Starting from WS01, compromised at 01:45, walk the logons in time order: a destination becomes compromised at the time of the first logon from an already-compromised source. Return [(host, time)] in order of compromise."}
---
logons = [
    ("2026-03-14T02:00:00Z", "WS01", "FS01", "svc_backup"),
    ("2026-03-14T02:30:00Z", "FS01", "DC01", "svc_backup"),
    ("2026-03-14T01:00:00Z", "WS02", "WS03", "alice"),
    ("2026-03-14T03:00:00Z", "DC01", "WS07", "helpdesk2"),
    ("2026-03-14T01:30:00Z", "DC01", "WS09", "admin"),
    ("2026-03-14T04:00:00Z", "WS05", "FS01", "bob"),
]

def spread(logons, start, start_time):
    compromised = {start: start_time}
    # your code here
    return sorted(compromised.items(), key=lambda kv: kv[1])

print(spread(logons, "WS01", "2026-03-14T01:45:00Z"))
# --- tests ---
r = spread(logons, "WS01", "2026-03-14T01:45:00Z")
assert [h for h, _ in r] == ["WS01", "FS01", "DC01", "WS07"], "WS01 to FS01 to DC01 to WS07"
assert dict(r)["DC01"] == "2026-03-14T02:30:00Z", "DC01 is compromised at 02:30, by the logon from FS01"
assert "WS09" not in dict(r), "the 01:30 logon from DC01 happened before DC01 was compromised"
\`\`\``,
          resources: [
            {
              title: 'Velociraptor documentation: hunting',
              url: 'https://docs.velociraptor.app/docs/hunting/',
              type: 'documentation',
              cost: 'free',
              provider: 'Rapid7 / Velocidex',
              note: 'How to create hunts, choose artifacts and analyse results across a fleet.',
              primary: true,
            },
            {
              title: 'Velociraptor artifact exchange',
              url: 'https://docs.velociraptor.app/exchange/',
              type: 'documentation',
              cost: 'free',
              provider: 'Velociraptor community',
              note: 'Community-written artifacts for triage collection, persistence checks and YARA scanning.',
            },
          ],
          exercises: [
            {
              slug: 'velociraptor-sweep',
              title: 'Sweep a small fleet',
              prompt:
                'Install a Velociraptor server and three clients on lab VMs. On one client, create a scheduled task named SysMaint running a harmless script from AppData, and a service whose binary is in C:\\ProgramData. Then, acting as the responder who has found these on one host, write or choose artifacts to hunt for (a) any scheduled task running from a user-writable folder, and (b) any service with a binary outside Windows directories, across all three clients. Show the results and explain how you would iterate.',
              kind: 'simulation',
              difficulty: 2,
              hint: 'Windows.System.TaskScheduler and Windows.System.Services are good starting artifacts. Filter their results in the notebook with VQL WHERE clauses on the command or path. The iteration step: any new hit gives you new names, hashes and accounts to sweep for.',
            },
            {
              slug: 'scope-decisions',
              title: 'Scoping decisions',
              prompt: 'Answer each scoping question.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'The malware\'s hash is found on 2 of 3,000 hosts, but its scheduled task name is found on 14. What do you conclude?',
                  answer:
                    'The attacker deployed variants with different hashes. At least 14 hosts are affected, so scope by the behaviour (the task), not by the hash, and extract the new variants\' hashes for further sweeps.',
                },
                {
                  prompt: 'You have time to fully image five machines out of twenty affected ones. Which do you choose?',
                  answer:
                    'The first compromised host (initial access), the domain controllers and identity servers the attacker touched, hub machines used for lateral movement, and any server holding the data that was stolen. Triage-collect the rest.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Describe the scoping loop.',
              answerOutline: 'Extract indicators from each finding, sweep the fleet for them, examine new hits, extract new indicators, and repeat until a sweep finds nothing new.',
            },
            {
              question: 'Why prefer behavioural indicators to hashes when sweeping?',
              answerOutline: 'Attackers recompile, repack and rename tools between machines, so hashes miss variants. Behaviour (task patterns, paths, command lines, services) catches them.',
            },
            {
              question: 'Why does finding patient zero matter?',
              answerOutline: 'It reveals the initial access vector. Without closing it, the attacker can return the same way after eradication.',
            },
          ],
          quiz: [
            {
              question: 'A host logged a type 3 logon to the file server at 01:30, but the evidence shows that host was compromised at 02:10. Should the 01:30 logon be treated as attacker lateral movement?',
              options: [
                'Yes, because any logon from a compromised host is malicious',
                'Not on this evidence: it happened before the host was compromised, so it was probably legitimate',
                'Yes, because type 3 logons are always malicious',
                'It cannot be determined from logons',
              ],
              answer: 1,
              explanation:
                'A host can only spread a compromise after it is compromised. Earlier logons are normally legitimate activity, unless other evidence moves the compromise time earlier.',
            },
            {
              question: 'Which approach finds affected machines fastest across 5,000 endpoints?',
              options: [
                'Imaging every disk',
                'Asking users if their computer is slow',
                'Reviewing each machine by remote desktop',
                'A fleet-wide hunt for the indicators, with Velociraptor or EDR',
              ],
              answer: 3,
              explanation:
                'Fleet-wide queries return results from thousands of endpoints in minutes. Imaging everything is far too slow for scoping, and should be reserved for a few key machines.',
            },
          ],
        },
        {
          slug: 'containment-eradication-and-recovery',
          title: 'Containment, eradication and recovery decisions',
          summary:
            'Make the hard calls: when to contain and when to watch, which containment actions to use, how to evict an attacker in one coordinated move, rebuilding versus cleaning, and how to recover without letting them back in.',
          estimatedMinutes: 180,
          objectives: [
            'Weigh immediate containment against observation, given the risks of each',
            'Choose containment actions (network isolation, account disabling, credential and token revocation, egress blocks) and know their side effects',
            'Plan a coordinated eviction that removes every foothold at once',
            'Decide between rebuilding and cleaning, and recover with monitoring for re-entry',
            'Account for ransomware-specific decisions, including backups, decryption and legal constraints on payment',
          ],
          concepts: [
            'Contain now vs observe: data at risk, attacker awareness, scope certainty',
            'Isolation through EDR or the network rather than power-off',
            'Account actions: disable, reset, revoke sessions and refresh tokens',
            'Credential scope: service accounts, cloud keys, the krbtgt account',
            'Coordinated eviction ("one big bang")',
            'Rebuild from known-good vs clean in place',
            'Recovery: restore, harden, monitor for re-entry',
            'Ransomware: protect backups, sanctions risk of paying',
          ],
          explanation: `Containment and eradication are where investigation turns into action, and where most of the judgement lies.

**Contain now, or watch?** If data is being stolen or encrypted *now*, contain immediately: the damage outweighs everything else. If the attacker is quiet and you do not yet know the full scope, acting on one machine can warn them. They then change tools, burn the footholds you know about and keep the ones you do not. In that case, many teams briefly **observe** while they scope, with tight monitoring and a prepared plan to act. That is a business and legal decision as much as a technical one, so make it explicitly and record it.

**Containment actions**, from narrow to broad:

- **Isolate** hosts through EDR or by network controls, which keeps them powered for evidence. Do not pull the plug.
- **Block** C2 domains and IPs at the egress points and the DNS resolver.
- **Disable** compromised accounts.
- **Reset credentials**, including service accounts, which attackers favour because nobody watches them.
- **Revoke sessions and refresh tokens**. In cloud and SaaS, a password reset alone often leaves existing sessions valid. That is how attackers stay in an account after "the password was changed".
- **Rotate** cloud access keys and API secrets.
- In Active Directory compromises, **reset the krbtgt account twice**, allowing replication between the resets. Every Kerberos ticket is signed with that account's key, and the domain keeps the previous key as well as the current one, so only a second reset invalidates tickets the attacker forged.

Every action has side effects (broken services, locked-out users), so coordinate with the system owners.

**Eviction must be coordinated.** Removing footholds one at a time, as you find them, teaches the attacker what you know. The better pattern is to scope as completely as you can, then remove everything in one planned, simultaneous action: all accounts, all persistence, all malware, all access paths, the initial access vector closed, credentials reset. Monitor intensely immediately afterwards, because an attacker who returns will do so within days.

**Rebuild or clean?** You can never be fully certain that a cleaned system is clean. For servers and workstations, **rebuilding** from known-good images and restoring data (not system state) from backups is usually safer, and often faster. Cleaning in place is for cases where rebuilding is impossible, and then with extra monitoring. Restore from backups taken *before* the compromise where possible, and scan restored data for the attacker's tools.

**Ransomware** adds its own decisions:

- Protect the backups at once, since attackers target them, and confirm they are intact.
- Check whether a free decryptor exists for the family.
- Remember that paying is a legal and ethical question, not only a technical one. Paying a sanctioned group may itself be unlawful in some jurisdictions, as the US Treasury's OFAC advisory warns.

Even a paid decryptor is often slow and imperfect, so recovery from backups remains the plan.

**Recovery** ends with hardening that closes the route used (patching the exposed service, enforcing phishing-resistant MFA) and with monitoring for re-entry tuned to everything you learned about this attacker.`,
          resources: [
            {
              title: 'NIST SP 800-61 Rev. 3',
              url: 'https://csrc.nist.gov/pubs/sp/800/61/r3/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The response and recovery sections, mapped to the CSF 2.0 Respond and Recover functions.',
              primary: true,
            },
            {
              title: 'OFAC: Updated Advisory on Potential Sanctions Risks for Facilitating Ransomware Payments',
              url: 'https://ofac.treasury.gov/recent-actions/20210921',
              type: 'documentation',
              cost: 'free',
              provider: 'US Department of the Treasury',
              note: 'The announcement of the updated advisory, with a link to its text: why paying a ransom can carry sanctions risk, and what the Treasury expects from victims and their advisers.',
            },
          ],
          exercises: [
            {
              slug: 'contain-or-watch',
              title: 'Contain or watch?',
              prompt: 'For each situation, recommend immediate containment or brief observation, and justify it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'An implant on one server is beaconing quietly. No data movement has been seen, and you suspect, but have not confirmed, other footholds.',
                  answer:
                    'Brief, closely monitored observation while you scope (sweep for the implant\'s indicators, check accounts), with a containment plan ready to execute. Acting now risks warning the attacker while unknown footholds remain.',
                },
                {
                  prompt: 'A file server is uploading gigabytes to an unknown cloud host right now.',
                  answer:
                    'Contain immediately: block the destination at the egress and isolate the server (keeping it powered). Ongoing data loss outweighs the value of observation.',
                },
                {
                  prompt: 'Files are being encrypted on network shares.',
                  answer:
                    'Contain immediately: isolate the encrypting hosts and the affected shares, protect the backups, and disable the account doing the encryption.',
                },
              ],
            },
            {
              slug: 'eviction-plan',
              title: 'Write an eviction plan',
              prompt:
                'Using your capstone scenario (or the event-log story from module 3), write a coordinated eviction plan: every foothold found (accounts, persistence, implants, access paths), the action for each, the order and timing so they happen together, the people needed, what you monitor immediately afterwards, and the criteria for declaring the eviction successful.',
              kind: 'writing',
              difficulty: 3,
              hint: 'Group actions to run within a short window: disable or delete backdoor accounts; reset compromised and service-account credentials and revoke sessions; remove persistence; isolate and then rebuild implanted hosts; block C2; close the initial access vector. Afterwards, watch for logons by the old accounts, the C2 indicators, and new persistence on the same hosts.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why can removing footholds one at a time make an incident worse?',
              answerOutline: 'Each removal tells the attacker what you know, and they respond by changing tools and keeping the footholds you have not found. A single coordinated eviction denies them that warning.',
            },
            {
              question: 'Why is a password reset often not enough in a cloud account compromise?',
              answerOutline: 'Existing sessions and refresh tokens can stay valid after the reset, and the attacker may have added MFA methods, app consents, access keys or forwarding rules. All of these must be revoked too.',
            },
            {
              question: 'When is rebuilding preferred to cleaning in place?',
              answerOutline: 'Almost always, for compromised hosts, because you can never be sure cleaning removed everything. Clean in place only when rebuilding is impossible, and then with extra monitoring.',
            },
          ],
          quiz: [
            {
              question: 'An attacker\'s session in a SaaS account survives a password reset. What else should the responder have done?',
              options: [
                'Revoke the account\'s sessions and refresh tokens, and check for added MFA methods and app consents',
                'Reset the password a second time',
                'Delete the account\'s mailbox',
                'Reboot the user\'s laptop',
              ],
              answer: 0,
              explanation:
                'Tokens issued before the reset stay valid until they are revoked or expire. Attackers also add their own MFA methods and OAuth app consents to keep access, so check and remove those too.',
            },
            {
              question: 'Why is isolating a compromised host better than switching it off?',
              options: [
                'Switching off spreads the malware',
                'Isolation stops the attacker using it while preserving memory and the live state for evidence',
                'Isolation is required by law',
                'Switched-off hosts cannot be rebuilt',
              ],
              answer: 1,
              explanation: 'Network isolation (through EDR or the network) cuts the attacker off and keeps the machine running, so memory and the live state can still be collected.',
            },
          ],
          relatedLessons: ['cybersecurity/secure-development-and-incident-response/logging-monitoring-and-incident-response'],
        },
        {
          slug: 'threat-hunting',
          title: 'Threat hunting',
          summary:
            'Look for attackers nobody has detected yet: hypothesis-driven hunts based on ATT&CK techniques, stacking and baselining across a fleet, and turning each hunt into a permanent detection.',
          estimatedMinutes: 180,
          objectives: [
            'Write a hunting hypothesis tied to an ATT&CK technique and the data that would show it',
            'Use stacking (frequency analysis) to find rare items across many hosts',
            'Baseline normal behaviour, and investigate the outliers',
            'Turn a hunt\'s method into an automated detection, and record its results even when it finds nothing',
          ],
          concepts: [
            'Hunting vs detection: proactive search vs alerts',
            'Hypotheses from ATT&CK techniques, intelligence and past incidents',
            'Data requirements: endpoint, network and identity telemetry',
            'Stacking: count occurrences across the fleet; examine the long tail',
            'Baselines and outliers',
            'From hunt to detection rule',
            'Recording negative results',
          ],
          explanation: `Detection waits for an alert. **Threat hunting** assumes something got past the alerts and goes looking. It is the proactive use of everything in this course: the same artefacts and telemetry, searched without a known incident to start from.

A good hunt starts with a **hypothesis** that can be tested: "an attacker is maintaining persistence through scheduled tasks that run from user-writable folders", or "a compromised account is being used for RDP between workstations, which our users never do". Hypotheses come from **ATT&CK techniques** (pick one and ask how it would look in your data), from threat **intelligence** about groups targeting your sector, and from your own **past incidents**. Each hypothesis implies the data needed to test it, and finding that you lack the data is itself a useful result.

The core technique for hunting across many machines is **stacking**, or frequency analysis. Collect the same artefact from every host (scheduled tasks, services, autostart entries, running process paths, parent and child pairs, loaded drivers) and count how often each value occurs. Legitimate software appears on many machines. An attacker's foothold usually appears on a few. So the interesting items are in the **long tail**: the task present on 2 hosts out of 3,000, or the service binary in an odd path on 5. Not everything rare is evil (a specialist application, an administrator's script), but every rare item gets a look.

**Baselining** works the same way over time. Learn what is normal for an account, a host or a network segment (which machines a user logs on to, what a server's processes talk to), then examine deviations: a service account logging on interactively, a database server making outbound HTTPS connections, a workstation running PowerShell at 3 a.m.

Every hunt ends in one of three ways:

- It finds malicious activity, which becomes an incident.
- It finds something benign but noteworthy, such as an unmanaged tool or a misconfiguration.
- It finds nothing.

In every case, **write it down**: the hypothesis, the data and queries, the time range and the result. Then turn the method into an **automated detection** wherever possible, so that the hunt runs continuously instead of once. A hunting programme that never produces new detections is just an expensive way of reading logs.

\`\`\`interactive
python
{"title": "Stack scheduled tasks across a fleet", "caption": "Each entry is (host, task name). Count the distinct hosts per task and return the tasks found on at most max_fraction of all hosts, as (task, host_count), rarest first."}
---
hosts = [f"WS{i:03d}" for i in range(100)]
entries = (
    [(h, "MicrosoftEdgeUpdateTaskMachineUA") for h in hosts]
    + [(h, "GoogleUpdateTaskMachineCore") for h in hosts[:95]]
    + [(h, "OneDrive Standalone Update Task") for h in hosts[:80]]
    + [(h, "AdobeAcrobatUpdateTask") for h in hosts[:40]]
    + [(h, "SysMaint") for h in hosts[10:12]]
)

def rare(entries, max_fraction=0.05):
    # your code here
    return []

print(rare(entries))
# --- tests ---
assert rare(entries) == [("SysMaint", 2)], "SysMaint is on 2 of 100 hosts; everything else is common"
assert rare(entries, max_fraction=0.5) == [("SysMaint", 2), ("AdobeAcrobatUpdateTask", 40)], "with a 50% cut-off, the Acrobat task (40%) is included too"
assert rare(entries + [("WS050", "SysMaint")]) == [("SysMaint", 3)], "hosts are counted once per task"
\`\`\``,
          resources: [
            {
              title: 'The ThreatHunting Project',
              url: 'https://www.threathunting.net/',
              type: 'documentation',
              cost: 'free',
              provider: 'The ThreatHunting Project',
              note: 'A library of hunts organised by technique, each with the data required and an analysis approach.',
              primary: true,
            },
            {
              title: 'MITRE ATT&CK Enterprise matrix',
              url: 'https://attack.mitre.org/',
              type: 'documentation',
              cost: 'free',
              provider: 'MITRE',
              note: 'Each technique\'s detection section lists the data sources and components a hunt would use.',
            },
          ],
          exercises: [
            {
              slug: 'hypothesis-to-query',
              title: 'From hypothesis to query',
              prompt:
                'Choose two ATT&CK techniques: Scheduled Task (T1053.005) and one other you have studied. For each, write: a hunting hypothesis; the data sources needed and whether your lab collects them; the query or Velociraptor artifact you would run; what a true positive and a benign outlier would look like; and the automated detection you would create if the hunt succeeds. Run at least one in your lab.',
              kind: 'writing',
              difficulty: 2,
              hint: 'For scheduled tasks: stack task names and actions across hosts with Windows.System.TaskScheduler, and look at actions running from AppData, ProgramData or Temp, or launching script interpreters. Benign outliers include per-user updaters (OneDrive, Teams) that legitimately run from AppData.',
            },
            {
              slug: 'long-tail-judgement',
              title: 'Judge the long tail',
              prompt: 'Stacking services across 3,000 hosts gives these rare results. Say how you would treat each.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A service called "FlexNet Licensing Service" on 12 engineering workstations.',
                  answer: 'Probably benign: licence managers for engineering software. Confirm the binary path, signature and hash, then add it to the known-good list for future hunts.',
                },
                {
                  prompt: 'A service with a random 8-letter name, an unsigned binary in C:\\Windows\\Temp, on 3 hosts.',
                  answer:
                    'Highly suspicious: random names, unsigned binaries and temporary paths are typical of attacker services, as PsExec-style tools create them. Treat it as an incident and collect from those hosts.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What makes a good hunting hypothesis?',
              answerOutline: 'It is specific and testable, tied to a technique or intelligence, and implies the data and query needed, so that it can be confirmed or refuted.',
            },
            {
              question: 'Why does stacking work?',
              answerOutline: 'Legitimate software is common across a fleet, while attacker footholds are usually on few hosts. Counting occurrences surfaces the rare items worth examining.',
            },
            {
              question: 'What should happen to a hunt that finds nothing?',
              answerOutline: 'Record the hypothesis, data, queries, time range and result, note any data gaps found, and turn the method into an automated detection where possible.',
            },
          ],
          quiz: [
            {
              question: 'You stack autostart entries across 2,000 hosts. Where should you look first for attacker persistence?',
              options: ['The entries present on every host', 'The entries with the longest names', 'The entries signed by Microsoft', 'The entries present on only a handful of hosts'],
              answer: 3,
              explanation: 'Attacker footholds tend to be rare across a fleet. Entries on every host are almost always the standard build. Rare does not mean malicious, but it is where to look.',
            },
            {
              question: 'What is the most valuable lasting outcome of a successful hunt?',
              options: [
                'A slide for management',
                'An automated detection that keeps looking for the same behaviour',
                'Deleting the logs that were searched',
                'A larger SIEM licence',
              ],
              answer: 1,
              explanation: 'A hunt looks once. A detection built from it looks continuously, which is how hunting improves the organisation\'s defences over time.',
            },
          ],
        },
        {
          slug: 'forensic-reporting-and-review',
          title: 'Forensic reports and post-incident review',
          summary:
            'Write a forensic report that survives scrutiny (scope, evidence, methods, findings, limitations and opinions) and run a post-incident review that measures the response and changes the controls.',
          estimatedMinutes: 180,
          objectives: [
            'Structure a forensic report: scope, evidence with hashes, methods and tool versions, findings, limitations, appendices',
            'Separate facts from expert opinion, and state each conclusion no more strongly than the evidence allows',
            'Prepare for scrutiny by a peer reviewer, an opposing expert or a court',
            'Run a post-incident review with measurable outcomes: dwell time, time to detect, time to contain, and control changes',
          ],
          concepts: [
            'Report sections: scope and questions, evidence list, methods, findings, limitations',
            'Tool versions and validation',
            'Facts vs opinions; the strength of a conclusion',
            'Alternative explanations considered and excluded',
            'Peer review and reproducibility',
            'Expert duties: independence, staying within expertise',
            'Metrics: dwell time, time to detect, time to contain',
            'Lessons learned turned into control changes',
          ],
          explanation: `A forensic report records evidence for people who were not there, sometimes years later, sometimes in front of a hostile audience. Its standard is higher than an analysis note's: every finding must be traceable, reproducible and stated with exactly the confidence the evidence supports.

A sound report has these sections:

1. **Scope and questions**: what you were asked, by whom, and when.
2. **Evidence**: every item examined, with its identifier, description, acquisition details and **hashes**, matching the chain-of-custody records.
3. **Methods**: the steps taken, with **tool names and versions**, and how you validated the tools (against known data, or a second tool).
4. **Findings**: answers to each question, each tied to specific artefacts. Timelines are usually the clearest form.
5. **Limitations**: what was not available (missing logs, encrypted volumes, short retention), what was not examined, and how that affects the conclusions.
6. **Appendices**: detailed timelines, artefact listings and indicators.

Distinguish **facts** from **opinions**. "Prefetch shows RCLONE.EXE ran at 02:11 UTC" is a fact. "In my opinion, the files were exfiltrated by the account svc_backup" is an opinion, and it must say what it rests on and which **alternative explanations** you considered and why you rejected them. Use the language of strength consistently: "consistent with", "strongly supports", "establishes". Never let the tidiness of a timeline overstate the certainty of its parts. Courts, as in the US Federal Rules of Evidence Rule 702, ask whether an expert's opinion rests on sufficient facts and reliable methods, reliably applied. That is a description of a good report.

Prepare for scrutiny. Have a colleague **peer review** the report and try to reproduce key findings from your notes and evidence. Expect an opposing expert to ask about tool validation, timestamp interpretation, time zones, the completeness of the evidence and gaps in custody. As an expert, your duty is to the facts, not to whoever is paying, and you stay within your expertise.

The **post-incident review** turns the incident into improvement. Measure:

- **Dwell time**: from initial compromise to detection. For an intrusion that began on 19 March and was detected on 2 May, that is 44 days.
- **Time to detect**, **time to contain** and **time to recover**.

Then ask, without blame, which controls failed or were missing, which detections would have caught it earlier, which evidence was missing, and what slowed the response. Every finding gets an owner and a date: a new detection rule, a logging change, a hardening task, a playbook update. A review that produces no changed controls has not finished.`,
          resources: [
            {
              title: 'NIST SP 800-86 (section 3.4: reporting)',
              url: 'https://csrc.nist.gov/pubs/sp/800/86/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'What a forensic report should contain, and the factors that affect reporting to different audiences.',
              primary: true,
            },
            {
              title: 'Federal Rules of Evidence, Rule 702',
              url: 'https://www.law.cornell.edu/rules/fre/rule_702',
              type: 'documentation',
              cost: 'free',
              provider: 'Legal Information Institute, Cornell Law School',
              note: 'The four requirements for expert testimony, and the 2023 amendment that clarified the court\'s gatekeeping role.',
            },
          ],
          exercises: [
            {
              slug: 'fact-or-opinion',
              title: 'Fact or opinion?',
              prompt: 'Classify each statement as a fact or an opinion, and rewrite any overstated one.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: '"The SHA-256 of image E01-003 is 4a5c...91f2, matching the acquisition hash."', answer: 'Fact: a verifiable measurement.' },
                {
                  prompt: '"The suspect stole the customer database."',
                  answer:
                    'An overstated opinion. Rewrite: "The account jdoe exported the customer table at 02:14 UTC (database audit log) and a 1.2 GB archive was uploaded from jdoe\'s workstation at 02:31 (proxy log). This strongly supports the database leaving the network from that workstation. The evidence does not show who was at the keyboard."',
                },
                {
                  prompt: '"No evidence of malware was found."',
                  answer:
                    'A fact about your search, but incomplete without its limits. Rewrite: "No malware was found by the following methods (list), on the following evidence (list). Memory was not available, so in-memory malware cannot be excluded."',
                },
              ],
            },
            {
              slug: 'post-incident-review',
              title: 'Run a post-incident review',
              prompt:
                'For your capstone scenario (or a public incident report), compute dwell time, time to detect and time to contain from the timeline. Then write a blameless review listing five things that went well or badly, and turn each lesson into a specific action with an owner, a deadline and a way to verify it was done.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Good actions are specific and checkable: "forward DC Security logs to the SIEM with 180-day retention, verified by querying a 90-day-old event", rather than "improve logging".',
            },
          ],
          selfAssessment: [
            {
              question: 'List the main sections of a forensic report.',
              answerOutline: 'Scope and questions, an evidence list with hashes, methods with tool versions and validation, findings tied to artefacts, limitations, and appendices (timelines, artefacts, indicators).',
            },
            {
              question: 'Why must a report state its limitations?',
              answerOutline:
                'Because conclusions depend on what evidence existed and was examined. Missing data (encrypted volumes, lost logs, no memory) limits what can be excluded, and hiding it misleads readers and fails under scrutiny.',
            },
            {
              question: 'What makes a post-incident review effective?',
              answerOutline: 'It is blameless, it measures the response (dwell time, time to detect and contain), and it turns each lesson into a specific, owned, dated and verifiable control change.',
            },
          ],
          quiz: [
            {
              question: 'An intrusion began on 19 March and was detected on 2 May of the same year. What was the dwell time?',
              options: ['44 days', '43 days', '6 weeks exactly', '74 days'],
              answer: 0,
              explanation: '12 days remain in March after the 19th, plus 30 in April and 2 in May: 44 days. It is the gap between compromise and detection, a key measure of how well detection works.',
            },
            {
              question: 'Which statement is properly framed as an expert opinion?',
              options: [
                '"The defendant is guilty"',
                '"The artefacts are consistent with the files having been copied to USB device serial 4C53..., and I considered and excluded the alternative that they were synced to cloud storage, because..."',
                '"Prefetch is always correct"',
                '"The report contains everything"',
              ],
              answer: 1,
              explanation:
                'A good opinion states its strength, rests on cited artefacts and addresses alternatives. Guilt is for the court, not the examiner, and absolute statements about tools or completeness will not survive scrutiny.',
            },
          ],
        },
      ],
    },
  ],
  capstone: {
    slug: 'capstone-staged-intrusion',
    title: 'Capstone: investigate a staged intrusion end to end',
    description:
      'Stage a benign multi-step "intrusion" across two lab VMs (a remote logon, a new account, a dropped tool, persistence, data staged and sent to a server you control, a timestomped file, a cleared log), then swap evidence with a classmate or work from a write-up of your own staging that you hide for a week. Investigate from acquisition to report.',
    deliverables: [
      'Acquisition records: memory and disk images with hashes, and chain-of-custody forms',
      'A super timeline covering every staged step, with each event traced to its source artefact',
      'Findings on initial access, execution, persistence, lateral movement, exfiltration and anti-forensics, each with evidence',
      'A forensic report with an executive summary, methods, tool versions and limitations',
      'A comparison of your findings with the staging script: what you found, what you missed, and why',
    ],
    estimatedHours: 30,
    stretchGoals: [
      'Repeat the investigation with Velociraptor as the only collection tool, as if the machines were remote',
      'Add a Linux server to the scenario and include its artefacts in the timeline',
    ],
  },
  masteryChecklist: [
    'I can acquire memory and disk evidence in the right order, verify it with hashes and keep an unbroken chain of custody',
    'I can map a disk image, parse partition tables and locate a file system by hand',
    'I can read NTFS metadata, explain each timestamp, detect timestomping and recover deleted files',
    'I can build and query a super timeline, converting between FILETIME, Unix and WebKit timestamps and handling time zones correctly',
    'I can show from Windows artefacts which programs ran, which accounts logged on and how, and which devices and files a user touched',
    'I can analyse a memory image with Volatility 3 to find hidden processes, injected code and network connections',
    'I can investigate network, Linux, macOS and cloud audit evidence and fit it into the same timeline',
    'I can scope an incident across many machines, recommend containment, hunt for further activity and write a forensic report that states its limits',
  ],
});
