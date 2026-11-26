import { defineCoursework } from '../define';

const pythonExtensions = ['ms-python.python', 'ms-python.vscode-pylance', 'charliermarsh.ruff'];
const pythonToolchain = [
  'Install Python 3.12 from python.org. Create a virtual environment with `python -m venv .venv` and activate it with `.venv/Scripts/Activate.ps1` in PowerShell.',
];
const tskToolchain =
  'The Sleuth Kit in WSL 2 (`sudo apt install sleuthkit`), used as the oracle your results are checked against, with the `ms-vscode-remote.remote-wsl` extension to work there from VS Code.';

export default defineCoursework({
  subjectId: 'digital-forensics-incident-response',
  machineProblems: [
    {
      slug: 'mp1-mftline',
      title: 'mftline: an NTFS parser, timeliner and timestomp detector',
      afterModule: 'file-system-forensics',
      coversModules: ['forensic-foundations', 'file-system-forensics'],
      summary:
        'Parse a disk image from the partition table down to every MFT record, rebuild full paths, write a bodyfile timeline of both timestamp sets, recover deleted entries, and flag timestomping, all checked against The Sleuth Kit on an image you create.',
      language: 'Python 3.12',
      estimatedHours: 18,
      overview: `Forensic tools are only trustworthy if someone has checked them, and the best way to understand what an MFT parser reports is to write one. **mftline** reads a raw disk image, or a fixed-size VHD, without ever writing to it. It finds the NTFS volumes through the MBR or GPT, locates the Master File Table from the boot sector, and parses every record: fixups, flags, \`$STANDARD_INFORMATION\`, every \`$FILE_NAME\`, and \`$DATA\` streams, both resident and non-resident.

From those records it rebuilds each file's full path through parent references, including deleted files whose parents still exist, and orphans whose parents do not. It writes the result as a **bodyfile** (The Sleuth Kit's timeline format) with one line for the \`$SI\` times and one for the \`$FN\` times of every file, so \`mactime\` can render a timeline. It also flags the timestomping patterns from the lesson.

**Build your own evidence.** On your lab VM, create a 1 GB fixed-size VHD with \`diskpart\` or Disk Management and format it NTFS. Copy in about 20 files and folders, and download one file with a browser so that it gets a Zone.Identifier stream. Add a named stream with \`Set-Content -Stream\`, delete three files, and timestomp one with PowerShell, setting its CreationTime and LastWriteTime to 2019. Write down exactly what you did and when (in UTC), then detach the VHD and hash it. That file is your evidence for the rest of this MP: work only on a copy, and verify the hash before and after every run.

**Your oracle is The Sleuth Kit.** \`fls -r -p\` and \`istat\` on the same image must agree with your output. Where they differ, find out which tool is right and why. Record what you find, because that is the evidence that your tool is reliable.`,
      setup: {
        extensions: [...pythonExtensions, 'ms-vscode.hexeditor', 'ms-vscode-remote.remote-wsl'],
        toolchain: [...pythonToolchain, 'Then run `pip install pytest`. The parser itself uses only the standard library.', tskToolchain],
        structure: `mftline/
├── mftline/__main__.py      # mftline IMAGE --out DIR [--extract INODE]
├── mftline/disk.py          # VHD footer, MBR, GPT, partitions
├── mftline/ntfs.py          # boot sector, MFT location, record reading
├── mftline/record.py        # fixups, attributes, data runs
├── mftline/paths.py         # parent references, orphans
├── mftline/timeline.py      # FILETIME conversion, bodyfile writer
├── mftline/flags.py         # timestomping heuristics
├── tests/test_vectors.py    # data runs, fixups, boot sector, FILETIME
├── tests/test_oracle.py     # agreement with fls and istat on your image
├── evidence/                # your VHD and its hash (git-ignored)
└── docs/VALIDATION.md       # differences from TSK and their explanation`,
        commands: [
          { label: 'Parse an image', command: 'python -m mftline evidence/case1.vhd --out out/' },
          { label: 'Render a timeline (WSL)', command: 'mactime -b out/bodyfile.txt -d -z UTC > out/timeline.csv' },
          { label: 'Find the NTFS start sector (WSL)', command: 'mmls evidence/case1.vhd' },
          { label: 'Oracle listing at that sector (WSL; 2048 is typical)', command: 'fls -r -p -o 2048 evidence/case1.vhd > out/fls.txt' },
          { label: 'Run the tests', command: 'python -m pytest -q' },
        ],
      },
      requirements: [
        'The image is opened read-only and hashed with SHA-256 before and after the run, and both hashes are written to the output. A fixed VHD is recognised by the `conectix` footer in its last 512 bytes, which is excluded from the disk.',
        'Partitions are found from the MBR or, when its single entry is of type 0xEE, from the GPT header and entries. NTFS volumes are recognised by the OEM ID `NTFS` followed by four spaces, at offset 3 of the boot sector.',
        'The boot sector gives the cluster size and the MFT location. The record size handles both encodings of the clusters-per-record byte (positive is a cluster count; negative n means 2^|n| bytes). The whole MFT is read through record 0\'s own `$DATA` runs, so a fragmented MFT works.',
        'Each record has its fixups applied, using the update sequence array\'s offset and count from the header. A record whose sector ends do not match the sequence number is reported as torn and is not parsed further. Records with the signature `BAAD` are reported.',
        'Parsed attributes: `$STANDARD_INFORMATION` (four times), every `$FILE_NAME` (parent reference, sequence, namespace, name, four times), and every `$DATA` stream, resident or non-resident, with data runs decoded including sparse runs. Named streams are reported, and the text of each Zone.Identifier stream is extracted.',
        'Full paths are rebuilt from parent references. A parent whose sequence number no longer matches (the record was reused) puts the file under `$OrphanFiles`. Deleted records keep their recovered path and are marked deleted.',
        'The bodyfile follows The Sleuth Kit format (`MD5|name|inode|mode|UID|GID|size|atime|mtime|ctime|crtime`), with times in Unix seconds and fractions, one line for `$SI` times and one line, with the name suffixed ` ($FILE_NAME)`, for `$FN` times.',
        'Timestomping flags: SI_BEFORE_FN when the `$SI` creation time is earlier than the `$FN` creation time; ZERO_FRACTION when the `$SI` creation and modification times have exactly zero sub-second parts while the `$FN` times do not. Each flag is written to a findings file with both sets of times.',
        '`--extract INODE` writes a file\'s content (resident or from its runs) to the output directory with its SHA-256. For a deleted file it first checks the volume\'s `$Bitmap`, and warns if any of its clusters are now allocated to another file.',
        'docs/VALIDATION.md lists every difference from fls and istat on your image, with the explanation and which tool is right.',
      ],
      acceptanceTests: [
        'Data runs: `31 20 00 40 01 21 10 E0 FE 00` decodes to [(81920, 32), (81632, 16)], `31 08 00 00 10 00` to [(1048576, 8)], and `01 10 21 08 00 10 00` to [(sparse, 16), (4096, 8)].',
        'Fixups: a 1,024-byte record with the array at 0x30, a count of 3, sequence number `02 00` and saved bytes `AB CD` and `EF 01`, and with `02 00` at offsets 0x1FE and 0x3FE, gives `AB CD` at 0x1FE and `EF 01` at 0x3FE after fixup. The same record with `03 00` at 0x3FE is reported as torn.',
        'Boot sector: 512 bytes per sector, 8 sectors per cluster, MFT cluster 786,432 and the record-size byte 0xF6 give a 4,096-byte cluster, an MFT at volume offset 3,221,225,472, and 1,024-byte records. With the volume at LBA 2048, the MFT is at disk offset 3,222,274,048.',
        'FILETIME 116444736000000000 converts to 1970-01-01T00:00:00Z, and the little-endian bytes `00 D7 1D 8C C4 B3 DC 01` convert to 2026-03-14T15:09:26Z.',
        'On your test VHD, every allocated file listed by `fls -r -p` appears with the same inode number and path. The three deleted files appear as deleted with their names. The timestomped file is flagged SI_BEFORE_FN, and no other file is. The downloaded file\'s Zone.Identifier stream is reported with ZoneId=3.',
        'After every run, the image\'s SHA-256 equals the acquisition hash, and `mactime -b` renders the bodyfile without errors.',
      ],
      resources: [
        {
          title: 'Linux-NTFS project: NTFS documentation',
          url: 'https://flatcap.github.io/linux-ntfs/ntfs/',
          type: 'documentation',
          cost: 'free',
          provider: 'Linux-NTFS project',
          note: 'The boot sector, the MFT record header and fixups, each attribute layout, and data runs.',
        },
        {
          title: 'mactime(1): the tool that renders body files',
          url: 'https://www.sleuthkit.org/sleuthkit/man/mactime.html',
          type: 'documentation',
          cost: 'free',
          provider: 'The Sleuth Kit',
          note: 'How mactime reads a body file and its options for time zones and date ranges. The field order is in the requirements above; compare with the output of `fls -m`.',
        },
      ],
      stretchGoals: [
        'Parse the change journal (`$UsnJrnl:$J`, USN_RECORD_V2) and add its entries to the timeline, including files that no longer have MFT records.',
        'Parse `$INDEX_ROOT` and `$INDEX_ALLOCATION` to recover entries left in directory index slack.',
        'Read E01 images through libewf\'s Python binding.',
      ],
    },
    {
      slug: 'mp2-memtriage',
      title: 'memtriage: automated memory triage with corroboration',
      afterModule: 'memory-forensics',
      coversModules: ['windows-artefacts', 'memory-forensics'],
      summary:
        'Run Volatility 3 plugins on a memory image, apply rules for hidden processes, wrong parents, suspicious command lines, injected code and odd connections, and corroborate each finding with Prefetch and event-log evidence from the same machine.',
      language: 'Python 3.12',
      estimatedHours: 20,
      overview: `A memory image answers many questions, but working through a dozen plugins by hand for every machine does not scale. **memtriage** runs the plugins that matter, applies explicit, testable rules, and produces a ranked list of findings. Each finding is tied to the plugin output that raised it and, where possible, **corroborated** by artefacts collected from the same machine's disk.

memtriage drives Volatility 3 (as a library, or through \`vol -r json\`) to run windows.info, pslist, psscan, pstree, cmdline, netscan, malfind, ldrmodules and svcscan, and caches the results by image hash. It then applies rules with stable names, from hidden processes to injected code. Finally, it joins its findings with **disk artefacts**: Prefetch and Security or Sysmon logs, exported to CSV with PECmd and EvtxECmd. A suspicious process becomes "first ran at T according to Prefetch, created by this parent according to event 4688", or the report says plainly that no corroborating artefact was found.

**Build your own evidence.** On a Windows lab VM with Sysmon and process-creation auditing enabled, stage the scenario from the memory lessons:

- the benign program that copies its own PE headers into RWX memory;
- a copy of cmd.exe renamed svchost.exe and started from Downloads;
- PowerShell with an encoded command;
- a renamed tool holding a connection to another lab VM.

Capture memory with WinPmem, then collect Prefetch and the event logs. Keep a log of what you staged, with PIDs and times. Unit tests use small JSON fixtures in the shape of Volatility's output, so the rules can be tested without an image.`,
      setup: {
        extensions: [...pythonExtensions, 'ms-vscode.hexeditor'],
        toolchain: [
          ...pythonToolchain,
          'Then run `pip install volatility3 pytest`. Download the Windows symbol pack for offline use if your analysis machine has no internet access.',
          'WinPmem for capture, and Eric Zimmerman\'s PECmd and EvtxECmd for exporting Prefetch and event logs to CSV, on the lab VM.',
        ],
        structure: `memtriage/
├── memtriage/__main__.py    # memtriage IMAGE [--prefetch CSV] [--evtx CSV] --out DIR
├── memtriage/vol.py         # run plugins, cache JSON by image SHA-256
├── memtriage/rules.py       # one function per rule, each returning findings
├── memtriage/decode.py      # PowerShell -enc decoding and command-line patterns
├── memtriage/corroborate.py # join findings with Prefetch and event-log CSV
├── memtriage/report.py      # Markdown and JSON output
├── memtriage/allowlist.yaml # JIT processes, browsers and updaters
├── tests/fixtures/          # small Volatility-style JSON files
├── tests/test_rules.py
└── docs/STAGING.md          # what you staged, with times and PIDs`,
        commands: [
          { label: 'Triage an image', command: 'python -m memtriage evidence/ws1.raw --prefetch evidence/pf.csv --evtx evidence/evtx.csv --out out/' },
          { label: 'Run Volatility directly', command: 'vol -f evidence/ws1.raw -r json windows.psscan > psscan.json' },
          { label: 'Run the tests', command: 'python -m pytest -q' },
        ],
      },
      requirements: [
        'windows.info runs first. If the kernel is not identified, memtriage stops with a clear message naming the likely causes (a truncated image, or missing symbols). Plugin output is cached by the image\'s SHA-256, so a second run on the same image does not re-run Volatility.',
        'HIDDEN_PROCESS: a process in psscan with no exit time that is absent from pslist. Exited processes are listed separately, as context rather than as findings.',
        'BAD_PARENT, OUTSIDE_SYSTEM32 and DUPLICATE_LSASS follow the lesson\'s rules for svchost.exe, services.exe and lsass.exe, using the paths from cmdline or the process image path.',
        'SUSPICIOUS_CMDLINE: PowerShell with -enc, -e or -EncodedCommand (decoded as base64 of UTF-16LE and included in the finding), download cradles (IEX with DownloadString, Invoke-WebRequest, Net.WebClient), `certutil -urlcache`, and mshta or regsvr32 with a URL.',
        'INJECTED_CODE: a malfind region that starts with MZ, or any malfind region in a process not on the JIT allowlist. Each finding includes the PID, the address, the protection and the first 64 bytes as hex.',
        'UNLISTED_MODULE: a DLL mapped in a process (ldrmodules) that is missing from all three loader lists.',
        'EXTERNAL_CONNECTION: a netscan entry to an address outside 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 and loopback, owned by a process not on the browser and updater allowlist. SERVICE_ODD_PATH: an svcscan binary outside the Windows and Program Files folders.',
        'Each finding is corroborated where possible: matched to Prefetch entries by executable name (run count and last run times) and to 4688 or Sysmon 1 events by PID, image and approximate time. The report states "not corroborated" when nothing matches, rather than omitting the field.',
        'The report (Markdown and JSON) ranks findings by severity, and gives for each one the rule, the plugin and row that raised it, the corroboration, and a one-line explanation.',
        'docs/STAGING.md records what was staged, and the README lists the Volatility version and symbol files used.',
      ],
      acceptanceTests: [
        'Fixtures: PID 4242 in psscan with no exit time and absent from pslist gives HIDDEN_PROCESS. PID 3001 in psscan with an exit time gives no finding.',
        'The lesson\'s process-tree fixture gives exactly: PID 1300, BAD_PARENT; PID 4100, BAD_PARENT, DUPLICATE_LSASS and OUTSIDE_SYSTEM32. No other PID is flagged.',
        'The command line `powershell.exe -nop -w hidden -enc VwByAGkAdABlAC0ATwB1AHQAcAB1AHQAIAAnAGwAYQBiACcA` gives SUSPICIOUS_CMDLINE with the decoded text `Write-Output \'lab\'`.',
        'A netscan fixture with notepad.exe connected to 203.0.113.50:443 gives EXTERNAL_CONNECTION. msedge.exe connected to the same address, and svchost.exe connected to 10.0.0.9:445, give no finding.',
        'On your staged image, the RWX program, the fake svchost.exe, the encoded PowerShell and the renamed tool\'s connection are all found with the PIDs recorded in docs/STAGING.md. Each one is corroborated by at least one Prefetch or event-log record, or explicitly marked as not corroborated.',
        'A second run on the same image, with the cache in place, finishes without invoking Volatility, and its report is identical.',
      ],
      resources: [
        {
          title: 'Volatility 3',
          url: 'https://github.com/volatilityfoundation/volatility3',
          type: 'tool',
          cost: 'free',
          provider: 'Volatility Foundation',
          note: 'The JSON renderer (`-r json`) and the plugin options. The documentation shows how to use it as a library.',
        },
        {
          title: 'Eric Zimmerman\'s tools (PECmd, EvtxECmd)',
          url: 'https://ericzimmerman.github.io/',
          type: 'tool',
          cost: 'free',
          provider: 'Eric Zimmerman',
          note: 'Export Prefetch and event logs to CSV, the inputs for corroboration.',
        },
      ],
      stretchGoals: [
        'Add a rule for process hollowing that compares the VAD-mapped image with the PEB image path, and test it on a public memory image that contains hollowing.',
        'Run a YARA rule set with windows.vadyarascan and add the matches as findings.',
        'Support Linux images, with an ISF built by dwarf2json, using linux.pslist, linux.psscan and linux.malfind.',
      ],
    },
  ],
  finalProject: {
    slug: 'final-chronicle',
    title: 'chronicle: a forensic collector and super-timeline investigator',
    summary:
      'Build a tool that collects Windows triage evidence with a verifiable chain of custody, parses file-system, registry, event-log, memory, network and cloud sources into one UTC timeline, reconstructs lateral movement, and writes a report whose every finding cites its artefact, evaluated against an intrusion you stage and log yourself.',
    language: 'Python 3.12',
    estimatedHours: 50,
    repoName: 'chronicle-dfir',
    overview: `Investigations fail in the gaps between tools: one parser's times are local and another's are UTC, an artefact is collected but never parsed, a finding cannot be traced back to its source. **chronicle** closes those gaps. It collects, parses, normalises and correlates, and it can show the evidence behind every line of its output.

It has three parts:

- **\`chronicle collect\`** runs on a Windows machine and gathers a triage set: the MFT and \`$UsnJrnl:$J\`, the registry hives with their logs, the event logs, Prefetch, Amcache, SRUM, browser history, scheduled tasks and, optionally, a memory image. It records a **manifest** with the SHA-256 of every file, the tool's version, the collector, the time and the machine's time zone. It writes only to an output location on another volume.
- **\`chronicle build\`** parses the collection into one timeline in UTC: the MFT and the change journal (MP 1), registry artefacts, the event logs, and memory findings (MP 2). It also imports Zeek logs, a CloudTrail export or a Microsoft 365 audit export, and output from Eric Zimmerman's command-line tools where you choose to rely on them (recording their versions). Every row records its source file, its record or offset, and its original timestamp before conversion.
- **\`chronicle investigate\`** answers the standard questions: logons and lateral movement (as a graph in time order), execution, persistence, file activity, anti-forensics (timestomping, cleared logs, deleted tools) and outbound transfers. It writes a forensic report with an evidence list, methods, findings with citations, and limitations.

**The evaluation is a staged intrusion.** Write a staging script that performs and *logs* (with UTC times) at least ten benign steps across two Windows lab VMs and one Linux VM, for example:

- failed then successful logons;
- an RDP session from one VM to the other;
- a new admin account;
- a scheduled task and a service;
- a renamed tool run from Downloads;
- a 200 MB upload to your own server;
- a timestomped file;
- a cleared Security log;
- a cron job on the Linux VM;
- synthetic cloud audit events written in CloudTrail format.

Collect with your tool and run build and investigate. Then measure what was found, against the staging log, automatically.`,
    setup: {
      extensions: [
        ...pythonExtensions,
        'ms-vscode.hexeditor',
        'ms-vscode-remote.remote-wsl',
        'ms-azuretools.vscode-docker',
        'redhat.vscode-yaml',
        'github.vscode-github-actions',
      ],
      toolchain: [
        ...pythonToolchain,
        'Then run `pip install -e ../mftline -e ../memtriage python-registry python-evtx volatility3 pyyaml pytest`.',
        tskToolchain,
        'Zeek in WSL or Docker for the network logs. Optionally, Eric Zimmerman\'s tools for Prefetch, Amcache and SRUM, recorded with their versions.',
        'Three lab VMs (two Windows, one Linux) on a host-only network, plus a small HTTP server you control as the "exfiltration" destination.',
      ],
      structure: `chronicle/
├── chronicle/__main__.py         # collect | build | investigate | evaluate
├── chronicle/collect/            # Windows triage collection and manifest
├── chronicle/parsers/            # mft, usn, registry, evtx, browser, memory, zeek, cloudtrail, m365
├── chronicle/timeline.py         # the normalised event model, UTC conversion
├── chronicle/questions/          # logons, lateral movement, execution, persistence, antiforensics, exfil
├── chronicle/report.py           # forensic report with citations
├── staging/                      # scenario scripts and their UTC logs
├── tests/                        # unit tests and the end-to-end evaluation
├── results/                      # evaluation tables (committed)
└── docs/DESIGN.md`,
      commands: [
        { label: 'Collect on a lab VM', command: 'python -m chronicle collect --out E:/cases/case1 --memory' },
        { label: 'Verify a collection', command: 'python -m chronicle verify E:/cases/case1' },
        { label: 'Build the timeline', command: 'python -m chronicle build E:/cases/case1 --zeek evidence/zeek --cloudtrail evidence/ct.json' },
        { label: 'Investigate and report', command: 'python -m chronicle investigate E:/cases/case1 --report out/report.md' },
        { label: 'Score against the staging log', command: 'python -m chronicle evaluate E:/cases/case1 --staging staging/run1.log' },
      ],
    },
    requirements: [
      'collect refuses to write to the volume it collects from. It reads locked files (the MFT, hives, event logs) through raw volume access or Volume Shadow Copies, writes a manifest with the SHA-256 of every file, and records its own version, the collector\'s account, start and end times, the machine\'s time zone and any errors.',
      '`chronicle verify` recomputes every hash in a manifest and reports any mismatch, missing file or extra file.',
      'Every timeline row has a UTC timestamp, the original value and format, the source file and record (offset, record number, row or key path), the host, an event type and a description. The conversion of local-time sources uses the time zone read from that machine\'s SYSTEM hive.',
      'Parsers cover: MFT and the USN journal; registry (Run keys, services, UserAssist, BAM, ShellBags, USBSTOR); event logs (logons 4624 and 4625 with types, 4672, 4688, 4697 and 7045, 4698, 4720, 4732, 1102 and 104, RDP 1149, 21, 24 and 25); Chromium history; memory findings from memtriage; Zeek conn and dns logs; and CloudTrail JSON.',
      'The lateral-movement question builds a graph from logons, RDP sessions and service installations in time order, and only propagates a compromise forward in time, as in the lesson.',
      'The anti-forensics question reports timestomped files (SI_BEFORE_FN), cleared logs (1102 or 104) with the gap in record numbers, and executables that were run and then deleted (Prefetch or Amcache with no current MFT record).',
      'The exfiltration question ranks outbound transfers by bytes, from Zeek conn.log and from SRUM where available, per host and destination.',
      'The report has the sections from the lesson (scope, evidence with hashes, methods with tool versions, findings, limitations), and every finding cites at least one timeline row by source and record.',
      'evaluate matches each step of a staging log to timeline rows and reports, per step, found or missed, the matching artefacts and the time difference, plus an overall detection rate.',
      'docs/DESIGN.md explains the event model, the time-zone handling, the collection method for locked files, the evaluation results, and at least two steps your tool missed or got wrong, and why.',
    ],
    acceptanceTests: [
      'A collection verifies cleanly after copying to another disk. Changing one byte of one collected file makes `chronicle verify` report exactly that file.',
      'For a staging run of at least 10 steps, at least 9 are found. Every found step whose source is an event log, the MFT or the USN journal matches the staging log time within 2 seconds.',
      'The same scenario staged on a VM set to UTC-5 and on one set to UTC gives identical UTC times for the same steps (within 2 seconds).',
      'The timestomped file is reported as SI_BEFORE_FN, and the cleared Security log is reported with event 1102 and the record-number gap.',
      'The lateral-movement graph contains the staged RDP and network logons between the two Windows VMs, in the staged order, and contains no edge earlier than the first staged compromise.',
      'A test parses the generated report and fails if any finding lacks a citation to a timeline row, or if any required section is missing.',
    ],
    coverage: [
      {
        module: 'forensic-foundations',
        demonstrates: 'Collection with a hashed manifest, verification, a refusal to write to the evidence volume, the time zone recorded, and a report with an evidence list and limitations.',
      },
      {
        module: 'file-system-forensics',
        demonstrates: 'MFT and USN journal parsing, both timestamp sets, deleted entries, timestomp detection, and a UTC super timeline built from many sources.',
      },
      {
        module: 'windows-artefacts',
        demonstrates: 'Registry, event-log, browser and execution artefacts parsed into the timeline and used to answer the logon, execution and persistence questions.',
      },
      {
        module: 'memory-forensics',
        demonstrates: 'memtriage findings from the collected memory image, joined to disk artefacts on the same timeline.',
      },
      {
        module: 'network-host-and-cloud-evidence',
        demonstrates: 'Zeek connection and DNS logs, Linux VM artefacts and CloudTrail-format events merged with the host evidence, and outbound transfers ranked.',
      },
      {
        module: 'incident-response-operations',
        demonstrates: 'Lateral-movement reconstruction, scoping across hosts, a forensic report with cited findings, and an evaluation that measures what the investigation found and missed.',
      },
    ],
    portfolio: [
      'A README with the problem it solves, a short recorded demo of collect, build and investigate on the staged scenario, and the evaluation table.',
      'GitHub Actions CI running the unit tests and an end-to-end test on a small committed sample collection made from your lab, with a status badge.',
      'An open-source license, and a clear statement that the sample evidence comes from staged, benign lab activity and contains no real personal data.',
      'A tagged v1.0.0 release with a changelog.',
      'docs/DESIGN.md, including the evaluation results and the honest list of what the tool misses.',
    ],
    resources: [
      {
        title: 'python-evtx',
        url: 'https://github.com/williballenthin/python-evtx',
        type: 'tool',
        cost: 'free',
        provider: 'Willi Ballenthin',
        note: 'A pure-Python EVTX parser, giving each record\'s XML, record number and timestamp.',
      },
      {
        title: 'python-registry',
        url: 'https://github.com/williballenthin/python-registry',
        type: 'tool',
        cost: 'free',
        provider: 'Willi Ballenthin',
        note: 'Reads offline hives with key last-write times. Replay the transaction logs first, or record that you did not.',
      },
      {
        title: 'plaso (log2timeline)',
        url: 'https://github.com/log2timeline/plaso',
        type: 'tool',
        cost: 'free',
        provider: 'log2timeline project',
        note: 'A mature super-timeline tool to compare your results with. Its parser list is a checklist of sources you might add.',
      },
    ],
    stretchGoals: [
      'Add a Velociraptor-based remote collection mode, and collect from several hosts at once.',
      'Export the timeline to Timesketch for collaborative review.',
      'Add macOS unified logs and Linux journal parsing to the timeline.',
    ],
  },
});
