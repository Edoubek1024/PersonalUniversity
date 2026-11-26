import { defineSubject } from '../define';

export default defineSubject({
  id: 'cryptography',
  title: 'Cryptography',
  category: 'cs',
  tagline:
    'Learn what cryptography actually guarantees and why: security definitions and reductions, symmetric and public-key primitives, real protocols such as TLS 1.3 and Signal, zero knowledge and secret sharing, and the move to post-quantum cryptography.',
  description: `Cryptography is the part of security with proofs. It lets two people who have never met agree on a secret over a public network, detect any change to a message, and prove who sent it, with guarantees that rest on precisely stated assumptions rather than on hoping an attacker is not clever. It is also the part of security where small mistakes are catastrophic: a reused nonce, an unauthenticated ciphertext or a biased random number has broken systems built from perfectly sound algorithms.

This subject follows the structure of the leading university courses, Stanford's CS 255 (Dan Boneh) and MIT's graduate cryptography course, using Boneh and Shoup's free textbook *A Graduate Course in Applied Cryptography*. It starts with what security *means*: perfect secrecy, computational security, and security games with adversaries. It then builds the symmetric toolkit (pseudorandom generators, block ciphers, encryption modes, MACs and authenticated encryption), hash functions and key derivation, and the number theory behind public-key cryptography: Diffie-Hellman, RSA, signatures and elliptic curves. The later modules cover the protocols built from these parts (TLS 1.3, end-to-end encrypted messaging, commitments and zero-knowledge proofs, secret sharing and multi-party computation) and the frontier: the quantum threat, NIST's post-quantum standards ML-KEM, ML-DSA and SLH-DSA, migration, implementation attacks, and the history of real breaks.

Cybersecurity's applied cryptography module teaches you to *use* these primitives correctly. This course explains *why* they are designed as they are, how to reason about whether a construction is secure, and how they fail. You will implement primitives from their RFCs and check them against official test vectors, mount the classic attacks (many-time pads, padding oracles, nonce reuse, broadcast RSA) against your own toy systems, and finish by building an end-to-end encrypted vault with hybrid post-quantum key exchange.

One rule runs through all of it: implement primitives to *learn*, but in production use vetted libraries. The coursework makes that distinction explicit.`,
  difficulty: 'advanced',
  estimatedHours: 73,
  prerequisites: ['discrete-mathematics', 'cybersecurity'],
  recommendedBackground: [
    'Modular arithmetic and basic probability (Discrete Mathematics, Probability and Statistics)',
    'Python, including bytes and integers',
    'Helpful: Number Theory, and the applied cryptography module of Cybersecurity',
  ],
  tags: ['security', 'cryptography', 'provable-security', 'post-quantum', 'protocols', 'number-theory'],
  core: false,
  modules: [
    {
      slug: 'secrecy-and-randomness',
      title: 'Secrecy and Randomness',
      description:
        'What it means for encryption to be secure: perfect secrecy and its limits, computational security and negligible advantage, and pseudorandom generators as the first primitive.',
      lessons: [
        {
          slug: 'what-cryptography-promises',
          title: 'What cryptography promises',
          summary:
            'The goals of cryptography, adversary models, security definitions as games between a challenger and an adversary, Kerckhoffs\'s principle, and why classical ciphers fell.',
          estimatedMinutes: 150,
          objectives: [
            'State the core goals (confidentiality, integrity, authenticity) and which primitives provide each',
            'Describe an adversary by its goal and its powers (ciphertext-only, known-plaintext, chosen-plaintext, chosen-ciphertext)',
            'Read a security definition written as a game, and say what "advantage" means',
            'Explain why substitution and Vigenère ciphers are broken by frequency analysis',
          ],
          concepts: [
            'Confidentiality, integrity, authenticity',
            'Kerckhoffs\'s principle: only the key is secret',
            'Attack models: ciphertext-only, known-plaintext, chosen-plaintext (CPA), chosen-ciphertext (CCA)',
            'Security games: challenger, adversary, experiment, advantage',
            'The security parameter',
            'Frequency analysis; the key space is not the whole story',
            'Provable security: reductions to hard problems',
          ],
          explanation: `Cryptography offers three main guarantees. **Confidentiality** means only the intended parties can read a message (encryption). **Integrity** and **authenticity** mean any change to a message is detected, and its origin is known (MACs and signatures). Everything else in the subject (key exchange, zero knowledge, secret sharing) builds on these.

Modern cryptography follows **Kerckhoffs's principle**: a system must stay secure even if everything about it except the key is public. Algorithms are published, studied and attacked for years. Their security rests entirely on the key, which can be changed if it leaks. A design can be kept secret only once, until it is reverse-engineered.

To say a scheme is "secure", you must say *secure against what*. An attacker is described by a **goal** (learn anything about the plaintext, forge a message, recover the key) and by **powers**:

- **Ciphertext-only**: sees only encrypted messages.
- **Known-plaintext**: knows some plaintext and ciphertext pairs.
- **Chosen-plaintext (CPA)**: can get any plaintext of its choice encrypted.
- **Chosen-ciphertext (CCA)**: can also get chosen ciphertexts decrypted.

Real systems often hand attackers these powers. A web server encrypts attacker-supplied data, and a decryption endpoint answers whether a ciphertext was valid.

Definitions are written as **games**. A challenger picks a key and runs an experiment with the adversary: for example, the adversary submits two messages, the challenger encrypts one of them chosen at random, and the adversary must guess which. The adversary's **advantage** is how much better than a coin flip it does. A scheme is secure if every *efficient* adversary has only negligible advantage (next lessons). This framing turns "secure" into something you can prove, usually by a **reduction**: if an adversary could break the scheme, you could use it to break a problem believed to be hard, such as distinguishing a block cipher from a random permutation, or computing discrete logarithms.

**Classical ciphers** show why rigour is needed. A monoalphabetic substitution cipher has 26! (about 2^88) keys, far too many to try, yet it falls in minutes to **frequency analysis**: the most common ciphertext letter is probably *e*. The Vigenère cipher, which shifts letters by a repeating keyword, resisted for centuries but falls once the key length is found, because each position is then a simple shift. A huge key space is necessary but nowhere near sufficient. Security comes from definitions, not from complexity.

Work through chapter 2 of Boneh and Shoup and the first week of the Coursera course. Mike Rosulek's *The Joy of Cryptography* presents the same ideas through code-like "libraries".`,
          resources: [
            {
              title: 'A Graduate Course in Applied Cryptography (Boneh and Shoup)',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'The course textbook, free online. Chapter 2 covers encryption, perfect security and attack games.',
              primary: true,
            },
            {
              title: 'Stanford CS 255: Introduction to Cryptography',
              url: 'https://crypto.stanford.edu/~dabo/cs255/',
              type: 'course',
              cost: 'free',
              provider: 'Stanford University (Dan Boneh)',
              note: 'The course this subject follows: lecture schedule, handouts and programming projects.',
            },
            {
              title: 'The Joy of Cryptography (Mike Rosulek)',
              url: 'https://joyofcryptography.com/',
              type: 'textbook',
              cost: 'free',
              provider: 'Mike Rosulek, Oregon State University',
              note: 'An undergraduate text that writes security definitions as interchangeable code libraries. Excellent for intuition.',
            },
          ],
          exercises: [
            {
              slug: 'attack-models',
              title: 'Which attack model?',
              prompt: 'Name the attack model each attacker has, and say why it matters.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: 'A passive eavesdropper records encrypted Wi-Fi traffic.',
                  answer: 'Ciphertext-only (often known-plaintext too, because protocol headers are predictable). Any scheme must resist at least this.',
                },
                {
                  prompt: 'An attacker makes a victim\'s browser send requests containing attacker-chosen text, alongside the victim\'s secret cookie, over the same encrypted connection.',
                  answer: 'Chosen-plaintext: the attacker controls part of what is encrypted. This is the model behind attacks such as BEAST and CRIME, which is why CPA security is the minimum for encryption.',
                },
                {
                  prompt: 'A server decrypts any ciphertext sent to it and returns a different error when the padding is invalid.',
                  answer: 'Chosen-ciphertext: the attacker learns something about the decryption of ciphertexts it chooses. This enables padding-oracle attacks, so the scheme must be CCA-secure (in practice, authenticated encryption).',
                },
              ],
            },
            {
              slug: 'break-vigenere',
              title: 'Break a Vigenère cipher',
              prompt:
                'Write a Python program that breaks a Vigenère cipher on English text: estimate the key length with the index of coincidence (or Kasiski examination), then recover each key letter by frequency analysis against English letter frequencies. Test it by encrypting a few paragraphs of a public-domain book with a random 7-letter key and recovering the key from the ciphertext alone.',
              kind: 'coding',
              difficulty: 2,
              hint: 'For each candidate length L, split the ciphertext into L columns and average their index of coincidence. English text is about 0.066 and random text about 0.038, so the right L stands out. For each column, try all 26 shifts and pick the one whose letter distribution has the smallest chi-squared distance from English.',
            },
          ],
          selfAssessment: [
            {
              question: 'State Kerckhoffs\'s principle, and give two reasons it is the right design rule.',
              answerOutline:
                'Security should depend only on the secrecy of the key, not of the algorithm. Algorithms leak (reverse engineering, insiders), cannot be changed easily, and benefit from public analysis. Keys are small and can be rotated.',
            },
            {
              question: 'What is a security game, and what is the adversary\'s advantage?',
              answerOutline:
                'An experiment between a challenger holding the key and an adversary with defined powers, ending with the adversary trying to win (for example guessing which message was encrypted). Advantage measures how much better than random guessing it does.',
            },
            {
              question: 'Why does a large key space not make a cipher secure?',
              answerOutline: 'Attacks need not search the key space. Structure (such as letter frequencies preserved by substitution) can reveal the plaintext or key directly.',
            },
          ],
          quiz: [
            {
              question: 'A substitution cipher has about 2^88 possible keys. Why is it insecure anyway?',
              options: [
                'Frequency analysis recovers the plaintext without searching the keys, because each letter is always replaced by the same symbol',
                '2^88 is small enough to search quickly',
                'Its algorithm is public',
                'It uses no key',
              ],
              answer: 0,
              explanation:
                'The structure leaks: letter frequencies survive encryption. Publishing the algorithm is not the problem, since Kerckhoffs says it should be public anyway.',
            },
            {
              question: 'In which attack model does the adversary get to have ciphertexts of its choice decrypted?',
              options: ['Ciphertext-only', 'Known-plaintext', 'Chosen-plaintext', 'Chosen-ciphertext'],
              answer: 3,
              explanation: 'That is CCA, the strongest standard model. CPA only lets the adversary obtain encryptions of chosen plaintexts.',
            },
          ],
        },
        {
          slug: 'perfect-secrecy',
          title: 'Perfect secrecy and the one-time pad',
          summary:
            'Shannon\'s definition of perfect secrecy, the one-time pad that achieves it, the theorem that the key must be as long as the message, and how reusing a pad destroys it.',
          estimatedMinutes: 150,
          objectives: [
            'State Shannon\'s definition of perfect secrecy, and prove that the one-time pad meets it',
            'Explain why perfect secrecy requires a key at least as long as the message',
            'Show how reusing a one-time pad (a many-time pad) leaks the XOR of the plaintexts, and exploit it',
            'Explain why the one-time pad is malleable, and so provides no integrity',
          ],
          concepts: [
            'Perfect secrecy: the ciphertext gives no information about the plaintext',
            'The one-time pad: c = m XOR k, with k uniform and used once',
            'Shannon\'s theorem: |K| at least |M|',
            'Many-time pad: c1 XOR c2 = m1 XOR m2',
            'Crib dragging with known plaintext',
            'Malleability: flipping ciphertext bits flips plaintext bits',
            'Why practical encryption needs computational security',
          ],
          explanation: `Claude Shannon gave the first rigorous definition of secure encryption in 1949. A scheme has **perfect secrecy** if the ciphertext reveals *nothing* about the plaintext: for every two messages $m_0, m_1$ and every ciphertext $c$, the probability that $c$ is the encryption of $m_0$ equals the probability that it is the encryption of $m_1$, over the random choice of key. An adversary with unlimited computing power learns nothing by looking at $c$.

The **one-time pad** achieves it. Choose a key $k$ uniformly at random, as long as the message, and encrypt by XOR: $c = m \\oplus k$. For any $m$ and $c$ there is exactly one key, $k = m \\oplus c$, mapping one to the other, so every plaintext is equally consistent with any ciphertext.

Perfect secrecy has a steep price. **Shannon's theorem** says that any perfectly secret scheme must have at least as many keys as messages, so keys must be as long as the messages, and they cannot be reused. Sharing that much key material securely is as hard as sharing the messages themselves. That is why practical cryptography settles for **computational** security, the subject of the next lesson.

The "one-time" is essential. If the same pad encrypts two messages, then
$$c_1 \\oplus c_2 = (m_1 \\oplus k) \\oplus (m_2 \\oplus k) = m_1 \\oplus m_2$$
The key cancels out, leaving the XOR of two plaintexts. Natural language and structured data are so redundant that $m_1 \\oplus m_2$ usually reveals both. If an attacker knows or guesses part of one message (a *crib*, such as a standard header), the matching part of the other message falls straight out. The Soviet reuse of one-time pads, exploited by the US Venona project, and modern stream-cipher nonce reuse, as in WEP, are the same mistake.

The one-time pad is also **malleable**. Flipping bit $i$ of the ciphertext flips bit $i$ of the decrypted plaintext, so an attacker who knows the message format can change "pay 100" to "pay 900" without knowing the key. Perfect secrecy says nothing about integrity, a lesson that returns throughout the course.

\`\`\`interactive
python
{"title": "Break a many-time pad", "caption": "Two messages were encrypted with the same pad. You know the first message. Recover the second. Then try it with only a guessed crib of the first few characters."}
---
c1 = bytes.fromhex("c4d1d1c4c6ce85c4d185c1c4d2cb8484")
c2 = bytes.fromhex("d7c0d1d7c0c4d185c4d185cbcacacb84")
known_p1 = b"attack at dawn!!"

def xor(a: bytes, b: bytes) -> bytes:
    return bytes(x ^ y for x, y in zip(a, b))

def recover_p2(c1, c2, p1) -> bytes:
    # your code here
    return b""

print(recover_p2(c1, c2, known_p1))
# --- tests ---
assert recover_p2(c1, c2, known_p1) == b"retreat at noon!", "c1 XOR c2 XOR p1 gives p2"
assert xor(xor(c1, known_p1), c1) == known_p1, "XOR is its own inverse"
assert recover_p2(c1, c2, known_p1)[:6] == xor(xor(c1, c2), b"attack")[:6], "even a 6-byte crib reveals the matching 6 bytes of the other message"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 2: perfect security and the one-time pad',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Section 2.2 defines perfect security, proves the one-time pad meets it, and proves Shannon\'s key-length theorem.',
              primary: true,
            },
            {
              title: 'Cryptography I (Coursera)',
              url: 'https://www.coursera.org/learn/crypto',
              type: 'course',
              cost: 'freemium',
              provider: 'Stanford University on Coursera (Dan Boneh)',
              note: 'Free to audit. Week 1 covers the one-time pad, stream ciphers and the many-time pad attack.',
            },
          ],
          exercises: [
            {
              slug: 'otp-proof',
              title: 'Prove the one-time pad is perfectly secret',
              prompt:
                'Using the definition, prove that the one-time pad over n-bit messages is perfectly secret: for any messages m0, m1 and ciphertext c, show that Pr[E(k, m0) = c] = Pr[E(k, m1) = c] when k is uniform. Then show that if the key is chosen from only half of all n-bit strings, perfect secrecy fails, by giving m0, m1 and c that violate the definition.',
              kind: 'derivation',
              difficulty: 2,
              answer:
                'For any m and c, E(k, m) = c exactly when k = m XOR c, a single key, so the probability is 2^-n for every m, which is the same for m0 and m1. If keys come from a set K with |K| = 2^(n-1), fix m0 and take any c = m0 XOR k0 with k0 in K. Since fewer than 2^n keys exist, some m1 has m1 XOR c not in K, so Pr[E(k, m1) = c] = 0 while Pr[E(k, m0) = c] is positive.',
            },
            {
              slug: 'malleability',
              title: 'Change the amount without the key',
              prompt:
                'A bank sends the one-time-pad-encrypted message "PAY 0100 TO ALICE" (ASCII). You intercept the ciphertext and know the format. Which bytes do you XOR, with what value, to make it decrypt to "PAY 0900 TO ALICE"? What does this show about the one-time pad?',
              kind: 'problem',
              difficulty: 1,
              answer:
                'The 6th character (index 5) changes from "1" (0x31) to "9" (0x39), so XOR ciphertext byte 5 with 0x31 XOR 0x39 = 0x08. Everything else stays. The one-time pad gives confidentiality but no integrity: ciphertexts are malleable, so encryption must be combined with authentication.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define perfect secrecy.',
              answerOutline: 'For all messages m0, m1 and every ciphertext c, Pr[E(k, m0) = c] = Pr[E(k, m1) = c] over a random key: the ciphertext gives no information about which message was sent.',
            },
            {
              question: 'Why can a one-time pad never be reused?',
              answerOutline: 'Two ciphertexts under one pad XOR to the XOR of the plaintexts, removing the key. Redundancy in the messages, or a known crib, then reveals them.',
            },
            {
              question: 'What does Shannon\'s theorem say, and why does it push us to computational security?',
              answerOutline: 'A perfectly secret scheme needs at least as many keys as messages, so keys as long as everything they protect. Distributing such keys is impractical, so real systems accept security against efficient adversaries only.',
            },
          ],
          quiz: [
            {
              question: 'Two messages are encrypted with the same one-time pad. What does c1 XOR c2 equal?',
              options: ['The key', 'm1 XOR m2', 'Zero', 'Random noise with no information'],
              answer: 1,
              explanation: 'The key appears twice and cancels, leaving the XOR of the plaintexts, which leaks a great deal because messages are redundant.',
            },
            {
              question: 'Which statement about the one-time pad is true?',
              options: [
                'It provides integrity as well as secrecy',
                'It can safely encrypt many messages with one key',
                'It is perfectly secret, but an attacker can change the plaintext predictably by flipping ciphertext bits',
                'Its key can be shorter than the message',
              ],
              answer: 2,
              explanation: 'Perfect secrecy holds only for one use and gives no integrity: XOR is malleable. Shannon\'s theorem rules out shorter keys.',
            },
          ],
        },
        {
          slug: 'computational-security',
          title: 'Computational security',
          summary:
            'Security against efficient adversaries: the security parameter, negligible functions, advantage, concrete security levels such as 128 bits, and the birthday bound that halves security against collisions.',
          estimatedMinutes: 180,
          objectives: [
            'Define negligible functions and efficient (polynomial-time) adversaries',
            'Express security as a bound on advantage for given time and queries (concrete security)',
            'Translate key and output sizes into security levels, accounting for brute force, the birthday bound and Grover\'s algorithm',
            'Compute birthday collision probabilities, and explain why 64-bit blocks and tags are too small',
          ],
          concepts: [
            'Efficient adversary: runs in polynomial time in the security parameter',
            'Negligible: smaller than any inverse polynomial',
            'Asymptotic vs concrete security (time t, queries q, advantage epsilon)',
            'Security level in bits: 2^128 operations as the modern minimum',
            'Brute force: 2^n for an n-bit key',
            'Birthday bound: collisions after about 2^(n/2) samples',
            'Grover\'s algorithm halves symmetric security against quantum attackers',
          ],
          explanation: `Perfect secrecy is impractical, so modern cryptography asks for less: security against adversaries with **realistic computing power**. A scheme is secure if every **efficient** adversary (one running in time polynomial in the **security parameter** $\\lambda$, roughly the key length) has only **negligible** advantage. A function is negligible if it shrinks faster than every inverse polynomial, like $2^{-\\lambda}$. The asymptotic definition makes proofs clean. Practice needs **concrete security**: a statement such as "any adversary running in time $t$ and making $q$ queries has advantage at most $\\epsilon(t, q)$", with numbers attached.

The usual currency is **bits of security**. A scheme has 128-bit security if the best known attack needs about $2^{128}$ operations. To give a feel for it: $2^{128}$ AES evaluations, at a billion billion ($10^{18}$) per second, would take about $10^{13}$ years, roughly a thousand times the age of the universe. Brute force on an $n$-bit key costs $2^n$, so a well-designed 128-bit cipher offers 128-bit security, but other attacks can do better than brute force, and that is what cryptanalysis looks for.

The most important shortcut is the **birthday bound**. Among $n$ random values drawn from $N$ possibilities, the probability of some collision is
$$1 - \\prod_{i=0}^{n-1}\\left(1 - \\frac{i}{N}\\right) \\approx 1 - e^{-n^2/(2N)}$$
so collisions become likely after about $\\sqrt{N}$ draws. In a room of 23 people, two probably share a birthday. For an $n$-bit hash, a collision costs only about $2^{n/2}$ work, which is why collision-resistant hashes need 256-bit outputs for 128-bit security. It also bounds anything with random-looking values that must not repeat. A 64-bit block cipher used in CBC mode starts leaking after about $2^{32}$ blocks (32 GB), which the 2016 Sweet32 attack exploited against 3DES and Blowfish in TLS and VPNs. Random 96-bit nonces become risky after about $2^{32}$ messages under one key.

**Quantum computers** change the numbers. Grover's algorithm searches $N$ possibilities in about $\\sqrt{N}$ steps, halving the security of symmetric keys, so AES-256 is recommended for long-term protection. Shor's algorithm breaks RSA and elliptic-curve cryptography outright (module 6).

\`\`\`interactive
python
{"title": "The birthday bound", "caption": "Compute the exact collision probability for n samples from N values. Check 23 birthdays, then 2^16 samples from 2^32 values (about 39%), and find how many 32-bit values give a 50% chance."}
---
import math

def collision_probability(n, N):
    # exact: 1 - product over i < n of (1 - i/N)
    return 0.0

def samples_for_half(N):
    # approximation: sqrt(2 N ln 2), rounded up
    return 0

print(round(collision_probability(23, 365), 4), samples_for_half(2**32))
# --- tests ---
assert round(collision_probability(23, 365), 4) == 0.5073, "23 people give a 50.7% chance of a shared birthday"
assert round(collision_probability(2**16, 2**32), 2) == 0.39, "sqrt(N) samples give about 1 - e^(-1/2), roughly 39%"
assert samples_for_half(365) == 23, "the approximation gives 23 for birthdays"
assert samples_for_half(2**32) == 77163, "about 77,000 random 32-bit values give even odds of a collision"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 2.3: computational ciphers and semantic security',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Semantic security, negligible functions and the mathematical details of attack games.',
              primary: true,
            },
            {
              title: 'Sweet32: Birthday attacks on 64-bit block ciphers in TLS and OpenVPN',
              url: 'https://sweet32.info/',
              type: 'article',
              cost: 'free',
              provider: 'Karthikeyan Bhargavan and Gaëtan Leurent (Inria)',
              note: 'A real attack that follows directly from the birthday bound on 64-bit blocks.',
            },
          ],
          exercises: [
            {
              slug: 'security-levels',
              title: 'What is the security level?',
              prompt: 'Give the approximate classical security level, in bits, for each.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Brute-forcing a 128-bit AES key.', answer: '128 bits (about 2^128 trials). Against Grover\'s algorithm on a quantum computer, about 64.' },
                { prompt: 'Finding any collision in SHA-256.', answer: '128 bits: the birthday bound gives about 2^(256/2).' },
                { prompt: 'Forging a 64-bit MAC tag by guessing.', answer: '64 bits per attempt in the worst case, and an online attacker with many tries does better. 64-bit tags are considered too short for most uses.' },
              ],
            },
            {
              slug: 'nonce-budget',
              title: 'How many messages per key?',
              prompt:
                'AES-GCM is used with random 96-bit nonces. If you want the probability of any nonce repeating under one key to stay below 2^-32, roughly how many messages can you encrypt before changing the key? Show the calculation with the approximation p ≈ n^2 / (2N).',
              kind: 'derivation',
              difficulty: 2,
              answer:
                'With N = 2^96, n^2 / 2^97 ≤ 2^-32 gives n^2 ≤ 2^65, so n ≤ about 2^32.5, roughly 6 billion messages. NIST guidance limits random-nonce GCM to 2^32 invocations per key for this reason.',
            },
          ],
          selfAssessment: [
            {
              question: 'What is a negligible function, and why is it the right notion of "too small to matter"?',
              answerOutline:
                'A function smaller than 1/p(lambda) for every polynomial p, eventually, like 2^-lambda. Polynomially many attempts at a negligible-probability event still succeed only with negligible probability.',
            },
            {
              question: 'Explain the birthday bound, and give one consequence for hash functions and one for block ciphers.',
              answerOutline:
                'Collisions among random n-bit values appear after about 2^(n/2) samples. Hashes need twice the output length of the target security level (SHA-256 for 128 bits), and 64-bit block ciphers leak after about 2^32 blocks (Sweet32).',
            },
            {
              question: 'How does Grover\'s algorithm affect key sizes?',
              answerOutline: 'It searches N keys in about sqrt(N) quantum steps, halving the effective bits of symmetric keys, so 256-bit keys are used for long-term security against quantum attackers.',
            },
          ],
          quiz: [
            {
              question: 'Roughly how many hash evaluations does a generic collision attack on a 160-bit hash need?',
              options: ['2^160', '2^80', '2^40', '160'],
              answer: 1,
              explanation: 'The birthday bound gives about 2^(160/2) = 2^80. That is why 160-bit hashes such as SHA-1 offer at most 80-bit collision resistance, and SHA-1 is in fact broken below even that.',
            },
            {
              question: 'Why did the Sweet32 attack target 3DES and Blowfish rather than AES?',
              options: [
                'Their 64-bit blocks repeat (by the birthday bound) after about 2^32 blocks, which long-lived connections reach',
                'Their keys are only 56 bits long',
                'They are not used in TLS',
                'AES has no block size',
              ],
              answer: 0,
              explanation: 'Block size, not key size, sets the birthday limit for modes like CBC. AES\'s 128-bit blocks push the limit to about 2^64 blocks.',
            },
          ],
        },
        {
          slug: 'prgs-and-stream-ciphers',
          title: 'Pseudorandom generators and stream ciphers',
          summary:
            'Stretching a short key into a long keystream: pseudorandom generators, semantic security of stream ciphers, ChaCha20, why nonces must never repeat, and why weak generators such as LFSRs fail.',
          estimatedMinutes: 180,
          objectives: [
            'Define a pseudorandom generator by indistinguishability from random',
            'Prove, at the level of a reduction sketch, that a stream cipher built from a secure PRG is semantically secure for one message',
            'Explain how nonces let one key encrypt many messages, and what nonce reuse does',
            'Describe ChaCha20\'s design, and why linear generators such as LFSRs are insecure',
          ],
          concepts: [
            'PRG: a short seed stretched to a long output indistinguishable from random',
            'Distinguishers and the PRG advantage',
            'Stream cipher: c = m XOR G(k)',
            'Semantic security for one message, by reduction',
            'Nonces: G(k, nonce) for many messages; reuse is a many-time pad',
            'ChaCha20: ARX design, 256-bit key, 96-bit nonce, 32-bit block counter',
            'LFSRs and linear complexity; RC4 biases',
          ],
          explanation: `The one-time pad needs a key as long as the message. A **pseudorandom generator** (PRG) fixes that by stretching a short random seed into a long output that *looks* random to every efficient observer. Formally, $G$ is secure if no efficient **distinguisher**, given either $G(s)$ for a random seed $s$ or a truly random string of the same length, can tell which it got with more than negligible advantage.

A **stream cipher** uses the PRG output as a pad: $c = m \\oplus G(k)$. It cannot be perfectly secret (the key is short), but it is **semantically secure**: no efficient adversary learns anything about the plaintext. The proof is a typical **reduction**. Suppose an adversary $A$ could tell encryptions of $m_0$ and $m_1$ apart. Build a distinguisher for $G$: given a string $r$, compute $m_b \\oplus r$ and run $A$ on it. If $r$ is truly random, this is a one-time pad and $A$ has no advantage. If $r = G(s)$, it is the stream cipher and $A$ has its advantage. So $A$'s advantage turns into an equal advantage against $G$, contradicting $G$'s security. Learning to read and write such arguments is the core skill of this course.

One key must usually encrypt many messages, so real stream ciphers take a **nonce** (number used once) as well: the keystream is $G(k, \\text{nonce})$. The nonce need not be secret, but it must **never repeat** under the same key. A repeat gives the same keystream twice, which is exactly the many-time pad of the last lesson. WEP's 24-bit initialisation vectors repeated within hours on a busy network, and nonce reuse still breaks deployed systems today.

**ChaCha20**, designed by Daniel Bernstein and standardised in RFC 8439, is the leading modern stream cipher. Its state is a 4 × 4 matrix of 32-bit words: constants, a 256-bit key, a 32-bit block counter and a 96-bit nonce. Twenty rounds of additions, rotations and XORs (an *ARX* design) scramble the state, and adding the original state produces 64 bytes of keystream per block. ARX operations run in constant time in software, which avoids the cache-timing problems of table-based ciphers, and that is a large part of why ChaCha20 is used on mobile devices and in TLS. You will implement it in MP 1.

Weak generators fail by having **structure**. A linear-feedback shift register (LFSR) is fast in hardware, but its output satisfies linear equations: after seeing about twice its length in output bits, the Berlekamp-Massey algorithm reconstructs the whole register. GSM's A5/1 and the DVD encryption scheme CSS fell to attacks on LFSR-based designs. RC4, once ubiquitous, has statistical **biases** in its early output bytes that enabled practical attacks on WEP and TLS, and it is now prohibited in TLS.`,
          resources: [
            {
              title: 'RFC 8439: ChaCha20 and Poly1305 for IETF Protocols',
              url: 'https://www.rfc-editor.org/rfc/rfc8439',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'Section 2 specifies the quarter round, the block function and encryption, with test vectors. You implement it in MP 1.',
              primary: true,
            },
            {
              title: 'Boneh and Shoup, chapter 3: stream ciphers',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'PRG security, the reduction proof for stream ciphers, and case studies including RC4 and LFSR-based designs.',
            },
          ],
          exercises: [
            {
              slug: 'bad-prgs',
              title: 'Which generators are secure?',
              prompt: 'G is a secure PRG from n bits to 2n bits. Is each G\' a secure PRG? Give a distinguisher, or a reduction sketch.',
              kind: 'derivation',
              difficulty: 3,
              parts: [
                {
                  prompt: 'G\'(s) = G(s) with its last bit removed.',
                  answer: 'Secure. A distinguisher for G\' can be used on G\'s output with the last bit dropped, and dropping a bit of a random string leaves a random string, so any advantage transfers to G.',
                },
                {
                  prompt: 'G\'(s) = G(s) XOR (1, 1, ..., 1), the output with every bit flipped.',
                  answer: 'Secure. Flipping all bits is a fixed, invertible map that sends uniform strings to uniform strings, so a distinguisher for G\' flips the bits back and distinguishes G.',
                },
                {
                  prompt: 'G\'(s) = G(s) followed by the XOR of all the bits of G(s) (2n + 1 bits).',
                  answer:
                    'Insecure. The last bit always equals the parity of the first 2n bits. A distinguisher checks this, and succeeds every time on G\', but only half the time on random strings: advantage 1/2.',
                },
              ],
            },
            {
              slug: 'lfsr-break',
              title: 'Reconstruct an LFSR from its output',
              prompt:
                'Implement a 16-bit Fibonacci LFSR with taps of your choice, generate 64 output bits from a random seed, and write the Berlekamp-Massey algorithm (over GF(2)) to recover the shortest LFSR producing them. Show that it predicts the next 1,000 bits exactly. Then explain in two sentences why this makes LFSRs on their own useless as stream ciphers.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Berlekamp-Massey maintains a connection polynomial C(x) and updates it whenever the next bit disagrees with its prediction (the discrepancy). With 2L bits of output from a length-L LFSR, it returns the exact feedback polynomial. Represent polynomials as lists of 0s and 1s, or as Python integers.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define a secure PRG.',
              answerOutline: 'A deterministic, efficient function from short seeds to longer outputs, such that no efficient distinguisher can tell G(s) for random s from a uniformly random string, except with negligible advantage.',
            },
            {
              question: 'Sketch the reduction proving that a stream cipher from a secure PRG is semantically secure.',
              answerOutline:
                'Given an adversary A that distinguishes encryptions of m0 and m1, build a PRG distinguisher that takes r, gives A the value m_b XOR r and uses A\'s guess. On random r this is a one-time pad, so A has no advantage. On G(s), A\'s advantage carries over, contradicting G\'s security.',
            },
            {
              question: 'What happens when a stream-cipher nonce repeats under one key?',
              answerOutline: 'The same keystream encrypts two messages, giving a many-time pad: c1 XOR c2 = m1 XOR m2, which leaks both plaintexts.',
            },
          ],
          quiz: [
            {
              question: 'Why is a single LFSR unsuitable as a stream cipher?',
              options: [
                'It is too slow',
                'It needs a 512-bit key',
                'Its output is linear, so a short stretch of output reveals the whole register (Berlekamp-Massey), and all future output with it',
                'It cannot produce more than 64 bits',
              ],
              answer: 2,
              explanation: 'Linearity is the fatal structure: about 2L output bits determine a length-L LFSR. Secure stream ciphers use non-linear designs such as ChaCha20\'s ARX rounds.',
            },
            {
              question: 'In ChaCha20, what must be unique for every message encrypted under the same key?',
              options: ['The key', 'The plaintext', 'The ciphertext length', 'The nonce'],
              answer: 3,
              explanation: 'The key may encrypt many messages, provided each uses a different nonce (and the block counter does not wrap). The nonce does not have to be secret.',
            },
          ],
        },
      ],
    },
    {
      slug: 'symmetric-encryption',
      title: 'Block Ciphers and Symmetric Encryption',
      description:
        'From pseudorandom functions and permutations to AES, the modes that turn a block cipher into encryption, chosen-plaintext security, message authentication codes, and authenticated encryption as the right default.',
      lessons: [
        {
          slug: 'prfs-prps-and-block-ciphers',
          title: 'PRFs, PRPs and block ciphers',
          summary:
            'Block ciphers as pseudorandom permutations: the PRF and PRP definitions, the switching lemma, Feistel networks and DES, the substitution-permutation design of AES, and exhaustive search.',
          estimatedMinutes: 180,
          objectives: [
            'Define pseudorandom functions and permutations by indistinguishability from random ones',
            'State the PRF/PRP switching lemma, and explain when a block cipher can be used as a PRF',
            'Describe the Feistel structure of DES and the substitution-permutation structure of AES',
            'Explain why DES fell to exhaustive search, and why triple DES and AES replaced it',
          ],
          concepts: [
            'PRF: a keyed function indistinguishable from a random function',
            'PRP: a keyed permutation indistinguishable from a random permutation (a block cipher)',
            'Switching lemma: advantage difference at most q^2 / 2^(n+1)',
            'Feistel networks: invertible whatever the round function',
            'DES: 56-bit key, 64-bit block, 16 Feistel rounds',
            'AES: 128-bit block; 128, 192 or 256-bit keys; 10, 12 or 14 rounds of SubBytes, ShiftRows, MixColumns, AddRoundKey',
            'Exhaustive search, triple DES, and meet-in-the-middle',
          ],
          explanation: `A **block cipher** encrypts fixed-size blocks: AES maps 128-bit blocks to 128-bit blocks under a key. The right way to think about one is as a **pseudorandom permutation** (PRP): for a random key, the permutation $E_k$ should be indistinguishable from a permutation chosen uniformly at random from all permutations of 128-bit strings. An adversary can query it on inputs of its choice and still has only negligible advantage. A **pseudorandom function** (PRF) is the same idea for functions that need not be invertible.

The **switching lemma** says a secure PRP is also a secure PRF, up to a birthday term: an adversary making $q$ queries to an $n$-bit PRP gains at most $q^2 / 2^{n+1}$ extra advantage from the fact that a permutation never repeats outputs. For AES's 128-bit block this is negligible until about $2^{64}$ queries, which is why AES can be used as a PRF in practice, and why the 64-bit blocks of DES and 3DES are a problem.

Block ciphers are built from many **rounds** of a simple keyed transformation.

**DES** (1977) uses a **Feistel network**: split the block into halves $(L, R)$, and each round maps them to $(R, L \\oplus F(k_i, R))$. A Feistel network is invertible *whatever the round function $F$ is*, since you simply run the rounds backwards, so designers can make $F$ as non-linear as they like. DES's design was sound, but its 56-bit key was not. The EFF's purpose-built Deep Crack machine searched the whole key space within days in 1998. **Triple DES** (encrypt, decrypt, encrypt under different keys) extended its life. Its effective strength is only about 112 bits, because a **meet-in-the-middle** attack trades memory for time, and that is also why double encryption gives almost nothing over single encryption.

**AES** (Rijndael, standardised in 2001) is a **substitution-permutation network**. Each round applies:

- *SubBytes*, a non-linear S-box on each byte;
- *ShiftRows* and *MixColumns*, linear mixing that spreads every bit across the block within two rounds;
- *AddRoundKey*, XOR with a round key derived from the key schedule.

There are 10, 12 or 14 rounds for 128, 192 and 256-bit keys. After more than two decades of analysis, the best attacks on full AES are barely better than brute force, so its security in practice comes down to key size and correct use. Modern processors have **AES-NI** instructions that compute rounds in hardware, in constant time.

A block cipher alone is not an encryption scheme. It handles one block, and it is deterministic. The next lesson turns it into one.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 4: block ciphers',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'PRPs and PRFs, the switching lemma, DES, AES, exhaustive search and meet-in-the-middle.',
              primary: true,
            },
            {
              title: 'FIPS 197: Advanced Encryption Standard (AES)',
              url: 'https://csrc.nist.gov/pubs/fips/197/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The specification, with a worked example of every round in appendix B and test vectors in appendix C.',
            },
          ],
          exercises: [
            {
              slug: 'feistel-inverse',
              title: 'Invert a Feistel network',
              prompt:
                'Write a 4-round Feistel network on 64-bit blocks in Python, with a round function F(k, x) = the first 4 bytes of SHA-256(k + x), which is not invertible at all. Implement decryption, show that it inverts encryption on 10,000 random blocks, and explain in one paragraph why this works even though F cannot be inverted.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'Each round maps (L, R) to (R, L XOR F(k_i, R)). Given the output (L\', R\'), you know R = L\' and can recompute F(k_i, R), so L = R\' XOR F(k_i, R). Decryption therefore runs the rounds in reverse order with the same round keys, and only ever evaluates F forwards, never inverts it.',
            },
            {
              slug: 'meet-in-the-middle',
              title: 'Why double encryption fails',
              prompt:
                'Explain the meet-in-the-middle attack on double encryption, c = E(k2, E(k1, m)), with n-bit keys, given one known plaintext and ciphertext pair. How much time and memory does it need compared with brute-forcing 2n bits, and what does that mean for 2DES?',
              kind: 'derivation',
              difficulty: 2,
              answer:
                'Encrypt m under every k1 and store the 2^n results in a table. Decrypt c under every k2 and look each result up. A match gives a candidate (k1, k2), confirmed on a second pair. That costs about 2^(n+1) operations and 2^n memory, instead of 2^(2n). For 2DES (n = 56) that is about 2^57 work, barely more than single DES, which is why triple encryption is used instead.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define a secure PRP, and explain why a block cipher is modelled as one.',
              answerOutline:
                'A keyed permutation that no efficient adversary with query access can distinguish from a uniformly random permutation. A block cipher is a keyed permutation on blocks, and its security goal is exactly that its outputs look like those of a random permutation.',
            },
            {
              question: 'Why is a Feistel network invertible whatever its round function?',
              answerOutline: 'Each round leaves one half unchanged as the next round\'s other half, so the round function\'s output can be recomputed from the output and XORed away. Decryption only evaluates F forwards.',
            },
            {
              question: 'What does the switching lemma say, and why does block size matter?',
              answerOutline:
                'A PRP is a good PRF except for about q^2 / 2^(n+1) advantage from the absence of collisions. Small blocks make this birthday term significant after about 2^(n/2) queries, which is 2^32 for 64-bit blocks.',
            },
          ],
          quiz: [
            {
              question: 'Why did DES become insecure?',
              options: [
                'Its 56-bit key could be searched exhaustively with dedicated hardware',
                'Its Feistel structure is not invertible',
                'Its S-boxes were published',
                'It has a 256-bit block',
              ],
              answer: 0,
              explanation: 'The design held up well, but 2^56 keys is searchable: the EFF\'s Deep Crack did it in 1998. Publishing the S-boxes is required by Kerckhoffs\'s principle.',
            },
            {
              question: 'Which AES operation provides the non-linearity in each round?',
              options: ['ShiftRows', 'MixColumns', 'AddRoundKey', 'SubBytes (the S-box)'],
              answer: 3,
              explanation: 'SubBytes applies a non-linear S-box to each byte. ShiftRows and MixColumns are linear mixing steps, and AddRoundKey is a linear XOR with the round key.',
            },
          ],
        },
        {
          slug: 'modes-and-cpa-security',
          title: 'Modes of operation and CPA security',
          summary:
            'Turning a block cipher into encryption: chosen-plaintext security, why deterministic encryption fails it, ECB, CBC with random IVs, CTR mode, and the attacks that follow from predictable IVs and repeated nonces.',
          estimatedMinutes: 180,
          objectives: [
            'State IND-CPA security, and prove that any deterministic encryption scheme fails it',
            'Explain ECB, CBC and CTR modes, with their IV or nonce requirements',
            'Explain the BEAST-style attack on CBC with predictable IVs',
            'Compare CBC and CTR in parallelism, padding, and the consequences of IV or nonce misuse',
          ],
          concepts: [
            'IND-CPA: indistinguishability under chosen-plaintext attack',
            'Deterministic encryption is never CPA-secure',
            'ECB: patterns preserved (the "ECB penguin")',
            'CBC: c_i = E(k, m_i XOR c_(i-1)); random, unpredictable IV; padding',
            'CTR: keystream from E(k, nonce || counter); nonce uniqueness',
            'Predictable IVs: chosen-plaintext attacks such as BEAST',
            'Security bounds: limits on data encrypted per key',
          ],
          explanation: `To encrypt many messages under one key, we need a stronger definition than semantic security for one message. **IND-CPA** security gives the adversary an encryption oracle: it can obtain encryptions of any messages it likes, then submits two messages $m_0, m_1$ and receives the encryption of one. It must guess which. A scheme is CPA-secure if no efficient adversary does better than a coin flip by more than a negligible amount.

**No deterministic scheme can be CPA-secure.** If encrypting the same message always gives the same ciphertext, the adversary simply asks the oracle to encrypt $m_0$ and compares. So secure encryption must be **randomised**, through a random IV, or **stateful**, through a nonce.

**ECB** (electronic codebook) encrypts each block independently: $c_i = E(k, m_i)$. It is deterministic even within one message, so equal plaintext blocks give equal ciphertext blocks. The famous "ECB penguin", an image encrypted in ECB mode, still shows the penguin's outline. Never use ECB to encrypt data.

**CBC** (cipher block chaining) XORs each plaintext block with the previous ciphertext block before encrypting:
$$c_0 = IV, \\quad c_i = E(k, m_i \\oplus c_{i-1})$$
With a uniformly random, **unpredictable** IV, CBC is CPA-secure. If the IV is predictable, the proof fails and so does the scheme. In TLS 1.0, each record's IV was the last ciphertext block of the previous record, and the BEAST attack (2011) used that to guess secret cookie bytes through chosen plaintexts. CBC needs **padding** to a whole number of blocks, typically PKCS#7, and padding creates the decryption oracles of the authenticated-encryption lesson. Encryption is sequential, though decryption can run in parallel.

**CTR** (counter) mode turns the block cipher into a stream cipher: the keystream is $E(k, \\text{nonce} \\| 1), E(k, \\text{nonce} \\| 2), \\ldots$, XORed with the plaintext. It needs no padding, runs fully in parallel, and is CPA-secure as long as no nonce and counter pair is **ever reused** under a key. Reuse gives a many-time pad. AES-GCM is CTR mode with authentication added.

Security proofs also give **limits**. CBC and CTR with a 128-bit block cipher are secure up to about $2^{64}$ blocks per key by the birthday bound, and in practice keys are rotated long before that. With 64-bit blocks the limit is about $2^{32}$, as Sweet32 showed.

Neither CBC nor CTR provides integrity. Both are malleable, which the next two lessons fix.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 5: chosen-plaintext attacks',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'CPA security, randomised and nonce-based encryption, and the CBC and CTR security proofs and bounds.',
              primary: true,
            },
            {
              title: 'NIST SP 800-38A: Recommendation for Block Cipher Modes of Operation',
              url: 'https://csrc.nist.gov/pubs/sp/800/38/a/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The specifications of ECB, CBC, CFB, OFB and CTR, with test vectors for AES.',
            },
          ],
          exercises: [
            {
              slug: 'ecb-detection',
              title: 'Detect ECB from ciphertext alone',
              prompt:
                'Using the cryptography library, encrypt a 64 KB bitmap image (or any data with repeated 16-byte blocks) with AES in ECB mode and in CBC mode with a random IV. Write a function that, given only a ciphertext, guesses whether it was ECB by counting repeated 16-byte blocks. Test it on 100 random ECB and CBC ciphertexts of structured data, and report its accuracy.',
              kind: 'coding',
              difficulty: 1,
              answer:
                'Count the duplicate 16-byte blocks in the ciphertext. Structured plaintext under ECB produces many repeats, while CBC with a random IV produces essentially none (a repeat would need a 128-bit collision). Accuracy should be close to 100% on structured data. This is the essence of why deterministic modes fail CPA security.',
            },
            {
              slug: 'cbc-vs-ctr',
              title: 'CBC or CTR?',
              prompt: 'Answer each question.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A developer uses CBC with an IV of 16 zero bytes for every message. What goes wrong?',
                  answer: 'Encryption becomes deterministic for messages that share a first block, so equal prefixes produce equal ciphertext prefixes. This fails CPA security and leaks which messages share a beginning.',
                },
                {
                  prompt: 'A developer uses CTR with a counter that restarts at zero for every message, with the same key. What goes wrong?',
                  answer: 'Every message gets the same keystream: a many-time pad. c1 XOR c2 = m1 XOR m2, which breaks confidentiality outright. Each message needs a unique nonce.',
                },
                {
                  prompt: 'Which mode lets you encrypt the blocks of a large file on many CPU cores at once?',
                  answer: 'CTR: each keystream block depends only on the nonce and counter, so blocks are independent. CBC encryption is sequential, because each block depends on the previous ciphertext.',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why can no deterministic encryption scheme be CPA-secure?',
              answerOutline: 'The adversary asks the encryption oracle for the encryption of m0, then compares it with the challenge ciphertext. Equal means m0, unequal means m1, so it wins with certainty.',
            },
            {
              question: 'What does CBC need from its IV, and what happens if the IV is predictable?',
              answerOutline:
                'A uniformly random, unpredictable IV for each message. A predictable IV lets a chosen-plaintext attacker craft inputs whose first block cancels the IV and test guesses about secret blocks, as BEAST did.',
            },
            {
              question: 'Give the CTR mode encryption formula and its main requirement.',
              answerOutline: 'c_i = m_i XOR E(k, nonce || i). Each nonce and counter combination must never be reused under the same key.',
            },
          ],
          quiz: [
            {
              question: 'Why does an image encrypted with AES in ECB mode still show its outline?',
              options: [
                'AES is broken',
                'The key was too short',
                'ECB encrypts equal plaintext blocks to equal ciphertext blocks, so areas of the same colour stay visible as patterns',
                'Images cannot be encrypted',
              ],
              answer: 2,
              explanation: 'The cipher is fine. The mode is deterministic per block, so structure survives. Randomised modes such as CBC or CTR, used correctly, hide it.',
            },
            {
              question: 'Which property must a CBC IV have for CPA security?',
              options: [
                'It must be secret',
                'It must be unpredictable to the attacker (uniformly random for each message)',
                'It must equal the last ciphertext block of the previous message',
                'It must be all zeros',
              ],
              answer: 1,
              explanation: 'The IV need not be secret and is usually sent with the ciphertext, but it must be unpredictable. TLS 1.0\'s chained IVs were predictable, which is what BEAST exploited.',
            },
          ],
        },
        {
          slug: 'macs',
          title: 'Message authentication codes',
          summary:
            'Integrity with a shared key: existential unforgeability under chosen-message attack, MACs from PRFs, the pitfalls of CBC-MAC, HMAC, one-time Carter-Wegman MACs such as Poly1305, and constant-time verification.',
          estimatedMinutes: 180,
          objectives: [
            'Define MAC security (existential unforgeability under chosen-message attack)',
            'Build a MAC from a PRF, and explain why raw CBC-MAC is insecure for variable-length messages',
            'Describe the HMAC construction and why it resists length extension',
            'Explain Carter-Wegman MACs and Poly1305, and why tags must be compared in constant time',
          ],
          concepts: [
            'MAC: Sign(k, m) gives tag t; Verify(k, m, t)',
            'EUF-CMA: no forgery on a new message, even after seeing tags on chosen messages',
            'PRF as MAC for fixed-length inputs',
            'CBC-MAC: secure for fixed lengths only; extension forgery',
            'HMAC: H((k XOR opad) || H((k XOR ipad) || m))',
            'Carter-Wegman: universal hash plus a one-time pad; Poly1305',
            'Constant-time comparison; replay needs extra measures',
          ],
          explanation: `Encryption hides messages but does not protect them from change. A **message authentication code** (MAC) does: a sender with key $k$ computes a tag $t = \\text{MAC}(k, m)$, and the receiver recomputes it and rejects the message if it differs.

The security definition is **existential unforgeability under chosen-message attack** (EUF-CMA). The adversary may obtain valid tags for any messages it chooses, and wins if it produces a valid tag for *any* message it did not query. The goal is strong: even forging a tag on a meaningless message counts as a break.

**Any secure PRF is a secure MAC** for fixed-length messages: just output $F(k, m)$, since predicting a random function's output on a new input is hopeless. The question is how to handle long and variable-length messages.

**CBC-MAC** runs CBC with a zero IV and outputs the last block. It is secure for messages of one *fixed* length, but not for variable lengths. Given the tag $t$ of a one-block message $m$, the tag of the two-block message $m \\| (m \\oplus t)$ is again $t$, so it can be forged without the key. Standardised fixes such as CMAC apply a different key or transformation to the last block.

**HMAC** builds a MAC from a hash function:
$$\\text{HMAC}(k, m) = H\\big((k \\oplus \\text{opad}) \\,\\|\\, H((k \\oplus \\text{ipad}) \\,\\|\\, m)\\big)$$
The outer hash is what defeats **length extension**: with Merkle-Damgård hashes such as SHA-256, knowing $H(k \\| m)$ lets an attacker compute $H(k \\| m \\| \\text{padding} \\| x)$ without the key, so the naive "hash the key and the message" MAC is broken. HMAC is secure if the hash's compression function behaves as a PRF, and HMAC-SHA256 is the workhorse MAC of the internet.

**Carter-Wegman** MACs are fast. A *universal hash* (a keyed function with few collisions, such as polynomial evaluation) compresses the message, and the result is masked with a one-time pad. **Poly1305** evaluates the message as a polynomial modulo the prime $2^{130} - 5$, and in ChaCha20-Poly1305 the one-time key comes from the ChaCha20 keystream. Its key must *never* be reused, which the AEAD construction guarantees.

Two practical points:

- **Compare tags in constant time.** A comparison that stops at the first differing byte leaks, through timing, how many leading bytes were right, and that lets an attacker build a forgery byte by byte. Use \`hmac.compare_digest\` or the library's verify function.
- **MACs do not stop replay.** A valid message can be sent again. Include sequence numbers, timestamps or nonces under the MAC.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 6: message integrity',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'MAC security, PRF-based MACs, CBC-MAC and its fixes, and the variable-length forgery.',
              primary: true,
            },
            {
              title: 'RFC 2104: HMAC',
              url: 'https://www.rfc-editor.org/rfc/rfc2104',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'The HMAC definition, the ipad and opad constants, and the rationale.',
            },
          ],
          exercises: [
            {
              slug: 'cbc-mac-forgery',
              title: 'Forge a CBC-MAC',
              prompt:
                'Implement raw CBC-MAC with AES (from the cryptography library, in ECB mode on single blocks) and a zero IV. Obtain the tag t of a one-block message m. Without using the key, construct a two-block message whose tag is also t, and verify it. Then show that CMAC (the cryptography library implements it) rejects the same forgery.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'The forged message is m || (m XOR t). CBC-MAC computes E(k, m) = t, then E(k, (m XOR t) XOR t) = E(k, m) = t again, so the tag is t. CMAC treats the last block differently (XOR with a derived subkey before the final encryption), which breaks this relation.',
            },
            {
              slug: 'length-extension',
              title: 'Why H(key || message) is not a MAC',
              prompt:
                'A web API authenticates requests with tag = SHA-256(secret || query). An attacker sees one valid query, "user=alice&amount=10", and its tag. Explain how a length-extension attack lets them produce a valid tag for a query that ends in "&amount=10000", without the secret, and name two designs that prevent it.',
              kind: 'problem',
              difficulty: 2,
              answer:
                'SHA-256 processes blocks iteratively, and the tag is its internal state after hashing secret || query || padding. The attacker restarts the hash from that state and continues with "&amount=10000", producing the valid tag for secret || query || padding || "&amount=10000". Knowing only the secret\'s length (or guessing it) is enough. Prevent it with HMAC-SHA256, or with a hash immune to length extension such as SHA-3 or BLAKE2 in keyed mode.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define EUF-CMA security for a MAC.',
              answerOutline: 'After obtaining tags on any messages of its choice, no efficient adversary can produce a valid tag for a message it did not query, except with negligible probability.',
            },
            {
              question: 'Why is raw CBC-MAC insecure for variable-length messages?',
              answerOutline: 'Given the tag t of m, the two-block message m || (m XOR t) has the same tag t, a forgery that needs no key. Only fixed-length use, or a fixed variant such as CMAC, is secure.',
            },
            {
              question: 'Why must MAC tags be compared in constant time?',
              answerOutline:
                'An early-exit comparison takes longer when more leading bytes match, so an attacker measuring response times can find the correct tag byte by byte and forge it.',
            },
          ],
          quiz: [
            {
              question: 'Which construction is vulnerable to length-extension forgeries when used as a MAC?',
              options: ['SHA-256(key || message)', 'HMAC-SHA256(key, message)', 'CMAC with AES', 'Poly1305 with a fresh one-time key'],
              answer: 0,
              explanation:
                'With a Merkle-Damgård hash, the digest is the internal state, so anyone can continue hashing after the secret-prefixed message. HMAC\'s outer hash, CMAC and Poly1305 are designed to avoid this.',
            },
            {
              question: 'What does a MAC on its own not protect against?',
              options: [
                'Modification of the message',
                'Forgery of new messages',
                'Bit flips in transit',
                'Replay of an old, valid message',
              ],
              answer: 3,
              explanation:
                'A replayed message carries a valid tag. Protocols add sequence numbers, timestamps or nonces under the MAC to detect replays.',
            },
          ],
        },
        {
          slug: 'authenticated-encryption',
          title: 'Authenticated encryption and CCA security',
          summary:
            'Why encryption needs integrity: chosen-ciphertext attacks, malleability and padding oracles, authenticated encryption and why it implies CCA security, encrypt-then-MAC, and AEAD modes such as AES-GCM and ChaCha20-Poly1305.',
          estimatedMinutes: 210,
          objectives: [
            'Define CCA security and authenticated encryption (CPA security plus ciphertext integrity)',
            'Show how malleability and padding oracles break unauthenticated encryption under chosen-ciphertext attack',
            'Explain why encrypt-then-MAC is secure and MAC-then-encrypt can fail',
            'Use AEAD correctly: nonces, associated data, and the consequences of nonce reuse in GCM',
          ],
          concepts: [
            'IND-CCA: the adversary may decrypt any ciphertext except the challenge',
            'Malleability: predictable changes to plaintext through ciphertext',
            'Padding oracles: decryption error messages as an oracle',
            'Authenticated encryption = CPA security + ciphertext integrity, which implies CCA security',
            'Generic composition: encrypt-then-MAC (secure), MAC-then-encrypt (fragile), encrypt-and-MAC (insecure)',
            'AEAD: associated data authenticated but not encrypted',
            'GCM nonce reuse leaks the authentication key; misuse-resistant AES-GCM-SIV',
          ],
          explanation: `CPA security is not enough, because real attackers can usually make the receiver decrypt ciphertexts of their choosing and watch what happens: an error, a crash, a different response time. **IND-CCA** security gives the adversary a decryption oracle for every ciphertext except the challenge. It is the right target for any encryption used in a protocol.

Unauthenticated modes fail it badly. They are **malleable**. In CBC, flipping a bit of $c_{i-1}$ flips the same bit of the decrypted $m_i$ (and garbles $m_{i-1}$). Flipping a bit of the IV flips that bit of the first plaintext block and nothing else. An attacker who knows the format can change "pay 0100" to "pay 0900".

Worse, a **padding oracle** turns decryption errors into full plaintext recovery. CBC decryption checks PKCS#7 padding, and if the receiver reveals whether the padding was valid (through an error code or timing), the attacker can modify the previous block byte by byte until the padding is valid. That reveals each plaintext byte in at most 256 queries. Serge Vaudenay described the attack in 2002, and it went on to break ASP.NET, many web frameworks and TLS (Lucky 13, POODLE). You will implement it against your own server in MP 1.

The fix is **authenticated encryption** (AE). A scheme is AE if it is CPA-secure *and* has **ciphertext integrity**: no efficient adversary can produce a new ciphertext that decrypts successfully. AE **implies CCA security**, because the decryption oracle becomes useless: any ciphertext the attacker modifies or invents is rejected.

Building AE from parts, **encrypt-then-MAC** (encrypt, then MAC the ciphertext, IV included, and verify the MAC before decrypting) is secure when the cipher is CPA-secure and the MAC is unforgeable. **MAC-then-encrypt**, as in older TLS CBC suites, can be insecure, because decryption and padding checks happen before authentication, which is exactly where padding oracles live. **Encrypt-and-MAC**, as in SSH's original design, MACs the plaintext and can leak it.

In practice, use an **AEAD** mode (authenticated encryption with associated data): AES-GCM or ChaCha20-Poly1305. They take a key, a nonce, a plaintext and *associated data*, which is authenticated but not encrypted (headers, sequence numbers, context). They return a ciphertext with a tag, and decryption returns either the plaintext or an error, never partial output. **Nonces must be unique.** In GCM, a repeated nonce reveals the XOR of the plaintexts and also lets the attacker recover the authentication key and forge messages. Where unique nonces cannot be guaranteed, use a misuse-resistant mode such as **AES-GCM-SIV**.

\`\`\`interactive
python
{"title": "Malleability of CBC: change the amount through the IV", "caption": "You see the IV and ciphertext and know the first plaintext block. Without the key, compute a new IV that makes the message decrypt to pay=0900100. The block cipher here is a toy, but the attack works on any block cipher in CBC mode, including AES."}
---
import random

BLOCK = 16

def toy_sbox(seed):
    s = list(range(256))
    random.Random(seed).shuffle(s)
    return s

def E(key, block):  # a toy keyed permutation, NOT secure: only for illustration
    s = toy_sbox(key[0])
    return bytes(s[b ^ k] for b, k in zip(block, key))

def D(key, block):
    s = toy_sbox(key[0])
    inv = [0] * 256
    for i, v in enumerate(s):
        inv[v] = i
    return bytes(inv[b] ^ k for b, k in zip(block, key))

def xor(a, b):
    return bytes(x ^ y for x, y in zip(a, b))

def cbc_encrypt(key, iv, pt):
    out, prev = b"", iv
    for i in range(0, len(pt), BLOCK):
        c = E(key, xor(pt[i:i + BLOCK], prev))
        out, prev = out + c, c
    return out

def cbc_decrypt(key, iv, ct):
    out, prev = b"", iv
    for i in range(0, len(ct), BLOCK):
        block = ct[i:i + BLOCK]
        out, prev = out + xor(D(key, block), prev), block
    return out

key = bytes(random.Random(42).randrange(256) for _ in range(16))
iv = bytes(random.Random(43).randrange(256) for _ in range(16))
ct = cbc_encrypt(key, iv, b"pay=0000100;to=Alice;memo=rent!!")

def forge_iv(iv, known_first_block, wanted_first_block):
    # your code here (without the secret: only the IV and known text)
    return iv

new_iv = forge_iv(iv, b"pay=0000100;to=A", b"pay=0900100;to=A")
print(cbc_decrypt(key, new_iv, ct))
# --- tests ---
assert cbc_decrypt(key, new_iv, ct) == b"pay=0900100;to=Alice;memo=rent!!", "only the first block changes, exactly as you chose"
assert cbc_decrypt(key, iv, ct) == b"pay=0000100;to=Alice;memo=rent!!", "the original IV still gives the original message"
assert "key" not in _code.split("def forge_iv")[1].split("return")[0], "the forgery does not use the key"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 9: authenticated encryption',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Ciphertext integrity, AE implies CCA, generic composition, padding oracles, and AEAD constructions.',
              primary: true,
            },
            {
              title: 'Cryptopals crypto challenges',
              url: 'https://cryptopals.com/',
              type: 'problem-set',
              cost: 'free',
              provider: 'NCC Group (Cryptopals)',
              note: 'Sets 2 and 3 include CBC bit-flipping and the CBC padding oracle, as self-contained exercises against your own code.',
            },
          ],
          exercises: [
            {
              slug: 'composition-order',
              title: 'Which composition is secure?',
              prompt: 'For each way of combining CPA-secure encryption E with a secure MAC, say whether the result is authenticated encryption, and why.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Encrypt-then-MAC: c = E(k1, m), t = MAC(k2, c); send (c, t); verify t before decrypting.',
                  answer: 'Secure AE. Any modified or invented ciphertext fails the MAC check before decryption happens, so no decryption oracle exists, and confidentiality comes from E.',
                },
                {
                  prompt: 'MAC-then-encrypt: t = MAC(k2, m), c = E(k1, m || t).',
                  answer:
                    'Not generically secure. Decryption (and padding checks) happen before authentication, so error behaviour can leak, as in Lucky 13 and POODLE against TLS CBC suites. It is secure only for specific combinations implemented very carefully.',
                },
                {
                  prompt: 'Encrypt-and-MAC: c = E(k1, m), t = MAC(k2, m); send (c, t).',
                  answer:
                    'Not secure. A MAC need not hide its input, so t may leak information about m, and a deterministic MAC reveals when the same message is sent twice.',
                },
              ],
            },
            {
              slug: 'gcm-nonce-reuse',
              title: 'What does GCM nonce reuse cost?',
              prompt:
                'Two messages are encrypted with AES-GCM under the same key and the same nonce. Explain what an attacker learns about the plaintexts, and why they can also forge new valid ciphertexts. Then explain how AES-GCM-SIV limits the damage of the same mistake.',
              kind: 'writing',
              difficulty: 3,
              hint: 'GCM is CTR mode plus GHASH, a polynomial MAC keyed by H = E(k, 0). The same nonce gives the same keystream (so the XOR of the plaintexts leaks) and the same tag mask, so XORing the two tags removes the mask, leaving a polynomial equation in H that can be solved. Knowing H allows forgeries. GCM-SIV derives its IV from the message and nonce, so a repeated nonce only reveals whether two messages were identical.',
            },
          ],
          selfAssessment: [
            {
              question: 'Define authenticated encryption, and explain why it implies CCA security.',
              answerOutline:
                'CPA security plus ciphertext integrity (no efficient adversary can create a new valid ciphertext). Any ciphertext the adversary submits that is not one it was given is rejected, so the decryption oracle reveals nothing.',
            },
            {
              question: 'How does a padding oracle attack work?',
              answerOutline:
                'The attacker modifies the preceding ciphertext block and asks the server to decrypt. Whether the padding is valid reveals whether a guessed byte, XORed with the plaintext byte, produced valid padding, which recovers each plaintext byte in at most 256 queries.',
            },
            {
              question: 'What is associated data in AEAD?',
              answerOutline: 'Data that is authenticated but not encrypted, such as headers, sequence numbers and context, bound to the ciphertext so that it cannot be changed or swapped.',
            },
          ],
          quiz: [
            {
              question: 'Which composition generically yields authenticated encryption?',
              options: ['MAC-then-encrypt', 'Encrypt-and-MAC', 'Encrypt-then-MAC, verifying before decrypting', 'Encrypting twice with different keys'],
              answer: 2,
              explanation:
                'Encrypt-then-MAC rejects any tampered ciphertext before decryption. The other two let decryption or the MAC leak information. Double encryption gives no integrity at all.',
            },
            {
              question: 'An AES-GCM implementation accidentally reuses a nonce for two messages under one key. What is the most serious consequence?',
              options: [
                'Slightly slower encryption',
                'The plaintexts\' XOR leaks, and the attacker can recover the authentication key and forge messages',
                'Only the associated data leaks',
                'Nothing, because GCM is authenticated',
              ],
              answer: 1,
              explanation:
                'Reuse breaks both confidentiality (same keystream) and integrity (the GHASH key can be solved for). This is why unique nonces matter so much, and why misuse-resistant modes exist.',
            },
          ],
          relatedLessons: ['cybersecurity/applied-cryptography/symmetric-encryption-and-modes'],
        },
      ],
    },
    {
      slug: 'hashing-randomness-and-number-theory',
      title: 'Hash Functions, Randomness and Number Theory',
      description:
        'Collision-resistant hashing and its constructions, deriving keys and generating randomness without the failures that broke real systems, and the number theory and hard problems on which public-key cryptography rests.',
      lessons: [
        {
          slug: 'hash-functions',
          title: 'Collision-resistant hash functions',
          summary:
            'What hash functions promise (preimage, second-preimage and collision resistance), generic birthday attacks, the Merkle-Damgård and sponge constructions, the fall of MD5 and SHA-1, and Merkle trees.',
          estimatedMinutes: 180,
          objectives: [
            'Define preimage, second-preimage and collision resistance, and order them by strength',
            'Run a generic birthday attack and predict its cost',
            'Explain the Merkle-Damgård construction and its length-extension property, and the SHA-3 sponge',
            'Describe how MD5 and SHA-1 collisions were exploited in practice',
            'Use Merkle trees to authenticate large data sets with short proofs',
          ],
          concepts: [
            'Preimage, second-preimage, collision resistance',
            'Generic collision attack: about 2^(n/2) hashes',
            'Merkle-Damgård: compression function, padding with length, iteration',
            'Length extension (SHA-256); sponge construction (SHA-3) resists it',
            'MD5 collisions (2004) and chosen-prefix collisions (Flame, 2012)',
            'SHA-1 collision (SHAttered, 2017)',
            'Merkle trees: inclusion proofs in log(n) hashes',
          ],
          explanation: `A cryptographic **hash function** maps inputs of any length to a fixed-size digest, and must resist three kinds of attack:

- **Preimage resistance**: given a digest $y$, it is hard to find any $x$ with $H(x) = y$.
- **Second-preimage resistance**: given $x$, it is hard to find a different $x'$ with the same digest.
- **Collision resistance**: it is hard to find *any* pair $x \\neq x'$ with $H(x) = H(x')$.

Collision resistance is the strongest of the three and the first to fall, because the attacker chooses both inputs. A **generic birthday attack** finds a collision in about $2^{n/2}$ evaluations for an $n$-bit hash, whatever its design. That is why SHA-256 gives 128-bit collision resistance, and why a 64-bit hash gives almost none.

**Merkle-Damgård** hashes (MD5, SHA-1, SHA-2) process the message in blocks with a **compression function**, carrying a chaining value from block to block, after padding the message with its length. A proof shows that if the compression function is collision resistant, so is the hash. The structure has a side effect: the digest *is* the final internal state, which allows the **length extension** of the MAC lesson. **SHA-3** (Keccak, standardised in 2015) uses a different design, the **sponge**: input is absorbed into a large state, part of which is never output, and the digest is squeezed out. Sponges resist length extension, and the same design gives extendable-output functions such as SHAKE.

Real breaks follow a pattern. **MD5** collisions were found in 2004, and by 2008 researchers used a *chosen-prefix* collision to forge a rogue certificate authority certificate. In 2012 the Flame malware used another to obtain a fake Microsoft code-signing certificate. **SHA-1**, deprecated for years, fell to a practical collision in 2017 (SHAttered: two different PDFs with the same SHA-1), and to chosen-prefix collisions soon after. The lesson is to migrate *long before* a practical attack, when theoretical weaknesses first appear.

**Merkle trees** hash data in a binary tree: leaves are the hashes of data blocks, and each parent is the hash of its two children. The single root commits to everything. Proving that one block is included needs only the $\\log_2 n$ sibling hashes on its path to the root. Merkle trees underlie Certificate Transparency logs, Git and other version control, blockchains, and the integrity of file systems and package repositories. You will use one for rollback protection in the final project.

\`\`\`interactive
python
{"title": "A real birthday attack", "caption": "Truncate SHA-256 to 24 bits and hash the strings '0', '1', '2' and so on until two of them collide. The birthday bound predicts roughly sqrt(pi/2 x 2^24), about 5,000 hashes. Then try 28 bits and see the work grow by about four times."}
---
import hashlib

def truncated(data: bytes, bits: int) -> bytes:
    return hashlib.sha256(data).digest()[: bits // 8]

def find_collision(bits=24):
    # return (i, j) with i < j: the first pair of str(i), str(j) whose truncated hashes are equal
    return None

print(find_collision())
# --- tests ---
i, j = find_collision(24)
assert truncated(str(i).encode(), 24) == truncated(str(j).encode(), 24) and i != j, "the two inputs really collide"
assert (i, j) == (4163, 8864), "searching 0, 1, 2 ... in order, the first collision is between 4163 and 8864"
assert j < 20000, "it took fewer than 20,000 hashes: nothing like the 2^24 needed for a preimage"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 8: message integrity from collision-resistant hashing',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Collision resistance, birthday attacks, Merkle-Damgård and its proof, and constructions of compression functions.',
              primary: true,
            },
            {
              title: 'SHAttered: the first SHA-1 collision',
              url: 'https://shattered.io/',
              type: 'article',
              cost: 'free',
              provider: 'CWI Amsterdam and Google',
              note: 'The two colliding PDFs, the cost of the attack, and its consequences for Git, certificates and signatures.',
            },
          ],
          exercises: [
            {
              slug: 'merkle-tree',
              title: 'Build Merkle inclusion proofs',
              prompt:
                'Implement a Merkle tree over a list of byte strings with SHA-256, using distinct prefixes for leaf and internal hashes (0x00 and 0x01, as Certificate Transparency does). Write functions for the root, an inclusion proof (the sibling hashes) for leaf i, and verification. Show that proofs for 1,000 leaves have 10 hashes, and that changing any leaf, or any hash in a proof, makes verification fail. Explain why the prefixes matter.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'A tree of 1,000 leaves has depth ceil(log2 1000) = 10, so each proof has 10 sibling hashes. Without domain-separation prefixes, an internal node\'s input (the concatenation of two child hashes) could be presented as a leaf, giving a second-preimage attack on the tree. Prefixing leaves with 0x00 and internal nodes with 0x01 makes the two kinds of input distinct.',
            },
            {
              slug: 'which-property',
              title: 'Which property does it need?',
              prompt: 'Say which hash property each use depends on most.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'Storing password hashes, so that a leaked hash does not reveal the password.', answer: 'Preimage resistance (plus slowness and salts, since passwords are guessable: covered in the next lesson).' },
                { prompt: 'A digital signature on the hash of a contract, where the signer drafts the contract.', answer: 'Collision resistance. A dishonest drafter could otherwise prepare two contracts with the same hash and later claim the signature applies to the other.' },
                { prompt: 'Checking that a downloaded file matches the hash on the developer\'s site.', answer: 'Second-preimage resistance: an attacker who did not create the original must not be able to make a different file with the same hash.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Define the three hash security properties, and say which is hardest to achieve.',
              answerOutline:
                'Preimage: given y, hard to find x with H(x) = y. Second preimage: given x, hard to find a different x\' with the same hash. Collision: hard to find any x and x\' that collide. Collision resistance is the strongest requirement and fails first, at about 2^(n/2).',
            },
            {
              question: 'What is length extension, and which hash designs have it?',
              answerOutline: 'Given H(m) (and the length of m) but not m, computing H(m || padding || x). Merkle-Damgård hashes such as SHA-256 have it, while sponges (SHA-3) and HMAC do not.',
            },
            {
              question: 'Why does an inclusion proof in a Merkle tree have only about log2(n) hashes?',
              answerOutline: 'Verifying a leaf needs only the sibling at each level on the path to the root, and a balanced tree over n leaves has about log2(n) levels.',
            },
          ],
          quiz: [
            {
              question: 'Roughly how many hashes does a generic collision search on a 256-bit hash need?',
              options: ['2^256', '2^128', '2^64', '256'],
              answer: 1,
              explanation: 'By the birthday bound, about 2^(256/2) = 2^128. A preimage would need about 2^256.',
            },
            {
              question: 'Why did the 2017 SHA-1 collision matter, even though SHA-1 had been "deprecated" for years?',
              options: [
                'It proved SHA-256 was broken',
                'It only affected passwords',
                'SHA-1 was still used for signatures, certificates and version control, so a practical collision made forgeries possible where migration had not happened',
                'It recovered SHA-1\'s secret key',
              ],
              answer: 2,
              explanation: 'Hash functions have no keys. The collision showed that deprecation alone was not enough: systems still depending on SHA-1 became attackable, which is the argument for migrating early.',
            },
          ],
          relatedLessons: ['cybersecurity/applied-cryptography/hashes-macs-and-kdfs'],
        },
        {
          slug: 'key-derivation-and-randomness',
          title: 'Key derivation, randomness and key management',
          summary:
            'Where keys come from and how they go wrong: entropy and cryptographically secure random number generators, famous randomness failures, extract-then-expand key derivation with HKDF, and key hierarchies, rotation and hardware protection.',
          estimatedMinutes: 150,
          objectives: [
            'Explain what a cryptographically secure random number generator provides, and use the operating system\'s generator correctly',
            'Describe the Debian OpenSSL, Dual_EC_DRBG and repeated-key failures, and what each teaches',
            'Explain extract-then-expand key derivation, and use HKDF with salts and context information',
            'Design a key hierarchy with rotation, separation of keys by purpose, and hardware protection',
          ],
          concepts: [
            'Entropy vs pseudorandomness',
            'CSPRNGs: the operating system generator (getrandom, BCryptGenRandom); Python\'s secrets and os.urandom',
            'Non-cryptographic generators (Python\'s random, Mersenne Twister) are predictable',
            'Randomness failures: Debian OpenSSL (2008), Dual_EC_DRBG, shared RSA primes',
            'HKDF: extract (salt, input key material) then expand (info, length)',
            'Key separation: one key, one purpose',
            'Key hierarchies, rotation, HSMs and KMS',
          ],
          explanation: `Almost every cryptographic key, nonce and IV comes from a random number generator. If the generator is weak, no algorithm can save the system.

**Randomness.** A **cryptographically secure** random number generator (CSPRNG) produces output that no efficient adversary can predict, even after seeing earlier output. Operating systems provide one, seeded from hardware events and processor instructions: \`getrandom\` on Linux, \`BCryptGenRandom\` on Windows. Use it, directly or through \`os.urandom\` and Python's \`secrets\` module. Never use a general-purpose generator such as Python's \`random\` for anything secret. Its Mersenne Twister state can be reconstructed from 624 consecutive outputs, after which every future output is predictable.

Three failures show what is at stake:

- In 2008 a **Debian** change to OpenSSL removed most of the entropy from its generator, leaving the process ID as essentially the only input. For two years, keys generated on Debian and Ubuntu systems came from a space of about 32,768 possibilities per architecture, and were trivially enumerable.
- **Dual_EC_DRBG**, a NIST-standardised generator, contained constants that would let anyone who knew a related secret predict its output. Evidence that it had been deliberately backdoored led NIST to withdraw it in 2014. Trust in standards depends on transparent parameter choices ("nothing up my sleeve" numbers).
- Researchers scanning the internet found that many devices had generated **RSA keys sharing a prime factor**, because they produced keys at first boot with little entropy. A gcd computation across the keys broke them.

**Key derivation.** Secrets from key exchange, passwords or master keys are rarely in the right form to use directly: they may be non-uniform, or needed as several independent keys. **HKDF** (RFC 5869) follows the **extract-then-expand** pattern:

1. *Extract*: compute $\\text{PRK} = \\text{HMAC}(\\text{salt}, \\text{IKM})$, concentrating the input key material's entropy into a uniform pseudorandom key.
2. *Expand*: stretch PRK into as many output bytes as needed, labelled with an *info* string such as "client write key" or "file encryption v1".

Different *info* labels give independent keys from the same secret, which is how TLS 1.3 derives all its traffic keys. Passwords are low-entropy and need a *slow* KDF (Argon2, scrypt, PBKDF2). Cybersecurity covers that case.

**Key management** keeps keys safe over time:

- **Separate keys by purpose**: never use the same key for encryption and MAC, or across protocols, because interactions between uses can break both.
- **Organise keys in hierarchies**: a master key, held in a hardware security module (HSM) or a cloud KMS, wraps data keys (envelope encryption), so rotating the master key does not require re-encrypting all data.
- **Rotate** keys on a schedule and after any suspicion of compromise.
- **Keep keys out of source code and logs**.

Most real-world cryptographic failures are key-management failures.`,
          resources: [
            {
              title: 'RFC 5869: HMAC-based Extract-and-Expand Key Derivation Function (HKDF)',
              url: 'https://www.rfc-editor.org/rfc/rfc5869',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'The specification, guidance on salts and info strings, and test vectors (used in MP 2).',
              primary: true,
            },
            {
              title: 'Debian security advisory DSA-1571: predictable random number generator in OpenSSL',
              url: 'https://www.debian.org/security/2008/dsa-1571',
              type: 'documentation',
              cost: 'free',
              provider: 'Debian',
              note: 'The original advisory: what was affected, and which keys had to be regenerated.',
            },
          ],
          exercises: [
            {
              slug: 'predict-mersenne',
              title: 'Predict Python\'s random module',
              prompt:
                'Generate 624 consecutive 32-bit outputs with random.getrandbits(32), and write code that "untempers" them to recover the Mersenne Twister\'s internal state, then predicts the next 1,000 outputs exactly. Explain what this means for tokens, passwords or keys generated with random instead of secrets.',
              kind: 'coding',
              difficulty: 3,
              hint: 'The tempering function is a sequence of shifts and XORs, each invertible (undo right shifts by repeatedly XORing shifted copies, and left shifts with the mask). Recovering all 624 state words lets you rebuild the generator (random.setstate takes a tuple of the words plus an index of 624). Anything derived from random is predictable to anyone who sees enough output.',
            },
            {
              slug: 'key-separation',
              title: 'Derive keys properly',
              prompt: 'A protocol has a 32-byte shared secret from key exchange, and needs an encryption key and a MAC key for each direction. Answer each question.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'Why not use the shared secret directly as both the encryption and the MAC key?',
                  answer:
                    'Using one key for two purposes can make the primitives interact in ways their proofs do not cover, and the shared secret may not be uniform. Derive independent keys instead.',
                },
                {
                  prompt: 'How would you derive the four keys with HKDF?',
                  answer:
                    'PRK = HKDF-Extract(salt = the handshake transcript hash or a protocol constant, IKM = the shared secret). Then use HKDF-Expand(PRK, info, 32) with four distinct info labels, such as "c2s enc", "c2s mac", "s2c enc" and "s2c mac".',
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why must keys come from a CSPRNG rather than a general-purpose generator?',
              answerOutline:
                'General-purpose generators such as the Mersenne Twister are predictable once some output is seen (624 outputs reveal its state). A CSPRNG\'s outputs cannot be predicted, even from earlier ones.',
            },
            {
              question: 'Describe HKDF\'s two steps.',
              answerOutline:
                'Extract: PRK = HMAC(salt, input key material), producing a uniform pseudorandom key. Expand: derive output of any length from PRK, labelled with an info string, so that different labels give independent keys.',
            },
            {
              question: 'What did the Debian OpenSSL bug teach?',
              answerOutline:
                'Entropy can be destroyed by an innocent-looking code change, and nothing visibly breaks, because the outputs still look random. Generators need careful review and testing, and keys from affected systems had to be regenerated everywhere.',
            },
          ],
          quiz: [
            {
              question: 'Which Python call is appropriate for generating a session token?',
              options: ['secrets.token_urlsafe(32)', 'random.random()', 'hash(time.time())', 'random.getrandbits(128)'],
              answer: 0,
              explanation: 'The secrets module uses the operating system\'s CSPRNG. The random module is predictable from its outputs, and time-based values are guessable.',
            },
            {
              question: 'Many internet devices had RSA keys that shared a prime factor with other devices\' keys. How were they broken?',
              options: [
                'By brute-forcing the private exponent',
                'By quantum computing',
                'By factoring each modulus individually with the number field sieve',
                'By computing the gcd of pairs of moduli, which revealed the shared prime instantly',
              ],
              answer: 3,
              explanation:
                'If n1 = p q1 and n2 = p q2, then gcd(n1, n2) = p, which is computed in microseconds. The root cause was keys generated with too little entropy at first boot.',
            },
          ],
        },
        {
          slug: 'modular-arithmetic-and-groups',
          title: 'Modular arithmetic and groups',
          summary:
            'The number theory behind public-key cryptography: modular arithmetic, inverses with the extended Euclidean algorithm, fast exponentiation, Fermat\'s and Euler\'s theorems, the Chinese remainder theorem, and cyclic groups and generators.',
          estimatedMinutes: 180,
          objectives: [
            'Compute modular inverses with the extended Euclidean algorithm',
            'Implement square-and-multiply exponentiation, and explain its cost',
            'Apply Fermat\'s little theorem and Euler\'s theorem, and explain why they underlie RSA',
            'Solve simultaneous congruences with the Chinese remainder theorem',
            'Explain cyclic groups, generators and subgroup orders (Lagrange\'s theorem)',
          ],
          concepts: [
            'Integers mod n; units and inverses',
            'Extended Euclidean algorithm: a x + n y = gcd(a, n)',
            'Square-and-multiply: about 2 log2(e) multiplications',
            'Fermat: a^(p-1) = 1 mod p; Euler: a^phi(n) = 1 mod n for gcd(a, n) = 1',
            'Carmichael numbers (561) fool the Fermat test',
            'Chinese remainder theorem',
            'Cyclic groups, generators, Lagrange\'s theorem',
          ],
          explanation: `Public-key cryptography is built on arithmetic modulo a number. The essential facts fit in one lesson. Discrete Mathematics introduces them, and here they become tools.

**Inverses.** In $\\mathbb{Z}_n$ (the integers modulo $n$), $a$ has a multiplicative inverse exactly when $\\gcd(a, n) = 1$. The **extended Euclidean algorithm** finds integers $x, y$ with $ax + ny = \\gcd(a, n)$, so when the gcd is 1, $x$ is the inverse of $a$. It takes $O(\\log n)$ steps. RSA uses it to compute the private exponent $d = e^{-1} \\bmod \\varphi(n)$.

**Exponentiation.** Computing $a^e \\bmod n$ by multiplying $e$ times is hopeless for 2048-bit exponents. **Square-and-multiply** reads the bits of $e$: square at each bit, and also multiply by $a$ when the bit is 1, for about $2\\log_2 e$ multiplications in total. Implemented naively, its timing depends on the secret bits, which leaks them. Constant-time implementations are needed (module 6).

**Fermat and Euler.** For a prime $p$ and $a$ not divisible by $p$, **Fermat's little theorem** gives $a^{p-1} \\equiv 1 \\pmod p$. **Euler's theorem** generalises it: $a^{\\varphi(n)} \\equiv 1 \\pmod n$ whenever $\\gcd(a, n) = 1$, where $\\varphi(n)$ counts the units mod $n$. For $n = pq$, $\\varphi(n) = (p-1)(q-1)$, which is the identity that makes RSA decryption work. Fermat's theorem gives a primality test (does $a^{n-1} \\equiv 1$?), but **Carmichael numbers** such as $561 = 3 \\cdot 11 \\cdot 17$ pass it for every base coprime to them, which is why key generation uses the **Miller-Rabin** test instead.

**The Chinese remainder theorem** (CRT) says that if $n = n_1 n_2 \\cdots n_k$ with pairwise coprime factors, any system $x \\equiv a_i \\pmod{n_i}$ has exactly one solution mod $n$, and it can be computed efficiently. RSA implementations use the CRT to decrypt about four times faster, working mod $p$ and mod $q$ separately. Fault attacks on that optimisation are a classic implementation break.

**Groups.** The non-zero integers mod a prime, $\\mathbb{Z}_p^*$, form a **cyclic group**: some **generator** $g$ produces every element as a power $g^0, g^1, \\ldots, g^{p-2}$. By **Lagrange's theorem**, the order of any subgroup divides the group's order, $p - 1$. Cryptographers usually work in a subgroup of large **prime** order $q$, because small subgroups let attackers learn secrets piece by piece (the Pohlig-Hellman attack of the next lesson). Elliptic curves (module 4) give other groups with the same structure and much smaller elements.

\`\`\`interactive
python
{"title": "A modular-arithmetic toolkit", "caption": "Implement extended Euclid, modular inverse, square-and-multiply and the CRT without Python's pow. Check RSA\'s classic toy example: e = 17 mod phi = 3120 has inverse 2753."}
---
def egcd(a, b):
    # return (g, x, y) with a*x + b*y == g == gcd(a, b)
    return (0, 0, 0)

def inverse(a, n):
    return 0

def modexp(a, e, n):
    # square-and-multiply
    return 1

def crt(residues, moduli):
    # the unique x mod product(moduli) with x % m == r for each pair
    return 0

print(inverse(17, 3120), crt([2, 3, 2], [3, 5, 7]), modexp(5, 117, 19))
# --- tests ---
assert inverse(17, 3120) == 2753, "17 x 2753 = 46801 = 15 x 3120 + 1"
assert crt([2, 3, 2], [3, 5, 7]) == 23, "23 leaves remainders 2, 3 and 2 on division by 3, 5 and 7"
assert modexp(5, 117, 19) == 1, "5^117 mod 19 = 1, because 117 is a multiple of 18 = 19 - 1 (Fermat)"
assert modexp(7, 560, 561) == 1, "561 is a Carmichael number: it passes the Fermat test although 561 = 3 x 11 x 17"
assert all(modexp(a, 65537, 1000003) == pow(a, 65537, 1000003) for a in range(2, 50)), "matches the built-in for a range of bases"
assert "pow(" not in _code.split("# --- tests ---")[0], "written without Python\'s built-in pow"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 10: public-key tools (number theory)',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'The appendix on basic number theory and chapter 10\'s treatment of groups and hard problems.',
              primary: true,
            },
            {
              title: 'A Computational Introduction to Number Theory and Algebra (Shoup)',
              url: 'https://shoup.net/ntb/',
              type: 'textbook',
              cost: 'free',
              provider: 'Victor Shoup',
              note: 'A free, rigorous text covering everything in this lesson and much more, with the algorithms worked out.',
            },
          ],
          exercises: [
            {
              slug: 'toy-rsa-arithmetic',
              title: 'Toy RSA by hand',
              prompt: 'Take p = 61, q = 53 and e = 17.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'Compute n and φ(n).', answer: 'n = 61 × 53 = 3233, and φ(n) = 60 × 52 = 3120.' },
                { prompt: 'Compute d = e^-1 mod φ(n).', answer: 'd = 2753, since 17 × 2753 = 46801 = 15 × 3120 + 1.' },
                { prompt: 'Encrypt m = 65, then decrypt it.', answer: 'c = 65^17 mod 3233 = 2790, and 2790^2753 mod 3233 = 65.' },
              ],
            },
            {
              slug: 'miller-rabin',
              title: 'Implement Miller-Rabin',
              prompt:
                'Implement the Miller-Rabin probabilistic primality test. Show that it rejects the Carmichael numbers 561, 1105 and 1729 (which the Fermat test with base 2 accepts), accepts the primes 2^31 - 1 and 2^127 - 1, and generate a random 1024-bit prime. Explain why 40 rounds give an error probability below 2^-80.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'Write n - 1 = 2^s × d with d odd. For a random base a, compute x = a^d mod n. If x is 1 or n - 1, the round passes. Otherwise square up to s - 1 times, looking for n - 1. If it never appears, n is composite. Each round errs on a composite with probability at most 1/4, so 40 independent rounds give at most 4^-40 = 2^-80.',
            },
          ],
          selfAssessment: [
            {
              question: 'When does a have an inverse mod n, and how do you compute it?',
              answerOutline: 'Exactly when gcd(a, n) = 1. The extended Euclidean algorithm finds x and y with ax + ny = 1, and x mod n is the inverse.',
            },
            {
              question: 'Why does RSA decryption work?',
              answerOutline:
                'ed ≡ 1 mod φ(n), so m^(ed) = m^(1 + kφ(n)) = m × (m^φ(n))^k ≡ m mod n by Euler\'s theorem (and the CRT covers the rare m not coprime to n).',
            },
            {
              question: 'Why do cryptographers work in subgroups of large prime order?',
              answerOutline:
                'If the group order has small factors, discrete logarithms can be solved in each small subgroup and combined (Pohlig-Hellman). A prime-order subgroup offers no such shortcut, and makes validating group elements simple.',
            },
          ],
          quiz: [
            {
              question: 'Why does RSA key generation use Miller-Rabin rather than the Fermat test?',
              options: [
                'Carmichael numbers such as 561 pass the Fermat test for every base coprime to them, although they are composite',
                'The Fermat test is too slow',
                'Miller-Rabin is deterministic for all inputs',
                'The Fermat test only works for even numbers',
              ],
              answer: 0,
              explanation: 'Miller-Rabin has no such blind spot: every composite fails at least three quarters of the bases. Repeating rounds makes the error probability negligible.',
            },
            {
              question: 'About how many modular multiplications does square-and-multiply need for a 2048-bit exponent?',
              options: ['2048 multiplied by itself', 'About 2^2048', 'Exactly 2048', 'At most about 4,096'],
              answer: 3,
              explanation: 'One squaring per bit plus at most one multiplication per bit: at most about 2 × 2048 multiplications, which is fast. The exponent\'s size, not its value, sets the cost.',
            },
          ],
          relatedLessons: ['discrete-mathematics/number-theory-modular/fermat-euler-and-rsa'],
        },
        {
          slug: 'hard-problems',
          title: 'Hard problems: factoring and discrete logarithms',
          summary:
            'The assumptions under public-key cryptography: factoring and the RSA problem, discrete logarithms, Diffie-Hellman problems, the best known algorithms (baby-step giant-step, Pohlig-Hellman, index calculus, the number field sieve), and how they set key sizes.',
          estimatedMinutes: 180,
          objectives: [
            'State the factoring, RSA, discrete logarithm, CDH and DDH assumptions, and how they relate',
            'Implement baby-step giant-step and explain its square-root cost',
            'Explain why Pohlig-Hellman requires groups of large prime order',
            'Explain why index calculus and the number field sieve make RSA and finite-field keys much larger than elliptic-curve keys',
            'Read a key-size equivalence table',
          ],
          concepts: [
            'Factoring and the RSA problem (e-th roots mod n)',
            'Discrete logarithm problem: find x from g^x',
            'Computational and decisional Diffie-Hellman (CDH, DDH)',
            'Baby-step giant-step: about sqrt(q) time and memory',
            'Pohlig-Hellman: reduces to the largest prime factor of the order',
            'Index calculus and the number field sieve: subexponential',
            'Key sizes: 3072-bit RSA, 256-bit elliptic curves, 128-bit symmetric are comparable',
          ],
          explanation: `Public-key cryptography rests on problems that are believed to be hard. This lesson lists the main ones and what is known about solving them, which is what decides key sizes.

**Factoring and RSA.** Given $n = pq$ for large random primes, finding $p$ and $q$ is the *factoring* problem. The *RSA problem* is to compute $e$-th roots modulo $n$: given $c = m^e \\bmod n$, find $m$. Factoring solves it, but whether the reverse holds is not known. The best classical factoring algorithm, the **general number field sieve**, runs in *subexponential* time, slower than polynomial but far faster than exponential. In 2020 researchers factored the 829-bit RSA-250 challenge using about 2,700 core-years of computation. This is why RSA needs 2048-bit moduli for current use, and 3072 bits for 128-bit security.

**Discrete logarithms.** In a cyclic group with generator $g$ of order $q$, given $h = g^x$, find $x$. Related assumptions underpin Diffie-Hellman:

- **CDH** (computational Diffie-Hellman): given $g^a$ and $g^b$, computing $g^{ab}$ is hard.
- **DDH** (decisional Diffie-Hellman): even distinguishing $g^{ab}$ from a random group element is hard.

Each is at least as strong an assumption as the one before: solving discrete logarithms solves CDH, and solving CDH solves DDH.

How hard discrete logarithms are depends on the group:

- **Generic algorithms** work in any group. **Baby-step giant-step** writes $x = im + j$ with $m \\approx \\sqrt{q}$, tabulates the "baby steps" $g^j$, then takes "giant steps" $h \\cdot g^{-im}$ until one matches the table, for $O(\\sqrt{q})$ time and memory. Pollard's rho achieves the same time with tiny memory. So a group of order $q$ gives at most $\\frac{1}{2}\\log_2 q$ bits of security, which is why 256-bit elliptic-curve groups give 128-bit security.
- **Pohlig-Hellman** exploits the group order. If $q$ factors into small primes, it solves the logarithm in each small subgroup and combines the results with the CRT. Security then depends on the *largest prime factor* of the order, hence the rule to use prime-order groups and to validate received elements.
- In $\\mathbb{Z}_p^*$, **index calculus** methods, and the number field sieve for discrete logarithms, are subexponential, as for factoring. So finite-field Diffie-Hellman needs primes of 2048 to 3072 bits. **Elliptic-curve** groups, carefully chosen, have no known algorithm better than the generic ones, which is why their keys are so much smaller.

Typical equivalences for 128-bit security are AES-128, SHA-256, 3072-bit RSA or finite-field Diffie-Hellman, and 256-bit elliptic curves. Large-scale quantum computers would break factoring and discrete logarithms in *every* group, through Shor's algorithm, while leaving symmetric primitives only weakened. That is the subject of module 6.

\`\`\`interactive
python
{"title": "Baby-step giant-step", "caption": "Solve 2^x = 550 (mod 1019), where 2 generates a group of order 1018. Use m = ceil(sqrt(order)): store the baby steps g^j, then step h times g^(-m) repeatedly until you hit the table. Count how many steps it took, compared with trying all 1018 exponents."}
---
import math

def bsgs(g, h, p, order):
    # return x with pow(g, x, p) == h, using about sqrt(order) work
    return None

x = bsgs(2, 550, 1019, 1018)
print(x)
# --- tests ---
assert bsgs(2, 550, 1019, 1018) == 777, "the discrete log of 550 to base 2 mod 1019 is 777"
assert pow(2, bsgs(2, 550, 1019, 1018), 1019) == 550, "the answer checks out"
assert all(bsgs(2, pow(2, k, 1019), 1019, 1018) == k for k in (0, 1, 31, 32, 500, 1017)), "works across the whole range, including the edges"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 10: hard problems (discrete log and factoring)',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'The DL, CDH, DDH and RSA assumptions, and how they relate.',
              primary: true,
            },
            {
              title: 'NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management',
              url: 'https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Table 2 gives the security-strength equivalences between symmetric keys, RSA, finite-field and elliptic-curve sizes.',
            },
          ],
          exercises: [
            {
              slug: 'pohlig-hellman',
              title: 'Pohlig-Hellman in a bad group',
              prompt:
                'Find a prime p for which p - 1 has only small prime factors (for example p = 2^5 × 3^4 × 5^3 × 7 + 1, if prime, or search for one near 2^40). Choose a generator g and a secret x, and recover x from g^x by solving the discrete log in each small prime-power subgroup and combining with the CRT. Measure the time, and compare it with baby-step giant-step in the full group. Explain what this means for choosing groups.',
              kind: 'coding',
              difficulty: 3,
              hint: 'For each prime power r^e dividing p - 1, raise both g and h to the power (p - 1) / r^e to project into the subgroup of that order, solve the small discrete log there (digit by digit in base r), then combine the residues mod each r^e with your CRT function. The work depends on the largest prime factor, not on p.',
            },
            {
              slug: 'key-size-choice',
              title: 'Choose key sizes',
              prompt: 'Recommend parameter sizes for 128-bit classical security in each case, with a one-line reason.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'RSA signatures.', answer: '3072-bit moduli: the number field sieve makes factoring subexponential, so moduli must be large.' },
                { prompt: 'Elliptic-curve Diffie-Hellman.', answer: 'A curve of about 256 bits (X25519 or P-256): only generic square-root attacks are known, so 256 bits give about 128-bit security.' },
                { prompt: 'Finite-field Diffie-Hellman.', answer: 'A 3072-bit prime, with a large prime-order subgroup: index calculus methods are subexponential, as for RSA.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'State the CDH and DDH assumptions.',
              answerOutline: 'CDH: given g, g^a and g^b, computing g^(ab) is hard. DDH: given g, g^a and g^b, distinguishing g^(ab) from a random group element is hard. DDH is the stronger assumption.',
            },
            {
              question: 'Why are elliptic-curve keys so much smaller than RSA keys for the same security?',
              answerOutline:
                'For well-chosen curves only generic square-root algorithms are known, so a 256-bit group gives 128-bit security. Factoring and finite-field discrete logs have subexponential algorithms (the number field sieve, index calculus), needing about 3072 bits.',
            },
            {
              question: 'What does Pohlig-Hellman imply for group choice?',
              answerOutline:
                'The discrete log is only as hard as in the largest prime-order subgroup, so use groups of large prime order, and check that received elements lie in the correct subgroup.',
            },
          ],
          quiz: [
            {
              question: 'Baby-step giant-step solves a discrete log in a group of order about 2^80 in roughly how many operations?',
              options: ['2^80', '2^40', '80', '2^160'],
              answer: 1,
              explanation: 'Generic algorithms take about the square root of the group order: 2^40, which is feasible. That is why groups of order 2^256 are used for 128-bit security.',
            },
            {
              question: 'Which problem is believed to be easiest to solve, given an algorithm for the others?',
              options: ['Discrete logarithm', 'CDH', 'DDH', 'They are all equally hard in every group'],
              answer: 2,
              explanation:
                'DDH only asks to recognise g^(ab), so a CDH solver (or a discrete log solver) also solves DDH. In some groups DDH is even easy while CDH is still hard.',
            },
          ],
        },
      ],
    },
    {
      slug: 'public-key-cryptography',
      title: 'Public-Key Cryptography',
      description:
        'Cryptography without a shared secret: Diffie-Hellman key exchange, public-key encryption with RSA, ElGamal and hybrid schemes, digital signatures, and elliptic curves.',
      lessons: [
        {
          slug: 'diffie-hellman',
          title: 'Diffie-Hellman key exchange',
          summary:
            'Agreeing on a secret over a public channel: the Diffie-Hellman protocol and its security assumption, man-in-the-middle attacks and authenticated key exchange, forward secrecy, and parameter failures such as Logjam and small subgroups.',
          estimatedMinutes: 180,
          objectives: [
            'Run Diffie-Hellman by hand, and explain why an eavesdropper learns nothing useful under CDH or DDH',
            'Explain why unauthenticated Diffie-Hellman falls to a man-in-the-middle, and how signatures or certificates fix it',
            'Define forward secrecy, and explain why ephemeral key exchange provides it',
            'Recognise parameter attacks: weak or shared primes (Logjam), small-subgroup confinement, and the need to validate inputs',
          ],
          concepts: [
            'Alice sends g^a, Bob sends g^b, both compute g^(ab)',
            'Security against eavesdroppers from CDH and DDH',
            'Man-in-the-middle against unauthenticated exchange',
            'Authenticated key exchange: signed ephemeral keys, certificates',
            'Forward secrecy: ephemeral keys deleted after use',
            'Logjam: export-grade and widely shared primes',
            'Small-subgroup attacks and public-key validation',
          ],
          explanation: `In 1976 Whitfield Diffie and Martin Hellman showed how two parties can agree on a secret over a channel an eavesdropper can read in full. With a public group (a prime $p$ and a generator $g$ of a large prime-order subgroup):

1. Alice picks a secret $a$ and sends $A = g^a$.
2. Bob picks a secret $b$ and sends $B = g^b$.
3. Alice computes $B^a$, and Bob computes $A^b$. Both equal $g^{ab}$.

The eavesdropper sees $g$, $g^a$ and $g^b$, and computing $g^{ab}$ from them is exactly the **CDH** problem. Under **DDH**, $g^{ab}$ even looks random, so it is safe to feed into a key-derivation function, which is what real protocols do.

Diffie-Hellman resists *passive* attackers only. An **active man-in-the-middle** intercepts $A$ and $B$, substitutes keys of its own, and ends up sharing one secret with Alice and another with Bob, relaying and reading everything. Neither party can tell, because nothing ties the values to identities. **Authenticated key exchange** fixes this. Each party signs its Diffie-Hellman value, or the transcript, with a long-term signing key that the other trusts, through a certificate chain in TLS or a verified identity key in Signal. Designing authenticated key exchange correctly is subtle, and the TLS 1.3 lesson returns to it.

When fresh **ephemeral** values $a$ and $b$ are generated for each session and deleted afterwards, the exchange provides **forward secrecy**. Later theft of the long-term signing keys does not reveal past session keys, because the long-term keys only authenticated them. Contrast older TLS, where RSA key transport encrypted the session key under the server's long-term RSA key, so stealing that key later decrypted every recorded session. TLS 1.3 removed RSA key transport for this reason.

Parameters matter:

- **Logjam** (2015) showed that servers could be downgraded to 512-bit "export-grade" Diffie-Hellman and broken in minutes, and that a few widely shared 1024-bit primes made it worthwhile for well-resourced attackers to precompute the number field sieve for them, after which each individual connection is cheap to break.
- **Small-subgroup attacks** send a value that lies in a small subgroup, which forces the shared secret into a few possibilities and leaks the victim's secret piece by piece.

The defences are large standardised groups (2048-bit or larger finite fields, or elliptic curves), prime-order subgroups, and **validating** every received public value. Elliptic-curve Diffie-Hellman (X25519) is now the default, because it is fast, small, and designed to make validation easy.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapter 10: key exchange',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Anonymous key exchange, Diffie-Hellman and its security, and (in chapter 21) authenticated key exchange.',
              primary: true,
            },
            {
              title: 'Weak Diffie-Hellman and the Logjam attack',
              url: 'https://weakdh.org/',
              type: 'article',
              cost: 'free',
              provider: 'Adrian, Bhargavan, Durumeric, Gaudry, Green, Halderman and others',
              note: 'The Logjam paper and explanation: export downgrade, precomputation on shared primes, and recommendations.',
            },
          ],
          exercises: [
            {
              slug: 'dh-by-hand',
              title: 'Diffie-Hellman by hand',
              prompt: 'Use the toy group p = 23, g = 5. Alice chooses a = 6, and Bob chooses b = 15.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'What do Alice and Bob send?', answer: 'Alice sends 5^6 mod 23 = 8. Bob sends 5^15 mod 23 = 19.' },
                { prompt: 'What shared secret do they compute?', answer: 'Alice computes 19^6 mod 23 = 2, and Bob computes 8^15 mod 23 = 2.' },
                { prompt: 'Why is this toy example insecure, even against a passive eavesdropper?', answer: 'The group has only 22 elements, so the eavesdropper can try every exponent. Real groups have order around 2^256.' },
              ],
            },
            {
              slug: 'mitm-simulation',
              title: 'Simulate a man-in-the-middle, then stop it',
              prompt:
                'Write a Python simulation with three parties exchanging X25519 public keys (from the cryptography library) over an attacker-controlled channel. Show that the attacker ends up with a shared key with each side, and reads and re-encrypts messages (with ChaCha20-Poly1305) without being detected. Then add Ed25519 signatures over each ephemeral public key, with each party holding the other\'s long-term verification key, and show that the attack is detected.',
              kind: 'coding',
              difficulty: 2,
              hint: 'Derive session keys from the X25519 output with HKDF. In the authenticated version, sign the ephemeral public key together with both parties\' identities, so that a signed value cannot be replayed in another context, and verify before deriving keys.',
            },
          ],
          selfAssessment: [
            {
              question: 'Which assumption protects Diffie-Hellman against eavesdroppers, and which attack does it not stop?',
              answerOutline:
                'CDH (and DDH, for using the result as a key). It does not stop an active man-in-the-middle who substitutes their own values, because nothing binds the values to identities.',
            },
            {
              question: 'What is forward secrecy, and how does ephemeral Diffie-Hellman achieve it?',
              answerOutline:
                'Compromise of long-term keys does not reveal past session keys. Each session uses fresh secret exponents that are deleted afterwards, and long-term keys only authenticate the exchange.',
            },
            {
              question: 'What did Logjam show?',
              answerOutline:
                'Servers still accepted 512-bit export-grade groups (enabling downgrade attacks), and the widespread reuse of a few 1024-bit primes made precomputation worthwhile, putting those groups within reach of well-funded attackers.',
            },
          ],
          quiz: [
            {
              question: 'Alice and Bob run unauthenticated Diffie-Hellman over a network controlled by an attacker. What can the attacker do?',
              options: [
                'Establish separate keys with each of them, and read and modify all traffic without detection',
                'Nothing, because Diffie-Hellman is secure',
                'Only learn the public values, but never any key',
                'Only slow the connection down',
              ],
              answer: 0,
              explanation: 'Without authentication, neither party knows whose public value it received. Signatures over the exchange, verified with trusted long-term keys, are what stop this.',
            },
            {
              question: 'Why did TLS 1.3 remove RSA key transport?',
              options: [
                'RSA is broken',
                'RSA keys are too large for certificates',
                'RSA cannot sign data',
                'It gave no forward secrecy: stealing the server\'s long-term key later decrypted every recorded session',
              ],
              answer: 3,
              explanation: 'With RSA key transport the session key was encrypted under the long-term key. Ephemeral Diffie-Hellman, authenticated by signatures, keeps past sessions safe.',
            },
          ],
          relatedLessons: ['cybersecurity/applied-cryptography/public-key-crypto-and-key-exchange'],
        },
        {
          slug: 'public-key-encryption',
          title: 'Public-key encryption',
          summary:
            'Encrypting to a public key: trapdoor functions, why textbook RSA is insecure, RSA-OAEP, the Bleichenbacher attack on PKCS#1 v1.5, ElGamal, and hybrid encryption with key encapsulation.',
          estimatedMinutes: 180,
          objectives: [
            'Define CPA and CCA security for public-key encryption, and explain why public-key encryption must be randomised',
            'List the weaknesses of textbook RSA (determinism, malleability, small-message attacks)',
            'Explain how OAEP fixes them, and how the Bleichenbacher attack broke PKCS#1 v1.5',
            'Describe ElGamal encryption and the KEM-DEM (hybrid) paradigm used in practice',
          ],
          concepts: [
            'Public-key CPA security: the public key is an encryption oracle',
            'Trapdoor permutations: RSA',
            'Textbook RSA: deterministic, multiplicatively malleable, small-e and small-message attacks',
            'RSA-OAEP: randomised padding, CCA-secure in the random-oracle model',
            'Bleichenbacher (1998) and ROBOT (2017): padding oracles on PKCS#1 v1.5',
            'ElGamal: randomised, CPA-secure under DDH, malleable',
            'Hybrid encryption: KEM for a fresh key, DEM (AEAD) for the data',
          ],
          explanation: `Public-key encryption lets anyone encrypt to Bob using his **public key**, while only Bob, with the **secret key**, can decrypt. Since anyone can encrypt, every adversary automatically has an encryption oracle. So public-key schemes must be at least **CPA-secure**, which means they must be **randomised**: otherwise an attacker encrypts its guesses and compares them with the ciphertext. And because real systems decrypt what they receive, the goal is **CCA security**.

**RSA** is a *trapdoor permutation*. Anyone can compute $x \\mapsto x^e \\bmod n$, but inverting it requires the trapdoor $d$, or equivalently the factorisation of $n$. **Textbook RSA**, which encrypts by $c = m^e \\bmod n$, is *not* a secure encryption scheme:

- It is deterministic, so guessable messages ("yes" or "no", salaries) are found by encrypting candidates.
- It is malleable: $c \\cdot 2^e$ decrypts to $2m$.
- With small $e$ and a small $m$, $m^e < n$ and the cube root over the integers gives $m$ directly.
- Sending the same message to three recipients with $e = 3$ lets an attacker recover it with the CRT (Håstad's broadcast attack, which you mount in MP 2).

**RSA-OAEP** (optimal asymmetric encryption padding) fixes this by encoding the message with randomness through two hash-based masking functions before applying RSA. It is CCA-secure under the RSA assumption, modelling the hashes as random oracles. The older **PKCS#1 v1.5** encryption padding is still widespread and is *not* CCA-secure. In 1998 Daniel Bleichenbacher showed that a server revealing whether a decrypted message had valid v1.5 padding is a **padding oracle**, and that about a million crafted queries recover the plaintext, or forge a signature with the server's key. The attack was rediscovered against major TLS implementations as late as 2017 (ROBOT). Use OAEP for RSA encryption, or better, avoid RSA encryption altogether.

**ElGamal** encryption works in a Diffie-Hellman group. With public key $h = g^x$, encrypt $m$ as $(g^r, m \\cdot h^r)$ with fresh random $r$. It is randomised and CPA-secure under DDH, but malleable, since multiplying the second component multiplies the message, so it needs further work to reach CCA security.

In practice, public-key operations are slow and encrypt little data, so everything uses **hybrid encryption**. A **key encapsulation mechanism** (KEM) produces a fresh symmetric key together with an encapsulation of it under the recipient's public key: for example, an ephemeral X25519 exchange followed by HKDF, or ML-KEM after the post-quantum transition. A **data encapsulation mechanism** (DEM), in practice an AEAD, encrypts the actual data with that key. KEM-DEM is CCA-secure when both parts are. It is how HPKE (RFC 9180), age, Signal and TLS-style protocols encrypt, and you will build it in MP 2.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapters 11 and 12: public-key encryption',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Semantic and CCA security for public-key encryption, trapdoor functions, OAEP, ElGamal and hybrid encryption.',
              primary: true,
            },
            {
              title: 'RFC 8017: PKCS #1 v2.2 (RSA cryptography specifications)',
              url: 'https://www.rfc-editor.org/rfc/rfc8017',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'RSA-OAEP and RSA-PSS, exactly as you implement them in MP 2, and the older v1.5 schemes with their warnings.',
            },
          ],
          exercises: [
            {
              slug: 'textbook-rsa-attacks',
              title: 'Three ways to abuse textbook RSA',
              prompt: 'Use textbook RSA (no padding). Explain each attack and what prevents it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: 'A vote is encrypted as c = m^e mod n with m = 0 or 1, under a public key.',
                  answer: 'The attacker encrypts 0 and 1 with the public key and compares the results with c. Deterministic encryption fails against guessable messages. Randomised padding (OAEP) prevents it.',
                },
                {
                  prompt: 'A server decrypts any ciphertext except the one you want to read, c.',
                  answer:
                    'Malleability: submit c\' = c × 2^e mod n, which decrypts to 2m mod n, then divide by 2. OAEP\'s padding makes such modified ciphertexts invalid.',
                },
                {
                  prompt: 'e = 3 and a 128-bit AES key m is encrypted directly with a 2048-bit modulus.',
                  answer:
                    'm^3 is under 400 bits, far smaller than n, so no reduction mod n happens and c = m^3 over the integers. Taking the integer cube root of c gives m. Padding fills the message to the full size of n.',
                },
              ],
            },
            {
              slug: 'hybrid-encryption',
              title: 'Build a hybrid encryption tool',
              prompt:
                'Using the cryptography library, implement hybrid encryption to an X25519 public key: generate an ephemeral key pair, compute the shared secret, derive a key with HKDF (including both public keys in the info), and encrypt with ChaCha20-Poly1305. Define a file format, show that tampering with any byte is detected, and compare your design with HPKE\'s base mode (RFC 9180).',
              kind: 'coding',
              difficulty: 2,
              hint: 'The format: version byte, ephemeral public key (32 bytes), nonce (12 bytes), then ciphertext and tag. Bind both public keys into the KDF so a ciphertext cannot be re-targeted. HPKE adds a KEM identifier, a suite identifier and a key schedule with labelled extracts, which is worth copying for agility.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why must public-key encryption be randomised?',
              answerOutline: 'Anyone can encrypt with the public key, so a deterministic scheme lets an attacker encrypt candidate messages and compare them with a ciphertext, breaking CPA security.',
            },
            {
              question: 'What did Bleichenbacher\'s attack exploit?',
              answerOutline:
                'A server that reveals whether a decrypted PKCS#1 v1.5 message has valid padding acts as a padding oracle. Adaptive queries with modified ciphertexts gradually narrow down the plaintext.',
            },
            {
              question: 'Describe the KEM-DEM paradigm.',
              answerOutline:
                'The KEM uses the recipient\'s public key to produce a fresh symmetric key and an encapsulation of it. The DEM (an AEAD) encrypts the data with that key. The ciphertext is the encapsulation plus the AEAD output.',
            },
          ],
          quiz: [
            {
              question: 'Which RSA encryption padding should new designs use, if they must use RSA encryption at all?',
              options: ['PKCS#1 v1.5', 'OAEP', 'No padding', 'Zero padding to the modulus length'],
              answer: 1,
              explanation: 'OAEP is CCA-secure in the random-oracle model. PKCS#1 v1.5 encryption is vulnerable to padding-oracle attacks (Bleichenbacher, ROBOT), and unpadded RSA is insecure in several ways.',
            },
            {
              question: 'Why does nearly every real system use hybrid encryption?',
              options: [
                'Public-key encryption cannot be secure',
                'Symmetric encryption needs no keys',
                'Public-key operations are slow and handle little data, so they protect a fresh symmetric key that encrypts the data with a fast AEAD',
                'Regulations forbid public-key encryption of data',
              ],
              answer: 2,
              explanation: 'KEM-DEM combines the key distribution of public-key cryptography with the speed and size of symmetric AEAD, and keeps CCA security.',
            },
          ],
        },
        {
          slug: 'digital-signatures',
          title: 'Digital signatures',
          summary:
            'Authentication anyone can verify: signature security, hash-and-sign RSA with PSS, Schnorr signatures and EdDSA, ECDSA, the catastrophic consequences of nonce reuse or bias, and what signatures do and do not prove.',
          estimatedMinutes: 180,
          objectives: [
            'Define EUF-CMA security for signatures, and contrast signatures with MACs',
            'Explain hash-and-sign RSA and the role of PSS padding',
            'Describe Schnorr signatures, EdDSA\'s deterministic nonces, and ECDSA',
            'Recover a signing key from two signatures that share a nonce, and explain why biased nonces are also fatal',
            'Explain what a signature proves (and does not), including non-repudiation\'s limits',
          ],
          concepts: [
            'Sign with the secret key; anyone verifies with the public key',
            'EUF-CMA for signatures; strong unforgeability',
            'Hash-and-sign; RSA-PSS (RFC 8017)',
            'Schnorr: s = k + e x mod q, with e = H(R, message)',
            'EdDSA (Ed25519): deterministic nonces from a hash of the key and message',
            'ECDSA; nonce reuse (PlayStation 3, 2010); biased nonces and lattice attacks',
            'Signatures authenticate, but do not encrypt or prove who held the key',
          ],
          explanation: `A **digital signature** is the public-key counterpart of a MAC. The signer uses a **secret key** to produce a signature on a message, and *anyone* with the **public key** can verify it. That makes signatures suitable for software updates, certificates, documents and protocol messages, where verifiers do not share a secret with the signer. The security goal is the same as for MACs, **existential unforgeability under chosen-message attack**: after seeing signatures on messages of its choice, an adversary cannot produce a valid signature on any new message.

**Hash-and-sign** handles long messages: sign $H(m)$ rather than $m$. Collision resistance of $H$ then matters, since a collision would let one signature cover two documents. Textbook RSA signatures ($\\sigma = H(m)^d$) need padding for the same reasons as RSA encryption, and **RSA-PSS** is the provably secure choice. The older PKCS#1 v1.5 signature padding is still widely used and acceptable, but implementations must verify it strictly. Lax parsing has led to forgeries.

**Schnorr signatures** work in a prime-order group with generator $g$, secret key $x$ and public key $y = g^x$:

1. Choose a fresh random **nonce** $k$, and compute $R = g^k$.
2. Compute $e = H(R \\| m)$ and $s = k + e x \\bmod q$. The signature is $(R, s)$.
3. To verify, check that $g^s = R \\cdot y^e$.

Schnorr signatures are simple, have a clean security proof in the random-oracle model, and are the basis of **EdDSA (Ed25519)**, now the recommended default. **ECDSA**, standardised earlier, is similar in spirit but with a more awkward equation, and it is ubiquitous in TLS certificates and cryptocurrencies.

All of these share a fatal fragility: the **nonce** $k$. If one nonce is ever used for two messages, the equations $s_1 = k + e_1 x$ and $s_2 = k + e_2 x$ give
$$x = \\frac{s_1 - s_2}{e_1 - e_2} \\bmod q$$
which reveals the **secret key** from just two signatures. In 2010 the fail0verflow team recovered Sony's PlayStation 3 code-signing key because the console's ECDSA implementation used a constant nonce. Even a slightly **biased** nonce, with a few predictable bits, leaks the key through lattice attacks over many signatures, as has happened through faulty random number generators and timing side channels. **EdDSA** derives the nonce deterministically, by hashing a secret together with the message, which removes the dependence on good randomness at signing time.

Signatures prove that a message was signed with a key. They do not prove *who* held the key, which is why "non-repudiation" depends on key protection and certificates as much as on mathematics. They also provide no confidentiality.

\`\`\`interactive
python
{"title": "Recover a signing key from a reused nonce", "caption": "Two Schnorr signatures in the subgroup of order q = 1019 (mod p = 2039, g = 4) share the nonce, so they have the same R. Use s = k + e x mod q to recover the secret x, then check it against the public key."}
---
p, q, g = 2039, 1019, 4
y = 921                       # the public key, g^x mod p
R = 1297                      # both signatures have this R: the nonce was reused
sig1 = (111, 173)             # (e1, s1)
sig2 = (222, 765)             # (e2, s2)

def verify(e, s):
    return pow(g, s, p) == R * pow(y, e, p) % p

def recover_secret(sig1, sig2, q):
    # your code here
    return 0

x = recover_secret(sig1, sig2, q)
print(x, verify(*sig1), verify(*sig2))
# --- tests ---
assert verify(*sig1) and verify(*sig2), "both signatures are valid"
assert recover_secret(sig1, sig2, q) == 345, "x = (s1 - s2) / (e1 - e2) mod q = 345"
assert pow(g, recover_secret(sig1, sig2, q), p) == y, "the recovered secret matches the public key"
\`\`\``,
          resources: [
            {
              title: 'Boneh and Shoup, chapters 13 and 19: digital signatures and Schnorr signatures',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Signature security, hash-and-sign, RSA signatures, and Schnorr signatures with their security proof.',
              primary: true,
            },
            {
              title: 'RFC 8032: Edwards-Curve Digital Signature Algorithm (EdDSA)',
              url: 'https://www.rfc-editor.org/rfc/rfc8032',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'Ed25519 and Ed448, including the deterministic nonce derivation and test vectors.',
            },
          ],
          exercises: [
            {
              slug: 'mac-or-signature',
              title: 'MAC or signature?',
              prompt: 'Choose a MAC or a signature for each case, and explain why.',
              kind: 'problem',
              difficulty: 1,
              parts: [
                { prompt: 'A vendor publishes firmware updates that millions of devices must verify.', answer: 'A signature: devices hold only the public key, and a MAC key on every device would let anyone who extracts it forge updates.' },
                { prompt: 'Two servers that share a secret authenticate messages between them at high rate.', answer: 'A MAC: both sides already share a key, and MACs are far faster and smaller.' },
                { prompt: 'A court must later be convinced that a specific company approved a contract.', answer: 'A signature, since only the holder of the secret key could produce it, plus evidence about key custody and the certificate. A MAC cannot work, because both parties could have computed it.' },
              ],
            },
            {
              slug: 'nonce-bias',
              title: 'Why a deterministic nonce?',
              prompt:
                'Explain in one page why EdDSA derives the nonce as a hash of a secret prefix and the message, instead of choosing it at random. Cover: what goes wrong with a repeated random nonce, with a biased one, and what goes wrong if the nonce were a hash of the message alone (without the secret prefix). Then list one remaining risk for deterministic signing (hint: fault attacks).',
              kind: 'writing',
              difficulty: 2,
              hint: 'A repeated nonce gives the key from two signatures, and a biased nonce gives it from many through lattice reduction. A hash of the message alone is public, so anyone could compute k and then x from one signature. Deterministic signing also means a fault injected during one signature computation can be compared with the correct signature of the same message, leaking the key, which is why some implementations add extra randomness ("hedged" signatures).',
            },
          ],
          selfAssessment: [
            {
              question: 'How do digital signatures differ from MACs?',
              answerOutline: 'Signatures use a secret signing key and a public verification key, so anyone can verify and only the key holder can sign. MACs use one shared key, so any verifier could also have created the tag.',
            },
            {
              question: 'Show how two Schnorr signatures with the same nonce reveal the secret key.',
              answerOutline: 's1 = k + e1 x and s2 = k + e2 x (mod q). Subtracting gives s1 - s2 = (e1 - e2) x, so x = (s1 - s2) / (e1 - e2) mod q.',
            },
            {
              question: 'What does a valid signature prove, and what does it not?',
              answerOutline: 'That the message was signed with the secret key matching the public key, and has not changed since. It does not prove who controlled the key, or that the message is confidential.',
            },
          ],
          quiz: [
            {
              question: 'Sony\'s PlayStation 3 signing key was recovered in 2010. What was the flaw?',
              options: [
                'The ECDSA nonce was the same for every signature',
                'The curve was too small',
                'The hash function was MD5',
                'The key was printed in the firmware',
              ],
              answer: 0,
              explanation: 'With a constant nonce, any two signatures give the private key by simple algebra. The mathematics of ECDSA was fine; its use was not.',
            },
            {
              question: 'How does Ed25519 avoid the nonce problems of ECDSA?',
              options: [
                'It uses no nonce',
                'It uses a much larger curve',
                'It signs only hashes',
                'It derives the nonce deterministically from a secret key-derived value and the message, so it never repeats for different messages and needs no random number generator',
              ],
              answer: 3,
              explanation: 'EdDSA still uses a nonce, but computes it by hashing a secret prefix with the message. Different messages give different nonces, and the same message gives the same signature.',
            },
          ],
        },
        {
          slug: 'elliptic-curves',
          title: 'Elliptic-curve cryptography',
          summary:
            'Why elliptic curves give small, fast public-key cryptography: the group of points and its addition law, scalar multiplication, the elliptic-curve discrete logarithm problem, curve choices (P-256, Curve25519, Ed25519), and point validation.',
          estimatedMinutes: 180,
          objectives: [
            'Describe the group of points on an elliptic curve over a prime field, and add points by the chord-and-tangent rule',
            'Implement double-and-add scalar multiplication, and explain the ECDLP',
            'Compare P-256, Curve25519 and Ed25519, and the design goals behind them',
            'Explain invalid-curve and small-subgroup attacks, and how validation, cofactors and X25519\'s design prevent them',
          ],
          concepts: [
            'Curves y^2 = x^3 + a x + b over a prime field; the point at infinity',
            'Point addition and doubling (chord and tangent)',
            'Scalar multiplication: double-and-add, the Montgomery ladder',
            'ECDLP: only generic attacks known for good curves',
            'P-256 (NIST), Curve25519 / X25519 (RFC 7748), Ed25519 (RFC 8032)',
            'Cofactors and small subgroups; clamping',
            'Invalid-curve attacks and point validation',
          ],
          explanation: `An **elliptic curve** over a prime field $\\mathbb{F}_p$ is the set of solutions $(x, y)$ to an equation such as $y^2 = x^3 + ax + b$, together with a special **point at infinity** $\\mathcal{O}$. The remarkable fact is that these points form a **group**.

To add two points $P$ and $Q$, draw the line through them (the tangent, if $P = Q$). It meets the curve in exactly one more point, and reflecting that point across the x-axis gives $P + Q$. The point at infinity is the identity. The geometric rule becomes a handful of field operations, and from addition you get **scalar multiplication**, $kP = P + P + \\cdots + P$, computed by **double-and-add** in about $\\log_2 k$ steps (the elliptic-curve version of square-and-multiply).

The **elliptic-curve discrete logarithm problem** (ECDLP) is: given $P$ and $Q = kP$, find $k$. For well-chosen curves, no algorithm better than the generic square-root attacks is known, unlike the subexponential methods for factoring and finite fields. A curve with a prime-order subgroup of about $2^{256}$ points therefore gives about 128-bit security, with 32-byte keys, where RSA needs 384-byte moduli. That is why elliptic curves dominate modern protocols. Diffie-Hellman, ElGamal and Schnorr all carry over directly: replace $g^x$ with $xP$.

The curves you will meet:

- **P-256** (NIST, also called secp256r1), the most widely deployed in TLS certificates, smart cards and government systems.
- **Curve25519**, designed by Daniel Bernstein for speed and for *safety in implementation*. **X25519** (RFC 7748) is Diffie-Hellman on it using only x-coordinates and a Montgomery ladder, which runs in constant time.
- **Ed25519** (RFC 8032), EdDSA signatures on an equivalent twisted Edwards curve, whose addition formulas have no special cases.

**Implementation is where curves fail.** If an implementation accepts a point that is not on the intended curve, the arithmetic may silently compute on a *different* curve with weak subgroups, and an attacker can extract the secret scalar through repeated exchanges: the **invalid-curve attack**, found in real TLS and Bluetooth implementations. Curves whose group order has a small **cofactor**, such as Curve25519's 8, need care with small-subgroup points. The defences are to validate every received point (on the curve, not the identity, in the right subgroup), or to use designs where validation is unnecessary. X25519's x-only ladder, its "clamping" of secret scalars (which clears the low bits, making the scalar a multiple of the cofactor), and its acceptance of any 32-byte string make it hard to misuse. That ease of correct implementation is the main reason Curve25519 has become the default.`,
          resources: [
            {
              title: 'RFC 7748: Elliptic Curves for Security',
              url: 'https://www.rfc-editor.org/rfc/rfc7748',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'Curve25519 and Curve448, the X25519 Montgomery ladder with clamping, and test vectors (used in MP 2).',
              primary: true,
            },
            {
              title: 'SafeCurves: choosing safe curves for elliptic-curve cryptography',
              url: 'https://safecurves.cr.yp.to/',
              type: 'article',
              cost: 'free',
              provider: 'Daniel J. Bernstein and Tanja Lange',
              note: 'The criteria for curves that are both mathematically secure and hard to implement wrongly, applied to common curves.',
            },
          ],
          exercises: [
            {
              slug: 'toy-curve',
              title: 'Arithmetic on a toy curve',
              prompt:
                'Implement point addition, doubling and double-and-add scalar multiplication on the curve y^2 = x^3 + 2x + 3 over F_97. List all its points, find the order of the group, pick a point P of prime order, and verify that (order of P) × P is the point at infinity. Then show by brute force that recovering k from kP is easy here, and explain why it is hopeless for 256-bit curves.',
              kind: 'coding',
              difficulty: 2,
              hint: 'For P ≠ Q, the slope is (y2 - y1) / (x2 - x1) mod p, and for doubling it is (3x^2 + a) / (2y) mod p, using modular inverses. Then x3 = slope^2 - x1 - x2 and y3 = slope × (x1 - x3) - y1. Count points by testing every x for a square root of x^3 + 2x + 3. The group order is close to p (Hasse\'s theorem), so a 256-bit curve has about 2^256 points, and generic attacks need about 2^128 steps.',
            },
            {
              slug: 'invalid-curve',
              title: 'Why validate points?',
              prompt:
                'Explain in your own words how an invalid-curve attack works against an elliptic-curve Diffie-Hellman implementation that does not check whether received points are on the curve. Explain why the formulas for point addition on short Weierstrass curves do not use the coefficient b, and why that matters. Then explain how X25519\'s design avoids the problem.',
              kind: 'writing',
              difficulty: 3,
              hint: 'The addition and doubling formulas use a but never b, so they compute correctly on every curve y^2 = x^3 + ax + b\' with the same a. An attacker sends points on curves with small subgroups, learns the secret scalar modulo each small order from the results, and combines the pieces with the CRT. X25519 uses only x-coordinates on a curve whose twist is also secure, so any 32-byte input is safe.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why do elliptic curves allow much smaller keys than RSA for the same security?',
              answerOutline:
                'For good curves, only generic square-root attacks on the ECDLP are known, so a 256-bit group gives about 128-bit security. Factoring and finite-field discrete logarithms have subexponential algorithms.',
            },
            {
              question: 'What is an invalid-curve attack, and how is it prevented?',
              answerOutline:
                'An attacker sends points not on the intended curve, which (because addition ignores b) the implementation processes on weaker curves, leaking the secret modulo small orders. Validate received points, or use designs such as X25519 that are safe for all inputs.',
            },
            {
              question: 'Name the curves used by X25519 and Ed25519, and one design goal of each.',
              answerOutline:
                'Both use Curve25519 (Ed25519 via an equivalent twisted Edwards form). X25519 uses an x-only Montgomery ladder that is constant-time and accepts any input. Ed25519 has complete addition formulas with no special cases, plus deterministic nonces.',
            },
          ],
          quiz: [
            {
              question: 'About how many bits of security does a well-chosen 256-bit elliptic curve offer against classical attacks?',
              options: ['256', '64', '128', '512'],
              answer: 2,
              explanation:
                'Generic algorithms such as Pollard\'s rho take about the square root of the group order, so 2^256 points give about 2^128 work. Quantum computers would break it entirely with Shor\'s algorithm.',
            },
            {
              question: 'Why does X25519 "clamp" secret scalars (clearing their low bits, among other things)?',
              options: [
                'To make every scalar a multiple of the cofactor, so small-subgroup components of a received point cannot leak bits of the secret',
                'To make keys shorter',
                'To encrypt the scalar',
                'To make the scalar prime',
              ],
              answer: 0,
              explanation:
                'Clearing the three low bits makes the scalar a multiple of the cofactor 8, which removes any small-subgroup component from the result. Setting a high bit also fixes the ladder\'s length, so it runs in constant time.',
            },
          ],
        },
      ],
    },
    {
      slug: 'cryptographic-protocols',
      title: 'Cryptographic Protocols',
      description:
        'How primitives combine into protocols with stronger guarantees: TLS 1.3\'s authenticated key exchange and key schedule, end-to-end encrypted messaging with Signal and MLS, commitments and zero-knowledge proofs, and secret sharing and multi-party computation.',
      lessons: [
        {
          slug: 'tls-1-3-key-schedule',
          title: 'Authenticated key exchange and the TLS 1.3 key schedule',
          summary:
            'How TLS 1.3 turns ephemeral Diffie-Hellman, signatures and HKDF into an authenticated, forward-secret channel: the handshake messages, the transcript hash, the key schedule, Finished messages, 0-RTT and its replay risk, and downgrade protection.',
          estimatedMinutes: 180,
          objectives: [
            'Trace the TLS 1.3 full handshake, and say which message provides which security property',
            'Explain how the transcript hash binds the handshake together, and why the server signs it',
            'Walk through the key schedule: early, handshake and master secrets, and the labelled Derive-Secret steps',
            'Explain the replay risk of 0-RTT data, and how TLS 1.3 detects downgrade attempts',
          ],
          concepts: [
            'ClientHello and ServerHello with key shares (ECDHE)',
            'CertificateVerify: a signature over the transcript hash',
            'Finished: a MAC over the transcript, keyed from the handshake secret',
            'Key schedule: HKDF-Extract and Derive-Secret with labels and transcript hashes',
            'Separate keys for the handshake and application traffic, in each direction',
            '0-RTT early data: no forward secrecy for it, and replayable',
            'Downgrade protection: a sentinel value in ServerHello.random',
          ],
          explanation: `TLS 1.3 (RFC 8446, 2018) is the most widely used cryptographic protocol, and a model of how to build an **authenticated key exchange** from the primitives in this course. Cybersecurity covers TLS from the user's side. Here the question is *why it is secure*.

In the full handshake:

1. The client sends **ClientHello**, with random nonces, supported algorithms and a **key share**: an ephemeral (EC)DH public value, usually X25519 and now often a hybrid with ML-KEM.
2. The server replies with **ServerHello** and its own key share. Both sides now compute the shared Diffie-Hellman secret, and everything after this point is encrypted.
3. The server sends its **Certificate** and a **CertificateVerify**: a signature, with its certificate's key, over the **transcript hash**, the hash of every handshake message so far.
4. Both sides send **Finished**, an HMAC over the transcript keyed from handshake secrets, which confirms that they saw the same conversation.

Signing the *transcript*, rather than just the key share, binds the server's identity to this exact session, the client's nonce and the algorithms negotiated. A man-in-the-middle cannot substitute a key share or strip a stronger algorithm without changing the transcript and breaking the signature.

The **key schedule** is a chain of HKDF steps:

$$\\text{Early} = \\text{Extract}(0, \\text{PSK}) \\rightarrow \\text{Handshake} = \\text{Extract}(\\text{derived}, \\text{ECDHE}) \\rightarrow \\text{Master} = \\text{Extract}(\\text{derived}, 0)$$

From each secret, **Derive-Secret** produces specific keys using a *label* (such as "c hs traffic" or "s ap traffic") and the transcript hash at that point. The result is independent keys for each purpose and direction, each bound to the conversation that produced it, which is the key-separation principle from module 3 applied rigorously. Because every session's keys depend on fresh ephemeral secrets, TLS 1.3 has forward secrecy.

Two features need care:

- **0-RTT** lets a resuming client send data in its first flight, encrypted under a key from a previous session's pre-shared key. That data has *no forward secrecy* with respect to that key, and an attacker can **replay** it. So 0-RTT is only safe for idempotent requests, and servers must limit what they accept.
- **Downgrade protection**: if a TLS 1.3 server is forced to negotiate an older version, it places a fixed sentinel in the last bytes of its random value. A TLS 1.3 client that sees it aborts, and since the random value is covered by the signature, an attacker cannot remove it.

TLS 1.3 was designed alongside formal analysis. Researchers modelled its drafts in tools such as Tamarin and ProVerif, which found weaknesses in earlier drafts that were fixed before standardisation. That collaboration is now standard practice for important protocols.`,
          resources: [
            {
              title: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
              url: 'https://www.rfc-editor.org/rfc/rfc8446',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'Section 2 gives the handshake overview, section 7 the key schedule, and appendix E the security properties.',
              primary: true,
            },
            {
              title: 'The Illustrated TLS 1.3 Connection',
              url: 'https://tls13.xargs.org/',
              type: 'interactive',
              cost: 'free',
              provider: 'Michael Driscoll',
              note: 'Every byte of a real TLS 1.3 handshake, explained, including each key-schedule computation.',
            },
          ],
          exercises: [
            {
              slug: 'which-message',
              title: 'Which message provides it?',
              prompt: 'Name the TLS 1.3 message or mechanism that provides each property.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Forward secrecy of the session keys.', answer: 'The ephemeral key shares in ClientHello and ServerHello, whose (EC)DH secret feeds the key schedule and is then deleted.' },
                { prompt: 'Proof that the server holds the private key for its certificate, for this session.', answer: 'CertificateVerify: a signature over the transcript hash, which includes the client\'s fresh random value.' },
                { prompt: 'Confirmation that both sides saw the same handshake messages.', answer: 'Finished: an HMAC over the transcript hash, under a key derived from the handshake secret.' },
                { prompt: 'Detecting that an attacker forced negotiation down to TLS 1.2.', answer: 'The downgrade sentinel in ServerHello.random, which the server sets when negotiating an older version and which is covered by its signature.' },
              ],
            },
            {
              slug: 'recompute-key-schedule',
              title: 'Recompute a TLS 1.3 key schedule',
              prompt:
                'Using the values published in "The Illustrated TLS 1.3 Connection" (the X25519 private keys, the handshake messages and the resulting secrets), recompute the shared secret, the handshake secret and the client and server handshake traffic secrets with Python\'s cryptography library (X25519 and HKDF), implementing HKDF-Expand-Label yourself. Check every intermediate value against the page.',
              kind: 'coding',
              difficulty: 3,
              hint: 'HKDF-Expand-Label builds an info structure: a 2-byte length, a 1-byte label length, "tls13 " followed by the label, a 1-byte context length, then the context (the transcript hash). Derive-Secret(secret, label, messages) is HKDF-Expand-Label(secret, label, SHA-256(messages), 32). The "derived" step uses the hash of an empty string.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does TLS 1.3 sign the transcript hash rather than just the server\'s key share?',
              answerOutline:
                'The transcript covers every handshake message (the nonces, the negotiated algorithms, the key shares), so the signature binds the server\'s identity to this exact session and prevents substitution and downgrade.',
            },
            {
              question: 'What is the purpose of the labels in Derive-Secret?',
              answerOutline: 'Key separation: each label gives an independent key for one purpose and direction (handshake or application, client or server), all derived from the same secrets.',
            },
            {
              question: 'What are the risks of 0-RTT data?',
              answerOutline: 'It is encrypted under a key from a previous session\'s PSK, so it lacks forward secrecy with respect to that key, and an attacker can replay it. It is only safe for idempotent requests.',
            },
          ],
          quiz: [
            {
              question: 'Which TLS 1.3 feature can let an attacker replay a request to the server?',
              options: [
                '0-RTT early data',
                'The ephemeral key share',
                'CertificateVerify',
                'The Finished message',
              ],
              answer: 0,
              explanation: 'Early data is sent before the server has contributed any fresh randomness to the keys, so a captured flight can be resent. The other features are what make the full handshake secure.',
            },
            {
              question: 'Why does every TLS 1.3 session have forward secrecy (outside 0-RTT)?',
              options: [
                'The certificate expires',
                'The session keys are encrypted under the server\'s RSA key',
                'Session keys depend on an ephemeral Diffie-Hellman secret that is discarded after the handshake, and long-term keys only sign',
                'TLS 1.3 uses no keys',
              ],
              answer: 2,
              explanation: 'TLS 1.3 removed static RSA and static Diffie-Hellman key exchange. Stealing a server\'s signing key later does not reveal past sessions\' keys.',
            },
          ],
          relatedLessons: ['cybersecurity/applied-cryptography/tls-and-secure-channels'],
        },
        {
          slug: 'secure-messaging',
          title: 'End-to-end encrypted messaging: Signal and MLS',
          summary:
            'Messaging where even the server cannot read: Signal\'s X3DH (and post-quantum PQXDH) key agreement, the Double Ratchet with forward secrecy and post-compromise security, safety numbers, and MLS for large groups.',
          estimatedMinutes: 180,
          objectives: [
            'Explain how X3DH lets two parties agree on a key asynchronously, using prekeys published on a server',
            'Describe the Double Ratchet, and distinguish forward secrecy from post-compromise security',
            'Explain why users need to verify keys (safety numbers), and what the server can still do',
            'Explain why group messaging is harder, and how MLS (TreeKEM) scales to large groups',
          ],
          concepts: [
            'End-to-end encryption: the server relays but cannot decrypt',
            'X3DH: identity key, signed prekey, one-time prekeys; several DH computations',
            'PQXDH: adding a post-quantum KEM to the initial agreement',
            'Double Ratchet: a symmetric KDF chain plus a Diffie-Hellman ratchet',
            'Forward secrecy vs post-compromise security ("healing")',
            'Safety numbers: out-of-band verification of identity keys',
            'MLS (RFC 9420): a ratchet tree giving logarithmic-cost group updates',
          ],
          explanation: `In **end-to-end encrypted** messaging, the service provider relays messages but cannot read them. Only the participants hold the keys. The Signal protocol, used by Signal, WhatsApp and others, is the reference design, and it has to solve problems that TLS does not face.

**Asynchronous key agreement.** Alice wants to message Bob while he is offline, so they cannot run an interactive handshake. In **X3DH**, Bob publishes a bundle on the server: his long-term **identity key**, a **signed prekey** (medium-term, signed by the identity key) and a supply of **one-time prekeys**. Alice fetches the bundle, verifies the signature, and combines several Diffie-Hellman computations between her identity and ephemeral keys and Bob's keys into one shared secret. Mixing them provides mutual authentication (through the identity keys) and forward secrecy (through the ephemeral and one-time keys). Since 2023, **PQXDH** also mixes in a post-quantum KEM (ML-KEM, from Kyber), protecting first messages against "harvest now, decrypt later" attackers.

**The Double Ratchet.** After the initial agreement, every message gets a new key, from two interlocking ratchets:

- The *symmetric ratchet* passes a chain key through a KDF for each message, deriving a message key and the next chain key. Old keys cannot be computed from new ones, so stealing the current state does not reveal past messages: **forward secrecy**.
- The *Diffie-Hellman ratchet*: whenever the conversation changes direction, a party sends a fresh ephemeral DH public key, and the new DH output is mixed into the chain. An attacker who stole the state earlier is locked out again after the next DH step: **post-compromise security**, or "self-healing".

Together they limit any compromise to a short window of messages.

**What remains.** Encryption is only as good as knowing whose key you have. A malicious or compromised server could hand Alice a fake identity key for Bob and sit in the middle. **Safety numbers** (a fingerprint of both identity keys, compared in person or over another channel) let users detect that, and key-transparency logs aim to make it detectable automatically. The server still sees **metadata**, such as who talks to whom and when, which features such as Signal's sealed sender try to reduce.

**Groups.** With pairwise channels, a message to a 1,000-member group costs 1,000 encryptions, and adding or removing members securely is complex. **MLS** (Messaging Layer Security, RFC 9420, 2023) arranges members' keys in a **ratchet tree** (TreeKEM), so that one member can update the group key with $O(\\log n)$ public-key operations, giving forward secrecy and post-compromise security for very large groups.`,
          resources: [
            {
              title: 'Signal protocol specifications (X3DH, PQXDH, Double Ratchet)',
              url: 'https://signal.org/docs/',
              type: 'documentation',
              cost: 'free',
              provider: 'Signal',
              note: 'Read the X3DH and Double Ratchet specifications in full. They are short and precise, with security considerations.',
              primary: true,
            },
            {
              title: 'RFC 9420: The Messaging Layer Security (MLS) Protocol',
              url: 'https://www.rfc-editor.org/rfc/rfc9420',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'The ratchet tree, commits and the key schedule. Section 1 and the security considerations give the overview.',
            },
          ],
          exercises: [
            {
              slug: 'fs-vs-pcs',
              title: 'Forward secrecy or post-compromise security?',
              prompt: 'An attacker copies all of Alice\'s session state at time T, then loses access. Answer each question for a Double Ratchet conversation.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Can the attacker read messages sent before T?', answer: 'No (forward secrecy): message keys are derived through one-way KDF steps and deleted after use, so earlier keys cannot be recomputed from the state at T.' },
                { prompt: 'Can the attacker read messages sent shortly after T?', answer: 'Yes, until the next Diffie-Hellman ratchet step, because the symmetric chain can be run forward from the stolen chain key.' },
                {
                  prompt: 'What restores security, and why is a passive attacker locked out?',
                  answer:
                    'The next DH ratchet step: new ephemeral DH keys are generated, and the attacker does not know their private parts, so the new chain keys are secret again (post-compromise security). An active attacker who keeps injecting messages can prolong the compromise.',
                },
              ],
            },
            {
              slug: 'toy-double-ratchet',
              title: 'Build a toy Double Ratchet',
              prompt:
                'Following the Signal specification, implement a simplified Double Ratchet in Python with the cryptography library (X25519 for the DH ratchet, HKDF and HMAC for the chains, ChaCha20-Poly1305 for messages). Support in-order messages in both directions. Write tests showing that every message key is different, that stealing the state at one point does not reveal earlier messages, and that security returns after both sides have sent a new ratchet key.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Keep for each side: the DH key pair, the remote DH public key, the root key, and sending and receiving chain keys. On receiving a new remote DH key, run two root-KDF steps (one for the receiving chain, then generate a new key pair for the sending chain). Skip out-of-order handling at first; the specification describes it with stored skipped keys.',
            },
          ],
          selfAssessment: [
            {
              question: 'What problem does X3DH solve that TLS does not?',
              answerOutline:
                'Asynchronous key agreement: the recipient may be offline, so their prekeys, published on the server and signed with their identity key, let the sender derive a shared key without any interaction.',
            },
            {
              question: 'Distinguish forward secrecy from post-compromise security.',
              answerOutline:
                'Forward secrecy: compromising current state does not reveal past messages. Post-compromise security: after a compromise ends, the protocol recovers secrecy for future messages, through fresh Diffie-Hellman exchanges.',
            },
            {
              question: 'Why does MLS use a tree?',
              answerOutline: 'So that a member can update the group\'s shared secret by changing only the keys on its path to the root, about log2(n) public-key operations, instead of encrypting separately to every member.',
            },
          ],
          quiz: [
            {
              question: 'What do Signal safety numbers protect against?',
              options: [
                'Messages being sent too slowly',
                'A malicious or compromised server substituting someone else\'s identity key (a man-in-the-middle)',
                'Phone theft',
                'Metadata collection',
              ],
              answer: 1,
              explanation:
                'Encryption is end to end only with the right key. Comparing fingerprints of the identity keys out of band detects a substituted key. It does not hide metadata or protect a stolen, unlocked phone.',
            },
            {
              question: 'Which part of the Double Ratchet provides post-compromise security?',
              options: [
                'The symmetric KDF chain',
                'The safety number',
                'The signed prekey',
                'The Diffie-Hellman ratchet, which mixes fresh ephemeral key exchanges into the chain',
              ],
              answer: 3,
              explanation: 'The symmetric chain gives forward secrecy, but it can be run forward by anyone holding the state. Only fresh DH secrets, unknown to the attacker, restore secrecy.',
            },
          ],
        },
        {
          slug: 'commitments-and-zero-knowledge',
          title: 'Commitments and zero-knowledge proofs',
          summary:
            'Proving without revealing: commitment schemes (hiding and binding), interactive proofs with completeness, soundness and zero knowledge, Schnorr identification as a sigma protocol, the Fiat-Shamir transform, and an introduction to zk-SNARKs.',
          estimatedMinutes: 180,
          objectives: [
            'Define hiding and binding for commitments, and build hash-based and Pedersen commitments',
            'State completeness, soundness and zero knowledge for interactive proofs',
            'Walk through Schnorr identification as a sigma protocol, including special soundness and simulation',
            'Explain how Fiat-Shamir turns it into a signature, and what zk-SNARKs add',
          ],
          concepts: [
            'Commitment: commit now, open later; hiding and binding',
            'Hash commitments H(r || m); Pedersen commitments g^m h^r',
            'Interactive proofs: completeness, soundness, zero knowledge',
            'Sigma protocols: commit, challenge, response',
            'Special soundness: two transcripts with one commitment reveal the witness',
            'Fiat-Shamir: the challenge from a hash, making the proof non-interactive',
            'zk-SNARKs and zk-STARKs: succinct proofs for general statements; trusted setup',
          ],
          explanation: `Some of the most powerful ideas in cryptography let you prove things without revealing them.

A **commitment scheme** is a digital sealed envelope. You *commit* to a value now, without revealing it, and *open* it later. It must be:

- **hiding**: the commitment reveals nothing about the value;
- **binding**: you cannot later open it to a different value.

A simple commitment is $H(r \\| m)$ with random $r$, which is hiding if the hash behaves randomly and binding by collision resistance. A **Pedersen commitment** $g^m h^r$, in a group where nobody knows $\\log_g h$, is *perfectly* hiding and binding under the discrete-log assumption. Commitments are used in sealed-bid auctions, coin flipping over the internet, and as building blocks inside larger protocols.

An **interactive proof** lets a prover convince a verifier that a statement is true. A **zero-knowledge proof** does it while revealing *nothing else*. It must have:

- **completeness**: an honest prover with a valid secret (a *witness*) always convinces the verifier;
- **soundness**: a prover without one fails, except with negligible probability;
- **zero knowledge**: the verifier learns nothing beyond the truth of the statement. Formally, a *simulator* without the witness can produce transcripts indistinguishable from real ones.

**Schnorr identification** proves knowledge of $x$ with $y = g^x$ in three moves, the pattern called a **sigma protocol**:

1. The prover commits to $R = g^k$ for a random $k$.
2. The verifier sends a random challenge $e$.
3. The prover responds with $s = k + ex$, and the verifier checks $g^s = R \\cdot y^e$.

It is sound because of **special soundness**: two accepting answers $s_1, s_2$ to different challenges with the same commitment reveal $x = (s_1 - s_2)/(e_1 - e_2)$, so anyone able to answer two challenges must know $x$. That is precisely the nonce-reuse attack from the signatures lesson, seen from the other side. It is zero knowledge (for honest verifiers) because a simulator can pick $s$ and $e$ first and compute $R = g^s y^{-e}$, producing transcripts with the same distribution without knowing $x$.

The **Fiat-Shamir transform** makes the proof non-interactive by replacing the verifier's random challenge with a hash, $e = H(R \\| m)$. The result is exactly the **Schnorr signature**: a signature is a non-interactive proof of knowledge of the secret key, bound to a message.

**zk-SNARKs** (succinct non-interactive arguments of knowledge) generalise this to *any* computation. A prover shows that it ran a program correctly on secret inputs, with a proof of a few hundred bytes that verifies in milliseconds, regardless of the computation's size. Some require a **trusted setup** whose secret randomness must be destroyed. **zk-STARKs** avoid that, and rely only on hash functions, which also makes them plausibly post-quantum. They are used for private payments, blockchain scaling, and proving facts such as "I am over 18" from a credential without revealing anything else.`,
          resources: [
            {
              title: 'Boneh and Shoup, chapters 19 and 20: identification protocols and sigma protocols',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Schnorr identification, special soundness, honest-verifier zero knowledge, Fiat-Shamir and commitments.',
              primary: true,
            },
            {
              title: 'Proofs, Arguments, and Zero-Knowledge (Justin Thaler)',
              url: 'https://people.cs.georgetown.edu/jthaler/ProofsArgsAndZK.html',
              type: 'textbook',
              cost: 'free',
              provider: 'Justin Thaler, Georgetown University',
              note: 'A free book on interactive proofs and SNARKs, from the foundations to modern constructions. Chapters 1 to 3 for an overview.',
            },
          ],
          exercises: [
            {
              slug: 'schnorr-protocol',
              title: 'Run and simulate Schnorr identification',
              prompt:
                'In the group from the signatures lesson (p = 2039, q = 1019, g = 4, secret x = 345), implement the prover and verifier of Schnorr identification and run 1,000 honest executions. Then write a simulator that, without x, outputs transcripts (R, e, s) that verify. Show that the real and simulated transcripts have the same distribution of e and s (for example with histograms), and explain why this means the verifier learns nothing about x.',
              kind: 'coding',
              difficulty: 2,
              answer:
                'The simulator chooses e and s uniformly in [0, q) and sets R = g^s × y^(-e) mod p, so the check g^s = R × y^e passes by construction. In a real run, k is uniform, so s = k + ex is uniform for every e. Both distributions are uniform over valid (e, s) pairs with R determined by them, so they are identical. Anything the verifier could compute from a real transcript, it could compute from a simulated one, without the prover\'s help.',
            },
            {
              slug: 'commitment-properties',
              title: 'Hiding or binding?',
              prompt: 'Analyse each commitment scheme.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'Commit(m) = SHA-256(m), with no randomness, for a yes or no vote.', answer: 'Binding, but not hiding: anyone can hash "yes" and "no" and compare. Commitments to guessable values need randomness, as in H(r || m).' },
                { prompt: 'Commit(m) = m XOR k for a random k, opened by revealing k.', answer: 'Perfectly hiding, but not binding: the committer can later reveal k\' = c XOR m\' to "open" any message m\' of the same length.' },
                { prompt: 'Pedersen: Commit(m) = g^m h^r, where the committer knows log_g h.', answer: 'Still hiding, but no longer binding: knowing t = log_g h, the committer can open to any m\' with r\' = r + (m - m\') / t. Setup must ensure no one knows t.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Define hiding and binding.',
              answerOutline: 'Hiding: the commitment reveals nothing about the committed value. Binding: the committer cannot open the commitment to two different values.',
            },
            {
              question: 'What are the three properties of a zero-knowledge proof?',
              answerOutline:
                'Completeness (honest provers convince), soundness (cheating provers fail except with negligible probability) and zero knowledge (a simulator without the witness can produce indistinguishable transcripts, so the verifier learns nothing else).',
            },
            {
              question: 'How does the Fiat-Shamir transform turn Schnorr identification into a signature?',
              answerOutline: 'It replaces the verifier\'s random challenge with a hash of the commitment and the message, e = H(R || m), making the proof non-interactive and binding it to the message.',
            },
          ],
          quiz: [
            {
              question: 'In Schnorr identification, why must the prover never reuse the commitment R = g^k with two different challenges?',
              options: [
                'Two responses to different challenges for the same R reveal the secret x (special soundness), exactly as nonce reuse does in signatures',
                'It makes the protocol slower',
                'The verifier would reject the second run',
                'It breaks completeness',
              ],
              answer: 0,
              explanation: 'From s1 = k + e1 x and s2 = k + e2 x, anyone computes x. The same property that makes the protocol sound makes nonce reuse fatal.',
            },
            {
              question: 'What does "succinct" mean in zk-SNARK?',
              options: [
                'The statement must be short',
                'The prover must be fast',
                'The proof is short and quick to verify, regardless of the size of the computation being proved',
                'The proof reveals the witness briefly',
              ],
              answer: 2,
              explanation: 'SNARK proofs are typically a few hundred bytes and verify in milliseconds, even for huge computations, which is what makes them useful for blockchains and for proving properties of credentials.',
            },
          ],
        },
        {
          slug: 'secret-sharing-and-mpc',
          title: 'Secret sharing, threshold cryptography and computing on encrypted data',
          summary:
            'Splitting trust across parties: Shamir secret sharing, threshold signatures, secure multi-party computation, and homomorphic encryption, with where each is used in practice.',
          estimatedMinutes: 180,
          objectives: [
            'Implement Shamir t-of-n secret sharing, and explain why fewer than t shares reveal nothing',
            'Explain threshold signatures and why they beat sharing a private key',
            'Describe what secure multi-party computation achieves, with an example',
            'Distinguish partially and fully homomorphic encryption, and judge their practicality',
          ],
          concepts: [
            'Shamir secret sharing: a random polynomial of degree t - 1 with the secret as constant term',
            'Lagrange interpolation at zero',
            'Information-theoretic secrecy of fewer than t shares',
            'Threshold signatures (for example FROST for Schnorr): no single party ever holds the key',
            'Secure multi-party computation: compute f(inputs) revealing only the output',
            'Homomorphic encryption: additive (Paillier), fully homomorphic (lattice-based)',
            'Uses: key custody, private set intersection, private statistics',
          ],
          explanation: `Many security problems are really about trust: one administrator who can read every backup, one server holding a signing key, one party that must see everyone's data to compute a statistic. Cryptography can **split** that trust.

**Shamir secret sharing** (1979) splits a secret $s$ into $n$ shares so that any $t$ of them reconstruct it, while any $t - 1$ reveal *nothing at all*. Working modulo a prime, choose a random polynomial of degree $t - 1$ whose constant term is the secret:
$$f(x) = s + a_1 x + \\cdots + a_{t-1} x^{t-1}$$
Share $i$ is $(i, f(i))$. A polynomial of degree $t - 1$ is fixed by $t$ points, so $t$ shares determine $f$, and **Lagrange interpolation** recovers $f(0) = s$. With only $t - 1$ shares, *every* possible secret is equally consistent with them, so the secrecy is *information-theoretic*, not dependent on computational assumptions. It is used to protect master keys, for example with a 3-of-5 split among executives, and it underlies HSM key ceremonies and cryptocurrency custody.

Reconstructing the secret in one place recreates the single point of failure. **Threshold cryptography** avoids that. In a **threshold signature** scheme such as FROST for Schnorr signatures, $t$ of $n$ parties jointly produce a valid ordinary signature *without ever reconstructing the private key*. Each party uses its share in a short protocol. Verifiers see a normal signature and cannot tell it was made jointly.

**Secure multi-party computation** (MPC) generalises this. Parties with private inputs $x_1, \\ldots, x_n$ compute $f(x_1, \\ldots, x_n)$ and learn *only* the output, as if a trusted party had done it. Yao's "millionaires' problem" (which of two people is richer, without revealing either fortune) was the original example, solved with garbled circuits. Today MPC computes salary-gap statistics across companies, runs **private set intersection** (finding common contacts or matches without revealing the rest), and protects keys in custody services.

**Homomorphic encryption** lets someone compute on data they cannot read:

- *Partially* homomorphic schemes support one operation. Paillier encryption is additively homomorphic, and multiplying ciphertexts adds the plaintexts, which is enough for electronic voting tallies and private aggregation.
- *Fully* homomorphic encryption (FHE), first constructed by Craig Gentry in 2009 using lattices, supports arbitrary computation. It remains orders of magnitude slower than computing on plaintext, but is now practical for some tasks, such as private queries and simple machine-learning inference on encrypted inputs.

\`\`\`interactive
python
{"title": "Shamir secret sharing", "caption": "Five shares of a secret were made with threshold 3 over the prime 2^31 - 1. Recover the secret by Lagrange interpolation at x = 0 from any three shares. Then see that two shares give a wrong answer: they are consistent with every possible secret."}
---
P = 2**31 - 1
shares = [(1, 132345677), (2, 156543207), (3, 196049379), (4, 250864193), (5, 320987649)]

def recover(points):
    # Lagrange interpolation at 0, modulo P
    return 0

print(recover(shares[:3]))
# --- tests ---
assert recover(shares[:3]) == 123456789, "shares 1, 2 and 3 recover the secret"
assert recover([shares[0], shares[2], shares[4]]) == 123456789, "any three shares work"
assert recover(shares) == 123456789, "more than three shares give the same answer"
assert recover(shares[:2]) != 123456789, "two shares interpolate a line, which does not pass through the secret"
\`\`\``,
          resources: [
            {
              title: 'How to Share a Secret (Adi Shamir, 1979)',
              url: 'https://dl.acm.org/doi/10.1145/359168.359176',
              type: 'article',
              cost: 'freemium',
              provider: 'Communications of the ACM',
              note: 'The original two-page paper. Freely available copies are easy to find, and the idea fits in one paragraph.',
              primary: true,
            },
            {
              title: 'RFC 9591: FROST, Flexible Round-Optimized Schnorr Threshold signatures',
              url: 'https://www.rfc-editor.org/rfc/rfc9591',
              type: 'documentation',
              cost: 'free',
              provider: 'IRTF',
              note: 'A standardised threshold Schnorr signature protocol, with Ed25519 and other suites.',
            },
          ],
          exercises: [
            {
              slug: 'share-a-key',
              title: 'Design a key ceremony',
              prompt:
                'A company wants its offline root signing key to need any 3 of 5 executives to use it, and to survive the loss of any 2 shares. Compare two designs: (a) Shamir-share the key and reconstruct it on an air-gapped machine when needed; (b) a threshold signature scheme where the key is never reconstructed. For each, describe the ceremony, where the key exists in full (if anywhere), and what an attacker must compromise.',
              kind: 'writing',
              difficulty: 2,
              hint: 'With Shamir, the key exists in full on the reconstruction machine during use, so that machine and its operators become the target. With threshold signing, each executive\'s device holds only a share and the key never exists in one place, so an attacker must compromise three devices. Consider share backups, executive turnover (resharing) and how to audit each signing event.',
            },
            {
              slug: 'paillier-tally',
              title: 'Tally votes without decrypting them',
              prompt:
                'Implement textbook Paillier encryption in Python with small primes (for example 1024-bit, from your Miller-Rabin code), encrypt 100 votes of 0 or 1, multiply all the ciphertexts together, and decrypt once to get the total. Explain why the tally authority learns only the sum, and what additional mechanisms a real voting system would need.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Public key n = pq, g = n + 1. Enc(m) = g^m × r^n mod n^2 for random r. Dec uses lambda = lcm(p - 1, q - 1) and mu = lambda^-1 mod n: m = L(c^lambda mod n^2) × mu mod n, where L(u) = (u - 1) / n. Real systems also need zero-knowledge proofs that each ciphertext encrypts 0 or 1, and threshold decryption so no single authority can decrypt individual votes.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why do t - 1 Shamir shares reveal nothing about the secret?',
              answerOutline:
                'For any candidate secret there is exactly one polynomial of degree t - 1 through those t - 1 points and that candidate at x = 0. All secrets are equally consistent with the shares, which is information-theoretic secrecy.',
            },
            {
              question: 'What advantage does a threshold signature have over Shamir-sharing a signing key?',
              answerOutline: 'The key is never reconstructed in one place. Each signature is produced jointly from shares, so no single machine or person ever holds the full key.',
            },
            {
              question: 'What does secure multi-party computation guarantee?',
              answerOutline: 'Parties compute a function of their private inputs and learn only the output (and what it implies), as if a trusted third party had computed it.',
            },
          ],
          quiz: [
            {
              question: 'A secret is split 3-of-5 with Shamir\'s scheme. An attacker steals 2 shares. What do they learn about the secret?',
              options: ['Nothing at all', 'Two thirds of its bits', 'Its first byte', 'Enough to brute-force it quickly'],
              answer: 0,
              explanation: 'Below the threshold, every value of the secret is equally likely, whatever computing power the attacker has. That is the strength of information-theoretic secret sharing.',
            },
            {
              question: 'Which kind of encryption lets an untrusted server add encrypted numbers without decrypting them?',
              options: [
                'AES-GCM',
                'RSA-OAEP',
                'Additively homomorphic encryption, such as Paillier',
                'Hash functions',
              ],
              answer: 2,
              explanation: 'Paillier ciphertexts multiply to give an encryption of the sum. AES-GCM and RSA-OAEP are deliberately non-malleable, and hashes are not encryption.',
            },
          ],
        },
      ],
    },
    {
      slug: 'post-quantum-and-real-world',
      title: 'Post-Quantum and Real-World Cryptography',
      description:
        'Cryptography as it is deployed and as it fails: the quantum threat and the new NIST post-quantum standards, planning a migration, side-channel and fault attacks on implementations, case studies of real breaks, and engineering practice for using cryptography safely.',
      lessons: [
        {
          slug: 'post-quantum-cryptography',
          title: 'The quantum threat and post-quantum cryptography',
          summary:
            'What a large quantum computer would break (RSA, Diffie-Hellman and elliptic curves, through Shor\'s algorithm) and what it would only weaken (symmetric ciphers and hashes, through Grover\'s), the intuition behind lattice problems such as LWE, and the NIST standards ML-KEM, ML-DSA and SLH-DSA.',
          estimatedMinutes: 180,
          objectives: [
            'Explain which public-key schemes Shor\'s algorithm breaks, and why symmetric keys only need to double in size against Grover\'s',
            'Explain "harvest now, decrypt later", and why it makes key exchange more urgent to migrate than signatures',
            'Describe the Learning With Errors problem and why it is believed hard, even for quantum computers',
            'Compare ML-KEM, ML-DSA and SLH-DSA with the schemes they replace in security basis and size',
          ],
          concepts: [
            'Shor\'s algorithm: factoring and discrete logarithms in polynomial time',
            'Grover\'s algorithm: a quadratic speedup for brute-force search',
            'Harvest now, decrypt later; Mosca\'s inequality',
            'Learning With Errors: b = As + e mod q',
            'ML-KEM (FIPS 203), from Kyber: a lattice KEM',
            'ML-DSA (FIPS 204), from Dilithium, and SLH-DSA (FIPS 205), from SPHINCS+: lattice and hash-based signatures',
            'Larger keys and signatures; broken candidates such as SIKE and Rainbow',
          ],
          explanation: `Every public-key scheme in module 4 rests on factoring or discrete logarithms. In 1994 Peter Shor showed that a large, fault-tolerant **quantum computer** could solve both in polynomial time. It would break RSA, finite-field Diffie-Hellman, and elliptic-curve Diffie-Hellman and signatures completely: larger keys do not help.

Symmetric cryptography fares much better. **Grover's algorithm** searches $N$ possibilities in about $\\sqrt{N}$ steps, so it nominally reduces a 128-bit key to 64-bit security. In practice Grover's algorithm parallelises poorly and needs very long sequential runs, so AES-128 is widely considered adequate, while AES-256 and SHA-256 or larger remove any doubt.

No such machine exists yet, and estimates of when one might keep moving. In 2025 Craig Gidney estimated that RSA-2048 could be factored in under a week by a machine with fewer than a million noisy qubits, a large drop from earlier estimates but still far beyond today's hardware. The threat is already practical for one reason: **harvest now, decrypt later**. An adversary can record encrypted traffic today and decrypt it once a quantum computer is available. **Mosca's inequality** states the problem: if your data must stay secret for $x$ years and migration takes $y$ years, you are already late if $x + y$ exceeds the time $z$ until a cryptographically relevant quantum computer exists. Key exchange is therefore urgent. Signatures are less so, since a forged signature only matters once forging is possible, although long-lived roots of trust and firmware need early attention.

**Post-quantum cryptography** means classical algorithms, running on ordinary computers, built on problems with no known efficient quantum algorithm. The leading family uses **lattices**. In **Learning With Errors** (Regev, 2005), you are given a random matrix $A$ and
$$b = As + e \\bmod q,$$
where $s$ is secret and $e$ is a vector of small random errors. Without the errors, Gaussian elimination recovers $s$ instantly. With them, the problem appears hard, and Regev showed that solving it on average is as hard as worst-case lattice problems that have resisted classical and quantum attack. Structured variants over polynomial rings (Module-LWE) make the keys practical.

After an open competition from 2016, NIST published three standards in August 2024:

- **ML-KEM** (FIPS 203, from Kyber): key encapsulation on Module-LWE. An ML-KEM-768 public key is 1,184 bytes and a ciphertext 1,088 bytes, against 32 bytes for X25519, but it is very fast.
- **ML-DSA** (FIPS 204, from Dilithium): lattice signatures, with ML-DSA-65 signatures of 3,309 bytes against 64 for Ed25519.
- **SLH-DSA** (FIPS 205, from SPHINCS+): stateless **hash-based** signatures, which rely only on hash functions and so are a conservative choice. They are slower, and signatures range from about 8 to 50 KB.

FN-DSA (from Falcon) gives smaller lattice signatures, and HQC, a code-based KEM, was selected in 2025 as a backup to ML-KEM resting on a different problem.

Humility is warranted. **SIKE**, an isogeny-based finalist, was broken in 2022 by a classical attack that ran in about an hour on a laptop, and the **Rainbow** signature scheme fell the same year. That is why deployments currently combine post-quantum and classical algorithms, the subject of the next lesson.`,
          resources: [
            {
              title: 'FIPS 203: Module-Lattice-Based Key-Encapsulation Mechanism Standard',
              url: 'https://csrc.nist.gov/pubs/fips/203/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The ML-KEM standard. Read section 3 for the overview. FIPS 204 and 205, for ML-DSA and SLH-DSA, are at the same site.',
              primary: true,
            },
            {
              title: 'NIST Post-Quantum Cryptography project',
              url: 'https://csrc.nist.gov/projects/post-quantum-cryptography',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The history of the competition, the round reports explaining each selection, and current work on additional signatures.',
            },
            {
              title: 'Boneh and Shoup, chapters 16 and 17: lattices and LWE',
              url: 'https://toc.cryptobook.us/',
              type: 'textbook',
              cost: 'free',
              provider: 'Dan Boneh and Victor Shoup',
              note: 'Public-key encryption from LWE, with the security reductions.',
            },
          ],
          exercises: [
            {
              slug: 'quantum-impact',
              title: 'Broken, weakened or unaffected?',
              prompt: 'For each scheme, say what a large fault-tolerant quantum computer would do to it, and what to use instead if anything.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'RSA-4096 signatures.', answer: 'Broken by Shor\'s algorithm, whatever the key size. Replace with ML-DSA or SLH-DSA (or a hybrid with a classical signature during transition).' },
                { prompt: 'AES-256-GCM.', answer: 'Essentially unaffected: Grover\'s algorithm gives at most about 128-bit security, which is ample. No change needed.' },
                { prompt: 'X25519 key exchange in TLS.', answer: 'Broken by Shor\'s algorithm for elliptic-curve discrete logs, and recorded traffic is at risk now. Use the hybrid X25519MLKEM768.' },
                { prompt: 'HMAC-SHA-256.', answer: 'Unaffected in practice: Grover\'s speedup on a 256-bit key leaves 128-bit security. No change needed.' },
              ],
            },
            {
              slug: 'toy-lwe',
              title: 'Encrypt one bit with LWE',
              prompt:
                'Implement Regev\'s toy LWE encryption of single bits in Python with numpy: q = 3329, n = 64, m = 128, small errors in {-2, ..., 2}. The public key is (A, b = As + e). To encrypt a bit, sum a random subset of the rows of (A, b) and add the bit times q/2 to the b part. To decrypt, compute v - <u, s> and check whether it is closer to 0 or q/2. Encrypt 1,000 random bits and confirm they all decrypt. Then make the errors larger and find where decryption starts to fail, and explain why.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Decryption gives bit × q/2 plus the sum of the errors in the chosen rows. While that sum stays below q/4 in absolute value, rounding recovers the bit. Larger errors make LWE harder to solve but cause decryption failures, a trade-off real schemes balance carefully.',
            },
          ],
          selfAssessment: [
            {
              question: 'Why does increasing the RSA key size not protect against a quantum computer?',
              answerOutline: 'Shor\'s algorithm factors in polynomial time, so the work grows only polynomially with the key size, and larger keys stay within reach of a machine that can break smaller ones.',
            },
            {
              question: 'What is "harvest now, decrypt later", and which kind of algorithm does it affect?',
              answerOutline:
                'Recording encrypted traffic now to decrypt it once a quantum computer exists. It threatens key exchange and encryption today, but not signatures, which only need to resist forgery at the time they are verified.',
            },
            {
              question: 'What makes LWE hard, and what is the role of the errors?',
              answerOutline: 'Without errors, linear algebra solves As = b immediately. The small random errors make the system noisy, and recovering s is then as hard as worst-case lattice problems with no known efficient classical or quantum algorithm.',
            },
          ],
          quiz: [
            {
              question: 'Which of these does Shor\'s algorithm NOT break?',
              options: [
                'RSA',
                'Elliptic-curve Diffie-Hellman',
                'ECDSA',
                'AES-256',
              ],
              answer: 3,
              explanation: 'Shor\'s algorithm solves factoring and discrete logarithms, which underlie RSA, Diffie-Hellman and ECDSA. Against AES, a quantum computer has only Grover\'s quadratic speedup.',
            },
            {
              question: 'Why is SLH-DSA (SPHINCS+) considered a conservative choice?',
              options: [
                'It has the smallest signatures',
                'Its security relies only on the properties of hash functions, which are well studied',
                'It is the fastest standard',
                'It uses elliptic curves',
              ],
              answer: 1,
              explanation: 'SLH-DSA needs no number-theoretic or lattice assumption, only secure hash functions. The price is large signatures and slower signing.',
            },
          ],
          relatedLessons: ['quantum-computing/fourier-phase-estimation-shor-grover/complexity-cryptography-and-resource-estimates'],
        },
        {
          slug: 'pqc-migration',
          title: 'Migrating to post-quantum cryptography',
          summary:
            'Planning the largest cryptographic migration in history: building a cryptographic inventory, hybrid key exchange (X25519MLKEM768), hybrid and composite signatures, crypto agility, performance and protocol constraints, and the deadlines set by governments.',
          estimatedMinutes: 150,
          objectives: [
            'Build a cryptographic inventory and prioritise systems by data lifetime and exposure',
            'Explain how hybrid key exchange works and why it is secure if either component is',
            'Describe the practical costs of post-quantum algorithms: message sizes, packet limits and certificate chains',
            'Design for crypto agility, and summarise the migration timelines set by NIST and national agencies',
          ],
          concepts: [
            'Cryptographic inventory (a cryptographic bill of materials)',
            'Hybrid key exchange: combine both shared secrets in a KDF',
            'X25519MLKEM768 in TLS 1.3, deployed by major browsers and CDNs',
            'Hybrid or composite signatures, and why PKI migrates more slowly',
            'Size costs: ClientHello fragmentation, certificate chains, constrained devices',
            'Crypto agility: algorithm identifiers, negotiation, configuration rather than code',
            'Timelines: NIST IR 8547 (deprecated after 2030, disallowed after 2035), US federal deadlines, CNSA 2.0',
          ],
          explanation: `Replacing every use of RSA and elliptic curves, in protocols, hardware, firmware, certificates and stored data, is the largest cryptographic migration ever attempted. Experience from earlier migrations (SHA-1 to SHA-2 took more than a decade) suggests starting now.

**Step one is an inventory.** You cannot migrate what you cannot find. A cryptographic inventory, or *cryptographic bill of materials*, records where each algorithm is used: TLS endpoints, VPNs, SSH, code signing, document signatures, databases, HSMs, smart cards, third-party products and hard-coded libraries. Prioritise by **data lifetime** (Mosca's inequality), so that systems protecting long-lived secrets, such as health records, government data and backups, come first, and by exposure, starting with anything carrying traffic over the internet where it can be recorded.

**Hybrid key exchange** is the standard first step. Instead of trusting a young post-quantum scheme alone, run X25519 *and* ML-KEM-768, and feed both shared secrets into the key schedule:
$$K = \\text{KDF}(ss_{\\text{X25519}} \\,\\|\\, ss_{\\text{ML-KEM}} \\,\\|\\, \\text{transcript})$$
An attacker must break *both* to learn $K$. If ML-KEM turns out to have a flaw (remember SIKE), the classical part still protects today's traffic. If a quantum computer arrives, the ML-KEM part protects it. The hybrid **X25519MLKEM768** group for TLS 1.3 is already enabled by default in major browsers, large content networks and OpenSSL 3.5, so a large share of web traffic is already protected against harvest-now-decrypt-later attacks.

**Costs appear in unexpected places.** The ML-KEM key share pushes the ClientHello beyond a single network packet, which broke some middleboxes and servers that assumed it would fit. Signatures are harder still: a TLS handshake carries several signatures and public keys in the certificate chain, and replacing them all with ML-DSA adds many kilobytes. For that reason the web PKI is migrating more slowly, and ideas such as Merkle tree certificates are being explored to reduce the overhead. Constrained devices, smart cards and protocols with fixed field sizes may need redesign rather than an algorithm swap. During the transition, **hybrid or composite signatures** (one classical and one post-quantum signature, both required) protect against a flaw in either.

**Crypto agility** is the lesson to carry forward. Systems that hard-code an algorithm turn every change into a re-engineering project. Agile systems:

- label data and messages with algorithm identifiers;
- negotiate algorithms in protocols, with downgrade protection;
- keep algorithm choice in configuration and policy, not scattered through code;
- can re-encrypt or re-sign stored data, and rotate keys, routinely.

**Deadlines.** NIST's IR 8547, finalised in October 2026, deprecates quantum-vulnerable public-key algorithms after 2030 and disallows them under NIST standards after 2035. US federal policy is stricter for the most sensitive systems, which must adopt post-quantum key establishment by the end of 2030 and post-quantum signatures by the end of 2031. The NSA's CNSA 2.0 sets its own dates for national security systems, and agencies such as the UK's NCSC publish similar roadmaps. Organisations that start with an inventory now can meet those dates with routine engineering. Those that wait will face an emergency.`,
          resources: [
            {
              title: 'NIST IR 8547: Transition to Post-Quantum Cryptography Standards',
              url: 'https://csrc.nist.gov/pubs/ir/8547/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'The final timeline for deprecating and disallowing quantum-vulnerable algorithms, the replacements for each use, and NIST\'s position on hybrid key establishment and dual signatures.',
              primary: true,
            },
            {
              title: 'RFC 9954: Hybrid Key Exchange in TLS 1.3',
              url: 'https://www.rfc-editor.org/rfc/rfc9954',
              type: 'documentation',
              cost: 'free',
              provider: 'IETF',
              note: 'How hybrid groups combine shared secrets in TLS 1.3, and the security reasoning behind concatenation.',
            },
            {
              title: 'Next steps in preparing for post-quantum cryptography',
              url: 'https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography',
              type: 'article',
              cost: 'free',
              provider: 'UK National Cyber Security Centre',
              note: 'Practical guidance on discovery, prioritisation and planning for organisations.',
            },
          ],
          exercises: [
            {
              slug: 'migration-plan',
              title: 'Plan a migration for a small organisation',
              prompt:
                'An organisation runs a public website, a customer API, a site-to-site VPN, SSH for administration, an internal PKI that issues device certificates valid for 10 years, signed firmware for devices in the field, and nightly encrypted backups retained for 25 years. Build a cryptographic inventory table (system, algorithms, data lifetime, exposure, owner), rank the systems for migration with reasons, and propose the first three concrete actions.',
              kind: 'writing',
              difficulty: 2,
              hint: 'Backups kept for 25 years and recordable internet traffic face harvest-now-decrypt-later risk first, so hybrid TLS and post-quantum or symmetric-only backup key wrapping come early. Firmware signing and device certificates live long in the field, so the devices must support new algorithms before you need them. SSH supports hybrid key exchange (sntrup761x25519 and mlkem768x25519) in OpenSSH today.',
            },
            {
              slug: 'measure-hybrid',
              title: 'Measure hybrid TLS',
              prompt:
                'With OpenSSL 3.5 or later on your own machine, start a local TLS 1.3 server and connect to it twice: once with the X25519 group and once with X25519MLKEM768 (openssl s_client -groups). Capture both handshakes with Wireshark on the loopback interface. Report the size of each ClientHello and ServerHello, the number of packets, and the handshake time, and explain the differences.',
              kind: 'data-analysis',
              difficulty: 2,
              hint: 'Use a self-signed certificate (openssl req -x509) and openssl s_server -www. In Wireshark, the key_share extension shows the group and the size of the key share: 32 bytes for X25519, against 1,216 bytes for the hybrid client share (1,184 for ML-KEM plus 32).',
            },
          ],
          selfAssessment: [
            {
              question: 'Why is hybrid key exchange secure if either algorithm is secure?',
              answerOutline:
                'Both shared secrets go into the KDF. Learning the derived key requires both inputs, so an attacker must break both components; if either secret is unknown, the output stays pseudorandom.',
            },
            {
              question: 'Why is the web PKI migrating more slowly than key exchange?',
              answerOutline:
                'Signatures do not face harvest-now-decrypt-later risk, and a handshake carries several signatures and public keys, so post-quantum signatures add many kilobytes. Certificate authorities, browsers and hardware must all change together.',
            },
            {
              question: 'Name three properties of a crypto-agile system.',
              answerOutline: 'Algorithm identifiers on data and messages; negotiated algorithms with downgrade protection; algorithm choice in configuration rather than code; and routine key rotation and re-encryption.',
            },
          ],
          quiz: [
            {
              question: 'An organisation must keep some records secret for 20 years and expects its migration to take 7 years. According to Mosca\'s inequality, when does it need to act?',
              options: [
                'Only once a quantum computer has been demonstrated',
                'Now, if a cryptographically relevant quantum computer could exist within 27 years',
                'In 20 years',
                'Never, because the records are encrypted',
              ],
              answer: 1,
              explanation: 'If x + y = 27 years exceeds the time z until such a machine exists, data encrypted today will still need protection when it can be decrypted. Most estimates put z well within that range.',
            },
            {
              question: 'What broke when browsers first enabled hybrid post-quantum key exchange by default?',
              options: [
                'ML-KEM was found to be insecure',
                'AES-GCM stopped working',
                'All certificates had to be reissued',
                'Some servers and middleboxes that assumed the ClientHello fits in one packet failed to handle the larger message',
              ],
              answer: 3,
              explanation: 'The cryptography was fine. The 1,216-byte key share exposed implementations with hidden assumptions about message sizes, an example of why migrations need testing across real infrastructure.',
            },
          ],
        },
        {
          slug: 'implementation-attacks',
          title: 'Side channels, faults and constant-time code',
          summary:
            'Attacks on implementations rather than algorithms: timing attacks, cache attacks, power analysis and fault injection, with the defences of constant-time programming, blinding and fault checks.',
          estimatedMinutes: 180,
          objectives: [
            'Explain how timing differences in comparisons and arithmetic leak secrets, with historical examples',
            'Describe cache-timing, power-analysis and fault attacks, and the settings where each matters',
            'Write constant-time code: no secret-dependent branches, memory addresses or variable-time instructions',
            'Apply blinding and fault countermeasures, and test for timing leaks',
          ],
          concepts: [
            'Timing side channels: early-exit comparison, square-and-multiply',
            'Remote timing attacks over a network (Brumley and Boneh, 2003)',
            'Cache-timing attacks on table-based AES; Spectre-style leaks',
            'Power and electromagnetic analysis (SPA and DPA)',
            'Fault injection: the RSA-CRT "Bellcore" attack',
            'Constant-time programming rules',
            'Defences: blinding, verify-after-sign, hardware AES, leakage testing',
          ],
          explanation: `A mathematically secure scheme can still leak its key through the way it is **implemented**. Side-channel attacks measure physical effects of a computation, such as time, power, electromagnetic radiation or cache behaviour, and fault attacks disturb it. Smart cards, HSMs, phones and cloud servers shared with strangers all face them.

**Timing.** Paul Kocher showed in 1996 that the time taken by modular exponentiation reveals the exponent: square-and-multiply does extra work for each 1 bit. The simplest leak is an ordinary comparison. Checking a MAC tag with \`==\` stops at the first differing byte, so a guess with a correct first byte takes slightly longer. By measuring many attempts, an attacker recovers the tag one byte at a time, needing about $256 \\times 16$ guesses instead of $2^{128}$. Remote timing works too: in 2003 Brumley and Boneh extracted an RSA key from an OpenSSL server across a network. Lucky Thirteen (2013) exploited timing differences in CBC padding checks in TLS, and KyberSlash (2024) found secret-dependent division timing in several Kyber implementations.

**Caches.** Table-based AES looks up tables using indices that depend on the key. An attacker sharing the CPU can tell which cache lines were touched, and so learn key bits, an attack demonstrated against OpenSSL in 2005. Hardware AES instructions and bitsliced implementations remove the tables. Spectre-style speculative execution broadened such leaks to code that never runs architecturally.

**Power and faults.** With physical access, **simple power analysis** reads operations directly from a power trace, and **differential power analysis** correlates many traces with guessed key bits. **Fault attacks** induce errors with voltage glitches, lasers or clock manipulation. In the Bellcore attack (1997), a single faulty RSA signature computed with the Chinese remainder theorem reveals a prime factor: if the fault affected only one half, $\\gcd(s^e - m, N)$ is a factor of $N$.

**Defences.**

- **Constant-time code**: no branches, memory addresses or variable-time instructions (such as division on many CPUs) that depend on secrets. Compare tags with \`hmac.compare_digest\` or \`crypto_verify\`, which accumulate differences and check once at the end.
- **Blinding**: randomise the input, for example signing $m \\cdot r^e$ and dividing out $r$, so timing is uncorrelated with the secret.
- **Fault checks**: verify a signature before releasing it, and use redundant computation in hardware.
- **Testing**: tools such as dudect measure timing differences statistically, and ct-verif and similar tools check constant-time properties formally.

The practical lesson is to use well-reviewed implementations that document their constant-time guarantees, rather than writing your own.

\`\`\`interactive
python
{"title": "Recover a MAC tag from timing", "caption": "A naive server checks a 4-byte MAC tag with an early-exit comparison, and its response time reveals how many bytes matched. Recover the tag using only check(), in far fewer than 256^4 guesses."}
---
SECRET = bytes.fromhex("9c3e71a5")   # the server's expected tag: do not read it
queries = 0

def check(tag):
    """Compare like a naive server and return (accepted, time taken)."""
    global queries
    queries += 1
    time = 0
    for a, b in zip(tag, SECRET):
        time += 1
        if a != b:
            return False, time
    return True, time

def recover_tag():
    known = b""
    # your code here: find each byte in turn using the time taken
    return known

print(recover_tag().hex(), queries)
# --- tests ---
queries = 0
tag = recover_tag()
assert tag == SECRET, "recover all four bytes"
assert queries <= 4 * 256, "one byte at a time needs at most 1,024 guesses"
assert check(tag)[0], "the server accepts the recovered tag"
\`\`\``,
          resources: [
            {
              title: 'Constant-Time Crypto (BearSSL)',
              url: 'https://www.bearssl.org/constanttime.html',
              type: 'article',
              cost: 'free',
              provider: 'Thomas Pornin',
              note: 'A clear explanation of what constant-time means at the instruction level, including caches, multiplication and division.',
              primary: true,
            },
            {
              title: 'Remote Timing Attacks are Practical (Brumley and Boneh, 2003)',
              url: 'https://crypto.stanford.edu/~dabo/papers/ssl-timing.pdf',
              type: 'article',
              cost: 'free',
              provider: 'Stanford University',
              note: 'The paper that showed timing attacks work across a network against OpenSSL, and led to RSA blinding by default.',
            },
          ],
          exercises: [
            {
              slug: 'constant-time-compare',
              title: 'Write and test a constant-time comparison',
              prompt:
                'In C, write an early-exit memcmp-style comparison and a constant-time version that ORs together the XOR of every byte pair. Measure both with many runs for inputs that differ at the first byte and at the last byte (or use the dudect tool), and show statistically that the first leaks the position while the second does not. Then inspect the compiler output at -O2 to confirm the compiler did not reintroduce an early exit.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Use a high-resolution timer (clock_gettime or rdtsc), many repetitions, and compare distributions rather than single runs. Compilers can recognise and "optimise" constant-time idioms, which is why libraries use volatile tricks or assembly and why checking the output matters.',
            },
            {
              slug: 'which-defence',
              title: 'Choose the defence',
              prompt: 'Name the most appropriate defence for each threat.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'A web API compares HMAC tags with ==.', answer: 'A constant-time comparison: hmac.compare_digest in Python, crypto.timingSafeEqual in Node.js, or the library\'s verify function.' },
                { prompt: 'An RSA server\'s decryption time depends on the ciphertext.', answer: 'RSA blinding (decrypt c × r^e and divide out r) together with a constant-time modular exponentiation.' },
                { prompt: 'A smart card signs with RSA-CRT and an attacker can glitch its power supply.', answer: 'Verify each signature with the public key before releasing it, and use hardware fault detection, so a faulty signature never leaves the card.' },
                { prompt: 'Table-based AES runs on a cloud host shared with other tenants.', answer: 'Use hardware AES instructions (AES-NI) or a bitsliced constant-time implementation, which make no secret-dependent memory accesses.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does an early-exit comparison of a MAC tag reduce the attacker\'s work from 2^128 to about 256 × 16 guesses?',
              answerOutline: 'Timing reveals how many leading bytes match, so the attacker finds each byte independently with at most 256 guesses, instead of guessing the whole tag at once.',
            },
            {
              question: 'List the three rules of constant-time code.',
              answerOutline: 'No branches that depend on secrets, no memory addresses (table indices) that depend on secrets, and no variable-time instructions, such as division, on secret operands.',
            },
            {
              question: 'How does a single fault in an RSA-CRT signature reveal the key?',
              answerOutline: 'If the fault corrupts only the computation modulo q, the signature is still correct modulo p, so s^e - m is divisible by p but not N, and gcd(s^e - m, N) = p.',
            },
          ],
          quiz: [
            {
              question: 'Which comparison is safe for checking a MAC tag in Python?',
              options: [
                'tag == expected',
                'tag.startswith(expected)',
                'hmac.compare_digest(tag, expected)',
                'sorted(tag) == sorted(expected)',
              ],
              answer: 2,
              explanation: 'compare_digest takes the same time wherever the inputs differ. The == operator stops at the first differing byte, and the other two are not even correct comparisons.',
            },
            {
              question: 'Why did hardware AES instructions help against cache-timing attacks?',
              options: [
                'They use longer keys',
                'They compute AES without key-dependent table lookups in memory',
                'They encrypt the cache',
                'They make AES quantum-resistant',
              ],
              answer: 1,
              explanation: 'Table-based software AES indexes memory with key-dependent values, which an attacker sharing the cache can observe. AES-NI performs the rounds inside the processor with no such accesses.',
            },
          ],
        },
        {
          slug: 'cryptanalysis-case-studies',
          title: 'When cryptography failed: case studies',
          summary:
            'Real breaks and what they teach: WEP, MD5 collisions and the Flame malware, the Debian OpenSSL random number bug, shared RSA primes across the internet, ROCA, and the Dual_EC_DRBG backdoor.',
          estimatedMinutes: 150,
          objectives: [
            'Explain how WEP failed through IV reuse, related keys and a linear checksum',
            'Explain how chosen-prefix MD5 collisions allowed forged certificates, and the lesson for hash deprecation',
            'Describe the randomness failures behind the Debian OpenSSL bug, shared RSA primes and ROCA',
            'Explain the Dual_EC_DRBG case, and what it teaches about trusting standards and parameters',
          ],
          concepts: [
            'WEP: 24-bit IVs, RC4 related-key weaknesses, CRC-32 integrity',
            'Chosen-prefix MD5 collisions: the rogue CA (2008) and Flame (2012)',
            'SHA-1: SHAttered (2017) and chosen-prefix collisions (2020)',
            'Debian OpenSSL (2008): 32,768 possible keys',
            'Batch GCD on public RSA keys: shared primes from weak entropy',
            'ROCA (2017): structured primes in a widely used key-generation library',
            'Dual_EC_DRBG: a standard with a possible backdoor; the Juniper incident',
          ],
          explanation: `Almost no deployed cryptography has been broken by an attack on a well-designed primitive used correctly. It fails at the edges: weak constructions, outdated algorithms, bad randomness and untrustworthy parameters. Each case below is a lesson from this course in the real world.

**WEP (1999 to 2004).** Wi-Fi's first encryption combined RC4 with a key formed by prepending a 24-bit IV to a shared key. Three flaws compounded. Only $2^{24}$ IVs meant keystream reuse within hours on a busy network (the two-time pad). Related keys exposed RC4's weak key scheduling, and the Fluhrer, Mantin and Shamir attack (2001), later refined, recovered the key from about 40,000 packets in minutes. Integrity used CRC-32, which is linear, so an attacker could flip ciphertext bits and fix the checksum. WEP is a catalogue of what authenticated encryption, nonces and key separation prevent.

**MD5 collisions and Flame.** Collisions in MD5 were found in 2004. Researchers insisted they were practical, and in 2008 used a *chosen-prefix* collision to obtain a rogue certificate authority certificate from a CA that still signed with MD5. In 2012 the Flame espionage malware used a different chosen-prefix MD5 collision to forge a Microsoft code-signing certificate and spread through Windows Update. SHA-1 followed, with the first collision (SHAttered) in 2017 and a practical chosen-prefix collision in 2020. The lesson is to deprecate hashes when the first theoretical weaknesses appear, not after the exploits.

**Randomness failures.**

- In 2006 a Debian maintainer removed two lines of OpenSSL code to silence a memory-checking warning. Those lines mixed entropy into the generator, and for nearly two years Debian and Ubuntu systems generated keys seeded only by the process ID, so only 32,768 SSH and TLS keys of each type were possible. Every key generated in that period had to be replaced.
- In 2012 two research teams collected millions of public RSA keys from the internet and ran a **batch GCD**. They factored tens of thousands of keys belonging to devices that generated primes with little entropy at first boot, because any two keys sharing a prime reveal it through $\\gcd(N_1, N_2)$.
- **ROCA** (2017): an Infineon library used in smart cards, TPMs and national ID cards generated primes with a special structure to speed up generation. That structure made 2048-bit keys factorable for at most tens of thousands of dollars of computing time, forcing Estonia to revoke the keys on about 750,000 ID cards.

**Dual_EC_DRBG.** This elliptic-curve random number generator, standardised by NIST in 2006, was slow and statistically biased. In 2007 researchers showed that anyone who knew a secret relationship between its two fixed points could predict its output from a small sample. Documents published in 2013 suggested the NSA had promoted it, and NIST withdrew it in 2014. In 2015, Juniper disclosed unauthorised code in its ScreenOS firewalls: someone had changed the Dual_EC point the VPN products used, which could let whoever held the matching secret decrypt the traffic. The lessons are to demand **"nothing up my sleeve"** parameters with a verifiable origin, and to prefer designs that are simple and openly analysed.`,
          resources: [
            {
              title: 'Mining Your Ps and Qs: Detection of Widespread Weak Keys in Network Devices',
              url: 'https://factorable.net/',
              type: 'article',
              cost: 'free',
              provider: 'Heninger, Durumeric, Wustrow and Halderman',
              note: 'The 2012 study that factored RSA keys through shared primes, with the paper and an explanation of batch GCD.',
              primary: true,
            },
            {
              title: 'MD5 considered harmful today: creating a rogue CA certificate',
              url: 'https://marc-stevens.nl/research/hashclash/rogue-ca/',
              type: 'article',
              cost: 'free',
              provider: 'Stevens, Sotirov, Appelbaum, Lenstra, Molnar, Osvik and de Weger',
              note: 'How a chosen-prefix collision produced a working CA certificate in 2008, explained step by step.',
            },
            {
              title: 'The Return of Coppersmith\'s Attack: Practical Factorization of Widely Used RSA Moduli (ROCA)',
              url: 'https://crocs.fi.muni.cz/public/papers/rsa_ccs17',
              type: 'article',
              cost: 'free',
              provider: 'Masaryk University',
              note: 'The ROCA paper, with a key-checking tool and details of the affected products.',
            },
          ],
          exercises: [
            {
              slug: 'batch-gcd',
              title: 'Find shared primes with batch GCD',
              prompt:
                'Generate 2,000 RSA moduli of 512 bits in Python, but simulate a weak device by drawing primes from a small pool of 500 primes for 5% of them. Find every vulnerable modulus first with pairwise gcd, then with the product-tree and remainder-tree batch GCD algorithm, and compare the running times. Factor each vulnerable modulus and explain why this attack needs only public keys.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Build a product tree of all moduli, then compute remainders of the product modulo each N squared, going down the tree. For each modulus, gcd(N, remainder / N) is greater than 1 exactly when it shares a prime with another modulus. Pairwise gcd costs about 2 million operations here; batch GCD scales almost linearly.',
            },
            {
              slug: 'map-the-lessons',
              title: 'Map each failure to a principle',
              prompt: 'Name the principle from this course that each failure violated, and the modern design that avoids it.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'WEP\'s CRC-32 integrity check.', answer: 'Integrity needs a MAC, not a checksum: CRC-32 is linear and unkeyed. Use authenticated encryption, such as AES-GCM in WPA2 and WPA3.' },
                { prompt: 'Certificate authorities still signing with MD5 in 2008.', answer: 'Collision resistance underpins signatures on hashes. Deprecate a hash as soon as collisions appear; use SHA-256 or SHA-3.' },
                { prompt: 'The Debian OpenSSL generator seeded only by the process ID.', answer: 'Keys need full-entropy randomness. Use the operating system CSPRNG (getrandom), and test generators by checking output diversity in deployment.' },
                { prompt: 'Dual_EC_DRBG\'s unexplained fixed points.', answer: 'Parameters need a verifiable, "nothing up my sleeve" origin, so no one can hold a trapdoor. Prefer simple generators such as HMAC-DRBG or ChaCha20-based designs.' },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Name three separate flaws in WEP.',
              answerOutline: 'A 24-bit IV, so keystreams repeat; related RC4 keys formed by prepending the IV, enabling key recovery; and CRC-32 integrity, which is linear and allows undetected bit flipping.',
            },
            {
              question: 'Why does a shared prime between two RSA moduli break both keys?',
              answerOutline: 'gcd(N1, N2) = p can be computed efficiently from the public moduli alone, and dividing gives each other prime factor.',
            },
            {
              question: 'What does the Dual_EC_DRBG case teach about standards?',
              answerOutline: 'Fixed constants with no explained origin can hide a trapdoor. Parameters should be generated verifiably, and designs should be simple and openly analysed, even when they come from a standards body.',
            },
          ],
          quiz: [
            {
              question: 'What did the Flame malware forge using an MD5 chosen-prefix collision?',
              options: [
                'A Wi-Fi password',
                'A bank\'s TLS session',
                'An SSH host key',
                'A Microsoft code-signing certificate, letting it spread through Windows Update',
              ],
              answer: 3,
              explanation: 'A certificate service still signing with MD5 let the attackers produce a certificate that Windows trusted for code signing.',
            },
            {
              question: 'Why could researchers factor tens of thousands of RSA keys collected from the internet in 2012?',
              options: [
                'Devices with poor entropy at first boot generated keys that shared prime factors, revealed by computing gcds',
                'The keys were only 128 bits',
                'They used a quantum computer',
                'The private keys were published',
              ],
              answer: 0,
              explanation: 'Weak randomness made some primes repeat across devices. A gcd of two moduli exposes a shared prime, and batch GCD checks millions of keys at once.',
            },
          ],
        },
        {
          slug: 'cryptography-engineering',
          title: 'Cryptography engineering: libraries, keys and review',
          summary:
            'Using cryptography safely in practice: why most failures are misuse rather than broken algorithms, choosing misuse-resistant libraries, sensible defaults for each task, key management with KMS and HSMs, and how to review a design.',
          estimatedMinutes: 150,
          objectives: [
            'Explain the evidence that most cryptographic vulnerabilities come from misuse, and the common misuse patterns',
            'Choose a misuse-resistant library and sensible defaults for encryption, signatures, hashing and passwords',
            'Design key management with a key hierarchy, envelope encryption, rotation and hardware protection',
            'Review a cryptographic design methodically, and know when to bring in an expert',
          ],
          concepts: [
            'Misuse dominates: hard-coded keys, ECB, static IVs, unchecked certificates, home-made schemes',
            'Misuse-resistant APIs: libsodium, Google Tink, the Python cryptography recipes layer',
            '"Right answers": AEAD, X25519 or hybrid, Ed25519, SHA-256 or BLAKE2, Argon2id',
            'Key hierarchy and envelope encryption: data keys wrapped by key-encryption keys',
            'KMS and HSMs: keys that never leave hardware; access policies and audit logs',
            'Rotation, revocation, key lifetimes (NIST SP 800-57) and destruction',
            'Design review: threat model, every key\'s lifecycle, nonces, encodings, failure handling',
          ],
          explanation: `Studies of real vulnerabilities agree: algorithms rarely fail; **usage** does. A 2014 study of cryptographic CVEs found that most were in applications misusing libraries, not in the libraries themselves, and analyses of Android apps found that most of those using cryptographic APIs made at least one serious mistake. The usual errors are predictable:

- hard-coded or checked-in keys, and keys derived from passwords without a slow KDF;
- ECB mode, static or reused IVs and nonces, and encryption without authentication;
- disabled certificate validation ("just for testing") left in production;
- non-cryptographic random number generators;
- home-made constructions, such as hash(key || message) as a MAC, or "double encryption".

**Choose APIs that make mistakes hard.** Low-level interfaces ask the developer to choose a mode, generate a nonce, attach a tag and compare it safely: each choice is a chance to fail. **Misuse-resistant** libraries make those choices for you. libsodium offers \`crypto_secretbox\` and \`crypto_box\` with safe defaults, Google's **Tink** exposes primitives such as "AEAD" and manages keysets with rotation built in, and Python's cryptography package separates its safe recipes (Fernet, AESGCM) from a layer explicitly named *hazmat*. Nonce-misuse-resistant modes such as AES-GCM-SIV (RFC 8452) and XChaCha20-Poly1305 with random 192-bit nonces reduce the damage if nonces go wrong.

**Sensible defaults** cover most needs:

| Task | Default |
|---|---|
| Symmetric encryption | AES-256-GCM or ChaCha20-Poly1305, through a library AEAD API |
| Key exchange | X25519, or hybrid X25519MLKEM768 |
| Signatures | Ed25519, adding ML-DSA for long-lived keys |
| Hashing | SHA-256, SHA-3 or BLAKE2 |
| Passwords | Argon2id, scrypt or bcrypt, never a fast hash |
| Channels | TLS 1.3 or a vetted protocol, never a custom one |

**Key management** is where many designs are weakest. Use a **key hierarchy**. Data is encrypted with *data keys*, which are wrapped (encrypted) by *key-encryption keys* held in a key management service or HSM. This **envelope encryption** means the master key never leaves hardware, while bulk encryption happens locally, and rotating the master key only requires re-wrapping the small data keys. Give each key one purpose, define its lifetime and rotation (NIST SP 800-57 gives guidance), restrict who and what can use it, log every use, plan for compromise and revocation, and destroy keys deliberately, since destroying a key can be the most reliable way to delete encrypted data.

**Reviewing a design.** For any system, ask:

1. What exactly are the security goals, and against which attackers?
2. For every key: where is it generated, stored, used, rotated and destroyed?
3. Is every nonce unique, and is all randomness from the OS CSPRNG?
4. Is everything that is encrypted also authenticated, including headers and context?
5. Are encodings unambiguous, so two different inputs cannot serialise to the same bytes?
6. What happens on failure: are errors uniform, and is unauthenticated data ever used?

If a design needs a new protocol, or anything beyond standard building blocks used as documented, it needs review by a professional cryptographer. The skill this course builds is recognising that moment.`,
          resources: [
            {
              title: 'Cryptographic Right Answers (Post-Quantum Edition)',
              url: 'https://www.latacora.com/blog/2024/07/29/crypto-right-answers-pq/',
              type: 'article',
              cost: 'free',
              provider: 'Latacora',
              note: 'Opinionated, justified defaults for each cryptographic task, updated for post-quantum algorithms.',
              primary: true,
            },
            {
              title: 'NIST SP 800-57 Part 1 Rev. 5: Recommendation for Key Management',
              url: 'https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final',
              type: 'documentation',
              cost: 'free',
              provider: 'NIST',
              note: 'Key types, cryptoperiods, protection requirements and lifecycle states. Sections 5 and 6 are most useful.',
            },
            {
              title: 'Google Tink documentation',
              url: 'https://developers.google.com/tink',
              type: 'documentation',
              cost: 'free',
              provider: 'Google',
              note: 'A misuse-resistant library for several languages. Read the design goals and the keyset and key-rotation pages.',
            },
          ],
          exercises: [
            {
              slug: 'spot-the-misuse',
              title: 'Spot the misuse',
              prompt: 'Each snippet describes code found in a review. Name the flaw and the fix.',
              kind: 'problem',
              difficulty: 2,
              parts: [
                { prompt: 'AES.new(KEY, AES.MODE_CBC, iv=b"0000000000000000"), with KEY a constant in the source.', answer: 'A hard-coded key and a static IV, with no authentication. Load keys from a KMS or secret store, and use an AEAD (AES-GCM) with a unique nonce for every message.' },
                { prompt: 'token = hashlib.sha256(SECRET + user_id).hexdigest(), used to authenticate users.', answer: 'A secret-prefix hash MAC, vulnerable to length extension with SHA-256. Use HMAC-SHA-256 and compare tags in constant time.' },
                { prompt: 'requests.get(url, verify=False) in a payment client.', answer: 'Certificate validation is disabled, so any man-in-the-middle can impersonate the server. Remove it; for private CAs, pass the CA bundle with verify=path.' },
                { prompt: 'Password reset codes generated with random.randint(100000, 999999).', answer: 'Python\'s random module is predictable (a Mersenne Twister). Use the secrets module, and rate-limit attempts and expire codes.' },
              ],
            },
            {
              slug: 'envelope-encryption',
              title: 'Build envelope encryption with key rotation',
              prompt:
                'Using only local tools (Python and the cryptography library, with a local file standing in for a KMS key-encryption key), implement envelope encryption for a directory of files: a fresh AES-256-GCM data key per file, wrapped by the key-encryption key, stored with a key identifier and algorithm label. Implement rotation of the key-encryption key that re-wraps every data key without decrypting any file data, and a "crypto-shredding" operation that makes one file unrecoverable by destroying its data key. Write tests for each.',
              kind: 'coding',
              difficulty: 3,
              hint: 'Store each file as a small header (format version, KEK id, wrapped data key, nonce) followed by the ciphertext, and bind the header as associated data. Rotation decrypts and re-encrypts only the 32-byte data keys. Use AES key wrap (RFC 3394) or AES-GCM to wrap keys.',
            },
          ],
          selfAssessment: [
            {
              question: 'What do studies of real cryptographic vulnerabilities find about where the bugs are?',
              answerOutline: 'Most are in applications misusing cryptographic libraries (bad modes, hard-coded keys, reused nonces, disabled validation), rather than in the libraries or the algorithms.',
            },
            {
              question: 'What does envelope encryption achieve?',
              answerOutline:
                'Bulk data is encrypted locally with data keys, which are wrapped by a master key that never leaves the KMS or HSM. Rotation re-wraps only the small data keys, and access to the master key is controlled and logged.',
            },
            {
              question: 'What makes an API misuse-resistant?',
              answerOutline: 'It offers high-level operations (seal and open, sign and verify) with safe algorithms, nonce handling, authentication and constant-time checks built in, leaving few security-relevant choices to the caller.',
            },
          ],
          quiz: [
            {
              question: 'Which choice is appropriate for storing user passwords?',
              options: [
                'SHA-256 of the password',
                'Argon2id with a unique salt',
                'AES encryption of the password',
                'MD5 with a salt',
              ],
              answer: 1,
              explanation: 'Password hashing needs a deliberately slow, memory-hard function. Fast hashes allow billions of guesses per second, and reversible encryption means a key compromise exposes every password.',
            },
            {
              question: 'In envelope encryption, what happens when the key-encryption key is rotated?',
              options: [
                'All data must be decrypted and re-encrypted',
                'Nothing changes',
                'The data keys are re-wrapped under the new key, without touching the bulk data',
                'Users must change their passwords',
              ],
              answer: 2,
              explanation: 'Only the small wrapped data keys are decrypted with the old key and encrypted with the new one, which makes rotation fast even for large amounts of data.',
            },
          ],
        },
      ],
    },
  ],
  capstone: {
    slug: 'capstone-crypto-design-review',
    title: 'Capstone: design and review a cryptographic protocol',
    description:
      'Design a small cryptographic protocol (for example, an encrypted backup service with sharing, or a device-pairing protocol), write its specification and security argument, implement it with vetted libraries, and review a classmate\'s design (or a published protocol) for flaws.',
    deliverables: [
      'A specification precise enough for an independent implementation, with message formats and key schedule',
      'A threat model and security goals, stated as games or clear properties',
      'An informal security argument (reduction sketches) for each goal, and a list of assumptions',
      'An implementation using vetted libraries, with test vectors and tests for tampering, replay and nonce misuse',
      'A written review of another design, with any flaws found and suggested fixes',
    ],
    estimatedHours: 30,
    stretchGoals: [
      'Model a core part of the protocol in ProVerif or Tamarin and check its secrecy and authentication properties',
      'Add a post-quantum hybrid mode and analyse its cost in message size and computation',
    ],
  },
  masteryChecklist: [
    'I can state security definitions as games and sketch reductions from a scheme\'s security to a primitive\'s',
    'I can explain perfect, semantic, CPA and CCA security, and why authenticated encryption is the right default',
    'I can choose key, nonce, block and tag sizes from security levels, the birthday bound and the quantum threat',
    'I can implement symmetric primitives from their specifications and verify them against test vectors',
    'I can explain hash functions, MACs and key derivation, and the failures of length extension and weak randomness',
    'I can explain and use Diffie-Hellman, RSA (with OAEP and PSS), signatures and elliptic curves correctly',
    'I can explain how TLS 1.3, Signal, commitments, zero-knowledge proofs and secret sharing achieve their goals',
    'I can plan a post-quantum migration, and recognise implementation attacks and misuse in real systems',
  ],
});
