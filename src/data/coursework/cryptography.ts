import { defineCoursework } from '../define';

const pythonExtensions = ['ms-python.python', 'ms-python.vscode-pylance', 'charliermarsh.ruff'];
const pythonToolchain = [
  'Install Python 3.12 from python.org. Create a virtual environment with `python -m venv .venv` and activate it with `.venv/Scripts/Activate.ps1` in PowerShell.',
  'Then run `pip install pytest cryptography hypothesis`. The cryptography library is used only as a reference to check your own code, never inside it, except where a requirement says so.',
];

export default defineCoursework({
  subjectId: 'cryptography',
  machineProblems: [
    {
      slug: 'mp1-aead-from-spec',
      title: 'ChaCha20-Poly1305 from the RFC, and a padding oracle on your own service',
      afterModule: 'symmetric-encryption',
      coversModules: ['secrecy-and-randomness', 'symmetric-encryption'],
      summary:
        'Implement ChaCha20, Poly1305 and their AEAD construction from RFC 8439 and pass its test vectors. Then build a deliberately vulnerable CBC service locally, break it with a padding-oracle attack, and fix it with encrypt-then-MAC.',
      language: 'Python 3.12',
      estimatedHours: 18,
      overview: `Two skills matter more than any others when working with symmetric cryptography: implementing a primitive *exactly* from its specification, and understanding concretely why unauthenticated encryption fails. This machine problem does both.

**Part 1: an AEAD from the specification.** Implement, in pure Python, everything in RFC 8439:

- the ChaCha20 quarter round, block function and stream encryption;
- the Poly1305 one-time authenticator, with its clamping and arithmetic modulo $2^{130} - 5$;
- Poly1305 key generation from ChaCha20;
- the ChaCha20-Poly1305 AEAD, with its padding and length encoding.

Every function is checked against the RFC's test vectors, and the whole AEAD is cross-checked against the cryptography library on thousands of random inputs. Decryption verifies the tag in constant time *before* releasing any plaintext.

**Part 2: break, then fix, a padding oracle.** Write a small local HTTP service that decrypts AES-CBC tokens with PKCS#7 padding and, like many real services did, returns a different error for bad padding than for a bad token. Then write the attack from the modes lesson. It decrypts any token, and forges a token for a chosen plaintext, using only those error responses, with no access to the key. Finally, fix the service with encrypt-then-MAC (or by switching to your AEAD), and show that the same attack now learns nothing.

The service and the attack run only against each other on your own machine. The point is to understand, at the byte level, why the course insists on authenticated encryption.`,
      setup: {
        extensions: pythonExtensions,
        toolchain: [
          ...pythonToolchain,
          'The padding-oracle service uses only the standard library (http.server) and the cryptography library\'s AES block cipher, and listens on 127.0.0.1 only.',
        ],
        structure: `aead-lab/
├── aead/chacha20.py           # quarter round, block, stream encryption
├── aead/poly1305.py           # clamping, accumulation mod 2^130 - 5
├── aead/aead.py               # ChaCha20-Poly1305 seal and open
├── oracle/server.py           # the deliberately vulnerable CBC token service (127.0.0.1)
├── oracle/attack.py           # decrypt and forge using only the error responses
├── oracle/server_fixed.py     # encrypt-then-MAC version
├── tests/test_vectors.py      # every RFC 8439 vector
├── tests/test_crosscheck.py   # random inputs against the cryptography library
├── tests/test_oracle.py       # attack succeeds on the vulnerable server, fails on the fixed one
└── docs/REPORT.md`,
        commands: [
          { label: 'Run the tests', command: 'python -m pytest -q' },
          { label: 'Start the vulnerable service', command: 'python -m oracle.server --port 8400' },
          { label: 'Run the attack against it', command: 'python -m oracle.attack --url http://127.0.0.1:8400 --token <hex>' },
        ],
      },
      requirements: [
        'chacha20_block(key, counter, nonce) implements section 2.3 of RFC 8439 with 32-bit arithmetic made explicit (masking with 0xffffffff), and matches the block vector in section 2.3.2.',
        'chacha20_encrypt(key, counter, nonce, plaintext) handles any length, including lengths that are not a multiple of 64, and matches the section 2.4.2 vector.',
        'poly1305_mac(key, message) implements section 2.5, including clamping r and adding the high bit to each block, and matches the section 2.5.2 vector.',
        'seal(key, nonce, plaintext, aad) and open(key, nonce, ciphertext, aad) implement section 2.8: the one-time key from block 0, encryption from counter 1, and the MAC over aad, padding, ciphertext, padding and the two 64-bit little-endian lengths.',
        'open compares tags with hmac.compare_digest and raises an exception without returning any plaintext if the tag, the ciphertext, the AAD or the nonce has been changed.',
        'A Hypothesis property test runs at least 2,000 random (key, nonce, plaintext, aad) inputs, including empty plaintexts and AAD, and checks that seal matches the cryptography library\'s ChaCha20Poly1305 and that open inverts it.',
        'The vulnerable service binds to 127.0.0.1, issues AES-128-CBC tokens with a random IV for a JSON body such as {"user": "guest", "role": "user"}, and answers 403 for bad padding and 401 for a valid padding with an invalid body.',
        'The attack recovers the full plaintext of any token by querying only the service, using at most 256 queries per byte (12,288 for a 3-block token), and reports the number of queries used.',
        'The attack forges a valid token for {"user": "guest", "role": "admin"} by working backwards from the last block, and the service accepts it.',
        'The fixed service adds HMAC-SHA-256 over the IV and ciphertext with a separate key, checks it in constant time before decrypting, and gives one uniform error. The same attack then gets no information, which the tests confirm.',
        'docs/REPORT.md explains, with a diagram, why the attack works, why encrypt-then-MAC stops it, and why MAC-then-encrypt as used in old TLS versions still leaked timing (Lucky Thirteen).',
      ],
      acceptanceTests: [
        'ChaCha20 block, section 2.3.2 (key 00 01 ... 1f, nonce 000000090000004a00000000, counter 1): the 64 serialised bytes are 10f1e7e4d13b5915500fdd1fa32071c4c7d1f4c733c068030422aa9ac3d46c4ed2826446079faa0914c2d705d98b02a2b5129cd1de164eb9cbd083e8a2503c4e.',
        'ChaCha20 encryption, section 2.4.2 (same key, nonce 000000000000004a00000000, counter 1, the 114-byte "sunscreen" text): the ciphertext begins 6e2e359a2568f98041ba0728dd0d6981.',
        'Poly1305, section 2.5.2 (key 85d6be7857556d337f4452fe42d506a80103808afb0db2fd4abff6af4149f51b, message "Cryptographic Forum Research Group"): the tag is a8061dc1305136c6c22b8baf0c0127a9.',
        'AEAD, section 2.8.2 (key 80 81 ... 9f, nonce 070000004041424344454647, AAD 50515253c0c1c2c3c4c5c6c7, the sunscreen text): the ciphertext begins d31a8d34648e60db7b86afbc53ef7ec2 and the tag is 1ae10b594f09e26a7e902ecbd0600691.',
        'Flipping any single bit of the ciphertext, the tag or the AAD from the section 2.8.2 vector makes open raise an exception, and no plaintext is returned.',
        'Against the vulnerable service, the attack decrypts a fresh 3-block token in at most 12,288 queries and forges an admin token that the service accepts. Against the fixed service, every modified token gets the same error and the attack gives up having learned no plaintext bytes.',
      ],
      resources: [
        {
          title: 'RFC 8439: ChaCha20 and Poly1305 for IETF Protocols',
          url: 'https://www.rfc-editor.org/rfc/rfc8439',
          type: 'documentation',
          cost: 'free',
          provider: 'IRTF',
          note: 'The specification you implement, with pseudocode and every test vector.',
        },
        {
          title: 'Cryptopals challenges, set 3 (the CBC padding oracle)',
          url: 'https://cryptopals.com/sets/3',
          type: 'interactive',
          cost: 'free',
          provider: 'Cryptopals',
          note: 'A step-by-step version of the padding-oracle attack, useful for checking your understanding before you build the service.',
        },
      ],
      stretchGoals: [
        'Implement XChaCha20-Poly1305 with HChaCha20 (from the IRTF draft) so that random 192-bit nonces are safe, and test it against libsodium\'s test vectors.',
        'Add AES-GCM-SIV (RFC 8452) on top of the library\'s AES block function, and show that encrypting twice with the same nonce reveals only whether the messages were equal.',
        'Measure the timing of your pure-Python Poly1305 tag comparison against a naive == comparison, and show the difference statistically.',
      ],
    },
    {
      slug: 'mp2-public-key-toolkit',
      title: 'A public-key toolkit: RSA-OAEP, X25519 and HKDF, with attacks on your own toys',
      afterModule: 'public-key-cryptography',
      coversModules: ['hashing-randomness-and-number-theory', 'public-key-cryptography'],
      summary:
        'Implement Miller-Rabin, RSA key generation and RSA-OAEP, X25519 and HKDF from their RFCs, interoperate with the cryptography library, build a hybrid encryption tool, and demonstrate two classic failures on your own deliberately weak implementations.',
      language: 'Python 3.12',
      estimatedHours: 22,
      overview: `Public-key cryptography is where the number theory of module 3 becomes the protocols of module 4. In this machine problem you implement the core of a modern public-key toolkit from its specifications, and prove it correct by interoperating with a production library.

**The toolkit.**

- **Primes and RSA.** Miller-Rabin primality testing and 2048-bit RSA key generation (with e = 65537, CRT parameters and checks), then **RSA-OAEP** with SHA-256 exactly as in RFC 8017. Your ciphertexts must decrypt with the cryptography library, and the library's with yours.
- **X25519** from RFC 7748, using the Montgomery ladder with constant-time conditional swaps, passing the RFC's test vectors and agreeing with the library on random keys.
- **HKDF** from RFC 5869 on top of the standard library's HMAC.
- A **hybrid encryption** command-line tool (an "ECIES-style" design). It generates an ephemeral X25519 key, derives an AEAD key with HKDF from the shared secret and both public keys, and encrypts a file with ChaCha20-Poly1305: your MP 1 implementation, or the library's.

**Two failures, on your own code.** Cryptographic failures are easiest to avoid once you have seen them work. Add two deliberately weak "toy" modes, clearly separated from the real code, and break them:

1. **Textbook RSA with e = 3** and no padding, used to send the same message to three recipients: recover the message with the Chinese remainder theorem and an integer cube root (Håstad's broadcast attack). Then show that OAEP defeats the attack.
2. **Schnorr signatures with a reused nonce** in a 2048-bit group: recover the private key from two signatures. Then show that deterministic nonces, as in Ed25519, remove the problem.`,
      setup: {
        extensions: pythonExtensions,
        toolchain: [...pythonToolchain],
        structure: `pktool/
├── pktool/primes.py           # Miller-Rabin, prime generation
├── pktool/rsa.py              # key generation, OAEP (RFC 8017), CRT decryption
├── pktool/x25519.py           # field arithmetic, Montgomery ladder, clamping
├── pktool/hkdf.py             # extract and expand (RFC 5869)
├── pktool/hybrid.py           # seal and open files to an X25519 public key
├── pktool/__main__.py         # keygen | seal | open
├── toys/textbook_rsa.py       # deliberately weak: e = 3, no padding
├── toys/schnorr_reuse.py      # deliberately weak: a fixed nonce
├── attacks/hastad.py
├── attacks/nonce_reuse.py
├── tests/
└── docs/REPORT.md`,
        commands: [
          { label: 'Run the tests', command: 'python -m pytest -q' },
          { label: 'Generate a key pair', command: 'python -m pktool keygen --out alice' },
          { label: 'Encrypt a file to it', command: 'python -m pktool seal --to alice.pub --in notes.txt --out notes.sealed' },
          { label: 'Run the attack demonstrations', command: 'python -m attacks.hastad && python -m attacks.nonce_reuse' },
        ],
      },
      requirements: [
        'is_probable_prime(n, rounds) implements Miller-Rabin with random bases from the secrets module, and rejects even numbers and small-prime multiples quickly by trial division first.',
        'RSA key generation produces two distinct 1024-bit primes with the top two bits set, so n has exactly 2048 bits, uses e = 65537, rejects primes where gcd(e, p - 1) is not 1, and computes d, dP, dQ and qInv. Decryption uses the CRT and checks its result by re-encryption.',
        'RSA-OAEP follows RFC 8017 section 7.1 with SHA-256 and MGF1-SHA-256: the I2OSP and OS2IP conversions, the masked seed and data blocks, and a decryption that returns a single error for every kind of failure.',
        'Keys import from and export to the cryptography library (through the public and private numbers), so tests can encrypt with one implementation and decrypt with the other.',
        'X25519 implements RFC 7748 section 5: decoding with the top bit masked, scalar clamping, a Montgomery ladder of exactly 255 steps with arithmetic conditional swaps (no secret-dependent branches), and encoding of the result.',
        'HKDF implements extract and expand from RFC 5869 with HMAC-SHA-256, rejecting output lengths above 255 × 32 bytes.',
        'The hybrid tool writes a versioned file format: a magic value, the algorithm identifiers, the ephemeral public key and the AEAD ciphertext. The HKDF info binds the algorithm identifiers and both public keys, and the header is the AEAD associated data, so changing any byte makes decryption fail.',
        'The toys live in a separate toys/ package, print a warning when imported, and are never used by pktool.',
        'attacks/hastad.py encrypts one message under three different e = 3 textbook keys, recovers it from the three ciphertexts and public keys alone with the CRT and an integer cube root (Newton\'s method), and shows that the same attack fails against your OAEP.',
        'attacks/nonce_reuse.py signs two messages with the toy\'s fixed nonce, recovers the private key from the public values and signatures alone, forges a third signature that verifies, and shows that two Ed25519 signatures (from the library) of different messages use different R values.',
        'docs/REPORT.md explains each implementation choice that affects security (constant-time ladder, uniform OAEP errors, prime checks), and the two attacks with their lessons.',
      ],
      acceptanceTests: [
        'Miller-Rabin: 2^61 - 1 and 2^127 - 1 are reported prime; 561 (a Carmichael number) and 2^67 - 1 (= 193707721 × 761838257287) are reported composite.',
        'OAEP interoperability: for 200 random messages of 0 to 190 bytes, your ciphertexts decrypt with the library\'s OAEP(MGF1(SHA256), SHA256) using the same key, and the library\'s ciphertexts decrypt with yours. A ciphertext with one bit changed gives the same single error as one with the wrong length.',
        'X25519, RFC 7748 section 5.2: scalar a546e36bf0527c9d3b16154b82465edd62144c0ac1fc5a18506a2244ba449ac4 with u-coordinate e6db6867583030db3594c1a424b15f7c726624ec26b3353b10a903a6d0ab1c4c gives c3da55379de9c6908e94ea4df28d084f32eccf03491c71f754b4075577a28552. Also, the iterated test with 1,000 iterations from the same section passes, and 200 random key pairs agree with the library.',
        'HKDF, RFC 5869 test case 1 (IKM 22 bytes of 0x0b, salt 000102...0c, info f0f1...f9, L = 42): the output is 3cb25f25faacd57a90434f64d0362f2a2d2d0a90cf1a5a4c5db02d56ecc4c5bf34007208d5b887185865.',
        'The hybrid tool round-trips files of 0 bytes, 1 byte and 10 MB, and opening fails if any byte of the header, ephemeral key, ciphertext or tag is changed, or if the wrong private key is used.',
        'Håstad: the attack recovers a 100-byte message sent to three e = 3 textbook recipients, and recovers nothing from three OAEP ciphertexts of the same message. Nonce reuse: the recovered private key matches the toy\'s, and the forged signature verifies.',
      ],
      resources: [
        {
          title: 'RFC 8017: PKCS #1: RSA Cryptography Specifications Version 2.2',
          url: 'https://www.rfc-editor.org/rfc/rfc8017',
          type: 'documentation',
          cost: 'free',
          provider: 'IETF',
          note: 'Section 7.1 specifies OAEP exactly, and appendix B.2 MGF1.',
        },
        {
          title: 'RFC 7748: Elliptic Curves for Security',
          url: 'https://www.rfc-editor.org/rfc/rfc7748',
          type: 'documentation',
          cost: 'free',
          provider: 'IRTF',
          note: 'X25519, with the Montgomery ladder pseudocode and test vectors.',
        },
        {
          title: 'RFC 5869: HMAC-based Extract-and-Expand Key Derivation Function (HKDF)',
          url: 'https://www.rfc-editor.org/rfc/rfc5869',
          type: 'documentation',
          cost: 'free',
          provider: 'IETF',
          note: 'A three-page specification, with test cases in appendix A.',
        },
      ],
      stretchGoals: [
        'Implement Ed25519 signing and verification from RFC 8032 and pass its test vectors, including test 1 (secret key 9d61b19d..., public key d75a9801...), whose signature of the empty message begins e5564300c360ac72.',
        'Add RSA-PSS signatures (RFC 8017 section 8.1) and check them against the library.',
        'Mount Bleichenbacher\'s 1998 attack on a toy PKCS#1 v1.5 decryption oracle you write yourself, and count the queries it needs.',
      ],
    },
  ],
  finalProject: {
    slug: 'final-pqvault',
    title: 'pqvault: an end-to-end encrypted shared vault with post-quantum key exchange',
    summary:
      'Design, specify, implement and analyse an end-to-end encrypted file vault shared by a small team: signed identities, hybrid X25519 + ML-KEM-768 key exchange, chunked authenticated encryption, a signed Merkle-tree index that detects rollback, member removal with re-keying, threshold recovery and algorithm agility.',
    language: 'Python 3.12',
    estimatedHours: 50,
    repoName: 'pqvault',
    overview: `This project brings the whole course together in one system, the kind of design a cryptographer is asked to build and review. **pqvault** lets a small team share an encrypted vault of files stored on an **untrusted server**. The server stores whatever it is given, and may try to read files, change them, roll the vault back to an old state, or show different members different versions. Members trust only each other's identity keys.

**The design.**

- **Identities.** Each member has an Ed25519 signing key, and an X25519 and ML-KEM-768 key pair for receiving keys. Their public keys are bound together by a signature, and pinned by fingerprint, so a malicious server cannot substitute keys unnoticed.
- **Key distribution.** The vault key is wrapped to each member with a **hybrid KEM**: X25519 and ML-KEM-768 shared secrets combined with HKDF, bound to both parties' identities, so that the scheme is secure if either component is. ML-KEM comes from the kyber-py package, which is suitable for learning but not constant-time, and the design keeps it behind an interface so that a production implementation can replace it.
- **Files.** Each file is split into chunks and encrypted with an AEAD under a per-file key derived from the vault key. Chunk indices and a final-chunk flag are bound as associated data, so chunks cannot be reordered, dropped or truncated undetected.
- **Integrity of the whole vault.** The vault state is a **Merkle tree** over file metadata, and every change produces a new root with an increasing version number, signed by the member who made it. Clients remember the latest version they have seen and reject anything older (rollback) or a fork (two different roots with the same version).
- **Membership.** Removing a member creates a new vault key epoch: new files use the new key and existing files are re-wrapped, with the trade-off between lazy and eager re-encryption documented.
- **Recovery.** The vault key for each epoch can be recovered with any 3 of 5 recovery shares (Shamir, your own implementation over a prime field) held by designated members.
- **Agility.** Every object carries algorithm identifiers, and the design shows how a new KEM or signature scheme can be introduced without breaking old vaults.

The deliverable is as much the **specification and security analysis** as the code. The analysis states each goal precisely, gives the argument for why the design meets it and the assumptions it rests on, and admits what it does not protect against.`,
    setup: {
      extensions: [...pythonExtensions, 'ms-vscode.hexeditor'],
      toolchain: [
        ...pythonToolchain,
        'Then run `pip install kyber-py` for ML-KEM-768 (FIPS 203). It is a pure-Python reference implementation: not constant-time, and for learning only.',
        'The "server" is a local directory or a small local HTTP service you write. No cloud storage is needed.',
        'Your HKDF and Shamir code from the course may be reused. Use the cryptography library for Ed25519, X25519 and ChaCha20-Poly1305 (or AES-GCM) in the real code paths.',
      ],
      structure: `pqvault/
├── pqvault/identity.py        # Ed25519, X25519 and ML-KEM keys; signed key bundles; fingerprints
├── pqvault/kem.py             # the hybrid KEM combiner, behind an algorithm-agile interface
├── pqvault/chunks.py          # chunked AEAD with indices and a final flag
├── pqvault/merkle.py          # Merkle tree, inclusion proofs, signed roots
├── pqvault/vault.py           # epochs, membership, file operations, rollback and fork checks
├── pqvault/recovery.py        # 3-of-5 Shamir shares of each epoch key
├── pqvault/server.py          # untrusted storage (directory or local HTTP)
├── pqvault/__main__.py        # init | add-member | remove-member | put | get | ls | recover
├── tests/adversary/           # a malicious server: tamper, reorder, roll back, fork, swap keys
├── docs/SPEC.md               # formats, key schedule, protocol flows
└── docs/SECURITY.md           # goals, threat model, arguments, assumptions, limitations`,
      commands: [
        { label: 'Create a vault', command: 'python -m pqvault init --name team --members alice.pub,bob.pub,carol.pub' },
        { label: 'Add and fetch a file', command: 'python -m pqvault put report.pdf && python -m pqvault get report.pdf' },
        { label: 'Remove a member', command: 'python -m pqvault remove-member carol' },
        { label: 'Run the tests, including the malicious server', command: 'python -m pytest -q' },
      ],
    },
    requirements: [
      'docs/SPEC.md defines every message and file format byte by byte (with algorithm identifiers and version numbers), the full key schedule with every HKDF label, and the flows for init, put, get, add-member, remove-member and recover. It is precise enough for an independent implementation.',
      'Each member\'s identity is a signed bundle of their X25519 and ML-KEM-768 public keys under their Ed25519 key. Members are pinned by fingerprint, and a bundle that changes for a pinned member is rejected with a clear warning.',
      'The hybrid KEM derives the wrapping key as HKDF over both shared secrets, the ML-KEM ciphertext, the ephemeral X25519 public key and both identities\' fingerprints, and its tests show that it still produces a correct key, and fails safely, when either component\'s output is replaced by random bytes.',
      'Files are encrypted in chunks of a fixed size (for example 64 KiB) with per-file keys from HKDF. Each chunk\'s associated data includes the file ID, the chunk index and a final-chunk flag, so reordering, removing, duplicating or truncating chunks is detected.',
      'The vault index is a Merkle tree over (file ID, name, size, key epoch, content hash). Each update produces a signed root with an increasing version number. Clients store the highest version they have verified, and reject older roots (rollback) and conflicting roots with the same version (fork).',
      'Removing a member starts a new epoch with a fresh random vault key wrapped only to the remaining members. The removed member cannot decrypt anything added afterwards. The re-encryption policy for existing files is configurable and documented.',
      'Each epoch key is split into 5 Shamir shares with threshold 3 over a prime field larger than 2^256, wrapped to the five recovery holders. `recover` reconstructs the key from any three shares, and fails with two.',
      'All randomness comes from the secrets module or the operating system. Every comparison of tags or secrets is constant-time. Keys at rest are protected with a passphrase through Argon2id or scrypt.',
      'A malicious-server test suite (tests/adversary) tampers with chunks, swaps chunks between files, replays old index roots, presents a fork to two members, substitutes a member\'s key bundle, and drops files from the index. Each attack is detected, with a specific error.',
      'docs/SECURITY.md states the threat model and each security goal (confidentiality, integrity, rollback and fork detection, forward security after member removal, post-quantum confidentiality of key distribution), gives an argument and the assumptions for each, and lists the limitations honestly. The limitations include the server seeing metadata such as sizes and access times, the not-constant-time ML-KEM implementation, and what a member can do before being removed.',
    ],
    acceptanceTests: [
      'Alice creates a vault with Bob and Carol, adds three files (0 bytes, 100 KB and 5 MB), and Bob and Carol fetch byte-identical copies on separate client state directories.',
      'Every attack in the adversary suite is detected: flipping one bit in any chunk, swapping chunk 2 and 3 of a file, truncating the last chunk, moving a chunk between files, replaying the index from two versions ago, showing Bob version 7 with one file and Carol version 7 with another, and replacing Carol\'s key bundle.',
      'After Carol is removed, a file added by Alice cannot be decrypted with Carol\'s keys and her copy of the old epoch key. Bob can still read every file, old and new.',
      'With the ML-KEM shared secret replaced by random bytes on the recipient\'s side, unwrapping fails cleanly. The same happens with the X25519 secret replaced. Neither case reveals the vault key or crashes.',
      'With any 3 of the 5 recovery shares, `recover` restores the epoch key and the vault opens. With any 2, it fails.',
      'A vault written with algorithm identifiers for the current suite still opens after a second suite (for example ML-KEM-1024) is added, and new items use the new suite when configured.',
    ],
    coverage: [
      {
        module: 'secrecy-and-randomness',
        demonstrates: 'A precise threat model with goals stated as properties, all randomness from the operating system CSPRNG, and stream encryption used only with unique nonces.',
      },
      {
        module: 'symmetric-encryption',
        demonstrates: 'Chunked authenticated encryption with associated data binding file, index and final-chunk flag, and constant-time tag checks.',
      },
      {
        module: 'hashing-randomness-and-number-theory',
        demonstrates: 'HKDF key schedules with labelled key separation, a Merkle tree for integrity of the whole vault, passphrase protection with a memory-hard KDF, and Shamir sharing over a prime field.',
      },
      {
        module: 'public-key-cryptography',
        demonstrates: 'Ed25519-signed identity bundles and index roots, X25519 key agreement, and pinned fingerprints against key substitution.',
      },
      {
        module: 'cryptographic-protocols',
        demonstrates: 'An authenticated key-distribution protocol bound to identities, rollback and fork detection, forward security after member removal, and 3-of-5 threshold recovery.',
      },
      {
        module: 'post-quantum-and-real-world',
        demonstrates: 'A hybrid X25519 + ML-KEM-768 KEM with a tested combiner, algorithm agility for future migration, and an honest security document covering implementation limits.',
      },
    ],
    portfolio: [
      'A README with a one-page overview of the design, a diagram of the key hierarchy, and a recorded session of the command-line tool.',
      'docs/SPEC.md and docs/SECURITY.md, written for a reviewer who has never seen the code.',
      'GitHub Actions running the tests, including the malicious-server suite, with a status badge.',
      'A prominent statement that pqvault is a learning project that has not been professionally reviewed and must not protect real secrets, plus an open-source license.',
      'A tagged v1.0.0 release with a changelog.',
    ],
    resources: [
      {
        title: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard',
        url: 'https://csrc.nist.gov/pubs/fips/203/final',
        type: 'documentation',
        cost: 'free',
        provider: 'NIST',
        note: 'The ML-KEM interface (KeyGen, Encaps, Decaps), key and ciphertext sizes, and the input checks a caller must perform.',
      },
      {
        title: 'kyber-py',
        url: 'https://github.com/GiacomoPope/kyber-py',
        type: 'documentation',
        cost: 'free',
        provider: 'Giacomo Pope',
        note: 'A pure-Python implementation of ML-KEM. Read its warning about constant time, and keep it behind your KEM interface.',
      },
      {
        title: 'RFC 9954: Hybrid Key Exchange in TLS 1.3',
        url: 'https://www.rfc-editor.org/rfc/rfc9954',
        type: 'documentation',
        cost: 'free',
        provider: 'IETF',
        note: 'The reasoning for combining classical and post-quantum shared secrets, which applies directly to your combiner.',
      },
    ],
    stretchGoals: [
      'Model the key-distribution and member-removal flows in ProVerif or Tamarin, and check secrecy of new epoch keys against a removed member.',
      'Add a transparency log of identity bundles, so that a server showing different keys to different members is detected automatically.',
      'Replace Ed25519 for index signatures with a hybrid of Ed25519 and ML-DSA, and measure the size cost.',
    ],
  },
});
