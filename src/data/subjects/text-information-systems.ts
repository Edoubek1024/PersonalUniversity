import { defineSubject } from '../define';

// The free online edition lives at https://nlp.stanford.edu/IR-book/, which refused connections when this course was
// checked, so the resources point at the Internet Archive copy of the complete online-reading PDF.
const IIR = (title: string, note: string, primary = false) => ({
  title: `Introduction to Information Retrieval: ${title}`,
  url: 'https://web.archive.org/web/20261001040809/https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf',
  type: 'textbook' as const,
  cost: 'free' as const,
  provider: 'Manning, Raghavan and Schütze (free online edition of the Cambridge University Press book; Internet Archive copy)',
  note,
  ...(primary ? { primary: true } : {}),
});
const TRS = (note: string) => ({
  title: 'Text Retrieval and Search Engines',
  url: 'https://www.coursera.org/learn/text-retrieval',
  type: 'course' as const,
  cost: 'freemium' as const,
  provider: 'ChengXiang Zhai, University of Illinois, on Coursera',
  note: `${note} The videos can be audited free; the certificate is paid.`,
});
const TMA = (note: string) => ({
  title: 'Text Mining and Analytics',
  url: 'https://www.coursera.org/learn/text-mining',
  type: 'course' as const,
  cost: 'freemium' as const,
  provider: 'ChengXiang Zhai, University of Illinois, on Coursera',
  note: `${note} The videos can be audited free; the certificate is paid.`,
});
const TDMA = (note: string) => ({
  title: 'Text Data Management and Analysis (Zhai and Massung)',
  url: 'https://dl.acm.org/doi/book/10.1145/2915031',
  type: 'textbook' as const,
  cost: 'paid' as const,
  provider: 'ACM Books and Morgan & Claypool, 2016',
  note: `${note} This is the book the Illinois course is built on. University libraries often give free access.`,
});
const SLP = (note: string) => ({
  title: 'Speech and Language Processing (3rd edition draft)',
  url: 'https://web.stanford.edu/~jurafsky/slp3/',
  type: 'textbook' as const,
  cost: 'free' as const,
  provider: 'Dan Jurafsky and James H. Martin',
  note,
});

export default defineSubject({
  id: 'text-information-systems',
  title: 'Text Information Systems',
  category: 'cs',
  tagline:
    'How search engines, recommenders and text mining tools work: represent text, rank documents with BM25 and language models, evaluate honestly, then mine topics, categories and opinions from text.',
  description: `Most of the information people create is text: web pages, papers, reviews, messages, reports. A text information system helps someone get at it. It either finds the few documents a person needs (search and recommendation) or turns a large collection into knowledge (text mining). This course teaches how those systems work from the inside, with the algorithms written out, worked by hand on small examples and then implemented in Python and measured on real collections.

The course follows the topics of the University of Illinois Urbana-Champaign course CS 410, Text Information Systems, based on its public catalog description ("theory, design, and implementation of text-based information systems"), its public course pages, and the two Coursera courses taught by ChengXiang Zhai that the online version is built on, Text Retrieval and Search Engines and Text Mining and Analytics. It is an original course written for this site and is not affiliated with or endorsed by the University of Illinois. Nothing here is copied from Illinois course materials.

The first half is text retrieval. You learn how text becomes tokens and vectors, then the retrieval models that still power real search (the vector space model with TF-IDF, BM25, and query likelihood with smoothing), how an inverted index is built, compressed and queried, and how to evaluate a ranking with precision, average precision and nDCG on a test collection. Then come feedback, web search (crawling, PageRank, learning to rank) and recommender systems. The second half is text mining: word association, topic models (PLSA fitted with EM, and LDA), clustering and categorisation, sentiment and opinion mining, and prediction from text joined with its context. A last module, clearly marked as beyond the classic syllabus, shows how embeddings, dense retrieval and retrieval-augmented generation change the picture and what they do not change.

Every lesson ends with a short quiz, and three interactive widgets let you move BM25's parameters, mark documents relevant and watch average precision respond, and run PageRank one step at a time. Two machine problems (a search engine with an evaluation harness on the Cranfield collection, then topic models and model-based feedback built on EM) and a final project (an evaluated search and analysis engine over the TREC-COVID collection) give you working code with measured results.`,
  difficulty: 'intermediate',
  estimatedHours: 84,
  prerequisites: ['data-structures-algorithms', 'probability-statistics'],
  recommendedBackground: [
    'Comfortable writing Python with dictionaries, sorting and NumPy arrays',
    'Hash tables, heaps, sorting and graph basics from a data structures course',
    'Conditional probability, Bayes rule and maximum likelihood estimation',
    'Logistic regression at the level of a first machine learning course helps in Module 6 but is explained there',
  ],
  tags: ['information retrieval', 'search engines', 'BM25', 'language models', 'evaluation', 'text mining', 'topic models', 'sentiment analysis', 'python'],
  core: false,
  modules: [
    {
      slug: 'text-representation',
      title: 'Text and Its Representation',
      description:
        'What text information systems do, how raw text becomes tokens, the statistical laws that shape every vocabulary, and the bag-of-words vectors that the rest of the course builds on.',
      lessons: [
        {
          slug: 'what-text-information-systems-do',
          title: 'What text information systems do',
          summary:
            'Text systems either help a person reach the right documents (pull and push access) or turn a collection into knowledge (mining). Natural language is ambiguous at every level, which is why shallow statistical representations dominate.',
          estimatedMinutes: 100,
          objectives: [
            'Distinguish pull access (querying, browsing) from push access (recommendation, filtering)',
            'Distinguish text retrieval from text mining and name a system of each kind',
            'Name the levels of natural language analysis and give an ambiguity at each',
            'Explain why a bag of words is shallow but robust, and when it fails',
            'Count tokens and types in a short text',
            'Order the NLP pipeline (POS tagging, parsing, semantic analysis, inference) and list the levels of text representation',
          ],
          concepts: [
            'Pull access: querying and browsing',
            'Push access: recommendation and filtering',
            'Text retrieval versus text mining',
            'Lexical, syntactic, semantic and pragmatic analysis',
            'Ambiguity',
            'Token and type',
            'Shallow versus deep representation',
            'Humans as sensors of the world',
            'NLP pipeline: POS tagging, parsing, semantics, inference',
          ],
          explanation: `A **text information system** sits between people and a large amount of text. It does one of two jobs.

**Access**: get a person to the few documents they need. In **pull** mode the person takes the initiative, by typing a query (search) or by following links and categories (browsing). In **push** mode the system takes the initiative: a recommender or filter watches a stream of new items and sends the ones that match a long-standing interest. Search engines, digital libraries and news alerts are access systems.

Querying suits a user who knows the right keywords. Browsing suits one who does not, or who wants to explore. The two modes also differ in what they know: a search engine serves an ad hoc need it has usually never seen before, while a recommender predicts a stable interest from the user's past behaviour.

**Mining**: turn a collection into knowledge a person can act on. Which topics run through ten thousand customer complaints? Is opinion about a product improving? Which words are associated with "outbreak" this month? Here the output is not a list of documents but patterns, summaries and predictions. A useful way to think about it is that people act as **sensors**: they observe the world and report it as text, and mining reads those reports.

Why not just understand the text? Natural language is ambiguous at every level of analysis:

- **Lexical**: "bank" is a river edge or a financial firm.
- **Syntactic**: in "a man saw a boy with a telescope", who has the telescope?
- **Semantic**: "every student read a book" can mean one shared book or many.
- **Pragmatic**: "can you pass the salt?" is a request, not a question about ability.

Zhai's course runs these analyses as a pipeline on "a dog is chasing a boy on the playground": **lexical analysis (part-of-speech tagging)** labels each word (dog is a noun, chasing a verb), then **syntactic analysis (parsing)** builds the phrase structure, then **semantic analysis** maps it to meaning, such as the relation chasing(dog, boy, playground), then **inference** derives new facts (the boy may be scared), and **pragmatic analysis** asks why it was said (perhaps as a request to fetch the dog). Each stage needs the one before it, so the order is POS tagging, parsing, semantics, inference.

Each stage gives a deeper **text representation**: a string of characters, a sequence of words (the bag of words ignores their order and grammar), words with POS tags, syntactic structures, **entities and relations**, logic predicates, and speech acts. Deeper representations enable more analysis but take more effort to produce and are less accurate. Different tasks need different representations, a system can combine several, and no representation has to keep all the information in the text.

Deep analysis is slow and brittle across domains, so most working systems use a **shallow** representation: the words, counted. A **token** is one occurrence of a word and a **type** is a distinct word. "the cat saw the dog" has 5 tokens and 4 types. Treating a document as a bag of words throws away order and syntax, yet it is robust, fast, works in any domain and language with a tokeniser, and supports the statistics that the rest of this course is built on. Its failures (negation, word sense, phrases) are worth remembering, because later modules patch them one at a time.

Watch the first week of the Coursera retrieval course for the instructor's own framing of this course, then read Chapter 1 of Zhai and Massung if you have access, or IIR Chapter 1 for the retrieval side.`,
          resources: [
            TRS('Orientation and Week 1: the course overview, natural language content analysis and text access.'),
            IIR('Chapter 1, Boolean retrieval', 'The opening sections define the retrieval problem, documents, collections and relevance.', true),
            TDMA('Chapters 1 to 3: background, text data access and the course map.'),
          ],
          exercises: [
            {
              slug: 'classify-systems',
              title: 'Pull, push or mining?',
              prompt: `For each system say whether it provides pull access, push access or mining, and what its input and output are.`,
              kind: 'writing',
              difficulty: 1,
              parts: [
                {
                  prompt: `A library catalogue search box.`,
                  answer: `Pull (querying). Input: the user's query and the catalogue records. Output: a ranked list of matching records.`,
                },
                {
                  prompt: `An email spam filter.`,
                  answer: `Push (filtering). Input: the stream of incoming mail and a learned model of what spam looks like. Output: a decision per message, inbox or spam folder. The system acts without a query.`,
                },
                {
                  prompt: `arXiv daily listings filtered by your saved keywords.`,
                  answer: `Push (filtering against a long-standing profile). Input: each day's new papers and your saved keywords. Output: the subset of new papers sent to you.`,
                },
                {
                  prompt: `A dashboard showing the ten most discussed product defects this week.`,
                  answer: `Mining. Input: a week of reviews, complaints or posts. Output: patterns (defect topics and their counts), not a list of documents to read.`,
                },
                {
                  prompt: `A site map you click through.`,
                  answer: `Pull (browsing). Input: the user's clicks through a fixed structure of categories and links. Output: the pages the user navigates to. It suits a user who does not know the right keywords.`,
                },
                {
                  prompt: `A tool that predicts tomorrow's demand from social media posts.`,
                  answer: `Mining (text-based prediction). Input: today's posts, treated as reports from human "sensors". Output: a number, the predicted demand.`,
                },
                {
                  prompt: `A music service that queues the next song.`,
                  answer: `Push (recommendation). Input: your listening history and that of similar users. Output: the next item, chosen without a query.`,
                },
                {
                  prompt: `For two of the systems, describe what would count as a wrong output and who would notice.`,
                  answer: `Any two with a concrete error and a concrete observer will do. For example: the spam filter is wrong when a real message goes to spam (a false positive, noticed only if the user checks the spam folder, often too late) or when spam reaches the inbox (noticed at once by the user). The defect dashboard is wrong when it merges two defects into one topic or misses a rising one; the user cannot see this from the dashboard alone, so an analyst who reads a sample of the raw complaints is the one who notices.`,
                },
              ],
            },
            {
              slug: 'tokens-and-types',
              title: 'Count tokens and types in Python',
              prompt: `Write \`def tokens_and_types(text)\` that lower-cases the text, splits it on anything that is not a letter or digit (use \`re.findall(r"[a-z0-9]+", text.lower())\`), and returns the number of tokens and the number of types.`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Check: \`"The cat saw the dog, and the dog saw the cat."\` gives \`(11, 5)\`.`,
                  answer: `\`\`\`python
def tokens_and_types(text):
    toks = re.findall(r"[a-z0-9]+", text.lower())
    return len(toks), len(set(toks))
\`\`\`
The 11 tokens are the, cat, saw, the, dog, and, the, dog, saw, the, cat; the 5 types are the, cat, saw, dog, and.`,
                },
                {
                  prompt: `Run it on Pride and Prejudice from Project Gutenberg (strip the Gutenberg header and licence first) and report both numbers.`,
                  answer: `Keep only the text between the \`*** START OF\` and \`*** END OF\` lines. On the current Gutenberg edition (eBook 1342, which includes Saintsbury's preface) you should get about 128,700 tokens and 6,830 types. Other editions, for example one without the preface, give somewhat different counts. Curly apostrophes split "Elizabeth’s" into elizabeth and s, which is what this tokeniser is meant to do.`,
                },
                {
                  prompt: `Report the ten most frequent types, and say what fraction of the tokens those ten types account for.`,
                  answer: `Use \`collections.Counter(toks).most_common(10)\`. You should see the, to, of, and, her, i, a, in, was, she, with "the" at about 4,660 and "she" at about 1,750. Together they take about 22% of all tokens. All ten are function words; "her" and "she" are high because the novel follows Elizabeth.`,
                },
              ],
            },
            {
              slug: 'ambiguity-hunt',
              title: 'Ambiguity at four levels',
              prompt: `Find four real headlines or sentences (from news sites or your own email) that are ambiguous, one at each level: lexical, syntactic, semantic and pragmatic. For each, write both readings and say whether a bag-of-words search engine would be affected by the ambiguity (would it return wrong documents for a query using those words?). About 50 words each.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `Lexical ambiguity.`,
                  answer: `Your example should hinge on one word with two senses. A well-known headline is "Iraqi head seeks arms": head is a leader or a body part, arms are weapons or limbs. Bag of words **is** affected: a query "arms" matches documents about both senses, so some results are wrong.`,
                },
                {
                  prompt: `Syntactic ambiguity.`,
                  answer: `The words are the same, but they group in two ways. For example, "Squad helps dog bite victim": the squad helps a victim of a dog bite, or helps a dog to bite a victim. Bag of words sees the same set of words under both readings, so it cannot tell them apart. Neither reading changes which documents it retrieves; it only makes it unable to prefer one.`,
                },
                {
                  prompt: `Semantic ambiguity.`,
                  answer: `The structure is clear but the meaning is not, often through scope or reference. For example, "Every passenger was given a seat" (one shared seat or a seat each),. The query words match both readings equally, so retrieval is unaffected, but anything that extracts facts from the sentence must choose.`,
                },
                {
                  prompt: `Pragmatic ambiguity.`,
                  answer: `The meaning depends on what the speaker intends. For example, an email "Do you know when the report is due?" is a request for the date, not a yes/no question, and "Nice work on the launch" can be praise or sarcasm. Bag of words is not affected at retrieval time, since the words match either way, but a sentiment classifier on the same words may get the sarcastic reading wrong.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between pull and push access, and which one does a recommender provide?',
              answerOutline: 'Pull: the user starts each interaction with a query or by browsing. Push: the system acts on a standing interest and delivers new items. A recommender is push.',
            },
            {
              question: 'Why do most practical text systems use a bag-of-words representation despite its known flaws?',
              answerOutline: 'Deep NLP is slow and brittle across domains and languages; counting words is fast, robust, general, and supports the statistics that ranking and mining need. Its flaws are order, negation, phrases and word sense.',
            },
            {
              question: 'How does text retrieval differ from text mining in what it outputs?',
              answerOutline: 'Retrieval outputs documents (usually a ranked list) for a person to read. Mining outputs knowledge extracted from many documents: topics, associations, categories, opinions, predictions.',
            },
          ],
          quiz: [
            {
              question: 'A news app learns which subjects you read and sends you new articles about them without you typing anything. What kind of access is this?',
              options: [
                'Pull access by querying: the app runs your past searches again',
                'Push access: information filtering on a standing interest',
                'Text mining: it extracts topics from the news',
                'Pull access by browsing: you follow its categories',
              ],
              answer: 1,
              explanation:
                'The system takes the initiative and delivers items that match a long-term interest, which is push access (filtering or recommendation). It may use topics internally, but its output is documents for you to read, not mined knowledge, so it is not text mining.',
            },
            {
              question: 'The sentence "Visiting relatives can be tiring" has two meanings: going to see relatives, or relatives who visit. Which level of ambiguity is this?',
              options: [
                'Syntactic: the same words fit two different structures',
                'Lexical: the word "relatives" has two senses',
                'Pragmatic: it depends on what the speaker intends to achieve',
                'Semantic: the quantifier scope is unclear',
              ],
              answer: 0,
              explanation:
                'Every word keeps its meaning; what changes is the structure, whether "visiting" is a verb with "relatives" as its object or an adjective describing "relatives". That is syntactic ambiguity. "Relatives" means family members in both readings, so it is not lexical.',
            },
            {
              question: 'Using the lesson\'s tokeniser (lower-case, split on non-letters), how many tokens and types are in "the cat saw the dog and the dog saw the cat"?',
              options: ['5 tokens and 11 types', '11 tokens and 11 types', '11 tokens and 6 types', '11 tokens and 5 types'],
              answer: 3,
              explanation:
                'There are 11 words in total, so 11 tokens. The distinct words are the, cat, saw, dog and and, so 5 types. Types can never outnumber tokens. Six types would count "the" twice or add a word that is not there.',
            },
            {
              question: 'Number four stages of analysis: 1 inference, 2 part-of-speech tagging, 3 semantic analysis, 4 syntactic analysis (parsing). In what order does an NLP pipeline run them?',
              options: ['4 → 2 → 3 → 1', '2 → 3 → 4 → 1', '2 → 4 → 3 → 1', '1 → 3 → 4 → 2'],
              answer: 2,
              explanation:
                'Tag the words first (2), parse them into structure (4), map the structure to meaning (3), then infer new facts from that meaning (1). Each stage uses the output of the one before. Parsing before tagging (4 → 2) is the tempting slip, but a parser needs to know which words are nouns and verbs.',
            },
            {
              question: 'Which statement about text representations is true?',
              options: [
                'Deeper representations such as entities and relations enable more analysis but are harder to produce accurately, so systems often combine them with a bag of words',
                'A bag of words keeps word order but drops grammatical structure',
                'A good representation must keep all the information in the text',
                'Every task should use the deepest representation available',
              ],
              answer: 0,
              explanation:
                'Moving from words to syntax, entities and relations, logic predicates and speech acts enables richer analysis, but each step costs more effort and is less accurate, so practical systems mix shallow and deep representations. A bag of words drops order as well as grammar, and a representation is chosen for a task, so it can and usually does discard information.',
            },
          ],
        },
        {
          slug: 'tokenisation-and-normalisation',
          title: 'Tokenisation, stop words and stemming',
          summary:
            'Every search engine first turns text into terms. The choices made here (where to split, whether to fold case, drop stop words, stem) change the vocabulary, the index size and which documents can match.',
          estimatedMinutes: 130,
          objectives: [
            'Write a tokeniser and explain the decisions it makes about punctuation, case and numbers',
            'Explain what stop word removal does to token counts and to vocabulary size',
            'Apply the Porter stemmer and recognise over-stemming and under-stemming',
            'Contrast stemming with lemmatisation',
            'Explain why documents and queries must go through the same analyser',
          ],
          concepts: [
            'Tokenisation',
            'Case folding',
            'Stop words',
            'Stemming (Porter)',
            'Over-stemming and under-stemming',
            'Lemmatisation',
            'Analyser applied to documents and queries',
            'Term (index unit)',
          ],
          explanation: `An index stores **terms**, not raw strings, and the **analyser** that produces them is a chain of small decisions.

**Tokenisation** splits text into tokens. Splitting on anything that is not a letter or digit is simple and common, and it already makes choices: "U.S." becomes "u" and "s", "growth-rate" becomes two tokens, "2.5%" becomes "2" and "5", and "C++" becomes "c". Each choice decides which queries can match. Languages without spaces, such as Chinese, need a word segmenter instead.

**Case folding** maps "Apple" and "apple" to one term. That helps recall and occasionally merges different things (the company and the fruit).

**Stop words** are very frequent function words such as "the", "of" and "and". On the Cranfield collection (1,400 aerodynamics abstracts), removing scikit-learn's English stop list of 318 words deletes 44.3% of the 226,526 tokens, yet shrinks the vocabulary only from 7,471 to 7,218 types. So stop words make up a large share of the postings but very little of the dictionary. Modern engines often keep them, because phrases like "to be or not to be" are all stop words and good ranking functions give such words little weight anyway.

**Stemming** strips suffixes so that inflected forms meet. The Porter stemmer applies ordered rewrite rules: "connections", "connected" → "connect", "boundary", "boundaries" → "boundari". A stem need not be a word. It can **over-stem**, merging words with different meanings ("university" and "universe" → "univers", "organization" and "organ" → "organ"), and it can **under-stem**: "experimental" → "experiment" but "experiment" → "experi", so the two still do not meet. On Cranfield, stemming cuts the vocabulary from 7,218 to 4,611 types and, with BM25 (Module 2), raises mean average precision from 0.279 to 0.305. **Lemmatisation** maps a word to its dictionary form using a vocabulary and part of speech ("better" → "good"). It is more accurate and slower.

The rule that matters most: **queries and documents must pass through the same analyser**. If the index is stemmed and the query is not, the query term "connections" will never be found.

Read IIR Sections 2.1 and 2.2, then try the Porter stemmer on your own words with NLTK.`,
          resources: [
            IIR('Chapter 2, The term vocabulary and postings lists', 'Sections 2.1 and 2.2 cover tokenisation, stop words, normalisation, stemming and lemmatisation.', true),
            { title: 'The Porter Stemming Algorithm', url: 'https://tartarus.org/martin/PorterStemmer/', type: 'article', cost: 'free', provider: 'Martin Porter', note: 'The original definition and reference implementations. Read the rule steps once to see how mechanical stemming is.' },
            { title: 'Natural Language Processing with Python, Chapter 3', url: 'https://www.nltk.org/book/', type: 'textbook', cost: 'free', provider: 'Bird, Klein and Loper (NLTK book)', note: 'Section 3.6 on normalising text shows the Porter and Lancaster stemmers and the WordNet lemmatiser side by side.' },
          ],
          exercises: [
            {
              slug: 'write-an-analyser',
              title: 'Write and test an analyser',
              prompt: `Write \`analyse(text, stop=True, stem=True)\` that lower-cases, extracts tokens with \`re.findall(r"[a-z0-9]+", ...)\`, optionally drops words in \`sklearn.feature_extraction.text.ENGLISH_STOP_WORDS\`, and optionally applies \`nltk.stem.PorterStemmer().stem\`.`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Check that \`analyse("The U.S. economy's growth-rate fell 2.5% in 2024", stop=False, stem=False)\` returns \`['the', 'u', 's', 'economy', 's', 'growth', 'rate', 'fell', '2', '5', 'in', '2024']\`.`,
                  answer: `\`\`\`python
def analyse(text, stop=True, stem=True):
    toks = re.findall(r"[a-z0-9]+", text.lower())
    if stop:
        toks = [t for t in toks if t not in ENGLISH_STOP_WORDS]
    if stem:
        toks = [ps.stem(t) for t in toks]
    return toks
\`\`\`
The periods in "U.S.", the apostrophe, the hyphen, the decimal point and "%" are all separators, which is where the extra tokens come from.`,
                },
                {
                  prompt: `Call it with both options on and explain each token that disappears or changes.`,
                  answer: `You get \`['u', 's', 'economi', 's', 'growth', 'rate', 'fell', '2', '5', '2024']\`. "the" and "in" are stop words and disappear. "economy" becomes "economi" by Porter's rule that turns a final y after a consonant into i. "u" and "s" survive: single letters are not in the stop list. "fell" is not changed to "fall", because Porter strips suffixes and knows nothing of irregular verbs.`,
                },
                {
                  prompt: `Propose one change to the tokeniser that would keep "U.S." as one term, and one query it would break.`,
                  answer: `Match abbreviations before the general pattern, for example \`re.findall(r"(?:[a-z]\\.){2,}|[a-z0-9]+", text.lower())\`, and then delete the dots. That turns "U.S." into "us", which collides with the pronoun "us". The query "help us" now matches documents about the United States, and with stop word removal on, "us" (which is in the stop list) is dropped from "U.S. economy" altogether. Keeping the dots ("u.s.") avoids the collision but breaks the query "US economy" typed without them.`,
                },
              ],
            },
            {
              slug: 'cranfield-vocabulary',
              title: 'Measure four analysers on Cranfield',
              prompt: `Load the Cranfield collection with \`ir_datasets.load("cranfield")\` and analyse every document's \`text\` four ways: plain, stop words removed, stemmed only, and both. For each, report the number of tokens and of types.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report the four pairs of counts. With the analyser above you should see 226,526 tokens and 7,471 types plain, 126,090 tokens and 7,218 types without stop words, and 4,611 types with both.`,
                  answer: `| analyser | tokens | types |
|---|---|---|
| plain | 226,526 | 7,471 |
| stop words removed | 126,090 | 7,218 |
| stemmed only | 226,526 | 4,820 |
| both | 126,090 | 4,611 |

Stemming never changes the token count, only which tokens share a type. Exact counts can move by a few types with a different NLTK version or regular expression.`,
                },
                {
                  prompt: `Explain in two sentences why stop removal changes the token count so much more than the type count, and why stemming does the opposite.`,
                  answer: `Stop removal deletes only about 250 types (7,471 to 7,218), but those are the most frequent words, so they account for 44% of the tokens (100,436 of 226,526), as Zipf's law predicts. Stemming deletes no tokens at all; it maps many rare inflected forms (flow, flows, flowing) onto one stem, so the type count falls by about a third (7,471 to 4,820) while the token count stays the same.`,
                },
              ],
            },
            {
              slug: 'stem-by-hand',
              title: 'Predict the stems',
              prompt: `Before running anything, predict the Porter stems of: relational, generalization, ponies, caresses, happiness, running, probate, probability, policy, police, news, flies. Then check with NLTK.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Write your predictions, then mark each mismatch with what NLTK gives.`,
                  answer: `NLTK's \`PorterStemmer()\` gives: relational → relat, generalization → gener, ponies → poni, caresses → caress, happiness → happi, running → run, probate → probat, probability → probabl, policy → polici, police → polic, news → news, flies → fli. The usual surprises are gener (most people predict "general"), relat (not "relate"), and the i endings of poni, happi, polici and fli: a stem is an index key, not a word. NLTK keeps "news"; the original 1980 algorithm (\`PorterStemmer(mode="ORIGINAL_ALGORITHM")\`) gives "new".`,
                },
                {
                  prompt: `Classify each pair (probate/probability, policy/police) as a correct conflation, an over-stem, or kept apart.`,
                  answer: `Both pairs are **kept apart** by Porter: probat versus probabl, and polici versus polic. That is the right outcome, since the words are unrelated in meaning. A more aggressive stemmer over-stems them: NLTK's Lancaster stemmer maps both probate and probability to "prob", and police to "pol".`,
                },
                {
                  prompt: `Say which of these would hurt a search for "police reports" and why.`,
                  answer: `With Porter, none of them: "police reports" becomes polic report, and "policy" (polici) stays a separate term, so insurance-policy documents are not pulled in. Conflating police with policy, as an over-stemming stemmer could, would hurt, because the query would then match every document about policies. The conflation of reports with report helps, and is the intended use of stemming.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does stop word removal shrink the token count a lot but the vocabulary very little?',
              answerOutline: 'Stop words are few distinct types (a few hundred) but each is extremely frequent, so together they are a large share of all tokens and a tiny share of all types.',
            },
            {
              question: 'Give one example each of over-stemming and under-stemming.',
              answerOutline: 'Over: university and universe both become univers (different meanings merged). Under: experimental becomes experiment while experiment becomes experi (related forms left apart).',
            },
            {
              question: 'What goes wrong if documents are stemmed at indexing time but queries are not?',
              answerOutline: 'Query terms keep their suffixes and do not match the stemmed index terms, so documents that contain the word in any form are missed. Both must use the same analyser.',
            },
          ],
          quiz: [
            {
              question: 'A collection has 2,400,000 tokens. Stop words make up 40% of them. After removing stop words, how many tokens remain?',
              options: ['960,000', '2,360,000', '1,440,000', 'Still 2,400,000, because only the vocabulary shrinks'],
              answer: 2,
              explanation:
                'Removing 40% of the tokens leaves 60%: $0.6 \\times 2{,}400{,}000 = 1{,}440{,}000$. 960,000 is the number removed, not the number left. Stop removal deletes token occurrences, so the token count does fall, and by much more than the vocabulary does.',
            },
            {
              question: 'Which Porter-stemmer conflation is most likely to hurt precision?',
              options: [
                '"connected" and "connections" both become "connect"',
                '"university" and "universe" both become "univers"',
                '"boundary" and "boundaries" both become "boundari"',
                '"running" becomes "run"',
              ],
              answer: 1,
              explanation:
                'A search for "university rankings" would now also match documents about the universe, which is a different meaning, so precision drops. The other three merge forms of the same word, which helps recall without changing meaning.',
            },
            {
              question: 'On Cranfield, stop word removal shrinks the vocabulary from 7,471 to 7,218 types, while stemming shrinks it from 7,218 to 4,611. Which statement explains this?',
              options: [
                'Stop words are few types with many occurrences, while stemming merges many rare inflected types',
                'Stemming removes more tokens than stop word removal does',
                'Stop word removal is less accurate than stemming',
                'Cranfield has unusually few stop words',
              ],
              answer: 0,
              explanation:
                'Removing about 300 stop word types can only remove about 300 types, although they hold 44% of the tokens. Stemming deletes no tokens at all. It merges types, and an English vocabulary has thousands of inflected variants.',
            },
            {
              question: 'Your index is built with stemming. A user searches for "turbulent boundaries" and the query is lower-cased but not stemmed. What happens?',
              options: [
                'The results are identical, because the index already holds the stems',
                'Ranking is slightly worse because the IDF values differ',
                'The engine stems the documents again at query time',
                'Neither query term matches, because the index holds "turbul" and "boundari"',
              ],
              answer: 3,
              explanation:
                'Index terms are stems, so the unstemmed strings "turbulent" and "boundaries" are simply not in the dictionary and match nothing. The fix is to run the query through the same analyser as the documents. Nothing is re-stemmed at query time unless you do it.',
            },
          ],
        },
        {
          slug: 'zipf-and-heaps-laws',
          title: "Zipf's law and Heaps' law",
          summary:
            'Word frequencies fall roughly as one over rank, and vocabulary keeps growing as a collection grows. These two regularities explain stop words, long postings lists for a few terms, and why IDF works.',
          estimatedMinutes: 120,
          objectives: [
            "State Zipf's law and estimate a word's frequency from its rank",
            "State Heaps' law and predict vocabulary size for a larger collection",
            'Fit both laws on log-log axes and read the exponents',
            'Explain what the laws imply for index size, stop words and term weighting',
          ],
          concepts: [
            "Zipf's law: frequency about C / rank",
            'Rank-frequency plot on log-log axes',
            'Hapax legomena',
            "Heaps' law: V = K n^beta",
            'Long tail of rare terms',
            'Power-law fit by least squares on logs',
            'Consequences for postings lengths',
          ],
          explanation: `Count every word in a collection, sort by frequency, and give the most frequent word rank 1. **Zipf's law** says frequency falls roughly as a power of rank:

$$f(r) \\approx \\frac{C}{r^{s}}, \\qquad s \\approx 1.$$

So the second word is about half as frequent as the first, and the tenth about a tenth. On log-log axes this is a straight line with slope $-s$. On Cranfield (226,526 tokens), "the" occurs 19,433 times, the 10th word ("with") 2,262 times, the 100th 301 times and the 1,000th 29 times, so $r \\cdot f$ stays between about 18,000 and 30,000. A least-squares fit on ranks 10 to 1,000 gives a slope of $-0.96$. At the other end, 2,649 of the 7,471 types (35%) occur exactly once. Those are the **hapax legomena**.

**Heaps' law** describes how the vocabulary $V$ grows with the number of tokens $n$:

$$V \\approx K n^{\\beta}, \\qquad 0.4 \\lesssim \\beta \\lesssim 0.6.$$

Vocabulary never stops growing: new names, numbers and typos keep arriving. On Cranfield, $V$ is 364 after 1,000 tokens, 1,692 after 10,000 and 7,471 after all 226,526, and a fit on log-log axes gives $\\beta \\approx 0.56$, $K \\approx 8.6$. Extrapolating to a million tokens predicts $8.6 \\times 10^{6 \\times 0.56} \\approx 19{,}000$ types.

**Worked example.** If the top word occurs 60,000 times and $s = 1$, the word at rank 20 should occur about $60{,}000 / 20 = 3{,}000$ times. If a collection follows $V = 30 n^{0.5}$, then 4 million tokens give $30 \\times 2{,}000 = 60{,}000$ types, and quadrupling the text only doubles the vocabulary.

Why this matters for the rest of the course:

- A handful of terms have enormous postings lists, and these are the stop words. Most terms have tiny ones, so compression and query processing are designed around this skew (Module 3).
- Very frequent words carry little information about what a document is about. Inverse document frequency (Module 2) turns that observation into a weight.
- The dictionary keeps growing with the collection, so an index must handle new terms.

**Zipf's law and index speed.** Zhai's lectures use this skew to explain why an inverted index works well. Most words are rare, so most query terms have short postings lists that are cheap to read. The few very frequent words have very long lists that dominate storage and query cost, and those are the words to drop as stop words, cache or skip; their small gaps are also why compression pays off. Your course quiz puts it the other way round: a collection that violated Zipf's law, with frequencies spread evenly, would give typical query terms longer lists and slower queries under the course's model. Read that as "the index design relies on the skew", not as a law about every collection.

A pitfall: both laws are rough. Zipf's line bends at the top and bottom ranks, and the fitted exponents depend on the tokeniser and the range of ranks used, so always state how you fitted them.`,
          resources: [
            IIR('Chapter 5, Index compression', "Section 5.1 gives Heaps' law and Zipf's law with the Reuters-RCV1 collection.", true),
            { title: "Zipf's law", url: 'https://en.wikipedia.org/wiki/Zipf%27s_law', type: 'article', cost: 'free', provider: 'Wikipedia', note: 'The statement, the log-log picture and the many places it appears beyond text.' },
            { title: 'Pride and Prejudice (Project Gutenberg eBook 1342)', url: 'https://www.gutenberg.org/ebooks/1342', type: 'dataset', cost: 'free', provider: 'Project Gutenberg', note: 'Plain-text download for the exercises.' },
          ],
          exercises: [
            {
              slug: 'zipf-plot',
              title: 'Rank-frequency plot of a novel',
              prompt: `Tokenise Pride and Prejudice (Gutenberg plain text with the header and licence removed) with the lesson's tokeniser. Plot frequency against rank on log-log axes and fit a straight line by least squares on ranks 10 to 1,000.`,
              kind: 'data-analysis',
              difficulty: 1,
              parts: [
                {
                  prompt: `Report the slope and the value of $r \\cdot f$ at ranks 1, 10, 100 and 1,000.`,
                  answer: `Fit \`np.polyfit(np.log10(r[9:1000]), np.log10(f[9:1000]), 1)\`. On eBook 1342 the slope is about $-1.13$, and $r \\cdot f$ is about 4,660, 17,500, 19,800 and 13,000. So $r \\cdot f$ is roughly constant only in the middle ranks; the top word ("the") is far below the value the middle suggests.`,
                },
                {
                  prompt: `Repeat with Cranfield and compare the slopes.`,
                  answer: `Cranfield gives a slope of about $-0.96$, with $r \\cdot f$ about 19,400, 22,600, 30,100 and 29,000. The novel's curve is steeper: its head is dominated by a few function and pronoun words, while the technical abstracts keep using a large set of mid-frequency content words (flow, pressure, boundary, layer).`,
                },
                {
                  prompt: `Say where the straight line fits worst and give one reason.`,
                  answer: `At the ends. In the tail (ranks above about 1,000) the points fall below the line and form flat steps, because thousands of words share frequency 1, 2 or 3, and a word cannot occur a fraction of a time; in Cranfield the tail sits on average about 0.55 below the line in $\\log_{10} f$. In the novel the top nine ranks also sit well below the line (the head is flatter), because a handful of function words cannot grow without bound in grammatical text.`,
                },
              ],
            },
            {
              slug: 'heaps-fit',
              title: "Fit Heaps' law and extrapolate",
              prompt: `Stream the Cranfield tokens (plain analyser) in document order and record the vocabulary size after 1,000, 10,000, 50,000, 100,000 tokens and the end.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Record the five vocabulary sizes. You should see 364, 1,692, 3,922, 5,199 and 7,471.`,
                  answer: `Add each token to a set and record \`len(seen)\` at each checkpoint; the end is at 226,526 tokens. The five values above are what the plain \`[a-z0-9]+\` analyser gives.`,
                },
                {
                  prompt: `Fit $\\log V = \\log K + \\beta \\log n$ and report $K$ and $\\beta$ (about 8.6 and 0.56).`,
                  answer: `\`b, a = np.polyfit(np.log(n), np.log(V), 1)\` gives $\\beta = 0.558$ and $K = e^a = 8.56$.`,
                },
                {
                  prompt: `Predict the vocabulary of a collection ten times larger.`,
                  answer: `$8.56 \\times 2{,}265{,}260^{0.558} \\approx 30{,}200$ types, about four times Cranfield's vocabulary, since $10^{0.558} = 3.6$.`,
                },
                {
                  prompt: `Test the prediction on the 171,332-document TREC-COVID corpus (or any larger collection you have) and explain why the prediction is off.`,
                  answer: `TREC-COVID (titles and abstracts, same tokeniser) has about 29.0 million tokens, roughly 128 times Cranfield, and about 207,000 types. Cranfield's $K$ and $\\beta$ predict $8.56 \\times (2.9 \\times 10^7)^{0.558} \\approx 125{,}000$, so the law underestimates by about 40%. The parameters belong to a collection, not to English: biomedical text brings gene and drug names, chemical formulas, numbers and many authors' styles, so both $K$ and $\\beta$ are larger. Fit the law on a sample of the new collection itself.`,
                },
              ],
            },
            {
              slug: 'zipf-coverage',
              title: 'How much do the top words cover?',
              prompt: `Assume Zipf's law with $s = 1$ holds exactly for a vocabulary of $V$ types, so $f(r) = C / r$.`,
              kind: 'derivation',
              difficulty: 2,
              parts: [
                {
                  prompt: `Show that the fraction of all tokens taken by the top $k$ types is $H_k / H_V$, where $H_m = \\sum_{i=1}^{m} 1/i$.`,
                  answer: `The top $k$ types have $\\sum_{r=1}^{k} C/r = C H_k$ tokens, and all $V$ types have $C H_V$. The constant $C$ cancels in the ratio, leaving $H_k / H_V$.`,
                },
                {
                  prompt: `Compute it for $k = 100$ and $V = 50{,}000$ using $H_m \\approx \\ln m + 0.5772$.`,
                  answer: `$H_{100} \\approx 4.605 + 0.577 = 5.182$ and $H_{50000} \\approx 10.820 + 0.577 = 11.397$, so the share is $5.182 / 11.397 = 0.455$: the top 100 types take about 45% of all tokens. (The exact harmonic numbers give the same 0.455.)`,
                },
                {
                  prompt: `Compare with the share of tokens that the 100 most frequent Cranfield words actually take, and explain the difference.`,
                  answer: `In Cranfield (plain analyser) the top 100 words take 52.8% of the tokens. Most of the gap is the vocabulary size: Cranfield has only 7,471 types, and $H_{100}/H_{7471} \\approx 5.182 / 9.496 = 0.546$, close to the observed value. The rest is that real text is not exactly $s = 1$: the tail falls below the Zipf line, so the rare words hold fewer tokens than the formula gives them.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: "What does Zipf's law look like on a log-log rank-frequency plot, and what is the slope?",
              answerOutline: 'A roughly straight line falling with slope about -1 (minus the exponent s), usually bending at the very top and in the tail.',
            },
            {
              question: "If V = K n^0.5, by how much does the vocabulary grow when the collection grows 100 times?",
              answerOutline: 'By a factor of 100^0.5 = 10.',
            },
            {
              question: 'Name two consequences of the Zipfian skew for building a search engine.',
              answerOutline: 'A few terms have huge postings lists (worth compressing and skipping, low weight in ranking); most terms are rare with tiny postings; frequent terms carry little information, which motivates IDF.',
            },
          ],
          quiz: [
            {
              question: "A collection follows Zipf's law with $s = 1$. Its most frequent word occurs 80,000 times. About how often does the word at rank 40 occur?",
              options: ['3,200 times', '79,960 times', '50 times', '2,000 times'],
              answer: 3,
              explanation:
                'With $s = 1$, $f(r) = f(1)/r = 80{,}000 / 40 = 2{,}000$. 3,200 comes from dividing by 25, a wrong rank. 79,960 subtracts the rank instead of dividing. 50 is $2{,}000/40$, which divides twice.',
            },
            {
              question: "A collection follows Heaps' law $V = 20\\,n^{0.5}$. How many types do you expect at 4,000,000 tokens?",
              options: ['40,000', '80,000,000', '2,000', '200,000'],
              answer: 0,
              explanation:
                '$\\sqrt{4{,}000{,}000} = 2{,}000$ and $20 \\times 2{,}000 = 40{,}000$. 2,000 forgets $K$. 80,000,000 multiplies $K$ by $n$ without the square root.',
            },
            {
              question: "Which statement correctly separates Zipf's law from Heaps' law?",
              options: [
                'Zipf says vocabulary grows as a power of collection size; Heaps says frequency falls with rank',
                'Zipf describes the frequency of words by rank within one collection; Heaps describes how the number of distinct words grows as the collection grows',
                'Both describe vocabulary growth, with different exponents',
                'Zipf applies to stop words only and Heaps to content words only',
              ],
              answer: 1,
              explanation:
                'Zipf is a statement about one fixed collection: sort words by frequency and frequency falls as roughly $1/r$. Heaps is about growth: as you read more tokens, the vocabulary keeps growing, as $n^{\\beta}$. The first option swaps the two.',
            },
            {
              question: "How does Zipf's law help explain why an inverted index answers most queries quickly?",
              options: [
                'It guarantees that every postings list has about the same length',
                'Frequent words get short postings lists because they compress so well',
                'Most words are rare, so most query terms have short postings lists, and the few long lists of very frequent words can be handled specially',
                'It only affects the size of the dictionary, not the postings',
              ],
              answer: 2,
              explanation:
                'The skew means a typical query term appears in few documents, so its list is short to read and to score. Long lists belong to a small number of very frequent words, which engines drop as stop words, cache or skip. Compression shrinks the long lists in bytes but does not change how many postings they hold, and equal-length lists would be the opposite of Zipf.',
            },
          ],
        },
        {
          slug: 'bag-of-words-n-grams-and-vectors',
          title: 'Bag of words, n-grams and document vectors',
          summary:
            'A document becomes a sparse vector of term counts over the vocabulary. Cosine similarity compares such vectors, n-grams recover a little word order, and the same counts read as probabilities give a unigram language model.',
          estimatedMinutes: 130,
          objectives: [
            'Build a term-document matrix and explain why it is sparse',
            'Compute cosine similarity between two count vectors by hand',
            'Compute dot products and Euclidean distances, and explain why cosine is preferred for text',
            'Explain what word n-grams and character n-grams add, and what they cost',
            'Read normalised counts as a unigram language model',
            'Use scikit-learn\'s CountVectorizer and inspect its output',
          ],
          concepts: [
            'Term-document matrix',
            'Sparse vector representation',
            'Binary versus count features',
            'Cosine similarity',
            'Word n-grams',
            'Character n-grams',
            'Unigram language model',
            'Order lost by bag of words',
          ],
          explanation: `Fix a vocabulary of $V$ terms. A document $d$ becomes a vector whose $i$-th entry is the count $c(w_i, d)$, and a collection of $N$ documents becomes an $N \\times V$ **term-document matrix**. Almost every entry is zero: a 100-word abstract uses perhaps 70 of thousands of types. Storing only the nonzeros (a sparse matrix) is essential, and the inverted index of Module 3 is exactly this matrix stored by column.

**Cosine similarity** compares two vectors by the angle between them, so document length does not dominate:

$$\\cos(x, y) = \\frac{x \\cdot y}{\\lVert x \\rVert\\,\\lVert y \\rVert}.$$

**Worked example.** Over the vocabulary (solar, battery, storage), the document "solar battery battery" is $x = (1, 2, 0)$ and "battery storage" is $y = (0, 1, 1)$. Then $x \\cdot y = 2$, $\\lVert x \\rVert = \\sqrt{5}$, $\\lVert y \\rVert = \\sqrt{2}$, and $\\cos = 2 / \\sqrt{10} \\approx 0.632$. Only shared terms contribute to the dot product, which is why scoring only has to visit documents that contain a query term.

Entries can be **binary** (1 if the word is present) or **counts**. Over the vocabulary (healthy, diet, plans), the binary query $Q = (1, 1, 1)$ and documents $D_1 = (1, 0, 1)$ and $D_2 = (0, 0, 1)$ give dot products $Q \\cdot D_1 = 2$ and $Q \\cdot D_2 = 1$, so $D_1$ is more similar under this measure. With counts, concatenating every document with itself doubles every vector and every dot-product score, so the ranking does not change. Cosine is 1 for vectors pointing the same way and 0 for orthogonal ones (no shared terms), whatever their lengths.

The **Euclidean distance** $d(x, y) = \\sqrt{\\sum_i (x_i - y_i)^2}$ is the other natural choice, but it compares magnitudes: a document and the same document doubled are far apart although they say the same thing. That is why cosine is generally preferred for text.

The bag of words forgets order: "dog bites man" and "man bites dog" get the same vector, and "not good" looks like "good". **Word n-grams** add a little order back. The bigrams of "to be or not to be" are to-be, be-or, or-not, not-to and to-be again: five bigram tokens and four bigram types. Bigrams capture phrases like "new york" and "not good", at the cost of a far larger and sparser vocabulary. **Character n-grams** ("sol", "ola", "lar" for "solar") tolerate spelling errors and unknown words and work for languages without spaces.

Read the counts another way. Dividing by the document length gives a probability distribution over words, $p(w \\mid d) = c(w, d) / |d|$. That is a **unigram language model**, the simplest model of how the document's words were generated. Module 2 ranks documents by how likely their language model makes the query, and Module 5 finds topics as such distributions.

\`\`\`python
from sklearn.feature_extraction.text import CountVectorizer
docs = ["solar battery battery", "battery storage"]
cv = CountVectorizer(ngram_range=(1, 2))
X = cv.fit_transform(docs)
print(cv.get_feature_names_out(), X.toarray())
\`\`\`

Read the scikit-learn text feature extraction guide, then IIR Section 6.3 on the vector space view.`,
          resources: [
            { title: 'Text feature extraction (scikit-learn user guide)', url: 'https://scikit-learn.org/stable/modules/feature_extraction.html#text-feature-extraction', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'Bag of words, sparsity, n-grams, character n-grams and the hashing trick, with code.', primary: true },
            IIR('Chapter 6, Scoring, term weighting and the vector space model', 'Section 6.3 builds document vectors and cosine similarity.'),
            SLP('Chapter 3 (n-gram language models) for n-grams and the unigram model as probabilities.'),
          ],
          exercises: [
            {
              slug: 'countvectorizer-shapes',
              title: 'Inspect a term-document matrix',
              prompt: `Run \`CountVectorizer()\` on the three sentences "the cat sat on the mat", "the dog sat on the log" and "cats and dogs".`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Report the vocabulary, the matrix shape and the number of nonzero entries (expected: 10 terms, shape (3, 10), 13 nonzeros).`,
                  answer: `The vocabulary, in column order, is and, cat, cats, dog, dogs, log, mat, on, sat, the. The shape is (3, 10) with 13 nonzeros (5 + 5 + 3), a density of $13/30 = 0.433$. "the" occurs twice in each of the first two sentences but is one nonzero entry with value 2.`,
                },
                {
                  prompt: `Repeat with \`ngram_range=(1, 2)\` and report how the shape and density change.`,
                  answer: `Ten bigrams are added (the cat, cat sat, sat on, on the, the mat, the dog, dog sat, the log, cats and, and dogs), so the shape is (3, 20) with 25 nonzeros. The density falls slightly, from 0.433 to $25/60 = 0.417$: most bigrams occur in only one sentence. On real text the fall is much larger.`,
                },
                {
                  prompt: `Explain why "cats" and "cat" are different columns and what would merge them.`,
                  answer: `CountVectorizer only splits and lower-cases; it does not normalise word forms, so different strings are different features. A stemmer or lemmatiser in the analyser would merge them, for example \`CountVectorizer(analyzer=lambda s: [ps.stem(t) for t in re.findall(r"[a-z0-9]+", s.lower())])\`, after which cat/cats and dog/dogs share columns.`,
                },
              ],
            },
            {
              slug: 'sparsity-20ng',
              title: 'How sparse is real text?',
              prompt: `Load the 20 Newsgroups training set with \`fetch_20newsgroups(subset="train", remove=("headers", "footers", "quotes"))\` (11,314 posts). Build count matrices with unigrams, unigrams plus bigrams, and unigrams to trigrams, each with \`min_df=2\`.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report the number of columns, the number of nonzeros, the density and the memory of the CSR arrays.`,
                  answer: `Memory is \`X.data.nbytes + X.indices.nbytes + X.indptr.nbytes\` (int64 values, int32 indices):

| n-grams | columns | nonzeros | density | CSR memory |
|---|---|---|---|---|
| 1 | 39,423 | 1,041,419 | 0.23% | 12.5 MB |
| 1-2 | 230,759 | 2,226,500 | 0.085% | 26.8 MB |
| 1-3 | 407,133 | 2,823,389 | 0.061% | 33.9 MB |

The columns grow about tenfold while the nonzeros less than triple, so density keeps falling.`,
                },
                {
                  prompt: `Compute the dense memory a NumPy float64 array of the same shape would need, and say what this means for how a search engine stores the matrix.`,
                  answer: `Rows × columns × 8 bytes: 3.6 GB, 20.9 GB and 36.9 GB, about 300 to 1,100 times the sparse size. Over 99.7% of the entries are zero, so a search engine never stores the matrix densely. It stores only the nonzeros, organised by term: that is the inverted index of Module 3.`,
                },
              ],
            },
            {
              slug: 'cosine-by-hand',
              title: 'Cosine similarity by hand and in code',
              prompt: `Over the vocabulary (wind, power, battery, solar), let $d_1 = (2, 1, 0, 0)$, $d_2 = (1, 1, 1, 1)$ and $q = (1, 0, 1, 0)$.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the cosine of $q$ with each document by hand (expected 0.632 and 0.707), say which ranks first, and check with NumPy.`,
                  answer: `$|q| = \\sqrt2$, $|d_1| = \\sqrt5$, $|d_2| = 2$. $q \\cdot d_1 = 2$, so $\\cos(q, d_1) = 2/\\sqrt{10} = 0.632$. $q \\cdot d_2 = 2$, so $\\cos(q, d_2) = 2/(2\\sqrt2) = 0.707$. $d_2$ ranks first: it matches both query terms, while $d_1$ matches only wind. Check with \`q @ d / (np.linalg.norm(q) * np.linalg.norm(d))\`.`,
                },
                {
                  prompt: `Double every count in $d_1$ and explain why its cosine does not change, while its dot product with $q$ doubles.`,
                  answer: `The dot product is linear, so $q \\cdot 2d_1 = 4$. The norm also doubles, to $2\\sqrt5$, and the two factors cancel: $4/(\\sqrt2 \\cdot 2\\sqrt5) = 0.632$. Cosine measures only the direction of the vector, so a document that repeats itself twice over looks the same.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is a term-document matrix stored sparsely, and how does that connect to an inverted index?',
              answerOutline: 'Nearly all entries are zero because each document uses a tiny fraction of the vocabulary. An inverted index stores, for each term (column), the nonzero entries: which documents contain it and how often.',
            },
            {
              question: 'What do bigrams capture that unigrams miss, and what do they cost?',
              answerOutline: 'Local order and phrases (new york, not good). They multiply the vocabulary and make vectors sparser, so more data is needed to estimate their statistics.',
            },
            {
              question: 'How does a count vector become a unigram language model?',
              answerOutline: 'Divide each count by the document length so the entries sum to 1: p(w|d) = c(w,d)/|d|.',
            },
          ],
          quiz: [
            {
              question: 'Over a four-term vocabulary, $a = (1, 1, 0, 2)$ and $b = (0, 1, 1, 1)$. What is their cosine similarity?',
              options: ['3', '0.5', '0.866', '0.707'],
              answer: 3,
              explanation:
                'The dot product is $0 + 1 + 0 + 2 = 3$. The norms are $\\sqrt{6}$ and $\\sqrt{3}$, so the cosine is $3/\\sqrt{18} = 3/4.243 \\approx 0.707$. 3 is the dot product before dividing by the norms.',
            },
            {
              question: 'How many bigram tokens and bigram types does "to be or not to be" contain?',
              options: ['6 tokens and 5 types', '5 tokens and 4 types', '5 tokens and 5 types', '4 tokens and 4 types'],
              answer: 1,
              explanation:
                'Six words give $6 - 1 = 5$ bigrams: to-be, be-or, or-not, not-to and to-be. "to-be" appears twice, so there are 4 distinct types. Six tokens counts words, not adjacent pairs.',
            },
            {
              question: 'A user complains that a bag-of-words engine ranks "the drug did not reduce symptoms" as high as "the drug reduced symptoms" for the query "drug reduces symptoms". Which change addresses the cause most directly?',
              options: [
                'Add word bigrams such as "not reduce" as features',
                'Use cosine similarity instead of a dot product',
                'Remove stop words, including "not"',
                'Use character n-grams instead of words',
              ],
              answer: 0,
              explanation:
                'Both sentences share the same content words, and the bag of words throws away the order that carries the negation. A bigram such as "not reduce" brings back that local order. Cosine only changes length normalisation. Dropping "not" as a stop word makes the problem worse.',
            },
            {
              question: 'Over a three-term vocabulary, $x = (3, 0, 1)$ and $y = (1, 1, 1)$. What is their Euclidean distance?',
              options: ['5', '3', '4', '2.236'],
              answer: 3,
              explanation:
                'The differences are $(2, -1, 0)$, so $d = \\sqrt{4 + 1 + 0} = \\sqrt{5} \\approx 2.236$. 5 forgets the square root. 3 adds the absolute differences, which is the Manhattan distance. 4 is the dot product, a similarity, not a distance.',
            },
            {
              question: 'Every document in a collection is concatenated with itself. Documents are count vectors and scored by their dot product with the query. What happens to the ranking for a query?',
              options: [
                'Long documents gain ground on short ones',
                'Every score doubles, so the ranking is unchanged',
                'Scores stay the same, because the dot product normalises for length',
                'The ranking reverses',
              ],
              answer: 1,
              explanation:
                'Each document vector becomes $2d$, so $q \\cdot 2d = 2(q \\cdot d)$: every score is multiplied by the same factor and the order is kept. The dot product does not normalise for length, so the scores themselves do change. Only cosine would leave them equal.',
            },
          ],
          relatedLessons: ['linear-algebra-for-data-science/vectors-and-matrices-as-data/cosine-similarity'],
        },
      ],
    },
    {
      slug: 'retrieval-models',
      title: 'Retrieval Models',
      description:
        'How a search engine decides which documents come first: Boolean selection versus ranking, the vector space model with TF-IDF, BM25 and its length normalisation, and query likelihood with smoothed language models.',
      lessons: [
        {
          slug: 'the-retrieval-problem-and-boolean-search',
          title: 'The retrieval problem and Boolean search',
          summary:
            'Retrieval can select a set or rank a list. Boolean queries select by merging postings lists, and the probability ranking principle explains why ranking usually serves people better.',
          estimatedMinutes: 120,
          objectives: [
            'State the ad hoc retrieval problem: query, collection, relevance',
            'Evaluate AND, OR and NOT queries by merging sorted postings lists',
            'Give the cost of a postings merge and the reason to process rare terms first',
            'State the probability ranking principle and its assumptions',
            'Explain why ranking beats selection for most users',
          ],
          concepts: [
            'Ad hoc retrieval',
            'Relevance',
            'Document selection versus document ranking',
            'Boolean query',
            'Postings list intersection (merge)',
            'Probability ranking principle',
            'Precision-recall trade-off of a set',
          ],
          explanation: `In **ad hoc retrieval** a user brings a query $q$ to a fixed collection $C$, and the system should return the documents that are **relevant**: useful to that user for that need. Relevance is judged by people, which is why evaluation (Module 3) needs human judgements.

There are two ways to answer. **Selection** returns a set: a function decides for each document whether it is in or out. **Ranking** returns an ordered list and leaves the user to decide where to stop.

Count the possible outputs for $N$ distinct documents. A selection keeps or drops each one, so there are $2^N$ possible sets. A ranking orders all of them, so there are $N!$ possible lists. For $N = 4$ that is 16 sets against 24 rankings, and $N!$ outgrows $2^N$ from $N = 4$ on. Ranking is the richer output, yet it is the easier problem: it only needs to say which document is more likely relevant than another, never whether one is relevant in absolute terms.

The classic selection model is **Boolean retrieval**. A query like \`solar AND battery AND NOT wind\` is evaluated on postings lists, the sorted lists of document IDs containing each term. In the course's small collection (D1 to D5, used again in the next lessons), solar is in [1, 2, 4], battery in [1, 2, 3, 5] and wind in [2, 3]. Intersecting two sorted lists walks both with two pointers, advancing the one with the smaller ID:

- solar AND battery = [1, 2]
- (solar AND battery) AND NOT wind = [1]
- battery AND NOT solar = [3, 5]

A merge costs $O(m + n)$ for lists of lengths $m$ and $n$. For a conjunction of many terms, process them from the shortest list up, since the intermediate result can never be longer than the shortest list so far.

Boolean search is precise and predictable, and it is still how lawyers, patent examiners and librarians search. But users must guess the right query: AND of many terms returns nothing, OR returns thousands, and the set is unordered. Even a perfect classifier of relevance would struggle, because relevance is a matter of degree.

The **probability ranking principle** (Robertson, 1977) says that if a system ranks documents by decreasing probability of relevance, and that probability is estimated as well as possible from the data, then the ranking is optimal for any user who reads from the top. It assumes that relevance of one document does not depend on others (no redundancy) and that the user reads in order. Every model in this module is a way to produce a score that orders documents as that probability would.

Read IIR Chapter 1, which builds the Boolean model and the merge algorithm in full, then watch the Coursera lecture on text retrieval problems.`,
          resources: [
            IIR('Chapter 1, Boolean retrieval', 'Sections 1.1 to 1.3: the inverted index, the intersection algorithm and query optimisation by list length.', true),
            TRS('Week 1: "Text Retrieval Problem" and "Overview of Text Retrieval Methods".'),
            IIR('Chapter 11, Probabilistic information retrieval', 'Section 11.2 states the probability ranking principle and its assumptions.'),
          ],
          exercises: [
            {
              slug: 'implement-intersect',
              title: 'Implement postings intersection',
              prompt: `Write \`intersect(p1, p2)\`, \`union(p1, p2)\` and \`and_not(p1, p2)\` for sorted Python lists using two pointers, never \`set\`.`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Test: \`intersect([1, 2, 4, 11, 31, 45, 173, 174], [2, 31, 54, 101])\` is \`[2, 31]\`; \`and_not([1, 2, 3, 5], [1, 2, 4])\` is \`[3, 5]\`.`,
                  answer: `\`\`\`python
def intersect(p1, p2):
    i = j = 0; out = []
    while i < len(p1) and j < len(p2):
        if p1[i] == p2[j]: out.append(p1[i]); i += 1; j += 1
        elif p1[i] < p2[j]: i += 1
        else: j += 1
    return out
\`\`\`
\`union\` is the same walk but appends the smaller ID each step (once if equal) and copies the leftover tail. \`and_not\` appends \`p1[i]\` when it is smaller than \`p2[j]\` or \`p2\` is exhausted, skips it when equal, and advances \`j\` when \`p2[j]\` is smaller.`,
                },
                {
                  prompt: `Write \`and_query(terms, index)\` that processes terms from the shortest list up and stops early when the result is empty.`,
                  answer: `\`\`\`python
def and_query(terms, index):
    lists = sorted((index.get(t, []) for t in terms), key=len)
    result = lists[0]
    for p in lists[1:]:
        if not result: break
        result = intersect(result, p)
    return result
\`\`\`
Intermediate results can only shrink, so starting from the shortest list keeps every later merge short.`,
                },
                {
                  prompt: `Count comparisons for the two orders on lists of lengths 10, 1,000 and 100,000 that you generate, and report the ratio.`,
                  answer: `Count one comparison per loop iteration in \`intersect\`. With random IDs drawn from a million documents, shortest first costs under 1,000 comparisons: the first merge (10 with 1,000) ends when the short list runs out and is usually already empty. Longest first costs about 101,000, because the merge of 100,000 with 1,000 walks most of the long list. The ratio is about 100 to 120; the exact value depends on your random lists.`,
                },
              ],
            },
            {
              slug: 'boolean-cranfield',
              title: 'Boolean queries on Cranfield',
              prompt: `Build a dictionary from term to sorted document IDs for Cranfield (stemmed, stop words removed).`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `For Cranfield query 1, form the AND of all its terms and the OR of all its terms. Report the size of each result and how many of the 28 documents judged relevant (relevance code 1 to 4) each contains.`,
                  answer: `Query 1 analyses to 10 terms: similar, law, obey, construct, aeroelast, model, heat, high, speed, aircraft. The AND is **empty** (no document contains all ten, and "obey" is in only 5 documents). The OR returns 821 of the 1,400 documents and contains 25 of the 28 relevant ones. One query gives you nothing; the other gives you most of the collection, unranked.`,
                },
                {
                  prompt: `Find, by trial, a Boolean query of your own that returns between 10 and 50 documents with as many relevant ones as you can.`,
                  answer: `Any query in range counts; the point is the effort it takes. For example, \`(aeroelast OR flutter) AND (heat OR thermal)\` returns 12 documents with 5 relevant, and \`model AND (aeroelast OR flutter)\` returns 22 with 6 relevant. Getting much past a quarter of the relevant documents in a set this small is hard, because the relevant abstracts use varied vocabulary.`,
                },
                {
                  prompt: `Write what this tells you about asking users to write Boolean queries.`,
                  answer: `A good answer makes these points: the result size swings from nothing to hundreds with one operator, so users must iterate; finding a usable query needs knowledge of the collection's vocabulary (synonyms such as flutter for aeroelastic behaviour) that ordinary users lack; and even a good set is unranked, so the user still has to read all of it. Experts (patent searchers, librarians) accept this for control; everyone else is better served by ranking.`,
                },
              ],
            },
            {
              slug: 'prp-assumptions',
              title: 'When the ranking principle fails',
              prompt: `Give two concrete search situations where ranking strictly by probability of relevance is not the best ranking for the user. For each, describe a better ranking and name the assumption of the probability ranking principle that is broken. About 150 words.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `A situation where documents are redundant (near duplicates).`,
                  answer: `For example, a news query where the top five results are the same wire story reprinted by five sites. Each has a high probability of relevance, but once the user has read one, the other four add nothing. A better ranking keeps the best copy and fills the next slots with documents that add new information (diversification, such as maximal marginal relevance). The broken assumption is that each document's relevance is **independent of the documents ranked above it**.`,
                },
                {
                  prompt: `A situation where the query is ambiguous (for example "jaguar").`,
                  answer: `If most searchers mean the car, every top result may be about the car, and the user who wants the animal finds nothing on the first page. A better ranking covers the main senses near the top, in proportion to how likely each is, so every kind of user has something early. The broken assumption is again independence, together with the idea that there is one well-defined need: the probability of relevance is an average over users, and the value of a second car page depends on whether the first one already satisfied a car user.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why should a conjunctive query process its shortest postings list first?',
              answerOutline: 'The intersection can never be longer than the shortest list, so starting with it keeps intermediate results small and reduces the work of every later merge.',
            },
            {
              question: 'State the probability ranking principle and one assumption behind it.',
              answerOutline: 'Ranking by decreasing estimated probability of relevance is optimal. Assumptions: relevance of each document is independent of others, users read top down, probabilities are estimated as accurately as possible.',
            },
            {
              question: 'Give two drawbacks of Boolean selection for an everyday user.',
              answerOutline: 'Hard to choose a query that is neither too strict (empty) nor too loose (too many); the result is unordered; relevance is graded but the model is binary.',
            },
          ],
          quiz: [
            {
              question: 'Postings lists are $A = [2, 5, 8, 13, 21]$ and $B = [3, 5, 13, 34]$. What is $A$ AND NOT $B$?',
              options: ['[5, 13]', '[2, 8, 21]', '[3, 34]', '[2, 3, 8, 21, 34]'],
              answer: 1,
              explanation:
                'AND NOT keeps the documents in $A$ that are not in $B$: remove 5 and 13 from $A$ to get [2, 8, 21]. [5, 13] is the intersection. [3, 34] is $B$ AND NOT $A$. The last option is the symmetric difference.',
            },
            {
              question: 'A query has three terms with postings lengths 50,000, 300 and 9,000. In which order should a conjunctive query intersect them?',
              options: [
                'Any order, because intersection is commutative and costs the same',
                '50,000, then 9,000, then 300',
                'In the order the user typed them',
                '300, then 9,000, then 50,000',
              ],
              answer: 3,
              explanation:
                'The result is the same in any order, but the cost is not. Start with the shortest list: the running result has at most 300 entries, and every later merge (or lookup with skips) is cheap. Starting with the longest list makes the first merge cost about 59,000 steps.',
            },
            {
              question: 'Which statement best captures the difference between selection and ranking?',
              options: [
                'Selection decides relevance for each document absolutely; ranking only needs to order documents relative to each other and lets the user choose where to stop',
                'Selection uses term weights and ranking does not',
                'Ranking returns fewer documents than selection',
                'Ranking needs human relevance judgements and selection does not',
              ],
              answer: 0,
              explanation:
                'A ranking function only has to put more relevant documents above less relevant ones, which is easier than an absolute in-or-out decision, and the user picks the cutoff. Term weights are not specific to either, and neither needs judgements at query time.',
            },
            {
              question: 'A collection has 5 distinct documents. How many different outputs are possible for a system that ranks all of them, and for one that selects a subset?',
              options: [
                '120 rankings and 32 selections',
                '32 rankings and 120 selections',
                '25 rankings and 10 selections',
                '120 rankings and 5 selections',
              ],
              answer: 0,
              explanation:
                'A ranking is an ordering of all 5 documents, $5! = 120$. A selection decides in or out for each document independently, $2^5 = 32$ subsets (including the empty set and the whole collection). The second option swaps the two formulas, and 5 selections counts only single documents.',
            },
          ],
          relatedLessons: ['data-structures-algorithms/sorting-and-searching/mergesort-and-quicksort'],
        },
        {
          slug: 'vector-space-model-and-tf-idf',
          title: 'The vector space model and TF-IDF',
          summary:
            'Represent the query and each document as vectors and score by their dot product. Term frequency rewards repeated query terms, inverse document frequency rewards rare ones, and a sublinear TF stops a document from winning by repetition.',
          estimatedMinutes: 140,
          objectives: [
            'Score documents with the bit-vector, term-frequency and TF-IDF versions of the vector space model',
            'Compute IDF values by hand and explain why rare terms should count more',
            'Explain why raw term frequency lets keyword stuffing win, and how a sublinear TF fixes it',
            'Compute a full TF-IDF ranking for a tiny collection',
            'State what the vector space model does not specify',
          ],
          concepts: [
            'Vector space model',
            'Dot product scoring',
            'Term frequency c(w, d)',
            'Document frequency df(w)',
            'Inverse document frequency',
            'Sublinear TF: 1 + ln c',
            'Keyword stuffing',
            'Heuristic retrieval model',
          ],
          explanation: `The **vector space model** puts the query and each document in a space with one dimension per term and scores a document by how well the two vectors match. The model is a framework. You still have to choose the dimensions, the weights and the similarity, and those choices are what make it work.

**Bit vectors.** With 0/1 entries, the dot product counts how many distinct query terms a document contains. That ignores how often a term appears and treats "the" like "battery".

**Term frequency.** Use the count $c(w, d)$, so a document that mentions a query term five times scores higher than one that mentions it once.

**Inverse document frequency.** A match on a rare term is stronger evidence than a match on a common one. With $N$ documents and a term in $df(w)$ of them, weight it by

$$\\text{IDF}(w) = \\ln \\frac{N + 1}{df(w)}.$$

Then score $(q, d) = \\sum_{w \\in q} c(w, q)\\, \\text{TF}(c(w, d))\\, \\text{IDF}(w)$.

**Worked example.** The course collection has five documents:

- D1: solar panels charge the home battery
- D2: battery storage for solar power and wind power
- D3: wind farms store power in a battery
- D4: solar solar solar eclipse photos
- D5: home battery prices fall as storage costs fall

The query is "solar battery storage". With $N = 5$: solar is in 3 documents, so IDF $= \\ln(6/3) = 0.693$; battery in 4, $\\ln(6/4) = 0.405$; storage in 2, $\\ln(6/2) = 1.099$. D2 contains each once, so it scores $0.693 + 0.405 + 1.099 = 2.197$. With raw TF, D4 scores $3 \\times 0.693 = 2.079$ and comes **second**, ahead of D5 ($0.405 + 1.099 = 1.504$), although it is about an eclipse. Repetition alone lifted it.

The fix is a **sublinear TF** such as $1 + \\ln c$: the first occurrence matters most and each extra one adds less. D4 drops to $(1 + \\ln 3) \\times 0.693 = 1.455$, below D5. Switch the TF transform in the widget and watch D4 fall.

\`\`\`interactive
text-ranking
{"model": "tfidf", "models": ["tfidf"], "tf": "raw", "title": "TF-IDF on the course collection", "caption": "Start with raw TF: D4 is second because it repeats 'solar' three times. Switch to 1 + ln c and D4 drops below D5. Then type 'wind power' as the query and explain why D2 and D3 lead."}
\`\`\`

Two weaknesses remain. Long documents contain more words and so collect more matches by chance, and nothing here corrects for length. And the model says nothing about why these weights are right: it is a set of good **heuristics**. The next lesson adds length normalisation and arrives at BM25.

Read IIR Sections 6.2 to 6.4 and watch the Coursera lectures on the vector space model.`,
          resources: [
            IIR('Chapter 6, Scoring, term weighting and the vector space model', 'Sections 6.2 to 6.4: term frequency, IDF, TF-IDF and its variants (Table 6.15 lists the SMART notation).', true),
            TRS('Weeks 1 and 2: "Vector Space Model" and "Improved Instantiation" lectures.'),
            { title: 'TfidfVectorizer (scikit-learn)', url: 'https://scikit-learn.org/stable/modules/generated/sklearn.feature_extraction.text.TfidfVectorizer.html', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'Its smooth_idf and sublinear_tf options are the variants in this lesson; note that its IDF adds 1.' },
          ],
          exercises: [
            {
              slug: 'tfidf-by-hand',
              title: 'TF-IDF ranking by hand',
              prompt: `Using the five-document collection in the lesson, score every document for the query "wind power" with IDF $= \\ln((N + 1)/df)$. Check your numbers in the widget.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute every document's score with raw TF.`,
                  answer: `wind and power each have $df = 2$, so IDF $= \\ln(6/2) = \\ln 3 = 1.099$. D2 has wind once and power twice: $1.099 + 2 \\times 1.099 = 3.296$. D3 has each once: $2.197$. D1, D4 and D5 contain neither word and score 0.`,
                },
                {
                  prompt: `Compute every document's score with TF $= 1 + \\ln c$.`,
                  answer: `D2: $1.099 + (1 + \\ln 2) \\times 1.099 = 1.099 + 1.860 = 2.959$. D3 is unchanged at $2.197$, because $1 + \\ln 1 = 1$. The others stay at 0.`,
                },
                {
                  prompt: `Explain why D2 leads D3 under both TF functions, and how much of its lead survives the sublinear TF.`,
                  answer: `Both documents contain both query words, so the only difference is D2's second "power". With raw TF that second occurrence is worth a full IDF, a lead of $1.099$. With $1 + \\ln c$ it is worth only $\\ln 2 \\times 1.099 = 0.762$, so D2 still wins, by 0.762. The sublinear TF shrinks the reward for repetition without removing it.`,
                },
              ],
            },
            {
              slug: 'tfidf-engine',
              title: 'A TF-IDF engine in 40 lines',
              prompt: `Write a class with \`index(docs)\` and \`search(query, k)\` that scores with $\\sum c(w,q)\\,(1 + \\ln c(w,d))\\,\\ln((N+1)/df)$, visiting only the documents in the postings of query terms. Keep the code: MP 1 extends it.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Run it on Cranfield (stemmed, stop words removed) and print the top 5 document IDs for query 1.`,
                  answer: `Keep \`postings[w] = [(doc, tf), ...]\` and a dictionary of accumulators filled only from the postings of the query's terms. You should get 51, 486, 329, 12, 184, with 51 scoring about 31.2. Of these, 51, 12 and 184 are judged relevant.`,
                },
                {
                  prompt: `Compute the fraction of the top 10 that are judged relevant, averaged over all 225 queries (P@10), and compare raw TF with sublinear TF.`,
                  answer: `Treat codes 1 to 4 as relevant. Sublinear TF gives P@10 $\\approx 0.211$ and raw TF about $0.174$. Raw TF lets a document that repeats one query term many times outrank documents that match several terms; for query 1 it moves document 874 to second place. (MAP moves the same way: about 0.277 against 0.219.)`,
                },
              ],
            },
            {
              slug: 'idf-variants',
              title: 'Compare IDF variants',
              prompt: `Plot, for $N = 1{,}000$ and $df$ from 1 to 1,000, three IDF formulas: $\\ln(N/df)$, $\\ln((N+1)/df)$ and the BM25 form $\\ln(1 + (N - df + 0.5)/(df + 0.5))$.`,
              kind: 'derivation',
              difficulty: 2,
              parts: [
                {
                  prompt: `Say which can become zero or negative and for which $df$, and what that does to a term that appears in every document.`,
                  answer: `None of the three goes negative. $\\ln(N/df)$ reaches exactly 0 at $df = N$, so a term in every document contributes nothing, however often it occurs. $\\ln((N+1)/df)$ stays positive, falling to $\\ln(1001/1000) = 0.001$. The BM25 form also stays positive, falling to $\\ln(1 + 0.5/1000.5) = 0.0005$; it is the older Robertson-Sparck Jones form without the "1 +", $\\ln((N - df + 0.5)/(df + 0.5))$, that is 0 at $df = 500$ and negative above it, so a very common term would lower a document's score. At $df = 1$ the three give 6.908, 6.909 and 6.503.`,
                },
                {
                  prompt: `Explain in two sentences why the exact formula matters less than its shape.`,
                  answer: `All three fall steeply for rare terms and flatten towards 0 for common ones, and they differ mainly by small additive amounts that rarely change the order of documents. What matters for ranking is that a match on a rare term counts for much more than a match on a common one, and every variant has that shape.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does IDF reward rare terms, in terms of evidence about relevance?',
              answerOutline: 'A term in few documents separates the collection sharply; matching it says much more about a document than matching a term that nearly every document contains.',
            },
            {
              question: 'What problem does a sublinear TF transform solve?',
              answerOutline: 'With raw counts, a document can dominate one query term by repeating it (keyword stuffing) and outscore documents that match more distinct terms. 1 + ln c makes extra occurrences add less and less.',
            },
            {
              question: 'What does the vector space model leave unspecified?',
              answerOutline: 'The choice of dimensions, the term weights, length normalisation and the similarity function. It is a framework of heuristics, not a probabilistic derivation.',
            },
          ],
          quiz: [
            {
              question: 'A collection has $N = 99$ documents. A term occurs in 9 of them. Using $\\text{IDF} = \\ln((N + 1)/df)$, what is its IDF?',
              options: ['2.408', '2.398', '1.046', '11.11'],
              answer: 0,
              explanation:
                '$\\ln((99 + 1)/9) = \\ln 11.11 = 2.408$. 2.398 is $\\ln(99/9) = \\ln 11$, which drops the $+1$. 1.046 uses a base-10 logarithm, and 11.11 forgets the logarithm altogether.',
            },
            {
              question: 'With TF $= 1 + \\ln c$, a query term has IDF 2.0. Document A contains it once and document B contains it four times. What are their contributions?',
              options: ['A: 2.0, B: 8.0', 'A: 0, B: 2.77', 'A: 2.0, B: 4.77', 'A: 2.0, B: 2.77'],
              answer: 2,
              explanation:
                'A: $(1 + \\ln 1) \\times 2 = 2.0$. B: $(1 + \\ln 4) \\times 2 = (1 + 1.386) \\times 2 = 4.77$. Raw TF would give 8.0, four times A. Forgetting the 1 gives 0 for a single occurrence, which would ignore it entirely.',
            },
            {
              question: 'Which change to scoring would most directly stop a short page that repeats "cheap flights" fifty times from outranking a travel guide that mentions it twice?',
              options: [
                'Use a larger IDF for "cheap"',
                'Replace raw term frequency with a sublinear or saturating TF',
                'Remove "cheap" as a stop word',
                'Use bit vectors for the documents but counts for the query',
              ],
              answer: 1,
              explanation:
                'The spam page wins on sheer repetition, which raw TF rewards linearly. A sublinear or saturating TF makes the 50th occurrence worth almost nothing. Bit vectors would also remove the advantage, but they throw away useful frequency information for every document, and changing the IDF does not touch repetition at all.',
            },
          ],
        },
        {
          slug: 'bm25-and-length-normalisation',
          title: 'BM25 and document length normalisation',
          summary:
            'BM25 combines IDF with a term frequency that saturates (controlled by k1) and is normalised by document length (controlled by b). It is the default ranking function of modern search libraries and still a hard baseline to beat.',
          estimatedMinutes: 150,
          objectives: [
            'Write the BM25 formula and explain the role of each part',
            'Explain TF saturation and how k1 sets it',
            'Explain pivoted length normalisation and how b sets it',
            'Compute a BM25 score by hand',
            'Predict how changing k1 and b changes a ranking',
          ],
          concepts: [
            'BM25 (Okapi)',
            'TF saturation and k1',
            'Pivoted length normalisation and b',
            'Average document length',
            'BM25 IDF',
            'Verbosity versus scope of long documents',
            'Parameter tuning on a test collection',
          ],
          explanation: `Two problems were left over from TF-IDF: repetition and length. **BM25**, from the Okapi system of Robertson and colleagues in the 1990s, solves both with one formula:

$$\\text{BM25}(q, d) = \\sum_{w \\in q} c(w,q)\\; \\text{IDF}(w)\\; \\frac{c(w, d)\\,(k_1 + 1)}{c(w, d) + k_1 \\left(1 - b + b\\, \\frac{|d|}{\\overline{|d|}}\\right)},$$

with $\\text{IDF}(w) = \\ln\\big(1 + \\frac{N - df + 0.5}{df + 0.5}\\big)$, document length $|d|$ and average length $\\overline{|d|}$.

**Saturation, set by $k_1$.** For a document of average length, the TF part is $c(k_1 + 1)/(c + k_1)$. It is 1 at $c = 1$ and rises towards $k_1 + 1$ but never reaches it. With $k_1 = 1.2$, the values for $c = 1, 2, 3, 10$ are 1, 1.38, 1.57 and 1.96. With $k_1 = 0$ the part is 1 for any $c > 0$, so only presence counts (a bit vector). A large $k_1$ approaches raw TF.

**Length normalisation, set by $b$.** A long document matches more terms by chance, either because it is **verbose** (says the same thing in more words) or because it has more **scope** (covers more topics). The factor $1 - b + b\\,|d|/\\overline{|d|}$ is a **pivot**: it equals 1 for an average-length document, is above 1 for longer ones (penalising them) and below 1 for shorter ones. $b = 0$ turns normalisation off and $b = 1$ normalises fully. Typical values are $k_1 \\in [1.2, 2]$ and $b = 0.75$.

**Worked example.** In the course collection, $\\overline{|d|} = 28/5 = 5.6$ (after stop words). For D4, "solar" has $c = 3$, $|d| = 5$, $df = 3$. IDF $= \\ln(1 + 2.5/3.5) = 0.539$. The normaliser is $1.2\\,(0.25 + 0.75 \\times 5/5.6) = 1.104$, so the TF part is $3 \\times 2.2 / (3 + 1.104) = 1.608$ and the score is $0.867$. Under TF-IDF with raw TF, D4 was second. Under BM25 it is third, behind D2 (1.654) and D5 (1.055), and only just ahead of D1 (0.865).

\`\`\`interactive
text-ranking
{"model": "bm25", "models": ["bm25"], "title": "BM25 on the course collection", "caption": "Set k1 to 0: every match counts once, and D4 falls below D1. Raise k1 to 3 and D4's repeated 'solar' counts for more. Then move b from 0 to 1 with k1 = 1.2: the long document D5 loses ground, and D1 and D4 swap places near b = 0.8."}
\`\`\`

On Cranfield, BM25 with $k_1 = 1.2$, $b = 0.75$ reaches a mean average precision of 0.305 in the reference run for MP 1. Turning length normalisation off ($b = 0$) drops it to 0.273, and making TF binary ($k_1 \\to 0$) drops it to 0.251. Tuned BM25 is the baseline that every new method in this field must beat, and it often wins outside the domain a neural model was trained on (Module 8).

Read Robertson and Zaragoza's review, Sections 3.1 to 3.4, for where the formula comes from.`,
          resources: [
            { title: 'The Probabilistic Relevance Framework: BM25 and Beyond', url: 'https://www.staff.city.ac.uk/~sbrp622/papers/foundations_bm25_review.pdf', type: 'article', cost: 'free', provider: 'Stephen Robertson and Hugo Zaragoza (Foundations and Trends in IR, 2009)', note: 'Read Sections 3.1 to 3.4: the eliteness model, saturation and length normalisation.', primary: true },
            IIR('Chapter 11, Probabilistic information retrieval', 'Section 11.4.3 presents Okapi BM25 and its parameters.'),
            TRS('Week 2: "TF Transformation" and "Document Length Normalization" lectures.'),
          ],
          exercises: [
            {
              slug: 'bm25-by-hand',
              title: 'BM25 by hand',
              prompt: `For the course collection and the query "solar battery storage", compute the BM25 score of D2 with $k_1 = 1.2$. D2 has length 6 after stop words and contains each query term once; the IDFs are 0.539 (solar), 0.288 (battery) and 0.875 (storage). Check both answers in the widget.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute it with $b = 0.75$ (expected: 1.654).`,
                  answer: `$K = 1.2\\,(0.25 + 0.75 \\times 6/5.6) = 1.264$, so each term's TF part is $1 \\times 2.2/(1 + 1.264) = 0.972$. The score is $0.972 \\times (0.539 + 0.288 + 0.875) = 0.972 \\times 1.702 = 1.654$.`,
                },
                {
                  prompt: `Compute it with $b = 0$ and explain the direction of the change.`,
                  answer: `With $b = 0$, $K = k_1 = 1.2$ and the TF part is $2.2/2.2 = 1$, so the score is $1.702$. It rises, because D2 (6 terms) is longer than the average (5.6), and $b = 0.75$ was penalising it for that. With $b = 0$ length is ignored.`,
                },
              ],
            },
            {
              slug: 'saturation-curves',
              title: 'Plot saturation and normalisation',
              prompt: `Plot the BM25 TF part $c(k_1 + 1)/(c + K)$ in two figures.`,
              kind: 'simulation',
              difficulty: 1,
              parts: [
                {
                  prompt: `On one figure plot it for $c = 0$ to 20 with $K = k_1$ (average length) for $k_1 = 0.5, 1.2, 2, 5$.`,
                  answer: `Every curve starts at 0, passes through exactly 1 at $c = 1$ (because $(k_1 + 1)/(1 + k_1) = 1$), and rises towards the asymptote $k_1 + 1$. At $c = 20$ the values are 1.46, 2.08, 2.73 and 4.80. A small $k_1$ saturates almost at once; $k_1 = 5$ is still climbing.`,
                },
                {
                  prompt: `On a second figure fix $c = 2$, $k_1 = 1.2$ and plot it against $|d| / \\overline{|d|}$ from 0.2 to 5 for $b = 0, 0.5, 0.75, 1$.`,
                  answer: `All four curves cross at $|d| = \\overline{|d|}$ with value $4.4/3.2 = 1.375$. $b = 0$ is flat at 1.375. The others fall with length, more steeply as $b$ grows: at ratio 0.2 they give 1.62, 1.77 and 1.96, and at ratio 5 they give 0.79, 0.65 and 0.55.`,
                },
                {
                  prompt: `Write two sentences each describing what $k_1$ and $b$ control, using the figures.`,
                  answer: `$k_1$ controls saturation: how much the second, fifth and tenth occurrence of a term add, with a ceiling of $k_1 + 1$ times the first occurrence's weight; small $k_1$ makes BM25 almost a count of matched terms. $b$ controls length normalisation: how much a long document is penalised for having more chances to repeat a term, from none at $b = 0$ to full scaling by relative length at $b = 1$.`,
                },
              ],
            },
            {
              slug: 'tune-bm25-cranfield',
              title: 'Tune k1 and b on Cranfield',
              prompt: `Using your engine from the TF-IDF lesson, implement BM25 and compute P@10 on all 225 Cranfield queries over a grid $k_1 \\in \\{0.5, 0.9, 1.2, 1.6, 2.0\\}$, $b \\in \\{0, 0.25, 0.5, 0.75, 1\\}$.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Draw the grid as a heat map.`,
                  answer: `With IDF $\\ln(1 + (N - df + 0.5)/(df + 0.5))$ and the stemmed, stop-word-free index, P@10 runs from about 0.200 ($k_1 = 0.5$, $b = 0$) to 0.239 ($k_1 = 2.0$, $b = 0.75$). The default $k_1 = 1.2$, $b = 0.75$ gives 0.232. The map rises towards large $b$ and large $k_1$, with a flat ridge for $b$ between 0.75 and 1; $b = 0$ is the worst column for every $k_1$.`,
                },
                {
                  prompt: `Split the queries into two halves by ID, tune on one half and report the score on the other.`,
                  answer: `With IDs 1 to 112 and 113 to 225: tuning on the first half picks $k_1 = 1.6$, $b = 1$ (P@10 0.228 there, against 0.219 at the default), and on the second half that setting scores 0.249 against 0.246 at the default. Tuning on the second half picks $k_1 = 2.0$, $b = 0.75$ (0.256 against 0.246), and on the first half it scores 0.222 against 0.219. So the gain over the default is about 0.009 on the tuning half but only about 0.003 on the held-out half.`,
                },
                {
                  prompt: `Explain why the score on the tuning half is optimistic.`,
                  answer: `You picked the best of 25 settings on those very queries, so the winner's score includes the random luck that made it the winner, and that luck does not repeat on new queries. The held-out half gives an honest estimate. With differences this small, the "best" setting is barely distinguishable from the default.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What value does the BM25 TF part approach as c grows, and why is a bound useful?',
              answerOutline: 'It approaches k1 + 1 (for an average-length document). The bound stops repetition of one term from dominating and rewards matching more distinct query terms.',
            },
            {
              question: 'What do b = 0 and b = 1 mean?',
              answerOutline: 'b = 0: no length normalisation. b = 1: full normalisation, the TF is effectively divided by relative length. In between, a pivot around the average length.',
            },
            {
              question: 'Why might a long document deserve some penalty but not a full one?',
              answerOutline: 'Length can come from verbosity (same content, more words, should be penalised) or from scope (more content, legitimately matching more). A partial normalisation balances the two.',
            },
          ],
          quiz: [
            {
              question: 'With $k_1 = 2$ and a document of exactly average length, what is the BM25 TF part $c(k_1 + 1)/(c + k_1)$ for $c = 2$?',
              options: ['1.0', '6.0', '1.5', '3.0'],
              answer: 2,
              explanation:
                'At average length the normaliser is $k_1$ whatever $b$ is: $2 \\times 3 / (2 + 2) = 1.5$. 3.0 is the upper limit $k_1 + 1$, approached only as $c \\to \\infty$. 6.0 is the numerator alone.',
            },
            {
              question: 'Two documents each contain a query term twice. One has length 200 and the other 50; the average length is 100. With $b = 0.75$, how does BM25 treat them?',
              options: [
                'The same, because both contain the term twice',
                'The longer document scores higher because it has more words',
                'It depends only on $k_1$',
                'The shorter document scores higher, because its normaliser is below 1 and the longer one\'s is above 1',
              ],
              answer: 3,
              explanation:
                'The normaliser $1 - b + b|d|/\\overline{|d|}$ is $0.25 + 0.75 \\times 0.5 = 0.625$ for the short document and $0.25 + 0.75 \\times 2 = 1.75$ for the long one. A larger normaliser in the denominator lowers the TF part, so the same two occurrences count for more in the shorter document.',
            },
            {
              question: 'Setting $k_1 = 0$ in BM25 has what effect?',
              options: [
                'Each query term counts once if present, scaled by IDF, whatever its frequency and the document length',
                'Length normalisation is switched off but TF still counts',
                'All scores become zero',
                'The model becomes TF-IDF with raw counts',
              ],
              answer: 0,
              explanation:
                'With $k_1 = 0$ the TF part is $c \\cdot 1 / c = 1$ for any $c > 0$, so frequency and length both drop out and only presence weighted by IDF remains. Switching off normalisation alone is $b = 0$. Raw TF corresponds to a very large $k_1$.',
            },
            {
              question: 'On a news collection where long articles cover many separate stories, you find the best $b$ is 0.3. What does that suggest?',
              options: [
                'Long documents are mostly verbose, so they should be penalised strongly',
                'Length mostly reflects scope, so long documents deserve only a mild penalty',
                'The IDF formula is wrong for this collection',
                'The value of $k_1$ must also be 0.3',
              ],
              answer: 1,
              explanation:
                'A low $b$ means the best ranking penalises length only a little. That fits documents that are long because they contain more content (scope), which really does match more queries. Strong verbosity would push the best $b$ towards 1. $k_1$ and $b$ are tuned separately.',
            },
          ],
        },
        {
          slug: 'query-likelihood-and-language-models',
          title: 'Query likelihood and language models',
          summary:
            'A probabilistic route to ranking: give each document a language model and rank documents by how likely that model makes the query. Maximum likelihood estimates assign zero to unseen words, which is the problem smoothing solves.',
          estimatedMinutes: 130,
          objectives: [
            'Define a unigram language model and estimate it by maximum likelihood',
            'Compute the query likelihood $p(q \\mid d)$ of a short query',
            'Explain why scores are computed as sums of logarithms',
            'Explain the zero-probability problem and why it is fatal for ranking',
            'Relate query likelihood to the probability ranking principle',
          ],
          concepts: [
            'Statistical language model',
            'Unigram model',
            'Maximum likelihood estimate c(w,d)/|d|',
            'Query likelihood p(q | d)',
            'Log-likelihood scoring',
            'Zero-probability problem',
            'Collection language model p(w | C)',
          ],
          explanation: `A **statistical language model** is a probability distribution over word sequences. The simplest is the **unigram model**, which treats each word as drawn independently from a distribution $p(w)$ over the vocabulary. The probability of a sequence is the product of its words' probabilities.

The word probabilities must sum to 1 over the vocabulary. With $p(\\text{climate}) = 0.1$, $p(\\text{global}) = 0.2$, $p(\\text{warming}) = 0.4$ and $p(\\text{change}) = 0.3$, $P(\\text{"global warming"}) = 0.2 \\times 0.4 = 0.08$. Because multiplication does not care about order, $P(\\text{"warming global"})$ is also 0.08: a unigram model cannot tell a phrase from its reversal.

The **query likelihood** approach (Ponte and Croft, 1998) gives every document $d$ its own unigram model $\\theta_d$ and imagines that a user who wanted $d$ wrote the query by sampling words from it. Documents are ranked by

$$p(q \\mid d) = \\prod_{i=1}^{m} p(q_i \\mid \\theta_d), \\qquad \\log p(q \\mid d) = \\sum_{w \\in q} c(w, q) \\log p(w \\mid \\theta_d).$$

The log turns a product of tiny numbers into a sum that does not underflow and does not change the order. Through Bayes' rule, $p(d \\mid q) \\propto p(q \\mid d)\\,p(d)$, so with a uniform prior this is ranking by the probability that $d$ is the document the user had in mind, in the spirit of the probability ranking principle.

The obvious estimate of $\\theta_d$ is **maximum likelihood**: $p(w \\mid d) = c(w, d)/|d|$.

**Worked example.** The query "solar battery storage" against the course collection. D2 has 6 terms and contains each query word once, so $p(q \\mid D2) = (1/6)^3 = 0.00463$, or $\\log p = -5.375$. D5 has 7 terms, with battery and storage once each, but no "solar". So $p(\\text{solar} \\mid D5) = 0$, and the whole product is 0. The same happens to D1 (no "storage"), D3 and D4. Only D2 gets a nonzero score, and the other four tie at $\\log 0 = -\\infty$.

This is the **zero-probability problem**. One missing query word sends a document to the bottom, however well it matches the rest. That is too strict, especially for long queries, and it fails to tell partly matching documents apart. Maximum likelihood also overfits: a 6-word document has not shown us that every other word in English has probability zero.

The fix is to **smooth** the estimate, moving a little probability mass to unseen words in proportion to their frequency in the whole collection, the **collection model** $p(w \\mid C) = \\text{cf}(w)/|C|$. In the course collection $|C| = 28$, so $p(\\text{solar} \\mid C) = 5/28 = 0.179$, $p(\\text{battery} \\mid C) = 0.143$ and $p(\\text{storage} \\mid C) = 0.071$. The next lesson shows the two standard smoothing methods, and the surprise that smoothing reproduces TF-IDF weighting and length normalisation.

Read IIR Sections 12.1 and 12.2, then watch the Coursera lectures on statistical language models and query likelihood.`,
          resources: [
            IIR('Chapter 12, Language models for information retrieval', 'Sections 12.1 and 12.2: language models and the query likelihood model.', true),
            TRS('Week 4: "Probabilistic Retrieval Model: Basic Idea" and "Statistical Language Model".'),
            SLP('Chapter 3 (n-gram language models) gives the probability background, including maximum likelihood and why unseen events need smoothing.'),
          ],
          relatedLessons: ['probability-statistics/estimation-and-confidence/maximum-likelihood-estimation'],
          exercises: [
            {
              slug: 'ql-by-hand',
              title: 'Query likelihood by hand',
              prompt: `For the query "battery storage" and the course collection, compute $\\log p(q \\mid d)$ with maximum likelihood estimates for every document.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the five scores. Expected: D2 $= 2\\ln(1/6) = -3.584$ and D5 $= \\ln(1/7) + \\ln(1/7) = -3.892$; the other three have $-\\infty$.`,
                  answer: `D2 has 6 terms with battery and storage once each: $2\\ln(1/6) = -3.584$. D5 has 7 terms with each once: $2\\ln(1/7) = -3.892$. D1 and D3 lack "storage" and D4 lacks both words, so a factor of 0 makes their log-likelihood $-\\infty$.`,
                },
                {
                  prompt: `Explain why D2 beats D5 although both contain both words once.`,
                  answer: `Maximum likelihood gives each word its share of the document: one occurrence in 6 terms is $1/6$, in 7 terms only $1/7$. D2 is shorter, so its matches make up a larger part of it. This is a built-in length normalisation.`,
                },
                {
                  prompt: `Add the word "wind" to the query and say which documents survive.`,
                  answer: `Only D2, which contains wind once: $3\\ln(1/6) = -5.375$. D5 has no "wind" and drops to $-\\infty$; D3 has wind but not storage. Every added word is another chance for a zero.`,
                },
              ],
            },
            {
              slug: 'mle-unigram',
              title: 'Estimate and sample unigram models',
              prompt: `Estimate a unigram model by maximum likelihood from the Cranfield abstracts (stop words kept) and from Pride and Prejudice.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Print the 15 most probable words of each.`,
                  answer: `Cranfield: the (0.086), of (0.056), and, a, in, to, is, for, are, with, on, **flow** (0.008), at, by, that. Pride and Prejudice: the (0.036), to (0.034), of, and, her, i, a, in, was, she, that, it, not, you, he. Both heads are function words, but Cranfield already has a content word, flow, in its top 12, and the novel's has pronouns.`,
                },
                {
                  prompt: `Sample 30 words from each model with \`numpy.random.default_rng(0).choice\`.`,
                  answer: `Pass the word list and \`p=counts / counts.sum()\`. The exact words depend on your vocabulary order, but the Cranfield sample is full of of, the and in mixed with words such as flow, compressor, viscous and flight, and the novel's sample mixes and, the and her with mr, sister, dear and mother. Neither sample is grammatical, but each is recognisably from its source.`,
                },
                {
                  prompt: `Compute the log-likelihood of the sentence "the boundary layer separates at high mach number" under each model, and explain what happens and why.`,
                  answer: `Under Cranfield every word occurs, and the log-likelihood is about $-45.4$ (natural log). Under the novel it is $-\\infty$: "layer" and "mach" never occur in Pride and Prejudice, so their maximum likelihood probability is 0, and one zero factor makes the whole product 0. Maximum likelihood gives no probability at all to unseen words, which is why the next lesson smooths.`,
                },
              ],
            },
            {
              slug: 'long-query-zeros',
              title: 'How often do zeros strike?',
              prompt: `On Cranfield (stemmed, stop words removed), for each of the 225 queries count the documents that contain every query term, so that their maximum likelihood query likelihood is nonzero.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report the median count and how many queries have no such document at all.`,
                  answer: `The median is **0**: 203 of the 225 queries have no document containing all their terms, and the largest count for any query is 6. (Eight queries even contain a term that occurs in no document.)`,
                },
                {
                  prompt: `Plot the count against query length.`,
                  answer: `Measure length as distinct analysed terms (3 to 22, median 9). Of the 44 queries with 3 to 6 terms, 16 have at least one fully matching document; of the 181 with 7 or more, only 6 do. The plot is a column of zeros from about 7 terms on, with a few small counts at the short end.`,
                },
                {
                  prompt: `Write what this says about using unsmoothed query likelihood for real queries.`,
                  answer: `Unsmoothed query likelihood gives $-\\infty$ to almost every document for almost every query, so it cannot rank them at all: the ranking is decided by ties. Real queries contain words that a short relevant document happens not to use, so the model must give unseen words some probability. That is the case for smoothing.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the query likelihood retrieval function?',
              answerOutline: 'Rank by log p(q|d) = sum over query words of c(w,q) log p(w|theta_d), the log probability that the document\'s language model generates the query.',
            },
            {
              question: 'Why is the maximum likelihood estimate a bad document model for ranking?',
              answerOutline: 'It gives zero probability to every word not in the document, so any document missing one query word scores zero (minus infinity in logs), and it overfits short documents.',
            },
            {
              question: 'Why are scores summed in log space?',
              answerOutline: 'Products of many small probabilities underflow floating point; the log is monotone so ranking is unchanged, and sums are cheap to accumulate term by term.',
            },
          ],
          quiz: [
            {
              question: 'A document has 20 terms: "engine" 4 times and "turbine" twice. With maximum likelihood estimates, what is $p(\\text{engine turbine} \\mid d)$?',
              options: ['0.3', '0.02', '0.06', '0.0001'],
              answer: 1,
              explanation:
                '$p(\\text{engine}) = 4/20 = 0.2$ and $p(\\text{turbine}) = 2/20 = 0.1$, so the product is $0.2 \\times 0.1 = 0.02$. Adding the probabilities (0.3) treats the query as one word or the other, not both in sequence.',
            },
            {
              question: 'Under unsmoothed query likelihood, a 300-word document contains 4 of the 5 words of a query, each many times. A 10-word document contains all 5 once. Which ranks higher?',
              options: [
                'The 300-word document, because it has more matches',
                'They tie',
                'It depends on the IDF of the missing word',
                'The 10-word document, because the other has probability zero',
              ],
              answer: 3,
              explanation:
                'The missing word has $p = 0$ in the long document, so its whole query likelihood is 0, below any positive value. This harsh behaviour is the zero-probability problem, and smoothing exists to fix it. Plain query likelihood has no IDF term at all.',
            },
            {
              question: 'Which statement distinguishes the document model $p(w \\mid d)$ from the collection model $p(w \\mid C)$?',
              options: [
                'The document model is estimated from one document\'s counts; the collection model from counts over all documents, and smoothing blends the second into the first',
                'The collection model is the average of the document models with equal weights',
                'The document model includes stop words and the collection model does not',
                'They are the same distribution estimated with different smoothing',
              ],
              answer: 0,
              explanation:
                '$p(w \\mid C) = \\text{cf}(w)/|C|$ pools all tokens, so long documents count more than in a plain average of document models. Smoothing uses it as the fallback for words a document has not shown.',
            },
            {
              question: 'A unigram language model has $p(\\text{solar}) = 0.3$ and $p(\\text{panel}) = 0.25$. What are $P(\\text{"solar panel"})$ and $P(\\text{"panel solar"})$?',
              options: [
                '0.075 and 0, because "panel solar" is not a phrase',
                '0.075 and 0.075',
                '0.55 and 0.55',
                '0.075 and a smaller value, because the reversed order is rarer',
              ],
              answer: 1,
              explanation:
                'Words are drawn independently, so each sequence has probability $0.3 \\times 0.25 = 0.075$, whatever the order. A unigram model has no notion of phrases or word order, which is the price of its simplicity. 0.55 adds the probabilities instead of multiplying them.',
            },
          ],
        },
        {
          slug: 'smoothing-dirichlet-and-jelinek-mercer',
          title: 'Smoothing: Jelinek-Mercer and Dirichlet',
          summary:
            'Smoothing blends each document model with the collection model. Rewriting the smoothed query likelihood reveals TF weighting, IDF weighting and length normalisation, so the probabilistic model rediscovers the heuristics of BM25.',
          estimatedMinutes: 150,
          objectives: [
            'Write Jelinek-Mercer and Dirichlet prior smoothing',
            'Compute a smoothed query likelihood score by hand',
            'Derive the rank-equivalent form and identify TF, IDF and length normalisation in it',
            'Explain how the Dirichlet parameter mu adapts to document length',
            'Choose a smoothing method and parameter for a collection',
            'Predict which estimates change when every count in a document doubles',
          ],
          concepts: [
            'Jelinek-Mercer (linear interpolation) smoothing',
            'Dirichlet prior smoothing',
            'Pseudo-counts',
            'Rank-equivalent scoring',
            'Smoothing as IDF',
            'Smoothing as length normalisation',
            'Choosing mu and lambda',
          ],
          explanation: `**Jelinek-Mercer** smoothing mixes the maximum likelihood estimate with the collection model using a fixed weight $\\lambda$:

$$p(w \\mid d) = (1 - \\lambda)\\,\\frac{c(w,d)}{|d|} + \\lambda\\, p(w \\mid C).$$

**Dirichlet prior** smoothing adds $\\mu\\,p(w \\mid C)$ pseudo-counts to every word, as if the document had been extended by $\\mu$ words drawn from the collection:

$$p(w \\mid d) = \\frac{c(w,d) + \\mu\\, p(w \\mid C)}{|d| + \\mu}.$$

Dirichlet is Jelinek-Mercer with $\\lambda = \\mu/(|d| + \\mu)$: a short document is smoothed more, because it has given less evidence. That adaptivity is why Dirichlet usually works better for short queries, with $\\mu$ often in the hundreds to a few thousand for real collections.

For a word the document lacks, Jelinek-Mercer with $\\lambda = 0.5$ and $p(w \\mid C) = 1/3$ gives $(1 - 0.5) \\times 0 + 0.5 \\times 1/3 = 1/6$ instead of 0.

**Doubling a document.** Suppose every count in $d$ doubles, so $|d|$ doubles too, while $p(w \\mid C)$ stays fixed. The maximum likelihood estimate $c(w,d)/|d|$ is unchanged, so Jelinek-Mercer, which mixes it with fixed weights, is unchanged too. Dirichlet changes, because the weight on the collection, $\\mu/(|d| + \\mu)$, shrinks as $|d|$ grows: with $c = 1$, $|d| = 10$, $\\mu = 10$ and $p(w \\mid C) = 0.05$, the estimate moves from $1.5/20 = 0.075$ to $2.5/30 = 0.083$.

**Worked example.** Query "solar battery storage", D1 (length 5, no "storage"), $\\mu = 10$, and the collection probabilities 0.179, 0.143 and 0.071 from the last lesson. Then $p(\\text{solar} \\mid D1) = (1 + 1.786)/15 = 0.186$, $p(\\text{battery} \\mid D1) = (1 + 1.429)/15 = 0.162$ and $p(\\text{storage} \\mid D1) = (0 + 0.714)/15 = 0.048$. So $\\log p(q \\mid D1) = -1.684 - 1.821 - 3.045 = -6.549$. D1 is no longer $-\\infty$, and it can now be compared with the others.

**Why smoothing behaves like TF-IDF.** Split the sum into query words the document contains and words it does not. For Dirichlet, the score equals, up to a term that is the same for every document,

$$\\sum_{w \\in q \\cap d} c(w, q) \\log\\left(1 + \\frac{c(w, d)}{\\mu\\, p(w \\mid C)}\\right) + |q| \\log \\frac{\\mu}{|d| + \\mu}.$$

Read it term by term. The count $c(w, d)$ grows the score sublinearly through the log, which is **TF**. Dividing by $p(w \\mid C)$ makes matches on rare words worth more, which is **IDF**. The last term penalises long documents, which is **length normalisation**. Nobody added these heuristics. They fall out of estimating the document model sensibly. This form is also how you implement it: only documents that contain a query term need a sum, plus one length term each.

\`\`\`interactive
text-ranking
{"model": "ql-dir", "models": ["ql-dir", "ql-jm"], "mu": 10, "title": "Smoothed query likelihood", "caption": "With mu = 10, D2 leads and D5 is second. Drag mu down to 0: this is the unsmoothed maximum likelihood model of the last lesson, and every document missing a query word drops to minus infinity. Drag it up past 100: the collection model dominates and the short D4 climbs to second. Switch to Jelinek-Mercer and compare how lambda behaves."}
\`\`\`

On Cranfield, Dirichlet smoothing gives a mean average precision of 0.286 at $\\mu = 100$, 0.290 at $\\mu = 300$ and 0.277 at $\\mu = 1{,}000$, slightly below tuned BM25 (0.305). On many web collections the two are close. Pick the parameter on held-out queries.

Read IIR Section 12.2.2, then Zhai and Lafferty's study of smoothing methods, the paper behind this lesson.`,
          resources: [
            IIR('Chapter 12, Language models for information retrieval', 'Section 12.2.2 covers Jelinek-Mercer and Dirichlet smoothing with a worked example.', true),
            TRS('Week 4: "Smoothing of Language Model" parts 1 and 2, and "Specific Smoothing Methods".'),
            { title: 'A Study of Smoothing Methods for Language Models Applied to Information Retrieval', url: 'https://dl.acm.org/doi/10.1145/984321.984322', type: 'article', cost: 'freemium', provider: 'ChengXiang Zhai and John Lafferty (ACM TOIS, 2004)', note: 'The study of Jelinek-Mercer and Dirichlet smoothing on TREC collections. Sections 2 and 3 give the rank-equivalent form; read the results for typical values of mu.' },
          ],
          exercises: [
            {
              slug: 'dirichlet-by-hand',
              title: 'Dirichlet scores by hand',
              prompt: `For the course collection and the query "solar battery storage" with $\\mu = 10$, use $p(w \\mid C) = 5/28$, $4/28$ and $2/28$.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute $\\log p(q \\mid d)$ for D2 and D4 by hand. Expected: D2 $= -5.867$, D4 $= -6.538$.`,
                  answer: `D2 ($|d| = 6$, each word once): $\\ln\\dfrac{1 + 1.786}{16} + \\ln\\dfrac{1 + 1.429}{16} + \\ln\\dfrac{1 + 0.714}{16} = -1.748 - 1.885 - 2.234 = -5.867$. D4 ($|d| = 5$, solar 3 times): $\\ln\\dfrac{3 + 1.786}{15} + \\ln\\dfrac{1.429}{15} + \\ln\\dfrac{0.714}{15} = -1.142 - 2.351 - 3.045 = -6.538$.`,
                },
                {
                  prompt: `Compute the rank-equivalent score (the sum over matched terms of $c(w,q)\\ln(1 + c(w,d)/(\\mu p(w \\mid C)))$, plus $|q|\\ln(\\mu/(|d|+\\mu))$) for both, and check that the difference between them is the same as for the full scores.`,
                  answer: `D2: $\\ln(1.560) + \\ln(1.700) + \\ln(2.400) + 3\\ln(10/16) = 0.445 + 0.531 + 0.875 - 1.410 = 0.441$. D4: $\\ln(1 + 3/1.786) + 3\\ln(10/15) = 0.986 - 1.216 = -0.231$. The difference is $0.671$, the same as $-5.867 - (-6.538) = 0.671$. The two forms differ by $\\sum_w c(w,q)\\ln p(w \\mid C) = \\ln(5/28) + \\ln(4/28) + \\ln(2/28) = -6.308$, which is the same for every document: $0.441 - 6.308 = -5.867$.`,
                },
              ],
            },
            {
              slug: 'derive-rank-equivalent',
              title: 'Derive the rank-equivalent form',
              prompt: `Start from $\\log p(q \\mid d) = \\sum_{w \\in q} c(w,q) \\log p(w \\mid d)$.`,
              kind: 'derivation',
              difficulty: 3,
              parts: [
                {
                  prompt: `With Dirichlet smoothing, split the sum into words with $c(w,d) > 0$ and the rest, and derive the form in the lesson.`,
                  answer: `With $p(w \\mid d) = (c(w,d) + \\mu p(w \\mid C))/(|d| + \\mu)$, an unseen word gets $\\alpha_d\\, p(w \\mid C)$ with $\\alpha_d = \\mu/(|d| + \\mu)$. Write the sum over all query words as if every word were unseen, then correct the seen ones:
$$\\log p(q \\mid d) = \\sum_{w:\\,c(w,d)>0} c(w,q)\\log\\frac{p(w \\mid d)}{\\alpha_d\\,p(w \\mid C)} + |q|\\log\\alpha_d + \\sum_{w} c(w,q)\\log p(w \\mid C).$$
The ratio is $1 + c(w,d)/(\\mu p(w \\mid C))$, and the last sum does not depend on $d$, so it can be dropped for ranking.`,
                },
                {
                  prompt: `Do the same for Jelinek-Mercer and show that its length term is constant, so length normalisation enters only through $c(w,d)/|d|$.`,
                  answer: `With $p(w \\mid d) = (1 - \\lambda)c(w,d)/|d| + \\lambda p(w \\mid C)$, an unseen word gets $\\lambda p(w \\mid C)$, so $\\alpha_d = \\lambda$ for every document. The same split gives
$$\\sum_{w:\\,c(w,d)>0} c(w,q)\\log\\left(1 + \\frac{(1 - \\lambda)\\,c(w,d)}{\\lambda\\,|d|\\,p(w \\mid C)}\\right) + |q|\\log\\lambda + \\text{const},$$
and $|q|\\log\\lambda$ is the same for all documents. Length enters only inside the matched-term weights, through $c(w,d)/|d|$.`,
                },
                {
                  prompt: `Write one paragraph comparing the two.`,
                  answer: `Both have a TF-IDF shape: the matched-term weight grows with $c(w,d)$ and is divided by $p(w \\mid C)$, which plays the role of IDF. Dirichlet adds a document-specific term $|q|\\log(\\mu/(|d| + \\mu))$ that penalises long documents, and its smoothing is weaker for long documents (they have more evidence of their own). Jelinek-Mercer smooths every document by the same fraction $\\lambda$ and has no separate length penalty. In practice Dirichlet usually works better for short keyword queries, and Jelinek-Mercer with a large $\\lambda$ competes on long, verbose queries.`,
                },
              ],
            },
            {
              slug: 'mu-sweep',
              title: 'Sweep mu on Cranfield',
              prompt: `Implement Dirichlet query likelihood with the rank-equivalent form in your engine.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute mean average precision on all 225 Cranfield queries for $\\mu \\in \\{10, 30, 100, 300, 1000, 3000\\}$. You should find a broad optimum for $\\mu$ in the low hundreds with MAP near 0.29.`,
                  answer: `Scoring only documents that contain at least one query term, MAP is about 0.270, 0.278, 0.286, **0.290**, 0.277 and 0.252. The peak is flat between about 150 and 500.`,
                },
                {
                  prompt: `Do the same for Jelinek-Mercer with $\\lambda \\in \\{0.1, 0.3, 0.5, 0.7, 0.9\\}$.`,
                  answer: `MAP is about 0.278, 0.289, 0.290, **0.293** and 0.281. Cranfield queries are long, and long queries prefer heavier smoothing, so the best $\\lambda$ is high.`,
                },
                {
                  prompt: `Plot both curves.`,
                  answer: `Put $\\mu$ on a log axis. Both curves are hill-shaped with flat tops; the Dirichlet curve falls faster at large $\\mu$ (0.252 at 3,000), where the collection model swamps the document.`,
                },
                {
                  prompt: `Compare the best of each with BM25 and say whether the difference matters (Module 3 shows how to test that).`,
                  answer: `BM25 ($k_1 = 1.2$, $b = 0.75$) gives MAP 0.305, ahead of the best Dirichlet (0.290) and Jelinek-Mercer (0.293) by 0.01 to 0.015. That is small, and the parameters were tuned on the same queries. Module 3's paired test shows that the BM25 against Dirichlet gap is consistent across queries ($t \\approx 4$), so it is real on Cranfield, but it is too small to generalise to other collections without testing there.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'How is Dirichlet smoothing related to Jelinek-Mercer smoothing?',
              answerOutline: 'It is Jelinek-Mercer with a document-dependent weight lambda = mu / (|d| + mu), so short documents are smoothed more.',
            },
            {
              question: 'Where do TF, IDF and length normalisation appear in the rank-equivalent Dirichlet formula?',
              answerOutline: 'TF: c(w,d) inside a log (sublinear). IDF: division by p(w|C). Length normalisation: |q| log(mu / (|d| + mu)).',
            },
            {
              question: 'Why does the rank-equivalent form make the model efficient to compute?',
              answerOutline: 'Only query terms present in a document contribute to the sum, so scoring visits postings of query terms, plus one length term per scored document; the dropped part is the same for all documents.',
            },
          ],
          quiz: [
            {
              question: 'A document of length 40 contains a query word 2 times. The word has $p(w \\mid C) = 0.01$. With Dirichlet smoothing and $\\mu = 60$, what is $p(w \\mid d)$?',
              options: ['0.05', '0.026', '0.0206', '0.6'],
              answer: 1,
              explanation:
                '$(2 + 60 \\times 0.01)/(40 + 60) = 2.6/100 = 0.026$. 0.05 is the maximum likelihood estimate $2/40$, before smoothing. Smoothing pulls it towards the collection probability because $\\mu$ is large relative to the document length.',
            },
            {
              question: 'With Dirichlet $\\mu = 1{,}000$, what Jelinek-Mercer weight $\\lambda$ on the collection model does a 250-word document effectively get?',
              options: ['0.25', '0.8', '0.2', '0.75'],
              answer: 1,
              explanation:
                '$\\lambda = \\mu/(|d| + \\mu) = 1{,}000/1{,}250 = 0.8$. 0.2 is the weight left on the document\'s own estimate, $|d|/(|d| + \\mu)$. A 4,000-word document would get only 0.2, which is how Dirichlet adapts to length.',
            },
            {
              question: 'In the rank-equivalent Dirichlet score, why does dividing $c(w,d)$ by $\\mu\\,p(w \\mid C)$ act like IDF?',
              options: [
                'A rare word has a small $p(w \\mid C)$, so the same count adds more to the score',
                'It makes the scores sum to one',
                'It removes stop words from the query',
                'It is the length normalisation, not IDF',
              ],
              answer: 0,
              explanation:
                'The term is $\\log(1 + c(w,d)/(\\mu\\,p(w \\mid C)))$, so for a fixed count it is larger when the word is rare in the collection, which is exactly IDF\'s behaviour. Length normalisation is the separate $|q|\\log(\\mu/(|d|+\\mu))$ term.',
            },
            {
              question: 'Raising $\\mu$ towards infinity in Dirichlet smoothing makes the ranking depend mainly on what?',
              options: [
                'Raw term frequencies, as in TF-IDF',
                'Which document is longest',
                'Nothing: every document gets the same score',
                'Mostly on document length, since every document model approaches the collection model and only the small length effect remains',
              ],
              answer: 3,
              explanation:
                'As $\\mu \\to \\infty$ every $p(w \\mid d)$ approaches $p(w \\mid C)$, so the scores converge. The remaining differences come mostly from $|d|$, and shorter documents edge ahead, which is why D4 rises in the widget at large $\\mu$. Scores never become exactly equal at finite $\\mu$, so the order is still defined.',
            },
            {
              question: 'A document of length 8 contains a word twice, and $p(w \\mid C) = 0.05$. With Jelinek-Mercer smoothing and $\\lambda = 0.4$ on the collection model, what is $p(w \\mid d)$?',
              options: ['0.13', '0.25', '0.3', '0.17'],
              answer: 3,
              explanation:
                '$(1 - 0.4) \\times 2/8 + 0.4 \\times 0.05 = 0.15 + 0.02 = 0.17$. 0.13 puts $\\lambda$ on the document estimate instead of the collection. 0.25 is the unsmoothed estimate, and 0.3 adds the two probabilities without weights.',
            },
            {
              question: 'Every count in a document doubles, so its length doubles too, while the collection model stays fixed. Which estimates of $p(w \\mid d)$ can change?',
              options: [
                'Only the Dirichlet estimate',
                'The maximum likelihood and Jelinek-Mercer estimates, but not Dirichlet',
                'All three',
                'None of them, since the proportions are the same',
              ],
              answer: 0,
              explanation:
                '$c(w,d)/|d|$ is unchanged, so maximum likelihood is too, and Jelinek-Mercer mixes it with the collection using a fixed $\\lambda$. Dirichlet adds a fixed $\\mu$ pseudo-counts, which matter less in a longer document: its collection weight $\\mu/(|d|+\\mu)$ falls. The estimate stays put only for a word whose document proportion happens to equal $p(w \\mid C)$.',
            },
          ],
        },
      ],
    },
    {
      slug: 'search-engine-implementation-and-evaluation',
      title: 'Building and Evaluating a Search Engine',
      description:
        'How an inverted index is built, compressed and queried fast enough for interactive search, and how to measure whether a ranking is any good: set measures, average precision, nDCG, test collections and significance tests.',
      lessons: [
        {
          slug: 'inverted-index-construction',
          title: 'Building an inverted index',
          summary:
            'An inverted index maps each term to the list of documents that contain it, with counts. Building one for a collection larger than memory is an external sort: write sorted runs, then merge them.',
          estimatedMinutes: 140,
          objectives: [
            'Describe the dictionary and postings of an inverted index and what each posting stores',
            'Build an index in memory by sorting (term, document, count) tuples',
            'Explain blocked sort-based and single-pass in-memory indexing for collections larger than memory',
            'Estimate the size of an index from collection statistics',
            'Explain how an index is updated as documents arrive',
          ],
          concepts: [
            'Dictionary (lexicon)',
            'Postings list',
            'Posting: document ID, term frequency, positions',
            'Sort-based construction',
            'Blocked sort-based indexing (BSBI)',
            'Single-pass in-memory indexing (SPIMI)',
            'k-way merge of sorted runs',
            'Index updates and segment merging',
          ],
          explanation: `Scoring with BM25 or query likelihood needs, for each query term, the documents that contain it and the count in each. An **inverted index** stores exactly that. The **dictionary** (lexicon) maps each term to its document frequency and the location of its **postings list**, the list of postings sorted by document ID. A posting holds at least the document ID and the term frequency, and often the positions of each occurrence, which phrase queries need. Document lengths and the collection statistics (number of documents, average length, total tokens) sit alongside.

**In memory**, construction is simple: scan the documents, emit a $(\\text{term}, \\text{doc}, \\text{count})$ tuple for each distinct term in each document, sort by term and then document, and group. For Cranfield, after stemming and stop word removal, that gives 4,611 terms and 81,329 postings from 126,090 tokens, built in well under a second in Python.

**Larger than memory**, it is an external sort:

1. **Blocked sort-based indexing (BSBI)**: read documents until a memory block is full, sort that block's tuples, write it to disk as a sorted run, and repeat. Then merge all runs with a $k$-way merge, a min-heap holding the current head of each run, which costs $O(n \\log k)$ for $n$ tuples and $k$ runs.
2. **Single-pass in-memory indexing (SPIMI)**: instead of a global sort, keep a dictionary from term to growing postings list for each block. Sort only the terms when writing the block, then merge as before. It avoids storing term IDs and sorting every tuple.
3. At web scale the same idea runs on many machines with MapReduce: mappers emit $(\\text{term}, \\text{posting})$ pairs, and the framework's shuffle groups them by term for the reducers (Module 4).

**Size estimate.** The number of postings equals the number of nonzero entries in the term-document matrix, the sum over documents of their distinct terms. With 4-byte document IDs and counts, 2 million documents of 180 distinct terms each need $2 \\times 10^6 \\times 180 \\times 8 = 2.88$ GB uncompressed, which motivates the next lesson.

A term's postings list has one entry per document that contains it, so its length is the term's **document frequency** (DF): apple → [(D1, 2), (D3, 1)] has DF 2. With equal-size entries, disk space per term is proportional to DF. If $w_1$, $w_2$ and $w_3$ have DF 1,000, 100 and 10, removing $w_1$ saves the most space, 1,000 of the 1,110 postings. That is the case for dropping very frequent stop words.

**Updates.** Real collections change. Engines such as Lucene write new documents into small immutable **segments**, search all segments at query time, mark deletions in a bitmap, and merge segments in the background. That trades a little query speed for fast indexing.

Pitfalls: document IDs must be assigned in increasing order for postings to stay sorted, and the analyser used here must be the one used for queries.

Read IIR Chapter 4 for BSBI, SPIMI and distributed indexing, and Section 2.4 for positional postings.`,
          resources: [
            IIR('Chapter 4, Index construction', 'Sections 4.2 to 4.5: BSBI, SPIMI, distributed indexing and dynamic indexing.', true),
            TRS('Week 2: "Implementation of TR Systems" and "System Implementation: Inverted Index Construction".'),
            { title: 'Apache Lucene', url: 'https://lucene.apache.org/', type: 'tool', cost: 'free', provider: 'Apache Software Foundation', note: 'The library behind Elasticsearch and OpenSearch. Its documentation on segments and merging shows the update strategy described in this lesson.' },
          ],
          relatedLessons: ['data-structures-algorithms/trees-and-heaps/heaps-and-priority-queues', 'databases/storage-and-indexing/hash-indexes-and-log-structured-storage'],
          exercises: [
            {
              slug: 'build-in-memory',
              title: 'Build and query an in-memory index',
              prompt: `Write \`build_index(docs, analyse)\` that returns a dictionary from term to a list of \`(doc_id, tf)\` sorted by document ID, plus a list of document lengths.`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Run it on Cranfield with stemming and stop word removal and check: 1,400 documents, 4,611 terms, 81,329 postings, 126,090 tokens, average length 90.06.`,
                  answer: `\`\`\`python
index, lengths = defaultdict(list), []
for doc_id, text in docs:            # in increasing doc_id order
    toks = analyse(text)
    lengths.append(len(toks))
    for term, tf in Counter(toks).items():
        index[term].append((doc_id, tf))
\`\`\`
Because documents are visited in ID order, every list comes out sorted without a sort. With the course analyser the five numbers match exactly; a different tokeniser or NLTK version can move the term count by a few.`,
                },
                {
                  prompt: `Print the document frequency of "boundari" (expected 469) and its first five postings.`,
                  answer: `\`len(index["boundari"])\` is 469, and the first five postings are (1, 1), (2, 5), (3, 2), (4, 5), (7, 4): "boundary layer" is everywhere in this collection.`,
                },
                {
                  prompt: `Assert that every postings list is strictly increasing in document ID.`,
                  answer: `\`assert all(a[0] < b[0] for p in index.values() for a, b in zip(p, p[1:]))\`. Compare IDs as integers: as strings, "10" sorts before "9".`,
                },
              ],
            },
            {
              slug: 'external-merge',
              title: 'Simulate BSBI with a memory limit',
              prompt: `Build the Cranfield index again, pretending memory holds only 10,000 tuples: write each sorted block to a temporary file as lines of \`term<TAB>doc<TAB>tf\`, then merge all blocks with \`heapq.merge\`.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Check that the merged index equals your in-memory one.`,
                  answer: `Read each run back lazily as \`(term, int(doc), int(tf))\` tuples, so documents sort as numbers, and group the merged stream by term with \`itertools.groupby\`. The 81,329 tuples come out in exactly the order of the in-memory index, so the two dictionaries compare equal.`,
                },
                {
                  prompt: `Report the number of runs and the number of heap operations, and compare with $n \\log_2 k$.`,
                  answer: `$\\lceil 81{,}329 / 10{,}000 \\rceil = 9$ runs. The merge does one pop-and-replace per tuple, 81,329 heap operations, each costing about $\\log_2 9 \\approx 3.2$ levels, so $n \\log_2 k \\approx 257{,}800$ comparisons. Counting comparisons with a wrapper class's \`__lt__\` gives about 382,000, the same order: Python's heap compares about twice per level when it sifts down.`,
                },
              ],
            },
            {
              slug: 'size-estimate',
              title: 'Estimate an index before building it',
              prompt: `A collection has 50 million web pages averaging 1,200 tokens, of which 450 are distinct.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `(a) Estimate the number of postings.`,
                  answer: `One posting per distinct term per page: $5 \\times 10^7 \\times 450 = 2.25 \\times 10^{10}$ postings.`,
                },
                {
                  prompt: `(b) Estimate the uncompressed size with 4-byte document IDs and 2-byte counts.`,
                  answer: `6 bytes per posting: $2.25 \\times 10^{10} \\times 6 = 1.35 \\times 10^{11}$ bytes, about 135 GB.`,
                },
                {
                  prompt: `(c) Estimate the size with positions stored as 4-byte integers for every token.`,
                  answer: `One position per token: $5 \\times 10^7 \\times 1{,}200 \\times 4 = 2.4 \\times 10^{11}$ bytes, 240 GB, on top of the 135 GB, so about 375 GB in total.`,
                },
                {
                  prompt: `Use Heaps' law with $K = 40$ and $\\beta = 0.5$ to estimate the dictionary size, and say which part of the index dominates.`,
                  answer: `The collection has $n = 6 \\times 10^{10}$ tokens, so $V = 40\\sqrt{6 \\times 10^{10}} \\approx 40 \\times 245{,}000 \\approx 9.8$ million terms. At roughly 20 bytes per entry (the string, a document frequency and a pointer) that is about 200 MB, under 0.1% of the postings. The postings dominate, and positions are the largest part of them.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does a posting contain, and why are postings sorted by document ID?',
              answerOutline: 'Document ID, term frequency, optionally positions. Sorting allows linear-time merges for Boolean queries, document-at-a-time scoring and gap compression.',
            },
            {
              question: 'How does BSBI handle a collection larger than memory?',
              answerOutline: 'It sorts fixed-size blocks of term-document tuples in memory, writes each as a sorted run, then merges the runs with a k-way merge using a heap.',
            },
            {
              question: 'Why do engines write new documents into small segments rather than updating postings in place?',
              answerOutline: 'Inserting into sorted, compressed postings in place is expensive. Immutable segments are cheap to write; queries search all segments and background merges keep their number small.',
            },
          ],
          quiz: [
            {
              question: 'A collection has 2,000,000 documents, each with 300 tokens of which 180 are distinct terms. A posting stores a 4-byte document ID and a 4-byte count. About how large are the uncompressed postings?',
              options: ['4.8 GB', '1.44 GB', '2.88 GB', '360 MB'],
              answer: 2,
              explanation:
                'Postings count distinct terms per document: $2 \\times 10^6 \\times 180 = 3.6 \\times 10^8$ postings at 8 bytes each, which is 2.88 GB. 4.8 GB counts every token rather than distinct terms. 1.44 GB forgets the count field.',
            },
            {
              question: 'An indexer can sort 1 GB of tuples in memory and the collection produces 12 GB. What does blocked sort-based indexing do?',
              options: [
                'Writes 12 sorted runs of 1 GB, then merges them in one pass with a 12-way merge using a heap',
                'Sorts the 12 GB on disk with repeated two-way merges of single tuples',
                'Builds a hash table of all 12 GB in memory',
                'Indexes only the first 1 GB and samples the rest',
              ],
              answer: 0,
              explanation:
                'Each block is sorted in memory and written as a run. The runs are then merged in one pass: a heap holds the current smallest tuple of each run, so each output tuple costs $O(\\log 12)$. No step needs more than one block in memory.',
            },
            {
              question: 'Which parts of an inverted index usually live in memory and which on disk for a large collection?',
              options: [
                'Both the dictionary and the postings are kept in memory',
                'The postings in memory and the dictionary on disk',
                'The dictionary (or most of it) in memory, the postings on disk read per query term',
                'Both on disk, read sequentially for every query',
              ],
              answer: 2,
              explanation:
                'The dictionary is small, roughly one entry per term, and every query needs fast lookups in it, so it stays in memory. The postings are far larger and only the lists for the query terms are read. Popular lists end up cached in memory anyway.',
            },
            {
              question: 'Three words have document frequencies 5,000, 800 and 40, and every posting takes the same space. Removing which one word from the index saves the most postings space?',
              options: [
                'The DF 40 word, because rare words have the highest IDF',
                'The DF 5,000 word, about 86% of these three words\' postings',
                'Any of them, since each word has one dictionary entry',
                'The DF 800 word, because it balances frequency and rarity',
              ],
              answer: 1,
              explanation:
                'A postings list holds one entry per containing document, so its size grows with DF: $5{,}000/5{,}840 \\approx 86\\%$ of these postings belong to the most frequent word. IDF is about how much a match is worth in ranking, not about space. Dictionary entries are the same size for every word, but the postings are where the space goes.',
            },
          ],
        },
        {
          slug: 'index-compression',
          title: 'Index compression',
          summary:
            'Store gaps between document IDs instead of the IDs, then code the small numbers with few bits. Variable-byte and gamma codes shrink postings several times over and make search faster, because less data moves from disk to memory.',
          estimatedMinutes: 130,
          objectives: [
            'Convert a postings list to gaps and explain why gaps are small for frequent terms',
            'Encode and decode integers with variable-byte codes',
            'Encode and decode integers with Elias gamma codes, including reading a gamma bit stream back',
            'Compare byte-aligned and bit-level codes on size and decoding speed',
            'Measure the compression ratio of a real index',
          ],
          concepts: [
            'Gap (delta) encoding',
            'Variable-byte (VB) code',
            'Continuation bit',
            'Elias gamma code',
            'Unary code',
            'Byte-aligned versus bit-aligned codes',
            'Compression ratio',
            'Dictionary as a string',
          ],
          explanation: `Compression makes an index smaller and, less obviously, faster: reading fewer bytes from disk or memory usually costs more than decoding them.

**Gaps.** A postings list is an increasing list of document IDs, so store the first ID and then the differences. The list [7, 135, 400] becomes [7, 128, 265]. For a frequent term the gaps are small, because the term appears in nearly every document. For a rare term they are large, but there are few of them. Zipf's law tells you that most postings belong to frequent terms, so most gaps are small numbers.

**Variable-byte (VB) codes** use 7 bits of each byte for the number and the high bit as a flag that marks the last byte. Write the number in base 128, most significant group first, and set the high bit on the final byte:

- 7 fits in 7 bits: \`10000111\` (1 byte)
- 128 = 1 × 128 + 0: \`00000001 10000000\` (2 bytes)
- 265 = 2 × 128 + 9: \`00000010 10001001\` (2 bytes)

So [7, 128, 265] needs 5 bytes instead of 12 as 4-byte integers. Decoding reads bytes and accumulates $n \\leftarrow 128n + (\\text{byte} \\bmod 128)$ until a byte has the high bit set. VB is byte-aligned, so it decodes quickly.

**Elias gamma codes** work at the bit level. Write $n \\ge 1$ in binary, drop the leading 1 to get the **offset**, and prefix the offset's length in **unary** (that many 1s, then a 0). For 13, binary 1101 gives offset 101 of length 3, so the code is \`1110 101\`, 7 bits. For 9 (binary 1001) it is \`1110 001\`. For 1 the offset is empty and the code is \`0\`. Gamma uses about $2\\log_2 n + 1$ bits, which is never more than twice optimal and needs no parameters, but bit manipulation makes it slower to decode than VB.

**Decoding gamma.** Read 1s up to the first 0: their count $k$ is the offset length, so the number has $k + 1$ binary digits. Read the next $k$ bits and put the dropped leading 1 back in front. For \`1110010\`: the prefix \`1110\` has three 1s, the next three bits are \`010\`, and \`1\` + \`010\` = 1010 in binary = 10. Then carry on with the next code in the stream.

**Measured on Cranfield.** Storing each posting as two 4-byte integers takes 650,632 bytes. VB-coding the document gaps and the term frequencies takes 170,328 bytes, 3.8 times smaller. On larger collections with longer postings lists, ratios are higher.

Modern engines use codes designed for fast decoding with SIMD instructions, such as PForDelta and its variants, which pack blocks of 128 gaps at the width of the largest one and store exceptions separately. The idea is still gaps plus a variable-length code.

The dictionary compresses too: store all terms as one long string with pointers, and share common prefixes in sorted blocks (front coding).

Read IIR Chapter 5, Sections 5.2 and 5.3, and do the VB and gamma examples there by hand.`,
          resources: [
            IIR('Chapter 5, Index compression', 'Sections 5.2 (dictionary compression) and 5.3 (postings: VB and gamma codes, with Reuters-RCV1 numbers).', true),
            { title: 'Decoding billions of integers per second through vectorization', url: 'https://arxiv.org/abs/1209.2137', type: 'article', cost: 'free', provider: 'Daniel Lemire and Leonid Boytsov', note: 'Read the introduction and Section 2 for how modern engines compress postings (binary packing, PForDelta) and why decoding speed matters.' },
            TRS('Week 2: "System Implementation: Inverted Index Construction" covers compression in the course\'s own words.'),
          ],
          exercises: [
            {
              slug: 'vb-gamma-code',
              title: 'Implement VB and gamma codes',
              prompt: `Write \`vb_encode(nums) -> bytes\`, \`vb_decode(bytes) -> list\`, \`gamma_encode(nums) -> str\` (a string of 0/1) and \`gamma_decode(str) -> list\`.`,
              kind: 'coding',
              difficulty: 1,
              parts: [
                {
                  prompt: `Tests: \`vb_encode([824, 5, 214577]).hex()\` is \`"06b8850d0cb1"\`; \`gamma_encode([1, 2, 9, 13])\` is \`"0" + "100" + "1110001" + "1110101"\`.`,
                  answer: `VB writes 7 bits per byte, most significant group first, and sets the high bit on the last byte: $824 = 6 \\times 128 + 56$ gives \`06 b8\`, 5 gives \`85\`, and $214577 = 13 \\times 128^2 + 12 \\times 128 + 49$ gives \`0d 0c b1\`. Gamma writes the length of the offset in unary, a 0, then the offset (the binary number without its leading 1):
\`\`\`python
def gamma_encode(nums):
    return "".join("1" * (n.bit_length() - 1) + "0" + bin(n)[3:] for n in nums)
\`\`\`
For 9 (binary 1001) the offset is 001, so the code is 1110 001.`,
                },
                {
                  prompt: `Check that both decoders invert their encoders on 10,000 random integers from 1 to $10^6$.`,
                  answer: `\`assert vb_decode(vb_encode(r)) == r and gamma_decode(gamma_encode(r)) == r\`. The VB decoder accumulates \`n = 128 * n + byte\` until a byte is at least 128. The gamma decoder counts 1s to get the length $L$, skips the 0, and reads $L$ more bits after an implicit leading 1.`,
                },
                {
                  prompt: `Report the encoded size of [824, 829, 215406] after gap encoding in both codes.`,
                  answer: `The gaps are 824, 5 and 214,577, exactly the test list. VB needs 2 + 1 + 3 = 6 bytes (48 bits). Gamma needs 19 + 5 + 35 = 59 bits, because a gamma code for $n$ takes $2\\lfloor\\log_2 n\\rfloor + 1$ bits. Gamma wins on small gaps and loses on large ones.`,
                },
              ],
            },
            {
              slug: 'compress-cranfield',
              title: 'Compress the Cranfield index',
              prompt: `VB-encode every postings list of your Cranfield index as interleaved (gap, tf) pairs.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report the total bytes against 8 bytes per posting (expected about 170,300 against 650,600, a ratio near 3.8).`,
                  answer: `VB gives 170,328 bytes against $81{,}329 \\times 8 = 650{,}632$, a ratio of 3.82. Almost every tf and most gaps fit in one byte.`,
                },
                {
                  prompt: `Repeat with gamma codes and report bits per gap.`,
                  answer: `Gamma uses about 7.0 bits per gap and 1.7 bits per tf (most tfs are 1, coded as a single bit), about 88,300 bytes in all: half the VB size.`,
                },
                {
                  prompt: `Time decoding all postings in each format with \`time.perf_counter\` and say which you would choose and why.`,
                  answer: `In pure Python, decoding everything takes on the order of 10 to 15 ms for VB and about 4 times longer for gamma; your times will differ, but the ratio should be similar. VB is the usual choice: byte-aligned codes decode with simple byte operations, while gamma must test bit by bit. Choose gamma (or a better bit code) only when space matters more than speed, for example an index that must fit in memory.`,
                },
              ],
            },
            {
              slug: 'gap-distribution',
              title: 'Why gaps are small',
              prompt: `For the Cranfield terms with document frequency above 200 and those with document frequency from 2 to 5, plot histograms of the gaps on a log scale.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report the median gap and median VB bytes per gap for each group.`,
                  answer: `Counting the first document ID as the first gap: the 74 terms with $df > 200$ have a median gap of 3 and use 1 byte for every gap. The 1,230 terms with $df$ from 2 to 5 have a median gap of about 238 and a median of 2 VB bytes (mean about 1.7).`,
                },
                {
                  prompt: `Explain the result using Zipf's law.`,
                  answer: `A term in $df$ of $N$ documents has an average gap of about $N/df$. Zipf's law says a few terms are very frequent, and they hold most of the postings, so most postings have tiny gaps that fit in one byte. The many rare terms have large gaps, but they own few postings, so they cost little in total.`,
                },
                {
                  prompt: `Say what would happen to the gaps if document IDs were assigned in random order instead of grouping similar documents together.`,
                  answer: `Gaps for a term depend on how its documents cluster in ID order. If similar documents have nearby IDs, a term's postings bunch together and many gaps become small. Random IDs spread them out evenly, so gaps approach $N/df$ and more of them need a second byte. On Cranfield the effect is tiny (a random permutation changes the VB size of the gaps by about 0.2%), because its original order is not strongly topical; on web collections, ordering by URL or by content clustering gives noticeably smaller indexes.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why can gap encoding compress the postings of frequent terms well?',
              answerOutline: 'Frequent terms appear in many documents, so consecutive IDs are close and the gaps are small numbers that need few bits or bytes.',
            },
            {
              question: 'How does a VB decoder know where one number ends?',
              answerOutline: 'The high bit of each byte is a continuation flag; the last byte of a number has it set (in the convention used here), so the decoder stops there.',
            },
            {
              question: 'What are the trade-offs between gamma and VB codes?',
              answerOutline: 'Gamma is bit-level and more compact for small numbers, with no parameters, but slower to decode. VB is byte-aligned, slightly larger, and much faster to decode.',
            },
          ],
          quiz: [
            {
              question: 'What is the variable-byte code of the gap 300 (high bit set on the last byte)?',
              options: ['10000010 00101100', '00101100 10000010', '00000010 10101100', '10101100'],
              answer: 2,
              explanation:
                '$300 = 2 \\times 128 + 44$. The first byte holds 2 with the high bit clear (00000010) and the last holds 44 with the high bit set ($128 + 44 = 172$, 10101100). The first option sets the flag on the wrong byte, and one byte cannot hold a number above 127.',
            },
            {
              question: 'What is the Elias gamma code of 9?',
              options: ['1001', '11101001', '0001001', '1110001'],
              answer: 3,
              explanation:
                '9 is 1001 in binary. Drop the leading 1 to get the offset 001, of length 3. The length in unary is 1110, so the code is 1110 001. 1001 is plain binary, which cannot be decoded without knowing the length. 11101001 keeps the leading 1 in the offset.',
            },
            {
              question: 'Why do postings for a very frequent term compress better per posting than postings for a rare term?',
              options: [
                'Frequent terms have shorter document IDs',
                'Their gaps are small because the term appears in most documents, so each gap needs few bits',
                'Rare terms are stored without compression',
                'Frequent terms have higher term frequencies, which compress better',
              ],
              answer: 1,
              explanation:
                'Compression comes from the gaps, not the IDs. If a term is in nearly every document, consecutive IDs differ by 1 or 2, which codes in one byte or a few bits. A rare term\'s gaps can be thousands, needing more bits each, though there are few of them.',
            },
            {
              question: 'Which number does the Elias gamma code 111100110 decode to?',
              options: ['6', '11', '22', '38'],
              answer: 2,
              explanation:
                'Four 1s before the first 0 mean a 4-bit offset, here 0110. Restoring the leading 1 gives 10110 in binary, which is 22. 6 is the offset without the leading 1. 11 reads only three offset bits. 38 treats the separating 0 as part of the number (100110).',
            },
          ],
        },
        {
          slug: 'query-processing-and-scoring-at-scale',
          title: 'Query processing and scoring at scale',
          summary:
            'To score millions of documents in milliseconds, an engine reads only the postings of the query terms, accumulates scores term by term or document by document, keeps the top k in a heap, and skips documents that cannot make the cut.',
          estimatedMinutes: 140,
          objectives: [
            'Implement term-at-a-time scoring with accumulators and bound how many it needs',
            'Implement document-at-a-time scoring over several postings lists',
            'Keep the top k results with a heap and state the cost',
            'Explain how MaxScore and WAND skip documents using score upper bounds',
            'Describe caching, tiering and sharding in a production engine',
          ],
          concepts: [
            'Term-at-a-time (TAAT) scoring',
            'Accumulators',
            'Document-at-a-time (DAAT) scoring',
            'Top-k with a min-heap',
            'Score upper bounds per term',
            'MaxScore and WAND',
            'Result and postings caches',
            'Sharding by document',
          ],
          explanation: `Every model in Module 2 is a sum over query terms of a contribution that is zero when the term is absent (for query likelihood, after the rank-equivalent rewrite). So only documents in the postings of the query terms need a score, and only those postings need to be read.

**Term-at-a-time (TAAT).** Process one query term at a time. Keep an **accumulator** per document, a dictionary from document ID to partial score. For each posting $(d, c)$ of term $w$, add the contribution of $w$ to $d$'s accumulator. At the end, choose the top $k$. It is simple and reads each list sequentially, but the accumulators can grow to the size of the union of the lists.

For a query with terms of DF 1,000 and 100, the number of accumulators is at least 1,000, when the shorter list is contained in the longer, and at most 1,100, when the lists do not overlap: between the largest DF and the sum of the DFs. So a longer query does not necessarily need more accumulators. A query of three rare terms with DF 50 each needs at most 150, far fewer than the two-term query above.

**Document-at-a-time (DAAT).** Open a cursor on every query term's list, all sorted by document ID. Repeatedly take the smallest current document ID, sum the contributions of every cursor sitting on it, advance those cursors, and offer the finished score to the top-$k$ structure. Memory is constant apart from the heap, and a document's score is complete as soon as it is computed.

**Top $k$ with a heap.** Keep a min-heap of size $k$. A new score enters only if it beats the heap's minimum, the current $k$-th best score $\\theta$. For $P$ scored documents this costs $O(P \\log k)$ rather than $O(P \\log P)$ for a full sort, a big saving when $k = 10$ and $P$ is in the millions.

**Skipping with upper bounds.** Before the query, store for each term the largest contribution it can make to any document, $U_w$. **MaxScore** and **WAND** use $\\theta$: a document can enter the top $k$ only if the sum of the upper bounds of the terms it contains exceeds $\\theta$. Suppose a query has terms A, B and C with $U_A = 2.1$, $U_B = 0.7$ and $U_C = 0.4$, and $\\theta = 1.0$. A document that contains only B can score at most 0.7, and one with only C at most 0.4, so neither can enter the top $k$ and both can be skipped without being scored. A document with both B and C can reach $1.1 > 1.0$, so it must still be scored. As $\\theta$ rises during the query, more is skipped. On real queries this cuts the number of scored documents several times over while returning exactly the same top $k$.

**At scale.** Large engines **shard** the collection by document across many machines. Each shard computes its own top $k$ in parallel, and a broker merges them. **Caches** hold the results of popular queries and the postings of frequent terms. **Tiered** indexes search a small high-quality tier first and fall back to the full index only when needed.

Read IIR Chapter 7, Sections 7.1 and 7.2, then the Coursera lecture on fast search.`,
          resources: [
            IIR('Chapter 7, Computing scores in a complete search system', 'Sections 7.1 and 7.2: efficient scoring, inexact top-k, tiered indexes and the parts of a full engine.', true),
            TRS('Week 2: "System Implementation: Fast Search".'),
            { title: 'Pyserini', url: 'https://github.com/castorini/pyserini', type: 'tool', cost: 'free', provider: 'University of Waterloo (Castorini group)', note: 'A Python interface to the Lucene-based Anserini toolkit, with prebuilt indexes for standard collections. Useful later as a reference engine to compare your own against (it needs Java 21).' },
          ],
          relatedLessons: ['algorithms-for-data-science/trees-and-hashing/heaps-and-top-k'],
          exercises: [
            {
              slug: 'taat-daat',
              title: 'TAAT and DAAT, same answer',
              prompt: `Add two search methods to your Cranfield engine, one term-at-a-time with a dictionary of accumulators and one document-at-a-time with cursors and \`heapq\` for the top 10, both scoring BM25 ($k_1 = 1.2$, $b = 0.75$).`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Assert they return identical top-10 lists for all 225 queries, comparing scores to within $10^{-9}$ and breaking ties by document ID.`,
                  answer: `DAAT keeps one cursor per query term, scores the smallest current document ID, advances the cursors on it, and keeps a size-10 min-heap of \`(score, -doc)\` so that a larger item is a better result and ties go to the smaller ID. Sort the TAAT accumulators by \`(-score, doc)\`. The lists agree on all 225 queries; if they do not, the usual cause is a different tie-break or adding a term's weight twice for a repeated query word.`,
                },
                {
                  prompt: `Report the peak number of accumulators for the longest query and the mean query time of each method.`,
                  answer: `The longest query is number 137, with 22 distinct terms after analysis, and TAAT needs 1,055 accumulators for it: three quarters of the collection. In Python, TAAT takes about 1.5 ms per query and DAAT about 4 ms. DAAT does more Python work per posting, but it needs memory only for the cursors and the heap; that, not speed, is why engines use it on large collections.`,
                },
              ],
            },
            {
              slug: 'maxscore',
              title: 'Skip with MaxScore',
              prompt: `Precompute the BM25 upper bound $U_w$ of every term (its largest contribution to any document). Implement MaxScore for top-10 retrieval: sort query terms by $U_w$, maintain $\\theta$, and stop scoring documents that contain only "non-essential" terms whose bounds sum to at most $\\theta$.`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `Verify the top 10 equals exhaustive DAAT on all 225 Cranfield queries.`,
                  answer: `Sort terms by increasing bound and keep prefix sums. Terms whose prefix sum is at most $\\theta$ (the score of the 10th result) are non-essential: a document that contains only them cannot enter the top 10. Take candidates only from the essential lists, then probe the non-essential lists for that document, stopping as soon as score plus remaining bounds is at most $\\theta$. Use the same tie-break as your DAAT (larger score, then smaller ID) and the two agree on all 225 queries.`,
                },
                {
                  prompt: `Report the fraction of postings you actually scored.`,
                  answer: `A straightforward implementation scores about 45% of the postings of the query terms; yours may differ by some points, depending on how you count probes into non-essential lists. The saving would be larger on a big collection with short queries, where $\\theta$ rises quickly and many long lists become non-essential.`,
                },
              ],
            },
            {
              slug: 'heap-cost',
              title: 'Heap versus sort',
              prompt: `Generate 5 million random scores with NumPy.`,
              kind: 'simulation',
              difficulty: 1,
              parts: [
                {
                  prompt: `Time (a) a full \`sorted\` of a Python list, (b) \`heapq.nlargest(10, ...)\`, and (c) \`numpy.argpartition\` followed by sorting the top 10.`,
                  answer: `On a laptop, roughly: (a) 1.3 s, (b) 0.09 s, (c) 0.04 s. Your times will differ, but the order should not. All three must return the same 10 scores.`,
                },
                {
                  prompt: `Compare with the operation counts $P \\log_2 P$ and $P \\log_2 k$.`,
                  answer: `$P \\log_2 P = 5 \\times 10^6 \\times 22.3 \\approx 1.1 \\times 10^8$ and $P \\log_2 k = 5 \\times 10^6 \\times 3.3 \\approx 1.7 \\times 10^7$, a factor of about 7. The measured gap between (a) and (b) is larger, because on random input most scores are rejected after one comparison with the heap's minimum, so the heap costs nearer $P$ than $P \\log_2 k$.`,
                },
                {
                  prompt: `Explain why (c) can beat (b) even though its asymptotic cost is the same or worse.`,
                  answer: `\`argpartition\` (introselect) is linear on average, like the heap, and in the worst case it is no better. But it runs in compiled code over a contiguous float64 array, while \`heapq.nlargest\` loops in Python over 5 million boxed float objects. Constant factors (interpreter overhead and memory layout) decide the race, not the big-O.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the main memory difference between TAAT and DAAT?',
              answerOutline: 'TAAT keeps an accumulator for every document in the union of the postings; DAAT finishes each document before moving on, so it needs only the cursors and the top-k heap.',
            },
            {
              question: 'Why does a min-heap of size k suit top-k retrieval?',
              answerOutline: 'Its root is the current k-th best score; each new score is compared with the root in O(1) and inserted in O(log k) only if it is better, so the total is O(P log k).',
            },
            {
              question: 'When can MaxScore or WAND skip a document safely?',
              answerOutline: 'When the sum of the score upper bounds of the query terms the document can contain is no larger than the current k-th best score, so it cannot enter the top k.',
            },
          ],
          quiz: [
            {
              question: 'A three-term query has postings of 1,000,000, 200,000 and 50,000 documents. With TAAT scoring, at most how many accumulators can exist?',
              options: ['50,000', '1,000,000', '1,250,000', '10, one per result'],
              answer: 2,
              explanation:
                'Each document in any of the lists can get an accumulator, so the maximum is the size of the union, at most $1{,}000{,}000 + 200{,}000 + 50{,}000 = 1{,}250{,}000$ if the lists do not overlap. 1,000,000 would hold only if the shorter lists were contained in the longest. 50,000 is an AND-style bound, which does not apply to ranked retrieval.',
            },
            {
              question: 'Terms A, B and C have score upper bounds 2.1, 0.7 and 0.4. The current 10th best score is $\\theta = 1.0$. Which documents can be skipped without computing their scores?',
              options: [
                'Every document that does not contain A',
                'Documents that contain only B, or only C',
                'Documents that contain only C',
                'None: every candidate must be scored',
              ],
              answer: 1,
              explanation:
                'A document with only B can score at most 0.7, and one with only C at most 0.4, both below 1.0, so neither can enter the top 10. A document with both B and C can reach 1.1, so it must still be scored. Skipping every document without A would drop those.',
            },
            {
              question: 'What distinguishes document-at-a-time from term-at-a-time processing?',
              options: [
                'DAAT computes each document\'s full score before moving to the next document; TAAT adds one term\'s contributions to all documents before moving to the next term',
                'DAAT only works for Boolean queries',
                'TAAT returns approximate results and DAAT exact ones',
                'DAAT reads postings in random order',
              ],
              answer: 0,
              explanation:
                'Both give exactly the same scores; they traverse the same postings in a different order. DAAT walks all lists in parallel by document ID, which keeps memory small and makes skipping natural. TAAT walks one list at a time and needs accumulators.',
            },
            {
              question: 'A ranked query has terms with document frequencies 60,000, 25,000 and 4,000. With TAAT scoring, what is the smallest number of accumulators it can need?',
              options: ['4,000', '89,000', '29,000', '60,000'],
              answer: 3,
              explanation:
                'Every document in the longest list gets an accumulator, so at least 60,000 are needed, and that happens when the two shorter lists lie inside it. The most is 89,000, when no lists overlap. 4,000 is the most an AND query could return, but ranked retrieval scores documents that match any term.',
            },
            {
              question: 'Query X is one term with document frequency 100,000. Query Y has three terms with document frequencies 500, 300 and 200. Which needs more TAAT accumulators?',
              options: [
                'X, which needs 100,000, while Y needs at most 1,000, so the longer query needs fewer',
                'Y, because every extra query term adds accumulators',
                'Both need the same number, because accumulators depend only on the number of results shown',
                'Y needs exactly three times as many as X',
              ],
              answer: 0,
              explanation:
                'Accumulators count documents that contain at least one query term, which depends on the document frequencies, not on how many terms there are. Y\'s union is at most $500 + 300 + 200 = 1{,}000$ documents. The tempting idea that longer queries always need more accumulators ignores how rare the terms are.',
            },
          ],
        },
        {
          slug: 'precision-recall-and-f-measure',
          title: 'Precision, recall and the F measure',
          summary:
            'Evaluation needs a test collection: documents, queries and human relevance judgements. For a set of results, precision asks how much of it is relevant, recall how much of the relevant material it found, and F combines them.',
          estimatedMinutes: 120,
          objectives: [
            'Describe the Cranfield evaluation paradigm and what a test collection contains',
            'Compute precision, recall and F for a set of results, from rates or straight from TP, FP and FN',
            'Explain the precision-recall trade-off with examples',
            'Use F-beta to weight recall or precision',
            'Choose a measure that matches a user task',
          ],
          concepts: [
            'Test collection: documents, queries, relevance judgements (qrels)',
            'Cranfield paradigm',
            'Precision',
            'Recall',
            'Precision-recall trade-off',
            'F1 as a harmonic mean',
            'F-beta',
            'Precision at k and recall at k',
          ],
          explanation: `You cannot tell whether BM25 beats query likelihood by looking at a few results. You need a **test collection**: a fixed set of documents, a set of queries (topics) and **relevance judgements** (qrels) made by people, saying which documents are relevant to which query. Systems are run on the queries and their output is scored against the qrels. This is the **Cranfield paradigm**, named after Cyril Cleverdon's experiments at Cranfield in the 1960s, which produced the collection you use in this course. Its great virtue is that experiments are repeatable and cheap once the judgements exist.

For a **set** of retrieved documents:

$$\\text{precision} = \\frac{|\\text{relevant} \\cap \\text{retrieved}|}{|\\text{retrieved}|}, \\qquad \\text{recall} = \\frac{|\\text{relevant} \\cap \\text{retrieved}|}{|\\text{relevant}|}.$$

**Worked example.** A system returns 20 documents, 8 of them relevant, and the qrels list 32 relevant documents for the query. Precision is $8/20 = 0.40$ and recall is $8/32 = 0.25$.

The two pull against each other. Return more documents and recall can only rise while precision usually falls. Returning the whole collection gives recall 1 and precision equal to the fraction of relevant documents, which is tiny.

The **F measure** combines them with a harmonic mean, which is dominated by the smaller value:

$$F_1 = \\frac{2PR}{P + R}, \\qquad F_\\beta = \\frac{(1 + \\beta^2)PR}{\\beta^2 P + R}.$$

In the example $F_1 = 2(0.4)(0.25)/0.65 = 0.308$. The arithmetic mean would be 0.325, and for "return everything" ($P \\approx 0$, $R = 1$) it would be about 0.5, which rewards a useless system. $F_1$ is near 0 there. $\\beta > 1$ weights recall more, as in legal discovery or a systematic medical review, where missing a relevant document is costly. $\\beta < 1$ weights precision, as in web search, where the user reads only a few results.

In counts, with $P = \\text{TP}/(\\text{TP} + \\text{FP})$ and $R = \\text{TP}/(\\text{TP} + \\text{FN})$, the formula simplifies to $F_1 = 2\\text{TP}/(2\\text{TP} + \\text{FP} + \\text{FN})$. The example has TP = 8, FP = 12 and FN = 24, so $F_1 = 16/52 = 0.308$ again. For fixed precision, $F_1$ is largest at $R = 1$, so a system with $P = 0.5$ cannot reach $F_1 = 0.75$: even with $R = 1$, $F_1 = 2(0.5)/1.5 = 2/3$.

For rankings, the same measures are applied to the top $k$: **P@k** and **R@k**. With 3 relevant documents in the top 10, P@10 = 0.3. P@10 matches a user who looks at the first page. It ignores order within the ten and anything below them, and the next lesson's measures fix both.

Watch out for recall's denominator. It counts every relevant document in the collection, including those your system never returned, so recall needs complete judgements, which large collections cannot afford. The last lesson of this module returns to that problem.

Read IIR Sections 8.1 to 8.3, then watch the Coursera lecture on evaluation basics.`,
          resources: [
            IIR('Chapter 8, Evaluation in information retrieval', 'Sections 8.1 to 8.3: test collections, precision, recall and the F measure.', true),
            TRS('Week 3: "Evaluation of TR Systems" and "Basic Measures".'),
            { title: 'Cranfield collection in ir_datasets', url: 'https://ir-datasets.com/cranfield.html', type: 'dataset', cost: 'free', provider: 'ir_datasets', note: 'The 1,400 documents, 225 queries and 1,837 judgements used throughout this course, loaded with one line of Python.' },
          ],
          exercises: [
            {
              slug: 'pr-by-hand',
              title: 'Precision and recall by hand',
              prompt: `A query has 12 relevant documents. System A returns 10 documents of which 6 are relevant; system B returns 30 of which 9 are relevant.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute precision, recall, $F_1$ and $F_2$ for both (expected $F_1$: A = 0.545, B = 0.429).`,
                  answer: `A: $P = 0.6$, $R = 6/12 = 0.5$, $F_1 = 2(0.3)/1.1 = 0.545$, $F_2 = 5PR/(4P + R) = 1.5/2.9 = 0.517$. B: $P = 0.3$, $R = 0.75$, $F_1 = 2(0.225)/1.05 = 0.429$, $F_2 = 1.125/1.95 = 0.577$.`,
                },
                {
                  prompt: `Say which system a patent examiner would prefer and which a casual user would prefer, and which measure captures each preference.`,
                  answer: `The patent examiner must not miss prior art, so prefers B's recall, and $F_2$, which weights recall more, ranks B first (0.577 against 0.517). The casual user reads a few results and wants them good, so prefers A's precision, and $F_1$ (or precision itself) ranks A first.`,
                },
              ],
            },
            {
              slug: 'load-cranfield-qrels',
              title: 'Load and inspect the Cranfield judgements',
              prompt: `Load Cranfield with \`ir_datasets\`. Note that the relevance codes run from 1 (complete answer) to 4 (minimum interest), with $-1$ for "no interest": treat codes 1 to 4 as relevant and $-1$ as not relevant.`,
              kind: 'data-analysis',
              difficulty: 1,
              parts: [
                {
                  prompt: `Count queries, judgements and relevant documents per query (median and maximum).`,
                  answer: `225 queries and 1,837 judgements (codes 1: 128, 2: 387, 3: 734, 4: 363, and $-1$: 225). Relevant documents per query: median 6, maximum 39, minimum 1 (mean 7.2). A frequent bug is to treat a larger code as more relevant; in Cranfield, 1 is the most relevant.`,
                },
                {
                  prompt: `Compute P@10 and R@10 for your BM25 run on every query, and report their means (expected P@10 about 0.23 with $k_1 = 1.2$, $b = 0.75$, stemming and stop words removed).`,
                  answer: `Mean P@10 is 0.232 and mean R@10 is 0.392. Recall at 10 is higher than precision because most queries have fewer than 10 relevant documents: with 6 relevant, even a perfect top 10 has P@10 = 0.6.`,
                },
              ],
            },
            {
              slug: 'pr-tradeoff-curve',
              title: 'Trace the trade-off',
              prompt: `For Cranfield query 1, compute precision and recall of your BM25 run after each of the top 100 ranks and plot recall on the x-axis against precision.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Draw the curve.`,
                  answer: `Query 1 has 28 relevant documents. The BM25 run finds them at ranks 1, 3, 4, 12, 13, 15, 20, 26, 27, 30, 34, 47, 85, 91 and 94. Precision starts at 1, is 0.3 at rank 10 (recall 0.107), and ends at 0.15 at rank 100 (recall 0.536). The curve is a sawtooth: each relevant document lifts precision, and each non-relevant one lowers it.`,
                },
                {
                  prompt: `Mark the cutoff that maximises $F_1$ and the one that maximises $F_2$.`,
                  answer: `$F_1$ peaks at rank 34 ($P = 0.324$, $R = 0.393$, $F_1 = 0.355$). $F_2$ peaks deeper, at rank 47 ($P = 0.255$, $R = 0.429$, $F_2 = 0.377$), because it values recall more.`,
                },
                {
                  prompt: `Write two sentences on why a single cutoff is a poor summary of a ranked list.`,
                  answer: `Different users stop at different depths, and the best cutoff depends on the measure and on the query (here 34 for $F_1$ but 47 for $F_2$). A ranked list's quality is the whole curve, so a measure that averages over all recall levels, such as average precision, summarises it better.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What are the three components of a test collection?',
              answerOutline: 'A document collection, a set of queries (topics), and relevance judgements linking queries to relevant documents.',
            },
            {
              question: 'Why does F use a harmonic mean rather than an arithmetic mean?',
              answerOutline: 'The harmonic mean is pulled towards the smaller value, so a system cannot score well by maximising one measure (for example returning everything for recall 1) while the other is near zero.',
            },
            {
              question: 'Why is recall hard to measure on a large collection?',
              answerOutline: 'Its denominator is the number of all relevant documents, which requires judging (in principle) every document for every query; large collections only judge a sample or pool.',
            },
          ],
          quiz: [
            {
              question: 'A system retrieves 20 documents, 8 of them relevant, and the query has 32 relevant documents in total. What are precision, recall and $F_1$?',
              options: [
                'P = 0.25, R = 0.4, F1 = 0.308',
                'P = 0.4, R = 0.25, F1 = 0.325',
                'P = 0.4, R = 0.25, F1 = 0.308',
                'P = 0.4, R = 0.25, F1 = 0.270',
              ],
              answer: 2,
              explanation:
                '$P = 8/20 = 0.4$ and $R = 8/32 = 0.25$, so $F_1 = 2(0.4)(0.25)/(0.4 + 0.25) = 0.2/0.65 = 0.308$. 0.325 is the arithmetic mean. 0.270 is $F_2$, which weights recall. The first option swaps precision and recall.',
            },
            {
              question: 'A law firm must find every document relevant to a lawsuit and can afford to have reviewers read thousands of documents. Which measure fits best?',
              options: ['Precision at 10', 'Recall, or $F_\\beta$ with $\\beta > 1$', '$F_\\beta$ with $\\beta < 1$', 'Precision of the top result'],
              answer: 1,
              explanation:
                'Missing a relevant document is the costly error here, and reading extra ones is affordable, so recall matters most. $F_\\beta$ with $\\beta > 1$ weights recall. The other options reward precision at the top, which suits a web searcher instead.',
            },
            {
              question: 'A system returns all 10,000 documents for a query that has 20 relevant ones. What are its recall and its $F_1$?',
              options: [
                'Recall 1 and $F_1 \\approx 0.004$',
                'Recall 1 and $F_1 = 0.5$',
                'Recall 0.002 and $F_1 = 0.002$',
                'Recall 1 and $F_1 = 1$',
              ],
              answer: 0,
              explanation:
                'Everything relevant is returned, so recall is 1, while precision is $20/10{,}000 = 0.002$. Then $F_1 = 2(0.002)(1)/1.002 \\approx 0.004$. The arithmetic mean would be about 0.5, which is why F uses the harmonic mean. 0.002 is the precision, not the recall.',
            },
            {
              question: 'A classifier has TP = 12, FP = 4 and FN = 20. What is its $F_1$?',
              options: ['0.5625', '0.333', '0.5', '0.75'],
              answer: 2,
              explanation:
                '$F_1 = 2\\text{TP}/(2\\text{TP} + \\text{FP} + \\text{FN}) = 24/48 = 0.5$. The same comes from $P = 12/16 = 0.75$ and $R = 12/32 = 0.375$: $2(0.75)(0.375)/1.125 = 0.5$. 0.5625 is the arithmetic mean of $P$ and $R$, 0.333 is $\\text{TP}/(\\text{TP} + \\text{FP} + \\text{FN})$ without the factor 2, and 0.75 is the precision.',
            },
            {
              question: 'A system\'s precision is 0.4. What is the highest $F_1$ it could possibly reach?',
              options: ['0.7', '0.571', '0.4', '1.0'],
              answer: 1,
              explanation:
                '$F_1$ grows with recall, so the best case is $R = 1$: $F_1 = 2(0.4)(1)/1.4 = 0.571$. 0.7 is the arithmetic mean of 0.4 and 1, which the harmonic mean never reaches unless $P = R$. No recall can lift $F_1$ to 1 while precision is 0.4.',
            },
          ],
        },
        {
          slug: 'average-precision-map-and-ndcg',
          title: 'Average precision, MAP and nDCG',
          summary:
            'Ranked lists need measures that care about order. Average precision rewards putting relevant documents early and finding them all; nDCG handles graded relevance with a discount for depth. Means over queries compare systems.',
          estimatedMinutes: 150,
          objectives: [
            'Compute average precision for a ranked list by hand',
            'Draw a precision-recall curve and interpolated precision, and explain why precision need not fall as recall rises',
            'Compute DCG and nDCG with graded relevance',
            'Explain MAP and why it is averaged over queries rather than documents',
            'Choose between MAP, P@10 and nDCG@10 for a task',
          ],
          concepts: [
            'Average precision (AP)',
            'Mean average precision (MAP)',
            'Precision-recall curve',
            'Interpolated precision',
            'Graded relevance',
            'Discounted cumulative gain (DCG)',
            'Normalised DCG (nDCG@k)',
            'Macro-averaging over queries',
          ],
          explanation: `**Average precision** (AP) averages the precision at each rank where a relevant document appears, over **all** relevant documents for the query, $R$:

$$\\text{AP} = \\frac{1}{R}\\sum_{k:\\ \\text{doc at } k \\text{ relevant}} P@k.$$

A relevant document that is never retrieved contributes 0. That is how AP punishes low recall. With 4 relevant documents in the collection, a system whose only relevant result is at rank 2 has AP $= (1/2)/4 = 1/8$, not $1/2$, and one with relevant results at ranks 1 and 2 has AP $= (1 + 1)/4 = 1/2$.

**Worked example.** Ten results with relevant documents at ranks 1, 3, 4 and 7, and one more relevant document that was never retrieved, so $R = 5$. The precisions at those ranks are $1/1$, $2/3$, $3/4$ and $4/7$, so AP $= (1 + 0.667 + 0.75 + 0.571)/5 = 0.598$. Moving the relevant document at rank 7 up to rank 5 raises its term from $4/7$ to $4/5$, and AP rises to 0.643. Each relevant document's contribution depends on everything above it, so AP rewards putting relevant documents early.

**MAP** is the mean of AP over the queries of a test collection. Every query counts equally, however many relevant documents it has. On Cranfield, BM25 reaches a MAP of 0.305 in the MP 1 reference run. Because a few hard queries with AP near 0 can hide behind easy ones, some studies also report the geometric mean (GMAP).

The **precision-recall curve** plots precision against recall after each rank. It zigzags, rising at each relevant document and falling in between. **Interpolated precision** at recall $r$ is the highest precision at any recall $\\ge r$, which gives a staircase that is easier to average across queries.

Read the curve with recall on the x-axis and precision on the y-axis. The ideal system has precision 1 at every recall level, a horizontal line at the top. Precision need not fall as recall rises: with relevant documents at ranks 1, 4 and 5, precision is $1/3$ at rank 3 and $3/5$ at rank 5. For the same reason P@10 is not always above P@20, and a higher P@10 does not guarantee a higher AP.

\`\`\`interactive
text-eval
{"grades": [1, 0, 1, 1, 0, 0, 1, 0, 0, 0], "missing": 1, "title": "Average precision and the PR curve", "caption": "This is the worked example: AP = 0.598. Click rank 5 to mark it relevant and rank 7 to unmark it, and AP rises to 0.643. Set 'never retrieved' to 0 and watch AP and recall jump. Then move the cutoff k and see that P@k and nDCG@k change but AP does not."}
\`\`\`

**Graded relevance.** Judges often grade documents: 0 not relevant, 1 partly, 2 highly, 3 perfect. **Discounted cumulative gain** adds each document's gain, discounted by the log of its rank:

$$\\text{DCG@}k = \\sum_{i=1}^{k} \\frac{g_i}{\\log_2(i + 1)}, \\qquad \\text{nDCG@}k = \\frac{\\text{DCG@}k}{\\text{IDCG@}k},$$

where IDCG is the DCG of the ideal ordering of all judged documents. For grades (3, 2, 0, 1) at ranks 1 to 4, DCG $= 3 + 2/1.585 + 0 + 1/2.322 = 4.693$. The ideal order (3, 2, 1, 0) gives 4.762, so nDCG@4 $= 0.985$. Many systems use the gain $2^{g} - 1$ instead of $g$, which rewards top grades more. Always say which you used.

\`\`\`interactive
text-eval
{"graded": true, "grades": [3, 2, 0, 1, 0, 2, 0, 0], "missing": 0, "k": 4, "curve": false, "title": "nDCG with graded relevance", "caption": "nDCG@4 is 0.824 here, because the ideal list would put the grade-2 document from rank 6 in the top four. Click rank 3 twice to give it grade 2 and nDCG@4 rises to 0.930. Then set k to 8 and compare."}
\`\`\`

Which measure? **P@10** and **nDCG@10** model a user who reads one page. **MAP** rewards finding everything and suits recall-oriented tasks and research comparisons.

Read IIR Section 8.4, then compute these measures with ir-measures or trec_eval and check that they agree with your own code.`,
          resources: [
            IIR('Chapter 8, Evaluation in information retrieval', 'Section 8.4: evaluation of ranked results, including interpolated precision, MAP, R-precision and NDCG.', true),
            TRS('Week 3: "Evaluating Ranked Lists" parts 1 and 2, and "Multi-Level Judgements".'),
            { title: 'ir-measures', url: 'https://ir-measur.es/', type: 'tool', cost: 'free', provider: 'MacAvaney, Macdonald and Ounis', note: 'One Python interface to trec_eval and other evaluation tools. Use it to check your own AP and nDCG code.' },
          ],
          exercises: [
            {
              slug: 'ap-by-hand',
              title: 'AP and nDCG by hand',
              prompt: `A query has 4 relevant documents. A system returns relevant documents at ranks 1, 2 and 5 of its top 10, and never retrieves the fourth. Check every number in the widget.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute AP (expected 0.65).`,
                  answer: `Precision at the relevant ranks is $1/1$, $2/2$ and $3/5$. Divide by all 4 relevant documents, so the missing one counts as 0: $(1 + 1 + 0.6)/4 = 0.65$.`,
                },
                {
                  prompt: `Compute P@5.`,
                  answer: `$3/5 = 0.6$.`,
                },
                {
                  prompt: `Compute binary nDCG@5.`,
                  answer: `DCG $= 1 + 1/\\log_2 3 + 1/\\log_2 6 = 1 + 0.631 + 0.387 = 2.018$. The ideal list puts the 4 relevant documents at ranks 1 to 4: $1 + 0.631 + 0.5 + 0.431 = 2.562$. nDCG@5 $= 2.018/2.562 = 0.788$.`,
                },
                {
                  prompt: `Compute nDCG@5 if the three retrieved relevant documents have grades 1, 3 and 2 in rank order and the missing one has grade 3, using linear gain.`,
                  answer: `DCG $= 1 + 3/\\log_2 3 + 2/\\log_2 6 = 1 + 1.893 + 0.774 = 3.667$. The ideal order is 3, 3, 2, 1: $3 + 1.893 + 1 + 0.431 = 6.323$. nDCG@5 $= 3.667/6.323 = 0.580$, lower than the binary value, because the best document is at rank 2 and another grade-3 document is missing.`,
                },
              ],
            },
            {
              slug: 'eval-module',
              title: 'Write an evaluation module and check it',
              prompt: `Write \`evaluate(run, qrels, k=10)\` returning per-query AP, P@k, R@k and nDCG@k (linear gain, ideal from all judged documents), where \`run\` maps query IDs to ranked document IDs and \`qrels\` maps query IDs to {doc: grade}.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Write the function.`,
                  answer: `For each query: walk the ranking once, counting hits; add $\\text{hits}/i$ to a sum at each relevant rank $i$, and divide by the number of relevant documents for AP. P@k and R@k are hits in the top $k$ over $k$ and over the number relevant. For nDCG, DCG is $\\sum_{i \\le k} g_i / \\log_2(i + 1)$, and the ideal DCG uses all judged grades sorted in decreasing order, retrieved or not.`,
                },
                {
                  prompt: `Check against \`ir_measures\` (\`AP\`, \`P@10\`, \`nDCG@10\`) on your Cranfield BM25 run: every per-query value should agree to within $10^{-6}$ once you pass the same grades (use $5 - \\text{code}$ for codes 1 to 4). Expected means: MAP 0.305, nDCG@10 0.365, P@10 0.232.`,
                  answer: `The means come out as MAP 0.305, nDCG@10 0.365 and P@10 0.232. \`ir_measures\` uses gain equal to the grade by default for nDCG, so pass the $5 - \\text{code}$ grades to both. If a few queries differ by up to about $10^{-4}$ in AP or nDCG, look at ties: trec_eval-style tools order documents with equal scores by document ID in reverse string order, not by your rank. Break ties the same way and the per-query values agree exactly.`,
                },
              ],
            },
            {
              slug: 'measures-disagree',
              title: 'When measures disagree',
              prompt: `Answer each case for a query with 5 relevant documents and rankings of 10 documents.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Construct two rankings such that ranking A has higher P@10 but lower AP than ranking B, and explain it in one sentence.`,
                  answer: `For example, A has relevant documents at ranks 6 to 10 and B at ranks 1 and 2 only. A: P@10 $= 0.5$, AP $= (1/6 + 2/7 + 3/8 + 4/9 + 5/10)/5 = 0.354$. B: P@10 $= 0.2$, AP $= (1 + 1)/5 = 0.4$. P@10 ignores order within the top 10, while AP rewards putting relevant documents first.`,
                },
                {
                  prompt: `Construct two rankings with equal AP but different nDCG@10 under graded judgements, and explain it in one sentence.`,
                  answer: `Let one relevant document have grade 3 and the other four grade 1. Both rankings have relevant documents at ranks 1 and 3 only, so both have AP $= (1 + 2/3)/5 = 0.333$. A puts the grade-3 document first: DCG $= 3 + 1/2 = 3.5$. B puts it third: DCG $= 1 + 3/2 = 2.5$. The ideal DCG is $3 + 0.631 + 0.5 + 0.431 + 0.387 = 4.949$, so nDCG@10 is 0.707 for A and 0.505 for B. AP sees only relevant or not; nDCG also sees how relevant.`,
                },
                {
                  prompt: `Say which measure you would report for a question-answering product and why.`,
                  answer: `nDCG at a small cutoff (or a top-heavy measure such as reciprocal rank): a question-answering user reads one or two results, and a complete answer is worth more than a partial one. AP and P@10 count results far below where the user stops.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does AP divide by the total number of relevant documents rather than the number retrieved?',
              answerOutline: 'So that relevant documents never retrieved count as zero precision; otherwise a system could get high AP by retrieving one relevant document at rank 1 and nothing else.',
            },
            {
              question: 'What does the discount in DCG model?',
              answerOutline: 'That a user is less likely to see, and gains less from, a document further down the list; the gain is divided by log2(rank + 1).',
            },
            {
              question: 'Why is nDCG normalised by the ideal DCG?',
              answerOutline: 'Queries differ in how many relevant documents they have and of what grades, so raw DCG is not comparable across queries; dividing by the best possible DCG puts each query on a 0-1 scale.',
            },
          ],
          quiz: [
            {
              question: 'A query has 4 relevant documents. A system ranks relevant documents at positions 1, 2 and 5, and never retrieves the fourth. What is its average precision?',
              options: ['0.867', '0.6', '0.65', '0.75'],
              answer: 2,
              explanation:
                'The precisions at the relevant ranks are $1/1$, $2/2$ and $3/5$. Their sum, $2.6$, is divided by all 4 relevant documents, so AP $= 0.65$. Dividing by the 3 retrieved ones gives 0.867, which ignores the missed document. 0.6 is P@5.',
            },
            {
              question: 'The top four results have grades (3, 2, 0, 1) and these are the only relevant documents. With linear gain and a $\\log_2(i+1)$ discount, what is nDCG@4?',
              options: ['0.985', '0.897', '1.0', '0.75'],
              answer: 0,
              explanation:
                'DCG $= 3/1 + 2/1.585 + 0/2 + 1/2.322 = 3 + 1.262 + 0 + 0.431 = 4.693$. The ideal order (3, 2, 1, 0) gives $3 + 1.262 + 0.5 = 4.762$. The ratio is 0.985. It is not 1.0 because the grade-1 document sits at rank 4 instead of rank 3.',
            },
            {
              question: 'MAP is computed by averaging AP over queries. Why average per query rather than pooling all relevant documents across queries?',
              options: [
                'Pooling would make the computation too slow',
                'Because each query has the same number of relevant documents',
                'Pooling is the same thing, so it does not matter',
                'So every query, and so every user need, counts equally, instead of letting queries with many relevant documents dominate',
              ],
              answer: 3,
              explanation:
                'Averaging per query (macro-averaging) treats each information need as one unit. Pooling relevant documents (micro-averaging) would weight a query with 100 relevant documents fifty times more than one with 2. Queries differ widely in their number of relevant documents, so the two are not the same.',
            },
            {
              question: 'Ranking X has relevant documents at ranks 1 to 3 and nothing else. Ranking Y has relevant documents at ranks 6 to 10. Both queries have 5 relevant documents. Which is true?',
              options: [
                'X has higher P@10 and higher AP',
                'X has lower P@10 but higher AP',
                'Both have the same P@10',
                'Y has higher AP because it finds more relevant documents',
              ],
              answer: 1,
              explanation:
                'P@10 is 0.3 for X and 0.5 for Y. AP is $(1 + 1 + 1)/5 = 0.6$ for X and $(1/6 + 2/7 + 3/8 + 4/9 + 5/10)/5 = 0.354$ for Y. AP rewards X\'s early placement even though Y found more, and P@10 ignores order within the top 10.',
            },
            {
              question: 'A query has 3 relevant documents, and a ranking puts them at ranks 1, 4 and 5. Which statement about its precision as recall grows is true?',
              options: [
                'Precision can only fall as recall rises, so this ranking cannot exist',
                'Precision is 1 at every relevant document',
                'Recall falls between rank 3 and rank 5',
                'Precision rises from 0.333 at rank 3 (recall 1/3) to 0.6 at rank 5 (recall 1), so precision is not monotone in recall',
              ],
              answer: 3,
              explanation:
                'After rank 3 one of three results is relevant, $P = 1/3$; after rank 5 three of five are, $P = 0.6$, while recall went from 1/3 to 1. Precision falls between relevant documents and jumps at each one, so the raw curve zigzags. Recall never falls as you go down a list.',
            },
            {
              question: 'A system has P@10 = 0.4 for a query with plenty of relevant documents. Which values of P@20 are possible?',
              options: [
                'Only values of at most 0.4, because precision falls with depth',
                'Any value from 0.2 to 0.7',
                'Exactly 0.2',
                'Only values of at least 0.4',
              ],
              answer: 1,
              explanation:
                'The top 10 hold 4 relevant documents, and ranks 11 to 20 can add anywhere from 0 to 10 more, so P@20 runs from $4/20 = 0.2$ to $14/20 = 0.7$. Precision usually falls with depth, but nothing forces it to, so P@10 is not always above P@20.',
            },
          ],
        },
        {
          slug: 'test-collections-pooling-and-significance',
          title: 'Test collections, pooling and significance tests',
          summary:
            'Large collections cannot be judged exhaustively, so TREC judges a pool of the top results from many systems. A difference in MAP between two systems is only meaningful if a paired test across queries says it is unlikely to be chance.',
          estimatedMinutes: 140,
          objectives: [
            'Explain pooling and the bias it introduces against systems that were not in the pool',
            'Describe how disagreement between assessors affects comparisons',
            'Run a paired t-test, a sign test and a randomisation test on per-query scores',
            'Interpret a p-value and an effect size for a system comparison',
            'Avoid tuning and testing on the same queries',
          ],
          concepts: [
            'TREC and shared evaluation campaigns',
            'Pooling to depth k',
            'Unjudged documents and pool bias',
            'Assessor disagreement',
            'Paired comparison over queries',
            'Paired t-test',
            'Sign test and randomisation test',
            'Multiple comparisons and held-out queries',
          ],
          explanation: `Cranfield's 1,400 documents could be judged for every query. TREC collections have millions. Since 1992, the Text REtrieval Conference (run by NIST) has built collections by **pooling**: each participating system submits a ranking per topic, the top $k$ documents (often 100) from every run are merged into a pool, and only the pool is judged. Documents outside the pool are assumed not relevant.

Pooling works because good systems find most relevant documents near the top, and many diverse systems cover each other's gaps. It has a known **bias**: a new system that finds relevant documents nobody else found has them counted as non-relevant, and is underrated. Check the fraction of your top 10 that is judged (judged@10). On TREC-COVID, a BM25 run in this course's tests had about 95% of its top 10 judged, which is high enough to trust nDCG@10.

People also disagree about relevance. Studies by Voorhees found that two assessors agree on only part of the relevant set, yet the **ranking of systems** stays largely stable across assessors. Evaluation compares systems more reliably than it measures absolute quality.

**Is a difference real?** Suppose BM25 has a MAP of 0.305 and Dirichlet query likelihood 0.290 on Cranfield's 225 queries. The difference could come from a few queries. Because both systems answer the same queries, use a **paired** test on the per-query differences $\\delta_i = \\text{AP}_A(i) - \\text{AP}_B(i)$:

- **Paired t-test**: $t = \\bar\\delta / (s_\\delta/\\sqrt{n})$ with $n - 1$ degrees of freedom. For BM25 against Dirichlet ($\\mu = 300$) on Cranfield, $t = 4.02$ with 224 degrees of freedom and $p \\approx 8 \\times 10^{-5}$: a small but consistent difference.
- **Sign test**: count the queries where A wins. Under the null hypothesis each is a coin flip, so with 20 queries and 15 wins the two-sided $p$ is $2\\,P(X \\ge 15) = 0.041$. It ignores the size of each difference.
- **Randomisation (permutation) test**: flip the sign of each $\\delta_i$ at random many times and count how often the mean is as large as observed. It makes the fewest assumptions and is widely recommended.

A p-value says how surprising the difference would be if the systems were equal. It does not say the difference matters to users, so report the mean difference and a confidence interval alongside it.

Two habits protect you. Tune parameters on one set of queries and report results on another, or the comparison is optimistic. And if you compare many variants, some will look significant by chance, so correct for multiple comparisons or confirm on fresh queries.

Read IIR Sections 8.2 and 8.5, then Sakai's or Smucker's papers on significance testing if you want depth.`,
          resources: [
            IIR('Chapter 8, Evaluation in information retrieval', 'Sections 8.2 (standard test collections and pooling) and 8.5 (assessing relevance, kappa).', true),
            { title: 'Text REtrieval Conference (TREC)', url: 'https://trec.nist.gov/', type: 'documentation', cost: 'free', provider: 'NIST', note: 'Browse the past tracks and their overview papers to see how collections, pools and measures are designed.' },
            { title: 'trec_eval', url: 'https://github.com/usnistgov/trec_eval', type: 'tool', cost: 'free', provider: 'NIST', note: 'The reference evaluation program for TREC run and qrels files. Its README lists every measure it computes.' },
          ],
          relatedLessons: ['probability-statistics/hypothesis-testing-and-regression/hypothesis-testing-and-p-values', 'probability-statistics/estimation-and-confidence/bootstrap-resampling'],
          exercises: [
            {
              slug: 'three-tests',
              title: 'Three significance tests on Cranfield',
              prompt: `Using per-query AP for BM25 ($k_1 = 1.2$, $b = 0.75$) and Dirichlet query likelihood ($\\mu = 300$) on all 225 Cranfield queries, run three significance tests.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `A paired t-test with \`scipy.stats.ttest_rel\` (expected $t \\approx 4.0$, $p \\approx 8 \\times 10^{-5}$).`,
                  answer: `MAP is 0.305 for BM25 and 0.290 for Dirichlet, a mean difference of 0.0152. \`ttest_rel\` gives $t = 4.02$, $p = 8.0 \\times 10^{-5}$.`,
                },
                {
                  prompt: `A sign test with \`scipy.stats.binomtest\`.`,
                  answer: `BM25 wins on 141 queries, loses on 67 and ties on 17. Drop the ties: \`binomtest(141, 208).pvalue\` $\\approx 3 \\times 10^{-7}$.`,
                },
                {
                  prompt: `A randomisation test with 100,000 random sign flips using \`default_rng(0)\`.`,
                  answer: `Flip the sign of each difference at random and count how often $|\\text{mean}|$ is at least the observed 0.0152. About 6 of the 100,000 are, so $p \\approx 6 \\times 10^{-5}$, close to the t-test.`,
                },
                {
                  prompt: `Report the mean difference and a 95% bootstrap confidence interval for it.`,
                  answer: `Mean difference 0.0152. Resampling the 225 differences 10,000 times gives a 95% percentile interval of about $[0.008, 0.023]$, which excludes 0.`,
                },
                {
                  prompt: `Repeat on the first 20 queries only and explain why the conclusion changes.`,
                  answer: `On queries 1 to 20 the mean difference is 0.022, larger than before, but $t = 1.54$ ($p = 0.14$), the sign test has 12 wins and 6 losses ($p = 0.24$), the randomisation test gives $p \\approx 0.15$, and the bootstrap interval, about $[-0.002, 0.051]$, includes 0. With 20 queries the per-query variation swamps an effect of this size; no test can call it significant. The effect did not vanish; the evidence for it is too thin.`,
                },
              ],
            },
            {
              slug: 'simulate-pool-bias',
              title: 'Simulate pool bias',
              prompt: `On Cranfield, pretend only three runs exist (BM25, Dirichlet and TF-IDF from earlier lessons). Build a depth-10 pool per query from them and keep only judgements for pooled documents, treating everything else as not relevant.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Evaluate a fourth run (BM25 without stemming) against both the full and the pooled qrels, and report its MAP under each.`,
                  answer: `The pool has about 14.7 documents per query and holds only 44% of the relevant documents. The unstemmed BM25 run has MAP 0.279 on the full qrels and 0.417 on the pooled ones. Everyone's MAP rises with the pooled qrels, because AP divides by fewer known relevant documents: BM25 goes from 0.305 to 0.466, Dirichlet from 0.290 to 0.448 and TF-IDF from 0.277 to 0.427.`,
                },
                {
                  prompt: `Report the fraction of its top 10 that was judged.`,
                  answer: `About 76% of the new run's top 10 is in the pool. The other 24% count as non-relevant whatever they are.`,
                },
                {
                  prompt: `Explain why it is underrated.`,
                  answer: `On the full qrels the new run is third, ahead of TF-IDF (0.279 against 0.277). On the pooled qrels it is last (0.417 against 0.427), and it gains 0.138 while the pooled runs gain 0.150 to 0.161. Relevant documents that only it found were never judged, so they count against it, while the pooled runs are rewarded for exactly the documents that defined the pool. This is why TREC pools many diverse runs, and why reusing a pool to evaluate a new kind of system needs care.`,
                },
              ],
            },
            {
              slug: 'sign-test-by-hand',
              title: 'A sign test by hand',
              prompt: `System B beats system A on 15 of 20 queries and loses on 5.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the two-sided sign-test p-value from the binomial distribution by hand (expected 0.041).`,
                  answer: `Under the null hypothesis each query is a fair coin. $P(X \\ge 15) = (15504 + 4845 + 1140 + 190 + 20 + 1)/2^{20} = 21{,}700/1{,}048{,}576 = 0.0207$, the coefficients being $\\binom{20}{15}$ to $\\binom{20}{20}$. Doubling for a two-sided test gives $0.041$.`,
                },
                {
                  prompt: `Suppose instead that B wins 11 of 20: compute the p-value.`,
                  answer: `$P(X \\ge 11) = (167960 + 125970 + 77520 + 38760 + 15504 + 4845 + 1140 + 190 + 20 + 1)/2^{20} = 431{,}910/1{,}048{,}576 = 0.412$, so the two-sided p-value is $0.824$.`,
                },
                {
                  prompt: `Say what you would write in a report about each result.`,
                  answer: `For 15 of 20: "B outperformed A on 15 of 20 queries (two-sided sign test, $p = 0.041$)", significant at the 5% level, but say that the sign test ignores the size of the differences and that 20 queries is a small sample. For 11 of 20: "no evidence of a difference ($p = 0.82$)". Do not write that the systems are equal: a non-significant result with 20 queries cannot rule out a real difference.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is pooling and what bias does it introduce?',
              answerOutline: 'Judging only the union of the top-k results of the participating runs. Relevant documents found only by a new system are unjudged and counted as non-relevant, so new systems are underrated.',
            },
            {
              question: 'Why use a paired test across queries?',
              answerOutline: 'Query difficulty varies far more than the difference between systems; pairing compares both systems on the same query, removing that variation.',
            },
            {
              question: 'What does a small p-value not tell you?',
              answerOutline: 'Whether the difference is large or useful, or whether it would hold on other queries or collections; report the effect size with a confidence interval too.',
            },
          ],
          quiz: [
            {
              question: 'System B beats system A on 15 of 20 queries and loses on the other 5. What is the two-sided sign-test p-value?',
              options: ['About 0.021', 'About 0.75', 'About 0.0001', 'About 0.041'],
              answer: 3,
              explanation:
                'Under the null each query is a fair coin flip, so $P(X \\ge 15) = 21{,}700/1{,}048{,}576 = 0.0207$ for 20 flips. Two-sided doubles it to 0.041. 0.021 is the one-sided value. 0.75 is the win rate, not a probability under the null.',
            },
            {
              question: 'A TREC pool was built from the top 100 documents of 30 runs. A new system retrieves at rank 3 a relevant document that no pooled run retrieved. How is it scored?',
              options: [
                'As relevant, because evaluation detects it automatically',
                'It is excluded from the ranking before scoring',
                'As not relevant, because unjudged documents count as non-relevant, so the new system is underrated',
                'The whole query is discarded',
              ],
              answer: 2,
              explanation:
                'Only pooled documents were judged, and standard tools treat unjudged ones as non-relevant. That is the pool bias against novel systems. Measures such as judged@k, or ones that ignore unjudged documents, help to detect or reduce it.',
            },
            {
              question: 'You try 40 parameter settings on the same 50 queries and report the best one as "significantly better than BM25 ($p = 0.03$)". What is the main problem?',
              options: [
                'The best of 40 tries can look significant by chance, and the parameters were tuned on the test queries, so the result is optimistic',
                'A p-value of 0.03 is never significant',
                'The t-test cannot be used with 50 queries',
                'BM25 should not be used as a baseline',
              ],
              answer: 0,
              explanation:
                'Choosing the best of many variants and then testing it on the same queries inflates both the score and the significance. Tune on one query set and test once on a held-out set, or correct for multiple comparisons. Fifty queries are enough for a paired t-test.',
            },
          ],
        },
      ],
    },
    {
      slug: 'feedback-web-search-and-recommendation',
      title: 'Feedback, Web Search and Recommendation',
      description:
        'Improving the query with feedback, then what changes on the web: crawling at scale, link analysis with PageRank and HITS, and learning to rank from many signals. The module ends with recommender systems, the push side of text access.',
      lessons: [
        {
          slug: 'relevance-feedback-and-rocchio',
          title: 'Relevance feedback and Rocchio',
          summary:
            'When a user marks some results relevant or not, the system can move the query vector towards the relevant documents and away from the rest. Rocchio\'s formula does this in the vector space model.',
          estimatedMinutes: 120,
          objectives: [
            'Explain relevance feedback and where the judgements come from (explicit, implicit, pseudo)',
            'Apply the Rocchio formula to update a query vector',
            'Explain why positive feedback is weighted more than negative feedback',
            'Truncate the expanded query and explain why',
            'Evaluate feedback fairly using residual collections',
          ],
          concepts: [
            'Relevance feedback',
            'Explicit, implicit and pseudo feedback',
            'Rocchio algorithm',
            'Centroid of relevant and non-relevant documents',
            'Query expansion',
            'Weights alpha, beta, gamma',
            'Residual collection evaluation',
          ],
          explanation: `A query is a short, imperfect description of a need. **Relevance feedback** improves it using judgements on the first results. The judgements can be **explicit** (the user marks results), **implicit** (clicks and dwell time, noisy but free), or **pseudo** (assume the top results are relevant, the next lesson).

In the vector space model, the best query would sit close to the relevant documents and far from the non-relevant ones. **Rocchio's algorithm** moves the original query $\\vec q_0$ towards the centroid of the judged relevant documents $D_r$ and away from the centroid of the judged non-relevant ones $D_n$:

$$\\vec q_1 = \\alpha\\,\\vec q_0 + \\frac{\\beta}{|D_r|}\\sum_{\\vec d \\in D_r}\\vec d - \\frac{\\gamma}{|D_n|}\\sum_{\\vec d \\in D_n}\\vec d.$$

Negative weights are set to zero, since a negative term weight has no sensible meaning in a match.

**Worked example.** Over the terms (battery, storage, solar, price), the query "battery storage" is $\\vec q_0 = (1, 1, 0, 0)$. The user marks two documents relevant, $(2, 1, 1, 0)$ and $(1, 2, 0, 0)$, with centroid $(1.5, 1.5, 0.5, 0)$, and one non-relevant, $(1, 0, 0, 3)$, about battery prices. With $\\alpha = 1$, $\\beta = 0.75$ and $\\gamma = 0.15$:

$$\\vec q_1 = (1, 1, 0, 0) + (1.125, 1.125, 0.375, 0) - (0.15, 0, 0, 0.45) = (1.975, 2.125, 0.375, -0.45).$$

Clip the negative weight to get $(1.975, 2.125, 0.375, 0)$. The query has gained a new term, "solar", from the relevant documents (**query expansion**), and "price" cannot pull documents up.

**Choices that matter.**

- $\\beta > \\gamma$, because relevant documents resemble each other while non-relevant ones are non-relevant in many different ways, so their centroid is a weak signal. Common settings are $\\beta = 0.75$, $\\gamma = 0.15$, or $\\gamma = 0$.
- Keep only the top few dozen expansion terms by weight. A vector with thousands of small weights is slow to score and adds noise.
- Feedback needs judgements on a few results, and users rarely give them. That is why implicit and pseudo feedback matter so much in practice.

**Evaluating feedback fairly.** The documents the user judged will rise in the second ranking, which inflates any measure. Evaluate on the **residual collection**, with the judged documents removed from both rankings, or compare against a run that gets no feedback on those same documents.

Read IIR Sections 9.1.1 and 9.1.2, then watch the Coursera lecture on feedback in the vector space model.`,
          resources: [
            IIR('Chapter 9, Relevance feedback and query expansion', 'Sections 9.1.1 to 9.1.5: the Rocchio algorithm, when feedback works, and its evaluation.', true),
            TRS('Week 5: "Feedback in Text Retrieval" and "Feedback in Vector Space Model: Rocchio".'),
            { title: 'Cranfield collection in ir_datasets', url: 'https://ir-datasets.com/cranfield.html', type: 'dataset', cost: 'free', provider: 'ir_datasets', note: 'The judgements you use to simulate a user giving feedback.' },
          ],
          exercises: [
            {
              slug: 'rocchio-by-hand',
              title: 'Rocchio by hand',
              prompt: `Over the terms (wind, power, battery, price), the query is $(0, 1, 1, 0)$. Two relevant documents are $(1, 2, 1, 0)$ and $(0, 1, 2, 0)$, and one non-relevant document is $(0, 0, 1, 2)$.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute $\\vec q_1$ with $\\alpha = 1$, $\\beta = 0.75$, $\\gamma = 0.15$ (expected $(0.375, 2.125, 1.975, -0.3)$ before clipping).`,
                  answer: `The relevant centroid is $(0.5, 1.5, 1.5, 0)$, so the $\\beta$ term is $(0.375, 1.125, 1.125, 0)$; the $\\gamma$ term is $0.15 \\times (0, 0, 1, 2) = (0, 0, 0.15, 0.3)$. Then $\\vec q_1 = (0, 1, 1, 0) + (0.375, 1.125, 1.125, 0) - (0, 0, 0.15, 0.3) = (0.375, 2.125, 1.975, -0.3)$. Clipping the negative weight gives $(0.375, 2.125, 1.975, 0)$.`,
                },
                {
                  prompt: `Compute the cosine of $\\vec q_0$ and of the clipped $\\vec q_1$ with each of the three documents and describe what moved.`,
                  answer: `| document | with $\\vec q_0$ | with clipped $\\vec q_1$ |
|---|---|---|
| relevant $(1, 2, 1, 0)$ | 0.866 | 0.921 |
| relevant $(0, 1, 2, 0)$ | 0.949 | 0.929 |
| non-relevant $(0, 0, 1, 2)$ | 0.316 | 0.302 |

The query gained weight on "wind", which only the first relevant document has, and shifted towards "power", so it moved towards the relevant centroid: the first relevant document gains a lot, the second, which is mostly battery, loses a little because the query now leans towards power, and the non-relevant one falls. The two relevant documents now score almost the same.`,
                },
              ],
            },
            {
              slug: 'simulated-feedback',
              title: 'Simulated relevance feedback on Cranfield',
              prompt: `Using TF-IDF vectors (sublinear TF) for Cranfield, run each query, take the top 10, and simulate a user who marks those 10 using the qrels. Apply Rocchio with $\\alpha = 1$, $\\beta = 0.75$, $\\gamma = 0.15$, keeping the 30 heaviest terms.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report MAP before and after on the residual collection (judged top 10 removed from both runs).`,
                  answer: `With L2-normalised vectors weighted $(1 + \\ln c)\\ln((N+1)/df)$ and cosine ranking, 199 queries still have a relevant document outside their top 10 (score only those). Residual MAP rises from about 0.136 to 0.236. The residual numbers are low because the easiest relevant documents were in the top 10 and are now removed; that is the point of the residual method, since counting them again would reward feedback for documents the user has already seen.`,
                },
                {
                  prompt: `Then try $\\gamma = 0$ and say whether negative feedback helped.`,
                  answer: `With $\\gamma = 0$ the residual MAP is about 0.235, a difference of 0.0002. Negative feedback barely matters here: the non-relevant documents in a Cranfield top 10 share most of their terms with the relevant ones, so subtracting a small multiple of their centroid hardly changes the 30 kept terms. This matches the usual finding that $\\gamma$ should be small or zero.`,
                },
              ],
            },
            {
              slug: 'implicit-feedback-design',
              title: 'Design implicit feedback',
              prompt: `A shopping site logs, for each query, which results were shown, which were clicked, and how long the user stayed on the product page. About 200 words.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `Design a rule that turns these logs into "relevant", "not relevant" and "unknown" labels for Rocchio.`,
                  answer: `A good rule uses dwell time to separate satisfied clicks from quick returns, and uses position to decide which unclicked results count as evidence. For example: **relevant** if clicked with a dwell of at least 30 seconds (or added to the basket); **not relevant** if clicked with a dwell under 10 seconds, or skipped while a result below it was clicked; **unknown** otherwise, including everything below the last click, which the user may never have looked at.`,
                },
                {
                  prompt: `Describe two biases in your labels (for example, that people click the first result more whatever it is) and one way to reduce each.`,
                  answer: `Any two real biases with a matching fix will do. **Position bias**: top results get clicks because they are on top; reduce it by labelling relative to what was skipped (a click below a skipped result) or by randomising the order of a small share of results to estimate click propensity by rank. **Presentation bias**: a product with a picture, a low price or a discount badge gets clicks and dwell whatever its relevance; reduce it by comparing against other results shown in the same format, or by using a downstream signal such as purchase. Long dwell can also mean confusion, so cap or combine it with other signals.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Write the Rocchio update and say what each term does.',
              answerOutline: 'q1 = alpha q0 + beta centroid(relevant) - gamma centroid(non-relevant): keep the original query, move towards relevant documents, move away from non-relevant ones.',
            },
            {
              question: 'Why is gamma usually smaller than beta?',
              answerOutline: 'Relevant documents cluster around one need, so their centroid is informative; non-relevant documents are diverse, so their centroid is close to the collection average and a weak signal.',
            },
            {
              question: 'Why must feedback be evaluated on a residual collection?',
              answerOutline: 'Documents the user already judged relevant move to the top after feedback, inflating the measures without helping the user find anything new.',
            },
          ],
          quiz: [
            {
              question: 'With $\\vec q_0 = (2, 0, 1)$, a relevant centroid $(1, 2, 0)$, a non-relevant centroid $(0, 1, 3)$, $\\alpha = 1$, $\\beta = 0.5$ and $\\gamma = 0.25$, what is $\\vec q_1$ before clipping?',
              options: ['(3, 2, 1)', '(2.5, 1.25, 1.75)', '(2.5, 0.75, 0.25)', '(2.5, 0.75, −0.5)'],
              answer: 2,
              explanation:
                '$(2, 0, 1) + 0.5(1, 2, 0) - 0.25(0, 1, 3) = (2 + 0.5,\\ 0 + 1 - 0.25,\\ 1 - 0.75) = (2.5, 0.75, 0.25)$. Adding the non-relevant centroid gives (2.5, 1.25, 1.75). (3, 2, 1) uses $\\beta = 1$ and no negative feedback.',
            },
            {
              question: 'Why do typical Rocchio settings use a smaller weight for non-relevant documents than for relevant ones?',
              options: [
                'Users judge fewer non-relevant documents',
                'Negative weights would make scores negative',
                'Non-relevant documents are always longer',
                'Non-relevant documents are diverse, so their centroid carries little information about what to avoid',
              ],
              answer: 3,
              explanation:
                'Relevant documents share one topic, so their centroid points somewhere useful. Non-relevant documents can be off-topic in a hundred different ways, and their average resembles the collection as a whole. Pushing away from it helps little and can hurt.',
            },
            {
              question: 'A search engine reranks results for a query by treating the documents users clicked on as relevant. What kind of feedback is this?',
              options: ['Explicit relevance feedback', 'Implicit feedback', 'Pseudo-relevance feedback', 'Content-based filtering'],
              answer: 1,
              explanation:
                'Clicks are behaviour the system observes, not judgements the user deliberately gives, so this is implicit feedback. Pseudo feedback assumes the top results are relevant without any user signal at all.',
            },
          ],
        },
        {
          slug: 'pseudo-relevance-feedback',
          title: 'Pseudo-relevance feedback and model-based feedback',
          summary:
            'Assume the top-ranked documents are relevant and learn a better query from them. In the language modelling approach, a mixture model fitted with a simple EM iteration separates topic words from background words in those documents.',
          estimatedMinutes: 150,
          objectives: [
            'Explain pseudo-relevance feedback and why it helps on average',
            'Write the two-component mixture feedback model and its EM updates',
            'Run one EM iteration by hand',
            'Interpolate the feedback model with the original query in KL-divergence retrieval',
            'Explain query drift and how to limit it',
          ],
          concepts: [
            'Pseudo-relevance (blind) feedback',
            'KL-divergence retrieval with a query model',
            'Two-component mixture: feedback topic and background',
            'EM: E-step and M-step',
            'Background weight lambda',
            'Interpolation weight alpha',
            'Query drift',
            'RM3 relevance model',
          ],
          explanation: `**Pseudo-relevance feedback** (PRF) skips the user: run the query, assume the top $k$ documents (often 10) are relevant, learn expansion terms from them, and run an improved query. It helps when the top documents are mostly on topic and hurts when they are not.

In the language modelling approach, a query is itself a distribution $\\theta_q$ over words, and a document is scored by $\\sum_w p(w \\mid \\theta_q) \\log p(w \\mid \\theta_d)$, which ranks documents exactly as KL-divergence from $\\theta_q$ to $\\theta_d$ does and equals query likelihood when $\\theta_q$ is the query's own word distribution. Feedback then means estimating a better $\\theta_q$.

The feedback documents contain topic words and also many ordinary words. Zhai and Lafferty's **mixture model** explains each word in the feedback documents $F$ as drawn from the background $p(w \\mid C)$ with probability $\\lambda$, or from an unknown topic model $\\theta_F$ with probability $1 - \\lambda$. Fit $\\theta_F$ by maximum likelihood with the **EM algorithm**, which alternates two steps:

- **E-step**: the probability that an occurrence of $w$ came from the topic,
$$z(w) = \\frac{(1 - \\lambda)\\,p(w \\mid \\theta_F)}{(1 - \\lambda)\\,p(w \\mid \\theta_F) + \\lambda\\,p(w \\mid C)}.$$
- **M-step**: re-estimate the topic from the counts credited to it, $p(w \\mid \\theta_F) \\propto c(w, F)\\,z(w)$.

**Worked example.** The feedback documents contain "the" 4 times, battery 3, storage 2 and solar 1. The background has $p(w \\mid C) = 0.3$, 0.01, 0.005 and 0.01. Start from the counts, $\\theta_F = (0.4, 0.3, 0.2, 0.1)$, with $\\lambda = 0.5$. The E-step gives $z(\\text{the}) = 0.2/(0.2 + 0.15) = 0.571$, but $z(\\text{battery}) = 0.15/0.155 = 0.968$, because "the" is easily explained by the background. The M-step gives $\\theta_F = (0.284, 0.361, 0.242, 0.113)$, so battery now leads. After 30 iterations "the" has fallen to 0.230. The log-likelihood never decreases from one iteration to the next, a property of EM that Module 5 proves and that makes a good unit test.

The new query model interpolates, $\\theta_q' = (1 - \\alpha)\\,\\theta_q + \\alpha\\,\\theta_F$, keeping the top 20 to 50 feedback terms. In this course's reference run on Cranfield (Dirichlet $\\mu = 300$, 10 feedback documents, 50 terms, $\\lambda = 0.7$, $\\alpha = 0.5$), MAP rose from 0.290 to 0.322. The average hides a spread: 151 queries improved and 70 got worse.

**Query drift** is the failure mode. If the top documents are about a different sense of the query, feedback reinforces the error. Keeping $\\alpha$ moderate and the number of terms small limits it. **RM3**, a widely used relevance model in Anserini and Pyserini, follows the same recipe with a different estimate of $\\theta_F$.

Read IIR Section 9.1.6 and Section 9.2, then watch the Coursera lecture on feedback in language models.`,
          resources: [
            TRS('Week 5: "Feedback in Text Retrieval: Feedback in LM" gives the mixture model and its EM algorithm in the course\'s own notation.'),
            IIR('Chapter 9, Relevance feedback and query expansion', 'Section 9.1.6 (pseudo relevance feedback) and Section 9.2 (global methods: thesauri and query expansion).', true),
            { title: 'A note on the Expectation-Maximization (EM) algorithm', url: 'https://czhai.cs.illinois.edu/pub/em-note.pdf', type: 'article', cost: 'free', provider: 'ChengXiang Zhai', note: 'A short note that derives EM for exactly this kind of mixture with a fixed background model.' },
          ],
          relatedLessons: ['machine-learning/unsupervised-learning/gaussian-mixtures-and-em'],
          exercises: [
            {
              slug: 'em-by-hand',
              title: 'Two EM iterations by hand',
              prompt: `Feedback documents contain "of" 5 times, "wing" 3 times and "flutter" 2 times. The background gives $p(\\text{of} \\mid C) = 0.05$, $p(\\text{wing} \\mid C) = 0.002$, $p(\\text{flutter} \\mid C) = 0.0005$. Use $\\lambda = 0.8$ and initialise $\\theta_F$ to the relative counts.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute two EM iterations by hand, giving $z(w)$ and $\\theta_F$ each time.`,
                  answer: `Start from $\\theta_F = (0.5, 0.3, 0.2)$. E-step: $z(w) = 0.2\\,\\theta_F(w) / (0.2\\,\\theta_F(w) + 0.8\\,p(w \\mid C))$.

Iteration 1: $z = (0.1/0.14, 0.06/0.0616, 0.04/0.0404) = (0.714, 0.974, 0.990)$. M-step: $c \\cdot z = (3.571, 2.922, 1.980)$, total 8.473, so $\\theta_F = (0.421, 0.345, 0.234)$.

Iteration 2: $z = (0.678, 0.977, 0.992)$, and $\\theta_F = (0.408, 0.353, 0.239)$.

"of" loses probability each time, because the background explains it; wing and flutter gain.`,
                },
                {
                  prompt: `Write the EM loop in NumPy, run it to convergence, and check that the log-likelihood $\\sum_w c(w,F)\\log((1-\\lambda)p(w|\\theta_F) + \\lambda p(w|C))$ never decreases.`,
                  answer: `\`\`\`python
th = c / c.sum()
for _ in range(1000):
    z = (1 - lam) * th / ((1 - lam) * th + lam * pC)
    th = c * z / (c * z).sum()
\`\`\`
The log-likelihood goes $-24.610$, $-24.488$, $-24.485$, ... and converges to $-24.4847$ with $\\theta_F \\approx (0.405, 0.355, 0.240)$. Assert \`ll >= prev - 1e-12\` inside the loop. "of" stays the most probable word because, with only three words, the topic must still explain much of its count; in a real vocabulary its share falls much further.`,
                },
              ],
            },
            {
              slug: 'prf-cranfield',
              title: 'Model-based feedback on Cranfield',
              prompt: `Implement KL-divergence retrieval with Dirichlet smoothing ($\\mu = 300$) and the mixture feedback model. Use 10 feedback documents, 50 terms, $\\lambda = 0.7$ and $\\alpha = 0.5$.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Report MAP before and after on all 225 Cranfield queries (expected about 0.290 and 0.322), and the number of queries helped and hurt.`,
                  answer: `Fit $\\theta_F$ by EM on the pooled counts of the top 10, keep its 50 most probable words and renormalise, then use $\\theta_q' = 0.5\\,\\theta_q + 0.5\\,\\theta_F$. Before feedback the run is Dirichlet query likelihood, MAP 0.290; after, MAP is 0.322. About 150 queries are helped and 71 hurt (the rest unchanged): feedback raises the average but hurts a third of the queries.`,
                },
                {
                  prompt: `Print the top 10 words of $\\theta_F$ for query 1 with $\\lambda = 0$ and with $\\lambda = 0.7$, and explain the difference.`,
                  answer: `With $\\lambda = 0$: model, heat, structur, similar, aircraft, high, speed, test, flutter, aerothermoelast. With $\\lambda = 0.7$: model, structur, aircraft, similar, aerothermoelast, heat, high, speed, flutter, similitud. With $\\lambda = 0$ the feedback model is just the word distribution of the feedback documents, so general words such as heat, high and test rank high. The background component absorbs them at $\\lambda = 0.7$, "test" drops out, and specific words (aerothermoelast, similitud) rise. Stop words are already removed, which is why the difference is modest.`,
                },
              ],
            },
            {
              slug: 'drift-case-study',
              title: 'Find query drift',
              prompt: `From your Cranfield feedback run, take the five queries whose AP fell most.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `For each, list the original query, the top 10 feedback terms, and how many of the 10 feedback documents were relevant.`,
                  answer: `With the setting above, the five biggest losses are:

| query | AP change | top feedback terms | relevant in top 10 |
|---|---|---|---|
| 119, initial deviations from circularity in the large-deflection response of cylinders under hydrostatic pressure | $-0.67$ | load, deflect, buckl, initi, shell, circular, stress, larg, bend, cylindr | 1 |
| 146, a membrane theory for pressurized membrane cylinders in bending | $-0.25$ | load, membran, problem, shell, displac, bend, plate, code, cylind, uniformli | 2 |
| 197, estimating fatigue damage by the normal long-hand method | $-0.25$ | fatigu, structur, life, damag, design, estim, acoust, nois, problem, load | 2 |
| 143, general solutions for stresses in pressurized shells of revolution | $-0.20$ | shell, gener, solut, elast, stress, transvers, equat, cylindr, core, theori | 2 |
| 102, dynamic characteristics of structures continuous over many spans | $-0.19$ | wing, span, flutter, continu, test, calcul, nacel, characterist, propel, forc | 2 |

Your list may differ if your settings differ, but it should show the same pattern: one or two relevant feedback documents.`,
                },
                {
                  prompt: `Classify each failure (wrong sense, too few relevant feedback documents, a generic term swamping the query).`,
                  answer: `All five had at most 2 relevant feedback documents, so too few relevant documents is the common cause. Several also show a generic term taking over: load and problem in 119, 146 and 197, theori and equat in 143. Query 102 is closest to a wrong sense: "spans" pulled in wing-span and flutter documents, and the feedback words (wing, nacel, propel) move the query to aircraft wings rather than multi-span structures.`,
                },
                {
                  prompt: `Propose a fix you could test, such as a per-query decision to skip feedback.`,
                  answer: `Any testable rule counts. Examples: skip feedback when the top documents are not coherent (for instance, low average similarity among the top 10, or a low query clarity score); lower $\\alpha$ for long queries, which already say a lot; or require feedback terms to co-occur with query terms. Test it on the 225 queries and report MAP together with the number of queries hurt.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does the background component in the feedback mixture model achieve?',
              answerOutline: 'It absorbs common words, so the topic model theta_F concentrates on words that are frequent in the feedback documents but not in general, the useful expansion terms.',
            },
            {
              question: 'State the E-step and the M-step of the feedback EM algorithm.',
              answerOutline: 'E: z(w) = (1-lambda)p(w|theta_F) / ((1-lambda)p(w|theta_F) + lambda p(w|C)). M: p(w|theta_F) proportional to c(w,F) z(w), normalised.',
            },
            {
              question: 'What is query drift and how can it be limited?',
              answerOutline: 'Expansion terms from off-topic feedback documents pull the query to a different topic. Limit it with a moderate interpolation weight, few expansion terms, fewer feedback documents, or skipping feedback for low-confidence queries.',
            },
          ],
          quiz: [
            {
              question: 'In the feedback mixture model the background weight is $\\lambda = 0.6$. A word has $p(w \\mid \\theta_F) = 0.05$ and $p(w \\mid C) = 0.01$. What is $z(w)$, the probability that an occurrence came from the feedback topic?',
              options: ['0.833', '0.231', '0.5', '0.769'],
              answer: 3,
              explanation:
                '$z = 0.4 \\times 0.05 / (0.4 \\times 0.05 + 0.6 \\times 0.01) = 0.02/0.026 = 0.769$. 0.833 ignores the mixing weights, and 0.231 is the probability that it came from the background.',
            },
            {
              question: 'For the query "jaguar speed", the top 10 documents are mostly about the car. After pseudo-relevance feedback, results about the animal almost disappear, although the user wanted the animal. What happened?',
              options: [
                'The background weight was too high',
                'The Dirichlet prior was too small',
                'Query drift: feedback learned terms from top documents about the wrong sense',
                'The documents were not stemmed',
              ],
              answer: 2,
              explanation:
                'Pseudo feedback trusts the first ranking. When that ranking is dominated by the wrong sense, the expansion terms (engine, model, dealer) reinforce it. That is query drift. Smoothing or stemming settings do not cause it.',
            },
            {
              question: 'What would go wrong if the mixture model had no background component ($\\lambda = 0$)?',
              options: [
                'The feedback model would be the raw word distribution of the feedback documents, dominated by common words',
                'EM would not converge',
                'Every word would get the same probability',
                'The model would ignore the feedback documents',
              ],
              answer: 0,
              explanation:
                'With $\\lambda = 0$ every word is credited to the topic, so the maximum likelihood estimate is simply the relative counts in $F$. Common words such as "high" or "results" then rank among the top expansion terms. EM converges immediately, since there is nothing to separate.',
            },
            {
              question: 'The new query model is $\\theta_q\' = (1 - \\alpha)\\theta_q + \\alpha\\,\\theta_F$. What does $\\alpha = 1$ mean?',
              options: [
                'No feedback is used',
                'The background model replaces the query',
                'The original query is discarded and only the feedback model is used',
                'The query and the feedback model get equal weight',
              ],
              answer: 2,
              explanation:
                'With $\\alpha = 1$ the original query model gets weight 0, so the query is entirely replaced by what was learned from the feedback documents, which maximises the risk of drift. Equal weight is $\\alpha = 0.5$, and $\\alpha = 0$ uses no feedback.',
            },
          ],
        },
        {
          slug: 'web-crawling-and-indexing-at-scale',
          title: 'Web crawling and indexing at scale',
          summary:
            'A web search engine must first collect the web: crawl politely, decide what to fetch and refetch, remove near-duplicates, and build the index across many machines with MapReduce.',
          estimatedMinutes: 120,
          objectives: [
            'Describe the parts of a crawler: frontier, fetcher, parser, URL filter and duplicate check',
            'Apply politeness rules, including robots.txt and per-host rate limits',
            'Detect near-duplicate pages with shingles, Jaccard similarity and MinHash',
            'Explain how MapReduce (on a file system such as GFS) builds an inverted index, and trace map, shuffle and reduce',
            'Explain why freshness and prioritisation matter',
          ],
          concepts: [
            'Crawler and URL frontier',
            'Politeness and robots.txt',
            'Prioritisation and freshness',
            'Exact and near duplicates',
            'Shingles and Jaccard similarity',
            'MinHash',
            'MapReduce index construction',
            'Google File System: 64 MB chunks',
            'Anchor text',
          ],
          explanation: `Web search differs from searching Cranfield in three ways: the collection must be gathered, it is enormous and changing, and it is adversarial (people manipulate rankings for money). Zhai names the three challenges of web search as **scalability**, **low-quality information and spam**, and the **dynamics** of the web (pages are created and changed all the time). This lesson covers gathering and building, and the next two cover ranking.

**A crawler** starts from seed URLs. The **frontier** holds URLs to fetch. A fetcher downloads a page, a parser extracts its text and links, a URL filter normalises the links and drops unwanted ones, and a duplicate check decides whether the content or URL has been seen. New URLs join the frontier. Breadth-first order finds important pages early, and production crawlers prioritise by estimated importance and by how often a page changes.

**Politeness** is not optional. Read each site's \`robots.txt\` (standardised as RFC 9309) and obey its rules, and send at most one request to a host at a time, with a delay between requests. Crawlers achieve this with one queue per host and a heap of hosts ordered by when each may next be contacted.

**Freshness.** Pages change at very different rates. A news front page changes every minute and an archived paper never does, so revisit rates should follow observed change rates.

**Near-duplicates.** A large part of the web is copied, mirrored or templated. Exact duplicates are caught by hashing the content. For near-duplicates, represent each page by its set of **shingles**, the word $k$-grams, and compare sets with **Jaccard similarity**, $J(A, B) = |A \\cap B| / |A \\cup B|$. "the solar battery stores power for the home" and "the solar battery stores energy for the home" have 6 word 3-grams each, 3 in common and 9 in the union, so $J = 1/3$, because one changed word breaks every shingle that contains it. Comparing every pair of billions of pages is impossible, so **MinHash** keeps, for each of many random hash functions, the minimum hash value of a page's shingles. The probability that two pages share a minimum equals their Jaccard similarity, so a few hundred numbers per page estimate it, and locality-sensitive hashing finds the candidate pairs.

**Storage.** The crawl lives in a distributed file system. In the classic Google File System (GFS), files are split into fixed **64 MB chunks** replicated on several chunkservers, and a single master holds only the metadata, so data flows directly between clients and chunkservers.

**MapReduce** runs a computation over such files on many machines. In word count, map turns "cat dog cat" into (cat, 1), (dog, 1), (cat, 1). The shuffle groups the pairs by key: cat → [1, 1], dog → [1]. Reduce is called **once per unique key**, not once per job, and outputs cat 2 and dog 1.

**Building the index** is a MapReduce job. Mappers read pages and emit $(\\text{term}, (\\text{doc}, \\text{tf}))$ pairs. The shuffle groups pairs by term and sends each term to one reducer, which sorts its postings and writes the list. This is BSBI spread across machines. Indexes are partitioned by document, each machine holding a complete index of its share of pages.

**Anchor text**, the clickable text of links pointing to a page, is indexed with the target page. It describes pages in other people's words, which helps for pages that say little about themselves, such as a company home page.

Read IIR Chapter 20 on crawling and Section 19.6 on near-duplicates, then MMDS Chapter 3 for MinHash.`,
          resources: [
            IIR('Chapter 20, Web crawling and indexes', 'Sections 20.1 and 20.2: crawler architecture, the URL frontier, politeness and distributed crawling.', true),
            { title: 'Mining of Massive Datasets, Chapter 3', url: 'http://www.mmds.org/', type: 'textbook', cost: 'free', provider: 'Leskovec, Rajaraman and Ullman', note: 'Chapter 3 (Finding Similar Items) covers shingling, MinHash and locality-sensitive hashing; Chapter 2 covers MapReduce.' },
            { title: 'RFC 9309: Robots Exclusion Protocol', url: 'https://www.rfc-editor.org/rfc/rfc9309', type: 'documentation', cost: 'free', provider: 'IETF', note: 'The standard for robots.txt. Read Section 2 for what a crawler must do.' },
          ],
          relatedLessons: ['distributed-systems/storage-and-data-processing/mapreduce-and-batch-processing', 'algorithms-for-data-science/trees-and-hashing/sketches-bloom-and-count-min'],
          exercises: [
            {
              slug: 'polite-crawler',
              title: 'A polite crawler for one site',
              prompt: `Write a crawler with \`requests\` and \`urllib.robotparser\` that starts at a site you are allowed to crawl (for example the documentation of a project you use), stays on that host, obeys robots.txt, waits at least 1 second between requests, sends a User-Agent naming your project, and stops after 200 pages. Never crawl a site that forbids it, and keep the rate low: your own static site or a local copy of documentation is a safe target.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Write the crawler.`,
                  answer: `A correct crawler has this shape:
\`\`\`python
rp = RobotFileParser(urljoin(start, "/robots.txt")); rp.read()
frontier, seen = deque([norm(start)]), {norm(start)}
while frontier and len(pages) < 200:
    url = frontier.popleft()
    if not rp.can_fetch(UA, url): skipped_robots += 1; continue
    r = session.get(url, headers={"User-Agent": UA}, timeout=10)
    time.sleep(max(1.0, rp.crawl_delay(UA) or 0))
    # parse title, text and links; queue same-host links not yet seen
\`\`\`
Check the content type before parsing, and handle redirects so that the final URL is the one you record.`,
                },
                {
                  prompt: `Store each page's URL, title, text and outgoing links in a JSON Lines file.`,
                  answer: `One \`json.dumps({"url": ..., "title": ..., "text": ..., "links": [...]})\` per line. Check it with \`wc -l\` (200 lines, or fewer if the site is smaller) and by loading it back with \`pandas.read_json(path, lines=True)\`.`,
                },
                {
                  prompt: `Report how many URLs were skipped by robots.txt and by your URL normalisation (fragments, query strings, trailing slashes).`,
                  answer: `The numbers depend on the site; what matters is that you count them separately. Normalisation should lower-case the host, drop \`#fragments\`, drop or sort query strings, and treat \`/page\` and \`/page/\` as one URL. On documentation sites it typically removes many duplicates (every in-page anchor link is a fragment), while robots.txt often skips none or a handful of paths such as search pages. A run with zero normalisation skips is a sign that the normaliser is not being applied.`,
                },
              ],
            },
            {
              slug: 'minhash-dupes',
              title: 'Near-duplicates with MinHash',
              prompt: `Implement word 5-shingles, exact Jaccard similarity and a 128-function MinHash signature (hash each shingle with \`hashlib.blake2b\` and a per-function salt).`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `On the 20 Newsgroups training posts (headers kept off), find all pairs with estimated Jaccard at least 0.8 using banding (16 bands of 8 rows).`,
                  answer: `Put each post's 8-row band into a dictionary keyed by the band's values; posts that share a key in any band are candidates. You should get a few hundred candidate pairs (about 370 in one run) and about 130 with estimated Jaccard at least 0.8, involving about 250 posts. The exact counts depend on your hash functions. Skip posts with fewer than 5 words, which have no shingles.`,
                },
                {
                  prompt: `Check the estimated similarity against the exact value for the pairs you find, and report how many near-duplicate pairs exist.`,
                  answer: `The estimate is within about 0.02 of the exact Jaccard on average, and at most about 0.09 off, as expected for 128 hashes (standard error $\\sqrt{J(1-J)/128} \\approx 0.035$ at $J = 0.8$). About 120 pairs have exact Jaccard at least 0.8, and around 40 are identical.`,
                },
                {
                  prompt: `Show two examples.`,
                  answer: `Typical finds are of two kinds. Replies that quote most of the original post (with headers removed, the quoted text dominates), for example two hockey posts quoting the same report that Detroit beat Toronto. And cross-posts edited for each group, such as a request for "a TOP-30 of most used WordProcessors, Spreadsheets..." posted to comp.windows.x mentioning Motif and to comp.os.ms-windows.misc mentioning Windows (exact Jaccard about 0.90).`,
                },
              ],
            },
            {
              slug: 'shingle-by-hand',
              title: 'Jaccard by hand',
              prompt: `Compute the Jaccard similarity of the word shingle sets of "a b c d e f" and "a b c x e f".`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `2-shingles (expected 3/7).`,
                  answer: `{ab, bc, cd, de, ef} and {ab, bc, cx, xe, ef} share ab, bc and ef. The union has 7 shingles, so $J = 3/7 = 0.429$.`,
                },
                {
                  prompt: `3-shingles (expected 1/7).`,
                  answer: `{abc, bcd, cde, def} and {abc, bcx, cxe, xef} share only abc. The union has 7, so $J = 1/7 = 0.143$.`,
                },
                {
                  prompt: `Explain why longer shingles make one changed word cost more, and what shingle length you would choose for detecting copied news articles.`,
                  answer: `A changed word breaks every shingle that contains it, and a $k$-shingle contains $k$ words, so one change removes $k$ shingles from the overlap. Longer shingles are more specific (two unrelated articles rarely share a 5-word sequence) but more fragile. For copied news articles, which share long runs of text with small edits, 5 to 10 words is a common choice: long enough that shared phrases are not common English, short enough that an edited sentence still leaves many shingles intact.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does politeness require of a crawler?',
              answerOutline: 'Obey robots.txt, limit the request rate per host (one connection, delays), identify itself, and avoid overloading servers.',
            },
            {
              question: 'Why does MinHash estimate Jaccard similarity?',
              answerOutline: 'Under a random permutation or hash, the minimum element of the union is equally likely to be any element; the two sets share the minimum exactly when it lies in the intersection, which has probability |A ∩ B| / |A ∪ B|.',
            },
            {
              question: 'What do the map and reduce steps emit when building an inverted index?',
              answerOutline: 'Map: (term, (doc ID, term frequency)) for each term of each document. Reduce: for each term, the sorted postings list.',
            },
          ],
          quiz: [
            {
              question: 'Two pages have 10 and 8 distinct shingles, with 6 in common. What is their Jaccard similarity?',
              options: ['0.6', '0.75', '0.5', '0.43'],
              answer: 2,
              explanation:
                'The union has $10 + 8 - 6 = 12$ shingles, so $J = 6/12 = 0.5$. 0.6 and 0.75 divide by the size of one set. 0.43 divides by the sum of the sizes, which double-counts the shared shingles.',
            },
            {
              question: 'A site\'s robots.txt disallows /private/ for all user agents. Your crawler finds a link to /private/report.html on a page. What should it do?',
              options: [
                'Fetch it once, since the link was public',
                'Fetch it but do not index it',
                'Fetch it only if it is not in the frontier yet',
                'Not fetch it',
              ],
              answer: 3,
              explanation:
                'robots.txt rules restrict fetching, so a compliant crawler skips the URL entirely. Being linked from a public page does not change that, and fetching without indexing still sends the request the site asked crawlers not to send.',
            },
            {
              question: 'In a MapReduce job that builds an inverted index, what does one reducer receive?',
              options: [
                'All terms of one document',
                'All (document, term frequency) postings for one term, to sort into a postings list',
                'A random sample of pages',
                'The PageRank of every page',
              ],
              answer: 1,
              explanation:
                'Mappers emit pairs keyed by term, and the shuffle groups every pair with the same key at one reducer, which therefore sees the complete postings for that term. Grouping by document is what the mapper input already is.',
            },
            {
              question: 'A MapReduce word count runs on two documents, "red blue red" and "blue green blue blue". How many times is reduce called, and what does it output for "blue"?',
              options: [
                '3 calls, and blue → 4',
                '1 call for the whole job, and blue → 4',
                '7 calls, one per emitted pair, and blue → 4',
                '3 calls, and blue → [1, 1, 1, 1]',
              ],
              answer: 0,
              explanation:
                'Map emits 7 pairs, the shuffle groups them under the 3 unique keys (red, blue, green), and reduce runs once per key, summing blue\'s list [1, 1, 1, 1] to 4. The list is reduce\'s input, not its output. One call per job or per pair are the two classic misreadings.',
            },
            {
              question: 'How does the classic Google File System store a 1 GB file of crawled pages?',
              options: [
                'On the master server, which streams it to clients',
                'As one block on a single machine, backed up nightly',
                'As 16 chunks of 64 MB, each replicated on several chunkservers, with the master holding only metadata',
                'As 1,024 chunks of 1 MB spread evenly over all machines',
              ],
              answer: 2,
              explanation:
                'GFS uses large fixed chunks of 64 MB, so 1 GB is $1{,}024/64 = 16$ chunks, each copied to several chunkservers for fault tolerance. The master only knows where chunks are; clients read data from chunkservers directly, so the master does not become a bottleneck.',
            },
          ],
        },
        {
          slug: 'pagerank-and-hits',
          title: 'Link analysis: PageRank and HITS',
          summary:
            'Links are votes. PageRank scores a page by the long-run share of time a random surfer spends there; HITS scores hubs and authorities that reinforce each other. Both are computed by power iteration.',
          estimatedMinutes: 150,
          objectives: [
            'Define PageRank as the stationary distribution of a random surfer with teleportation',
            'Compute PageRank by power iteration, handling pages with no out-links',
            'Explain the role of the damping factor and how it affects convergence',
            'Compute hub and authority scores with HITS',
            'Explain how link analysis combines with text scores and how it can be manipulated',
          ],
          concepts: [
            'Link graph',
            'Random surfer',
            'Damping factor and teleportation',
            'Dangling pages',
            'Power iteration',
            'Stationary distribution',
            'Hubs and authorities (HITS)',
            'Link spam',
          ],
          explanation: `The text of a page says what it is about. Links from other pages say whether anyone thinks it is worth reading. Link analysis turns the link graph into a score of importance that is independent of the query.

**PageRank** imagines a **random surfer**. At each step, with probability $d$ (the **damping factor**, usually 0.85), the surfer follows a random out-link of the current page. Otherwise, with probability $1 - d$, the surfer jumps to a page chosen uniformly at random. A page with no out-links (a **dangling** page) sends the surfer to a random page. A page's PageRank is the long-run fraction of time the surfer spends there:

$$r_i = \\frac{1 - d}{N} + d\\left(\\sum_{j \\to i} \\frac{r_j}{\\text{out}(j)} + \\frac{1}{N}\\sum_{j\\ \\text{dangling}} r_j\\right).$$

Teleportation makes the chain irreducible and aperiodic, so a unique stationary distribution exists and **power iteration** finds it from any start: apply the update repeatedly. The error shrinks roughly like $d^k$, so $d = 0.85$ needs about 50 to 100 steps on the real web, each one a sparse matrix-vector product.

**Worked example.** Five pages with links A→B, A→C, B→C, C→A, D→C and D→E. E has no out-links. Start from 0.2 each with $d = 0.85$. In the first step C receives half of A's score, all of B's and half of D's: $0.03 + 0.85(0.1 + 0.2 + 0.1 + 0.04) = 0.404$, where 0.04 is E's dangling mass spread over five pages. The iteration converges to A 0.350, B 0.188, C 0.365, D 0.040 and E 0.056. C wins with three in-links, but A, with one in-link, comes a close second, because that link comes from C, the most important page. D has no in-links and keeps only the teleport share plus a little dangling mass.

Nothing in the algorithm is specific to the web. It treats each link as an **endorsement** and lets endorsements from important nodes count for more, so it ranks nodes of any directed graph: papers in a citation network, people in a social network, or words in a word graph.

\`\`\`interactive
text-pagerank
{"caption": "Press Step once: C has 0.404, as in the worked example. Then Play until the bars reach their ticks (A 0.350, C 0.365). Click E and then A to give E a link to A, and watch A overtake C. Lower d towards 0 and every page approaches 0.2; raise it to 0.99 and convergence slows. Switch to HITS: A gets no authority although C links to it."}
\`\`\`

**HITS** (Kleinberg) computes two scores on a query-specific subgraph (the top results and their neighbours). A good **authority** is linked to by good hubs, and a good **hub** links to good authorities: $a \\leftarrow A^{\\top}h$ and $h \\leftarrow A a$, normalised each step. These converge to the principal eigenvectors of $A^{\\top}A$ and $AA^{\\top}$. In the example graph, C is the top authority (0.577), and A and D are the top hubs (0.366 each). A gets authority 0: its only in-link comes from C, whose hub score falls to zero, because the small A-C cycle is not part of the dominant eigenvector. That shows how HITS can starve small communities.

**In practice.** PageRank is one feature among hundreds, combined with text scores (next lesson). Its weakness is that links can be bought or manufactured: **link farms** of pages that link to each other inflate a target's score. Defences include down-weighting links within one site, TrustRank-style propagation from trusted seeds, and treating paid links as nofollow.

Read IIR Chapter 21, then Chapter 5 of Mining of Massive Datasets for the computation at web scale.`,
          resources: [
            IIR('Chapter 21, Link analysis', 'Sections 21.2 (PageRank, Markov chains, power iteration) and 21.3 (hubs and authorities).', true),
            { title: 'Mining of Massive Datasets, Chapter 5', url: 'http://www.mmds.org/', type: 'textbook', cost: 'free', provider: 'Leskovec, Rajaraman and Ullman', note: 'Chapter 5 (Link Analysis): taxation, spider traps, computing PageRank with MapReduce, topic-sensitive PageRank and link spam.' },
            { title: 'The Anatomy of a Large-Scale Hypertextual Web Search Engine', url: 'https://research.google/pubs/the-anatomy-of-a-large-scale-hypertextual-web-search-engine/', type: 'article', cost: 'free', provider: 'Sergey Brin and Lawrence Page (1998), Google Research', note: 'The original Google paper. Section 2.1 defines PageRank; the rest shows a whole engine, from crawling to the inverted index.' },
          ],
          relatedLessons: ['linear-algebra-for-data-science/eigenvalues-and-networks/pagerank', 'linear-algebra-for-data-science/eigenvalues-and-networks/markov-chains'],
          exercises: [
            {
              slug: 'pagerank-numpy',
              title: 'PageRank by power iteration',
              prompt: `Implement PageRank with dangling pages and teleportation as in the lesson, using a SciPy sparse matrix.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `On the five-page example, iterate until the $\\ell_1$ change is below $10^{-12}$ and check the result (0.350, 0.188, 0.365, 0.040, 0.056) and that it sums to 1.`,
                  answer: `Build $M$ with $M_{ji} = 1/\\text{out}(i)$ for each link $i \\to j$, then iterate $r \\leftarrow d\\,Mr + (d\\,r_{\\text{dangling}} + 1 - d)/N$, where $r_{\\text{dangling}}$ is the total score of pages without out-links (here E). Starting from 0.2 each it reaches A 0.350, B 0.188, C 0.365, D 0.040, E 0.056 in about 50 steps, summing to 1 to within rounding.`,
                },
                {
                  prompt: `Compare with \`networkx.pagerank(G, alpha=0.85)\`.`,
                  answer: `networkx gives A 0.3502, B 0.1884, C 0.3654, D 0.0396, E 0.0564. It spreads dangling mass uniformly by default, as you do, so the values agree to about six decimal places (networkx stops at its own, looser tolerance).`,
                },
                {
                  prompt: `Report how many iterations are needed for $d = 0.5$, 0.85 and 0.99 to reach a change below $10^{-6}$ (expected 13, 28 and 37 steps on this tiny graph) and explain the trend.`,
                  answer: `You should see 13, 28 and 37. The error shrinks each step by at most a factor $d$ (more precisely, by the second-largest eigenvalue of the Google matrix, which is at most $d$), so a larger $d$ means slower convergence: less teleportation mixes the walk less. The bound $\\ln(10^{-6})/\\ln d$ would allow up to about 20, 85 and 1,375 steps; on this five-page graph the second eigenvalue is well below $d$, so convergence is much faster than the bound, especially at $d = 0.99$.`,
                },
              ],
            },
            {
              slug: 'pagerank-web-google',
              title: 'PageRank on a real web graph',
              prompt: `Download the SNAP web-Google graph (875,713 nodes, 5,105,039 edges). Build a sparse transition matrix and run PageRank with $d = 0.85$ to an $\\ell_1$ change below $10^{-8}$.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Report the number of iterations, the run time, the share of dangling nodes, and the top 10 nodes with their scores.`,
                  answer: `Map the node IDs (which run up to 916,427) to 0 to 875,712 with \`np.unique(..., return_inverse=True)\`. You should see about 90 iterations, a few seconds with \`scipy.sparse\`, and 136,259 dangling nodes (15.6%). The top node is 597621 with a score of about 0.00092, followed by 41909, 163075 and 537039, all around 0.0009, then 384666, 504140, 486980, 605856, 32163 and 558791 at about 0.0007 to 0.0008.`,
                },
                {
                  prompt: `Report the correlation between PageRank and in-degree (Spearman), and explain why the two are correlated but not identical.`,
                  answer: `Spearman correlation is about 0.85. More in-links usually mean more PageRank, which is why they correlate. But PageRank weighs each in-link by the score of the page it comes from, divided by that page's out-degree: a few links from important pages can beat many links from obscure ones. Node 41909 is second by PageRank with 4,219 in-links, fewer than several nodes outside the PageRank top 10, while 537039, which has the most in-links (6,326), is only fourth.`,
                },
              ],
            },
            {
              slug: 'hits-and-spam',
              title: 'HITS and a link farm',
              prompt: `Implement HITS and run it on the five-page example, then add a link farm.`,
              kind: 'simulation',
              difficulty: 2,
              parts: [
                {
                  prompt: `Run HITS on the five-page example (expected authorities C 0.577, B and E 0.211; hubs A and D 0.366, B 0.268, with scores scaled to sum to 1).`,
                  answer: `Iterate $a \\leftarrow A^\\top h$, $h \\leftarrow A a$, normalising each step, then divide by the sums. You should get authorities A 0, B 0.211, C 0.577, D 0, E 0.211 and hubs A 0.366, B 0.268, C 0, D 0.366, E 0. C is linked by all three hubs; C itself links only to A, which no hub links to, so C has hub score 0.`,
                },
                {
                  prompt: `Add a link farm: 10 new pages that all link to each other and to E. Report how E's PageRank and authority change.`,
                  answer: `PageRank of E rises from 0.056 to about 0.071 in the 15-page graph, and E moves to third place, close behind C (0.129) and A (0.124); relative to C it went from 15% of C's score to 55%. HITS is hit much harder: the farm's dense block takes over the leading eigenvector, and E becomes the **top** authority (about 0.101, ahead of each farm page at 0.090), while C falls to about 0.001. The farm pages become the hubs.`,
                },
                {
                  prompt: `Propose one defence for each algorithm.`,
                  answer: `For PageRank: teleport only to a set of trusted seed pages (TrustRank or personalised PageRank), so that a farm with no links from trusted pages gets little teleport mass; or detect and discount dense, mutually linked clusters. For HITS: count links between pages on the same host as one or ignore them (Bharat and Henzinger's fix), since a farm is usually one owner's pages, or weight a hub's links by how many come from one site.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does PageRank need teleportation?',
              answerOutline: 'Without it the surfer can be trapped in dead ends or cycles (spider traps) and the stationary distribution may not be unique; teleportation makes the chain irreducible and aperiodic.',
            },
            {
              question: 'How does PageRank handle a page with no out-links in this lesson?',
              answerOutline: 'Its score is spread uniformly over all pages, as if it linked to every page.',
            },
            {
              question: 'How do HITS scores differ from PageRank?',
              answerOutline: 'HITS gives two scores (hub and authority) that reinforce each other, computed on a query-dependent subgraph; PageRank gives one query-independent score for the whole graph.',
            },
          ],
          quiz: [
            {
              question: 'Three pages have links A→B, A→C, B→C and C→A. Starting from $1/3$ each with $d = 0.85$, what is C\'s PageRank after one step?',
              options: ['0.5', '0.425', '0.333', '0.475'],
              answer: 3,
              explanation:
                'C receives half of A\'s score and all of B\'s: $1/6 + 1/3 = 0.5$. Then $r_C = 0.15/3 + 0.85 \\times 0.5 = 0.05 + 0.425 = 0.475$. 0.5 forgets the damping, and 0.425 forgets the teleport term.',
            },
            {
              question: 'Page E has no out-links. In the formulation of this lesson, what happens to E\'s PageRank at each step?',
              options: [
                'It is lost, so the scores sum to less than 1',
                'It is kept by E, so E accumulates score',
                'It is spread uniformly over all pages',
                'It is given to the pages that link to E',
              ],
              answer: 2,
              explanation:
                'A dangling page behaves as if it linked to every page, so its score is spread evenly. Dropping it would leak probability out of the system, and keeping it at E would turn E into a sink that absorbs everything.',
            },
            {
              question: 'Which statement correctly contrasts HITS with PageRank?',
              options: [
                'HITS computes hub and authority scores on a query-dependent subgraph; PageRank computes one global, query-independent score',
                'HITS uses teleportation and PageRank does not',
                'PageRank needs the query and HITS does not',
                'They compute the same scores with different algorithms',
              ],
              answer: 0,
              explanation:
                'HITS is run on a subgraph built from a query\'s results and gives each page two mutually reinforcing scores. PageRank is computed once for the whole graph and uses teleportation. Classic HITS does not.',
            },
            {
              question: 'What happens as the damping factor $d$ moves from 0.85 towards 0.99?',
              options: [
                'Scores approach the uniform distribution and converge faster',
                'Power iteration converges more slowly and the scores depend more on the link structure, including traps',
                'Dangling pages are removed',
                'Nothing changes, because $d$ only scales all scores',
              ],
              answer: 1,
              explanation:
                'The error shrinks roughly as $d^k$, so a value closer to 1 needs many more steps, and with less teleportation the surfer stays longer inside cycles and link farms. Small $d$ pushes scores towards uniform and converges fast. That is the opposite end.',
            },
            {
              question: 'Which of these can PageRank be applied to?',
              options: [
                'Only hyperlinked web pages, because it models a web surfer',
                'Only undirected graphs',
                'Only graphs with no dangling nodes',
                'Any directed graph, such as a citation network, where a citation from an influential paper counts for more',
              ],
              answer: 3,
              explanation:
                'PageRank needs only nodes and directed links read as endorsements. The random surfer is a story about the computation, not a restriction to the web, which is why it is used on citation, social and word graphs. Dangling nodes are handled by spreading their score, as in this lesson.',
            },
          ],
        },
        {
          slug: 'learning-to-rank',
          title: 'Learning to rank',
          summary:
            'Modern engines combine hundreds of signals (BM25 on several fields, query likelihood, PageRank, freshness, clicks) with a model trained on judged queries. Pointwise, pairwise and listwise methods differ in what they optimise.',
          estimatedMinutes: 140,
          objectives: [
            'Represent a query-document pair as a feature vector and name typical features',
            'Distinguish pointwise, pairwise and listwise approaches',
            'Compute the RankNet pairwise loss for a pair of documents',
            'Explain how LambdaMART focuses training on swaps that change nDCG',
            'Train and evaluate a ranker with cross-validation grouped by query',
            'Describe the data-user-service triangle and where future search systems extend it',
          ],
          concepts: [
            'Query-document feature vector',
            'Query-dependent and query-independent features',
            'Pointwise approach',
            'Pairwise approach (RankNet, RankSVM)',
            'Listwise approach',
            'LambdaMART and delta nDCG',
            'Grouped cross-validation by query',
            'LETOR benchmark datasets',
          ],
          explanation: `BM25 and query likelihood each capture one kind of evidence. A real engine has many more: BM25 on the title, the body and the anchor text separately, query likelihood, proximity of query terms, PageRank, URL depth, freshness, and click statistics. **Learning to rank** combines them with a model trained on judged queries.

Each **query-document pair** becomes a feature vector $x$, and the model outputs a score $s = f(x)$ used to sort. Some features depend on the query (BM25 of the title), others do not (PageRank, document length). Training data are queries with graded judgements, as in the test collections of Module 3.

Three families differ in their loss:

- **Pointwise**: predict each document's grade by regression or classification. It is simple, but it spends effort on getting absolute scores right, while ranking only needs the order within one query.
- **Pairwise**: for each pair where document $i$ is more relevant than $j$ for the same query, penalise the model if $s_i$ is not larger. **RankNet** models $P(i \\succ j) = \\sigma(s_i - s_j)$ and minimises the cross-entropy $-\\log \\sigma(s_i - s_j)$. With $s_i = 2$ and $s_j = 1$, $P = \\sigma(1) = 0.731$ and the loss is 0.313. If the scores were reversed the loss would be 1.313. RankSVM uses a hinge loss on the same differences.
- **Listwise**: optimise a measure of the whole list such as nDCG. These measures are flat or jump as scores change, so they cannot be differentiated directly. **LambdaMART** keeps RankNet's gradients but scales each pair's gradient by $|\\Delta\\text{nDCG}|$, the change in nDCG if the two documents swapped places, and fits gradient-boosted trees to those "lambdas". Pairs whose order matters at the top of the list get the most attention. For example, swapping a grade-2 document at rank 4 with a grade-0 document at rank 1 changes DCG by 1.14, while swapping two documents deep in the list changes it very little.

**Doing it honestly.** Split by **query**, never by document, or the model sees the same query in training and test. Use grouped cross-validation, tune on validation queries, and compare against the best single feature, often BM25. Public benchmarks such as **LETOR 4.0** (MQ2007, MQ2008) and MSLR-WEB10K provide precomputed features and folds. LightGBM and XGBoost implement LambdaMART (\`objective="lambdarank"\`).

Clicks are an attractive source of labels, but they are biased by position: users click the top result more whatever it is. Counterfactual learning to rank corrects for this, and the details are beyond this course.

**Where web search is going.** Zhai closes the retrieval course with the **data-user-service (DUS) triangle**. Every information system connects some **users** (lawyers, scientists, online shoppers), some **data** (web pages, news, literature, email, reviews) and some **services** (search, browsing, recommendation, mining, task support), and there are countless ways to connect the three. A web engine serves keyword search over web pages to everyone. Future systems go further along each edge: richer user models (personalisation), deeper semantic analysis of the data, and services that support a whole task rather than one query. Network and internet providers are not part of the triangle.

Read Burges's overview of RankNet, LambdaRank and LambdaMART, then watch the Coursera lecture on learning to rank.`,
          resources: [
            { title: 'From RankNet to LambdaRank to LambdaMART: An Overview', url: 'https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/', type: 'article', cost: 'free', provider: 'Christopher Burges, Microsoft Research (2010)', note: 'Read Sections 1 to 4 for the pairwise loss, the lambdas and why they optimise nDCG.', primary: true },
            TRS('Week 6: "Learning to Rank" parts 1 to 3.'),
            { title: 'LightGBM documentation', url: 'https://lightgbm.readthedocs.io/en/latest/', type: 'documentation', cost: 'free', provider: 'Microsoft', note: 'The lambdarank objective, the group parameter for queries, and the ndcg_eval_at metric.' },
          ],
          relatedLessons: ['machine-learning/trees-ensembles-and-kernels/gradient-boosting', 'machine-learning/linear-models/logistic-regression'],
          exercises: [
            {
              slug: 'ranknet-by-hand',
              title: 'RankNet loss and gradient by hand',
              prompt: `For a pair with document $i$ more relevant than $j$, the RankNet loss is $L = -\\log\\sigma(s_i - s_j)$.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute $L$ and $\\partial L / \\partial s_i$ for $s_i - s_j = -1, 0, 1, 3$ (expected losses 1.313, 0.693, 0.313, 0.049).`,
                  answer: `$L = \\log(1 + e^{-(s_i - s_j)})$ and $\\partial L/\\partial s_i = -\\sigma(-(s_i - s_j)) = -(1 - \\sigma(s_i - s_j))$.

| $s_i - s_j$ | $L$ | $\\partial L/\\partial s_i$ |
|---|---|---|
| $-1$ | 1.313 | $-0.731$ |
| 0 | 0.693 | $-0.5$ |
| 1 | 0.313 | $-0.269$ |
| 3 | 0.049 | $-0.047$ |

The gradient pushes $s_i$ up, hardest when the pair is in the wrong order.`,
                },
                {
                  prompt: `For the graded list (0, 1, 0, 2) at ranks 1 to 4, compute $|\\Delta \\text{DCG}|$ for swapping ranks 1 and 4 (expected 1.139 with linear gain) and for swapping ranks 1 and 3.`,
                  answer: `Swapping ranks $i$ and $j$ changes DCG by $(g_i - g_j)(1/\\log_2(i+1) - 1/\\log_2(j+1))$. Ranks 1 and 4: $(2 - 0)(1 - 1/\\log_2 5) = 2(1 - 0.431) = 1.139$. Ranks 1 and 3 both have grade 0, so $|\\Delta\\text{DCG}| = 0$.`,
                },
                {
                  prompt: `Explain which pair LambdaMART would push harder.`,
                  answer: `The (rank 1, rank 4) pair, which LambdaMART weights by $|\\Delta\\text{DCG}| = 1.139$: moving the grade-2 document from rank 4 to the top would gain the most DCG. The (1, 3) pair gets no push at all; it is not even a training pair, because two documents with the same grade have no preferred order.`,
                },
              ],
            },
            {
              slug: 'ltr-mq2007',
              title: 'LambdaMART on LETOR MQ2007',
              prompt: `Download LETOR 4.0 MQ2007 (46 features per query-document pair, 5 folds).`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Train LightGBM with \`objective="lambdarank"\` on Fold 1, tuning the number of leaves and trees on the validation file, and report nDCG@10 on the test file.`,
                  answer: `Read the SVMlight-format files with \`sklearn.datasets.load_svmlight_file(path, query_id=True)\` and pass group sizes (\`np.bincount\` of the query IDs, in file order) to \`LGBMRanker\`. Evaluate with \`eval_at=[10]\` on the validation file to pick the settings. Published results for LambdaMART on MQ2007 are around 0.44 to 0.45 nDCG@10; a Fold 1 test score in that range means your pipeline is right. (The data is distributed through Microsoft's LETOR page; the course could not re-run it.)`,
                },
                {
                  prompt: `Compare with ranking by the single best feature on the training set and with a pointwise \`LGBMRegressor\`.`,
                  answer: `Pick the single feature with the highest training nDCG@10 (usually a BM25 or language-model feature of the whole document) and rank the test queries by it. Expect the order single feature < pointwise regressor ≤ LambdaMART, with the learned models a few points above the single feature and the pointwise model close behind LambdaMART: with graded labels 0 to 2 and 46 good features, much of the gain comes from combining features, whatever the loss.`,
                },
                {
                  prompt: `Report all three, then average over the five folds.`,
                  answer: `Repeat the tuning per fold on that fold's validation file. Fold-to-fold differences are often larger than the differences between the two learned models, so report the mean and the spread over folds, and do not claim one learned model is better unless it wins on most folds.`,
                },
              ],
            },
            {
              slug: 'ltr-cranfield-features',
              title: 'Build your own features',
              prompt: `For Cranfield, build features for the top 100 BM25 documents of each query: BM25 on the title, BM25 on the body, Dirichlet query likelihood, document length, the number of query terms matched, and the fraction of query bigrams that appear as phrases.`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `Build the feature matrix.`,
                  answer: `Index titles and bodies separately (the \`text\` field starts with the title, so strip it to get the body). You get $225 \\times 100 = 22{,}500$ rows, about 1,130 of them relevant: roughly 5% positives. Standardise the features within each training fold.`,
                },
                {
                  prompt: `Train a logistic regression pointwise model and a pairwise model (logistic regression on feature differences of judged pairs) with 5-fold cross-validation grouped by query.`,
                  answer: `Use \`GroupKFold(5)\` with the query ID as group, so that no query appears in both training and test. For the pairwise model form (relevant minus non-relevant) differences within each training query with label 1, add the reversed differences with label 0, and fit without an intercept; score test documents by $w \\cdot x$.`,
                },
                {
                  prompt: `Report MAP for each and for BM25 alone, and say whether learning helped on this small collection and why.`,
                  answer: `Reranking only the top 100, BM25 alone has MAP about 0.299 (0.305 with the full ranking). The pointwise model reaches about 0.303 and the pairwise model about 0.294, so learning helps by at most a few thousandths, within noise. Most features are variations of BM25, there are only about 1,100 relevant examples, and BM25 is already tuned for this collection; learning to rank pays off when there are many diverse signals (links, clicks, freshness) and many training queries.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why is a pointwise loss a poor match for ranking?',
              answerOutline: 'It penalises errors in absolute scores, and treats documents of different queries as comparable, while ranking only cares about the order of documents within each query.',
            },
            {
              question: 'What do LambdaMART\'s lambdas add to RankNet\'s gradients?',
              answerOutline: 'Each pair\'s gradient is multiplied by the change in nDCG from swapping the two documents, so training concentrates on errors near the top of the list that the evaluation measure cares about.',
            },
            {
              question: 'Why must cross-validation for learning to rank be grouped by query?',
              answerOutline: 'Documents of one query share query-level features and judgement patterns; splitting them between training and test leaks information and makes results optimistic.',
            },
          ],
          quiz: [
            {
              question: 'RankNet scores a more relevant document $s_i = 2.0$ and a less relevant one $s_j = 0.5$. What is the pairwise loss $-\\ln\\sigma(s_i - s_j)$?',
              options: ['0.818', '1.701', '0.201', '0.5'],
              answer: 2,
              explanation:
                '$\\sigma(1.5) = 0.818$, the modelled probability that $i$ ranks above $j$, so the loss is $-\\ln 0.818 = 0.201$. 0.818 is the probability itself. 1.701 is the loss if the pair were ordered the other way.',
            },
            {
              question: 'Which approach optimises a measure of the whole ranked list for each query?',
              options: [
                'Pointwise regression on relevance grades',
                'Pairwise classification of document pairs',
                'Ranking by PageRank',
                'Listwise methods such as LambdaMART, which weight pairs by the change in nDCG',
              ],
              answer: 3,
              explanation:
                'Listwise methods target list-level measures such as nDCG. LambdaMART is usually called listwise because its pair weights come from $\\Delta$nDCG, even though it works on pairs. Pointwise and pairwise losses look at one document or one pair without the list measure.',
            },
            {
              question: 'Which of these features is query-independent?',
              options: [
                'BM25 score of the document title',
                'PageRank of the document',
                'Number of query terms found in the body',
                'Query likelihood of the document',
              ],
              answer: 1,
              explanation:
                'PageRank depends only on the link graph, so it is the same for every query, which makes it a measure of prior importance. The other three compare the document with the query, so they change from query to query.',
            },
            {
              question: 'A start-up builds a tool that lets lawyers search and summarise court records. In the data-user-service triangle, what are lawyers, court records, and search with summarisation?',
              options: [
                'Data, users and services',
                'Users, data and services',
                'Services, data and users',
                'Users, services and data',
              ],
              answer: 1,
              explanation:
                'Lawyers are the users (who is served), court records are the data (what is searched), and search and summarisation are the services (what the system does). The triangle has only these three corners. The company\'s hosting or internet provider is not one of them.',
            },
          ],
        },
        {
          slug: 'recommender-systems',
          title: 'Recommender systems: content-based and collaborative filtering',
          summary:
            'Recommenders push items to users. Content-based filtering compares items with a user profile built from text; collaborative filtering predicts from the ratings of similar users or items, and matrix factorisation generalises it.',
          estimatedMinutes: 150,
          objectives: [
            'Build a content-based filter with a profile vector and a threshold set by a utility function, and adjust it with beta-gamma threshold learning',
            'Predict a rating with user-based collaborative filtering and mean-centred similarity',
            'Explain item-based collaborative filtering and matrix factorisation at a high level',
            'Evaluate a recommender with both rating error and ranking measures',
            'Explain cold start and popularity bias',
          ],
          concepts: [
            'Information filtering (push)',
            'Content-based filtering and user profiles',
            'Threshold from a utility function',
            'User-based collaborative filtering',
            'Pearson correlation and mean-centring',
            'Item-based collaborative filtering',
            'Matrix factorisation',
            'Cold start and popularity bias',
          ],
          explanation: `A recommender is a **filter** on a stream: for each new item and each user, decide whether to push it. Two sources of evidence exist: what the items contain, and how other people reacted to them.

**Content-based filtering** represents each item by its text (TF-IDF vectors, say) and each user by a **profile**, for example the centroid of items they liked, updated with Rocchio-style feedback. A new item is scored by its similarity to the profile and shown if the score passes a **threshold**. The threshold comes from the cost of mistakes. If showing a good item earns 3 and showing a bad one costs 2, show an item when $3p - 2(1 - p) > 0$, that is, when the estimated probability of relevance $p$ exceeds 0.4. Content-based filtering works for new items with no ratings, but it only recommends more of the same.

**Learning the threshold.** A filter set at the training optimum $\\theta_{\\text{optimal}}$ never shows borderline items, so it never learns whether they were good. Zhai's **beta-gamma threshold learning** (from the CLARIT filtering work at TREC) heuristically lowers the threshold towards $\\theta_{\\text{zero}}$, the lower score at which training utility falls to zero:

$$\\theta = \\alpha\\,\\theta_{\\text{zero}} + (1 - \\alpha)\\,\\theta_{\\text{optimal}},$$

$$\\alpha = \\beta + (1 - \\beta)\\,e^{-N\\gamma},$$

with $\\beta, \\gamma \\in [0, 1]$ and $N$ training examples. With few examples $\\alpha$ is near 1 and the filter explores. As $N$ grows, $\\alpha$ falls towards $\\beta$ and it exploits.

**Collaborative filtering** (CF) ignores content and uses the rating matrix. **User-based CF** predicts user $u$'s rating of item $i$ from similar users who rated $i$:

$$\\hat r_{ui} = \\bar r_u + \\frac{\\sum_{v} \\text{sim}(u, v)\\,(r_{vi} - \\bar r_v)}{\\sum_v |\\text{sim}(u, v)|}.$$

Mean-centring matters because users use the scale differently: one person's 3 is another's 5. Similarity is usually the **Pearson correlation** over co-rated items, or the cosine of the users' rating vectors.

**Worked example.** Four users rate four items (blank = not rated): $u_0 = (5, 4, \\cdot, 1)$, $u_1 = (4, 5, 4, 1)$, $u_2 = (1, 1, 2, 5)$, $u_3 = (2, \\cdot, 1, 4)$. Predict $u_0$'s rating of item 3. Its mean is 3.33. With means taken over each user's own ratings and Pearson correlation over co-rated items, $\\text{sim}(u_0, u_1) = 0.880$, $\\text{sim}(u_0, u_2) = -0.970$ and $\\text{sim}(u_0, u_3) = -0.912$. The centred ratings of item 3 are $+0.5$, $-0.25$ and $-1.33$. Users who disagree with $u_0$ disliked it, which is evidence $u_0$ will like it. So $\\hat r = 3.33 + (0.44 + 0.24 + 1.22)/2.76 = 4.02$.

**Item-based CF** turns this around: find items similar to $i$ by their rating columns and use $u$'s own ratings of them. Item similarities are more stable and can be precomputed, which is why large services adopted it. **Matrix factorisation** learns a short vector for each user and each item so that their dot product approximates the rating. It generalises both, and the Machine Learning course covers it.

**Evaluation.** RMSE on held-out ratings measures prediction error, but users see a ranked list, so also report ranking measures such as nDCG@10 or recall@10 on held-out items. Models with the best RMSE are often not the best rankers.

Two problems are built in. **Cold start**: a new user or item has no ratings, so CF cannot help and content must. Its cousin, **data sparsity**, is that most users rate only a few items, so co-rated sets are small and similarities noisy. **Popularity bias**: popular items get recommended, shown and rated more, a feedback loop that hides the long tail.

Read MMDS Chapter 9, then watch the Coursera lectures on recommender systems.`,
          resources: [
            { title: 'Mining of Massive Datasets, Chapter 9', url: 'http://www.mmds.org/', type: 'textbook', cost: 'free', provider: 'Leskovec, Rajaraman and Ullman', note: 'Chapter 9 (Recommendation Systems): content-based recommendation, collaborative filtering and UV decomposition.', primary: true },
            TRS('Week 6: "Recommender Systems: Content-Based Filtering" parts 1 and 2, and "Collaborative Filtering" parts 1 to 3.'),
            { title: 'MovieLens datasets', url: 'https://grouplens.org/datasets/movielens/', type: 'dataset', cost: 'free', provider: 'GroupLens, University of Minnesota', note: 'Use MovieLens 100K for the exercises: 100,000 ratings from 943 users on 1,682 movies.' },
          ],
          relatedLessons: ['machine-learning/unsupervised-learning/anomaly-detection-and-recommenders', 'linear-algebra-for-data-science/svd-and-pca/recommender-factorisation'],
          exercises: [
            {
              slug: 'cf-by-hand',
              title: 'User-based prediction by hand',
              prompt: `Use the four users of the worked example: $u_0 = (5, 4, \\cdot, 1)$, $u_1 = (4, 5, 4, 1)$, $u_2 = (1, 1, 2, 5)$, $u_3 = (2, \\cdot, 1, 4)$, with items numbered 1 to 4.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Recompute the worked example: the means of all four users, the three Pearson similarities with $u_0$ over co-rated items, and the prediction 4.02 for $u_0$'s rating of item 3.`,
                  answer: `Means over each user's own ratings: 3.33, 3.5, 2.25, 2.33. Centring by those means and correlating over co-rated items: $\\text{sim}(u_0, u_1) = 0.880$, $\\text{sim}(u_0, u_2) = -0.970$, $\\text{sim}(u_0, u_3) = -0.912$. The centred ratings of item 3 are $+0.5$, $-0.25$, $-1.33$, so $\\hat r = 3.33 + (0.440 + 0.243 + 1.216)/2.762 = 3.33 + 0.687 = 4.02$.`,
                },
                {
                  prompt: `Predict $u_3$'s rating of item 2, the item $u_3$ has not rated, the same way, and say whether the neighbours agree.`,
                  answer: `$\\text{sim}(u_3, u_0) = -0.912$, $\\text{sim}(u_3, u_1) = -0.891$, $\\text{sim}(u_3, u_2) = 0.815$. The centred ratings of item 2 are $+0.67$, $+1.5$, $-1.25$. So $\\hat r = 2.33 + (-0.608 - 1.336 - 1.018)/2.617 = 2.33 - 1.13 = 1.20$. The neighbours agree: the two users unlike $u_3$ liked item 2 and the one like $u_3$ disliked it, so all three terms push the prediction down.`,
                },
                {
                  prompt: `Compute the prediction using only neighbours with positive similarity and explain why practitioners often do this.`,
                  answer: `For $u_3$ only $u_2$ is left: $2.33 + (-1.25) = 1.08$. For the worked example only $u_1$ is left: $3.33 + 0.5 = 3.83$, instead of 4.02. Negative correlations computed from two or three co-rated items are unreliable, and "the opposite of what my opposite likes" is a weak signal; keeping only positive neighbours (often also requiring a minimum number of co-rated items) makes predictions more stable.`,
                },
              ],
            },
            {
              slug: 'movielens-cf',
              title: 'Collaborative filtering on MovieLens 100K',
              prompt: `Load MovieLens 100K and use its \`ua.base\`/\`ua.test\` split (90,570 and 9,430 ratings).`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Implement the global mean, user-mean, item-mean, user-based kNN (Pearson, $k = 40$ neighbours who rated the item) and item-based kNN (adjusted cosine, $k = 40$). Report RMSE for each on \`ua.test\`.`,
                  answer: `Clipping predictions to 1 to 5, you should get about: global mean 1.122, user mean 1.043, item mean 1.042, user-based kNN 0.967, item-based kNN 0.954. Item-based here predicts the item's mean plus the similarity-weighted deviations of the user's ratings of the 40 most similar items; the exact values move by a few thousandths with details such as how ties and missing neighbours are handled.`,
                },
                {
                  prompt: `Produce top-10 recommendations from the item-based model and from popularity, and compare their recall@10 on test ratings of 4 or more.`,
                  answer: `Over the 934 users with a test rating of 4 or more, popularity (most-rated unseen movies) has recall@10 of about 0.15. Ranking unseen movies by the item-based **predicted rating** has recall@10 near 0.001: the highest predictions go to obscure movies with one or two ratings, which almost nobody has in their test set. Ranking instead by the sum of similarities to the user's movies brings item-based back to about 0.15.`,
                },
                {
                  prompt: `Discuss the difference between the two rankings of the methods.`,
                  answer: `By RMSE item-based kNN beats popularity-style baselines clearly; by recall@10 the predicted-rating version is far worse than popularity. RMSE measures rating accuracy on movies the user chose to rate, while top-N recall measures whether you can find what the user will watch, which depends heavily on popularity. Evaluate a recommender with the measure that matches its use.`,
                },
              ],
            },
            {
              slug: 'content-filter-threshold',
              title: 'A content-based filter with a utility threshold',
              prompt: `Use the 20 Newsgroups posts as a stream and pretend a user is interested in \`sci.space\`.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Build a TF-IDF profile from 20 example posts, score the rest of the training posts by cosine, and choose the threshold that maximises the utility $3 \\times(\\text{relevant shown}) - 2 \\times(\\text{non-relevant shown})$ on the training set.`,
                  answer: `With headers, footers and quotes removed, \`TfidfVectorizer(stop_words="english", sublinear_tf=True, min_df=2)\`, and the first 20 sci.space posts as the profile (normalised mean vector), the best threshold on the other 11,294 training posts is a cosine of about 0.10. It shows 167 posts, 113 of them relevant, for a training utility of about 231. Any utility-maximising threshold sits where the precision of the marginal post is about 0.4.`,
                },
                {
                  prompt: `Report the utility, precision and recall at that threshold on the test set.`,
                  answer: `On the 7,532 test posts (394 in sci.space) it shows about 111, with precision about 0.74, recall about 0.21 and utility about 188. Recall is low because 20 example posts make a narrow profile; the filter catches posts that use the same vocabulary.`,
                },
                {
                  prompt: `Compare with the threshold implied by $p > 0.4$ if you calibrate scores with logistic regression.`,
                  answer: `Showing a post is worth it when $3p - 2(1 - p) > 0$, that is $p > 0.4$. Fit \`LogisticRegression\` on the single cosine feature with weak regularisation (large \`C\`; the default \`C=1\` shrinks the coefficient of a feature this small and pushes the threshold to about 0.21, which shows almost nothing). The calibrated threshold is a cosine of about 0.106, close to the tuned 0.104, with test utility about 184. Calibration lets you set the threshold from the utility alone, without searching.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does user-based CF subtract each user\'s mean rating?',
              answerOutline: 'Users use the scale differently (generous or harsh raters). Centring compares how much each user liked an item relative to their own average.',
            },
            {
              question: 'When does content-based filtering beat collaborative filtering?',
              answerOutline: 'For new items with no ratings (item cold start), niche users with few similar users, and when content features are rich; CF wins when many ratings exist and taste is not captured by content.',
            },
            {
              question: 'Why can a model with the best RMSE be a poor recommender?',
              answerOutline: 'RMSE rewards accurate predictions on items users chose to rate, many of them mid-range; recommendation needs the right items at the top of a ranking among all items, which a ranking measure evaluates.',
            },
          ],
          quiz: [
            {
              question: 'User $u$ has mean rating 3.0. Neighbour $v_1$ (similarity 0.8, mean 4.0) rated the item 5. Neighbour $v_2$ (similarity 0.4, mean 3.0) rated it 2. What does mean-centred user-based CF predict?',
              options: ['4.0', '3.4', '4.333', '3.333'],
              answer: 3,
              explanation:
                'The centred ratings are $+1$ and $-1$. The prediction is $3.0 + (0.8 \\times 1 + 0.4 \\times (-1))/(0.8 + 0.4) = 3.0 + 0.4/1.2 = 3.333$. 4.0 is the similarity-weighted average of the raw ratings, which ignores the users\' means. 3.4 forgets to divide by the sum of similarities.',
            },
            {
              question: 'A streaming service adds a new film that nobody has rated yet. Which approach can recommend it today?',
              options: [
                'User-based collaborative filtering',
                'Item-based collaborative filtering',
                'Content-based filtering using the film\'s description, genre and cast',
                'Matrix factorisation trained on yesterday\'s ratings',
              ],
              answer: 2,
              explanation:
                'Every collaborative method needs ratings of the item, so a brand-new item is invisible to them. That is the item cold-start problem. Content-based filtering compares the item\'s own features with user profiles, so it works from the first day.',
            },
            {
              question: 'A filter earns 3 for each relevant item it shows and loses 2 for each non-relevant one. Above what estimated probability of relevance $p$ should it show an item?',
              options: ['p > 0.4', 'p > 0.6', 'p > 0.5', 'p > 0.67'],
              answer: 0,
              explanation:
                'Showing has expected utility $3p - 2(1 - p) = 5p - 2$, which is positive when $p > 0.4$. Not showing earns 0. The threshold is below 0.5 because a good item gains more than a bad item costs. 0.6 swaps the two payoffs.',
            },
            {
              question: 'In beta-gamma threshold learning, $\\theta_{\\text{zero}} = 0.2$, $\\theta_{\\text{optimal}} = 0.6$, $\\beta = 0.1$, $\\gamma = 0.05$ and there are $N = 20$ training examples. What threshold does the filter use?',
              options: ['0.428', '0.372', '0.6', '0.4'],
              answer: 0,
              explanation:
                '$\\alpha = 0.1 + 0.9\\,e^{-20 \\times 0.05} = 0.1 + 0.9 \\times 0.368 = 0.431$, so $\\theta = 0.431 \\times 0.2 + 0.569 \\times 0.6 = 0.428$. 0.372 puts $\\alpha$ on $\\theta_{\\text{optimal}}$ instead of $\\theta_{\\text{zero}}$. 0.6 ignores exploration, and 0.4 is the midpoint, which would need $\\alpha = 0.5$.',
            },
            {
              question: 'As a beta-gamma filter collects more judged examples, how does its threshold move?',
              options: [
                '$\\alpha$ rises towards 1, so the threshold moves down to $\\theta_{\\text{zero}}$',
                'It drops below $\\theta_{\\text{zero}}$ to explore more',
                '$\\alpha$ falls towards $\\beta$, so the threshold rises towards $\\theta_{\\text{optimal}}$ and the filter explores less',
                'It does not move, because $\\gamma$ fixes it',
              ],
              answer: 2,
              explanation:
                'The factor $e^{-N\\gamma}$ shrinks as $N$ grows, so $\\alpha$ approaches $\\beta$ and less weight goes on the lower, exploratory $\\theta_{\\text{zero}}$. More data means the training optimum is trustworthy and less exploration is needed. The method only ever lowers the threshold between the two values, never below $\\theta_{\\text{zero}}$.',
            },
          ],
        },
      ],
    },
    {
      slug: 'word-association-and-topic-models',
      title: 'Word Association and Topic Models',
      description:
        'The start of text mining: discover which words are related, by shared contexts or by co-occurrence, then model a collection as a mixture of topics with PLSA fitted by EM and with LDA.',
      lessons: [
        {
          slug: 'paradigmatic-relations',
          title: 'Paradigmatic relations: words with similar contexts',
          summary:
            'Two words are paradigmatically related if they can replace each other, like "cat" and "dog". Represent each word by the words around it and compare those context vectors with weighting borrowed from retrieval.',
          estimatedMinutes: 120,
          objectives: [
            'Distinguish paradigmatic from syntagmatic relations',
            'Build context vectors for words from a window around each occurrence',
            'Compute expected overlap of words in context (EOWC) by hand',
            'Improve context similarity with sublinear TF and IDF weighting',
            'Use paradigmatic relations for query expansion and thesaurus building',
          ],
          concepts: [
            'Paradigmatic relation (substitutable words)',
            'Syntagmatic relation (combining words)',
            'Distributional hypothesis',
            'Context window and pseudo-document',
            'Context vector',
            'Expected overlap of words in context (EOWC)',
            'BM25-style weighting of contexts',
          ],
          explanation: `Text mining starts with the simplest question about a collection: which words are related? There are two kinds of relation.

- **Paradigmatic**: words that can replace each other in a sentence, because they belong to the same class. "Cat" and "dog", "Monday" and "Tuesday", "BM25" and "TF-IDF". They tend to have **similar contexts**, even if they rarely appear together.
- **Syntagmatic**: words that combine with each other. "Cat" and "sit", "car" and "drive". They tend to **co-occur**. The next lesson finds these.

The idea that words are known "by the company they keep" is the **distributional hypothesis** (Harris, Firth). To use it, collect for each word $w$ a **pseudo-document** made of the words around each occurrence of $w$, for example one word to the left, or a window of five words on each side. Count it like any document to get a context vector.

The simplest similarity, **expected overlap of words in context** (EOWC), normalises each context vector to probabilities $x_i$ and $y_i$ and takes $\\sum_i x_i y_i$: the probability that a word picked at random from $w_1$'s contexts equals a word picked from $w_2$'s.

**Worked example.** Over the context words (my, eats, fish, meat, runs), "cat" has context counts (2, 2, 1, 0, 0), so $x = (0.4, 0.4, 0.2, 0, 0)$. "Dog" has (2, 1, 0, 1, 0), so $y = (0.5, 0.25, 0, 0.25, 0)$. "Computer" has (1, 0, 0, 0, 3), so $z = (0.25, 0, 0, 0, 0.75)$. EOWC(cat, dog) $= 0.4 \\times 0.5 + 0.4 \\times 0.25 = 0.30$ and EOWC(cat, computer) $= 0.4 \\times 0.25 = 0.10$. The method works, but much of the cat-dog similarity comes from "my", which precedes almost every noun.

The problems are the ones retrieval already solved. A context word that appears very often near $w$ dominates the sum, so apply a sublinear or BM25-style TF transform to the counts. A context word that is frequent everywhere ("my", "the") says little, so weight each shared context word by its IDF. With these two changes the measure becomes much more discriminating, and the same weighted context vectors can also reveal syntagmatic relations: the context words with the highest weights in $w$'s vector are those that co-occur with it unusually often.

**Uses.** Paradigmatic relations suggest query expansion terms ("car" and "automobile"), build domain thesauri, and group entities by type. Word embeddings (Module 8) are a learned, dense version of the same idea.

**Word relationship graphs.** Put the mined relations together as a graph: words are nodes, and an edge joins two words with a strong paradigmatic or syntagmatic relation, weighted by its strength. Two words can then be linked by several paths, directly and through shared neighbours (cat, dog, bark), which supports exploring a collection and finding indirect associations.

Work through the Coursera lectures on paradigmatic relation discovery, which develop exactly this progression from EOWC to BM25 weighting.`,
          resources: [
            TMA('Week 1: "Word Association Mining and Analysis" and "Paradigmatic Relation Discovery" parts 1 and 2.'),
            TDMA('Chapter 13 (word association mining).'),
            SLP('Chapter 6 (vector semantics and embeddings), Sections 6.1 to 6.6: words as vectors, cosine, TF-IDF and PPMI weighting of co-occurrence matrices.'),
          ],
          exercises: [
            {
              slug: 'eowc-by-hand',
              title: 'Context similarity by hand',
              prompt: `Use the counts in the lesson over the context words (my, eats, fish, meat, runs): cat (2, 2, 1, 0, 0), dog (2, 1, 0, 1, 0), computer (1, 0, 0, 0, 3).`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute EOWC for (dog, computer).`,
                  answer: `$y = (0.5, 0.25, 0, 0.25, 0)$ and $z = (0.25, 0, 0, 0, 0.75)$ share only "my": EOWC $= 0.5 \\times 0.25 = 0.125$.`,
                },
                {
                  prompt: `Compute the cosine similarity of the raw count vectors for all three pairs.`,
                  answer: `$\\lVert\\text{cat}\\rVert = 3$, $\\lVert\\text{dog}\\rVert = \\sqrt6$, $\\lVert\\text{computer}\\rVert = \\sqrt{10}$. cos(cat, dog) $= 6/(3\\sqrt6) = 0.816$; cos(cat, computer) $= 2/(3\\sqrt{10}) = 0.211$; cos(dog, computer) $= 2/\\sqrt{60} = 0.258$. The order is the same as with EOWC.`,
                },
                {
                  prompt: `Multiply each context dimension by an IDF weight in which "my" has weight 0.1 and the others weight 1, renormalise, and recompute EOWC for (cat, dog) and (cat, computer). Say which pair's similarity fell more and why.`,
                  answer: `The weighted counts are cat (0.2, 2, 1, 0, 0), dog (0.2, 1, 0, 1, 0), computer (0.1, 0, 0, 0, 3), which normalise to $(0.0625, 0.625, 0.3125, 0, 0)$, $(0.091, 0.455, 0, 0.455, 0)$ and $(0.032, 0, 0, 0, 0.968)$. EOWC(cat, dog) $= 0.0625 \\times 0.091 + 0.625 \\times 0.455 = 0.290$, down only from 0.30. EOWC(cat, computer) $= 0.0625 \\times 0.032 = 0.002$, down from 0.10. Cat and computer shared nothing but "my", so down-weighting that uninformative context removes almost all their similarity; cat and dog also share "eats", which keeps its weight.`,
                },
              ],
            },
            {
              slug: 'context-vectors-20ng',
              title: 'Paradigmatic neighbours in 20 Newsgroups',
              prompt: `On the 20 Newsgroups training posts (headers, footers and quotes removed, lower-cased, stop words kept), build a context vector for every word with at least 50 occurrences, using a window of 2 words on each side.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Weight contexts with BM25-style TF ($k_1 = 1.2$, $b = 0$) times IDF over the pseudo-documents, normalise, and list the 8 nearest neighbours by cosine of "monday", "car", "god", "windows" and "nasa".`,
                  answer: `With the \`[a-z0-9]+\` tokeniser there are about 4,300 target words. Typical neighbours (yours will differ in detail):

- monday: saturday, wednesday, friday, thursday, sunday, april, tuesday, 30
- car: cars, they, my, there, but, one, all, it
- god: jesus, he, that, not, what, we, this, his
- windows: dos, for, os, software, using, files, window, use
- nasa: jpl, gov, space, shuttle, ames, flight, center, research

Weekdays and dos/os are true substitutes. Because stop words are kept, frequent words with very general contexts (they, it, that) also appear as neighbours of nouns.`,
                },
                {
                  prompt: `Compare with unweighted EOWC.`,
                  answer: `Unweighted EOWC (the dot product of context probability vectors) gives nonsense lists dominated by the same few words for every target, such as chastity, intellect, rest, portion and majority. Those words almost always occur in "the rest of", "lack of", so their context distribution is concentrated on "the" and "of", and a concentrated distribution has a large overlap with everyone. The TF transform, IDF and cosine normalisation are what make the measure work.`,
                },
                {
                  prompt: `Comment on which neighbours are substitutes and which are merely associated.`,
                  answer: `Substitutes can replace the word in a sentence: saturday for monday, cars for car, dos for windows, jesus for god. Associates co-occur but cannot replace it: shuttle and space for nasa, files for windows. A two-word window mostly captures substitutes for function-like and frequent words (weekdays), but for topical nouns such as nasa the neighbours are largely associates, because they share topical context words.`,
                },
              ],
            },
            {
              slug: 'window-size',
              title: 'How the window changes the relation',
              prompt: `Repeat the neighbour lists for "car" and "god" with windows of 1, 2 and 10 words. About 150 words with the tables.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `Describe how the neighbours change as the window grows.`,
                  answer: `Expect something like: car with window 1: cars, bike, all, this, one, but, there, just; window 2: cars, they, my, there, but, one, all, it; window 10: cars, my, out, your, up, had, they, has. God with window 1: jesus, he, someone, you, it, him, that, not; window 2: jesus, he, that, not, what, we, this, his; window 10: jesus, not, his, he, that, who, but, christ. Small windows keep grammatical substitutes (bike for car, someone and him for god); large windows bring in words from the same discussions (christ, who, possessives).`,
                },
                {
                  prompt: `Explain the trend in terms of paradigmatic and syntagmatic relations.`,
                  answer: `A narrow window sees the immediate syntactic slot (the words just before and after), so two words with similar narrow contexts can stand in the same position: a paradigmatic relation. A wide window sees the topic of the passage, so words with similar wide contexts are those that occur in the same kinds of text, which is closer to a syntagmatic (co-occurrence) relation. Growing the window moves the neighbour lists from the first towards the second.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Give an example of a paradigmatic and a syntagmatic relation, and the evidence that reveals each.',
              answerOutline: 'Paradigmatic: cat and dog, revealed by similar contexts. Syntagmatic: cat and meow, revealed by co-occurrence.',
            },
            {
              question: 'What is EOWC, as a probability?',
              answerOutline: 'The probability that a word drawn at random from the context of w1 and a word drawn at random from the context of w2 are the same word: the dot product of the normalised context vectors.',
            },
            {
              question: 'Why does IDF weighting help when comparing context vectors?',
              answerOutline: 'Very common context words (my, the) appear around almost every word, so they inflate similarity between unrelated words; IDF down-weights them.',
            },
          ],
          quiz: [
            {
              question: 'Normalised context vectors over (the, eats, barks, meows) are $x = (0.5, 0.3, 0, 0.2)$ for "cat" and $y = (0.6, 0.2, 0.2, 0)$ for "dog". What is their EOWC?',
              options: ['0.30', '0.36', '0.80', '0.06'],
              answer: 1,
              explanation:
                '$0.5 \\times 0.6 + 0.3 \\times 0.2 + 0 \\times 0.2 + 0.2 \\times 0 = 0.30 + 0.06 = 0.36$. 0.30 is the contribution of "the" alone, which is exactly why common context words need down-weighting.',
            },
            {
              question: 'Which pair is most clearly a paradigmatic relation?',
              options: ['"doctor" and "hospital"', '"drink" and "coffee"', '"strong" and "tea"', '"Paris" and "Berlin"'],
              answer: 3,
              explanation:
                'Paris and Berlin can replace each other in "the train to ... leaves at noon": same class, similar contexts. The other pairs combine with each other in text (they co-occur), which is a syntagmatic relation.',
            },
            {
              question: 'Two unrelated nouns get a high EOWC score because both are often preceded by "the". Which fix targets this directly?',
              options: [
                'Weight each shared context word by its IDF over the context pseudo-documents',
                'Use a larger context window',
                'Apply a stemmer to the context words',
                'Use raw counts instead of normalised ones',
              ],
              answer: 0,
              explanation:
                '"the" appears in nearly every context pseudo-document, so its IDF is near zero and its contribution vanishes. A larger window adds more common words. Raw counts make the problem worse by rewarding frequent contexts more.',
            },
            {
              question: 'You build a word relationship graph with words as nodes and edges for strong paradigmatic or syntagmatic relations. Which statement is true?',
              options: [
                'Each pair of words is joined by exactly one path',
                'Only syntagmatic relations can be edges, since paradigmatic words rarely co-occur',
                'The nodes are documents and the edges are shared words',
                'Two words can be joined by several paths, and edges can come from either kind of relation',
              ],
              answer: 3,
              explanation:
                'A graph of relations is not a tree: "cat" may link to "dog" directly (paradigmatic) and also through "pet" or "food", so several paths exist. Paradigmatic edges come from similar contexts, not co-occurrence, so they belong in the graph too. A graph of documents is a different structure.',
            },
          ],
        },
        {
          slug: 'syntagmatic-relations-entropy-and-mutual-information',
          title: 'Syntagmatic relations: entropy and mutual information',
          summary:
            'Words that co-occur more than chance predicts are syntagmatically related. Entropy measures how hard a word\'s presence is to predict, and mutual information measures how much knowing one word reduces that uncertainty.',
          estimatedMinutes: 140,
          objectives: [
            'Compute the entropy of a binary word-presence variable',
            'Compute conditional entropy and mutual information from co-occurrence counts',
            'Explain why mutual information, not conditional entropy, should be used to compare pairs',
            'Smooth co-occurrence estimates for rare words',
            'Find the strongest associations of a word in a real collection',
          ],
          concepts: [
            'Binary presence variable for a word in a segment',
            'Entropy',
            'Conditional entropy',
            'Mutual information',
            'Co-occurrence counts and a 2 by 2 table',
            'Smoothing with pseudo-counts',
            'Pointwise mutual information',
          ],
          explanation: `Split the collection into **segments** (sentences, paragraphs or documents). For a word $w$, let $X_w = 1$ if $w$ occurs in a segment and 0 otherwise. If "meat" is present, how much more predictable is "eats"?

The **entropy** of $X_w$ measures how hard its value is to guess:

$$H(X_w) = -p \\log_2 p - (1 - p) \\log_2 (1 - p), \\qquad p = P(X_w = 1).$$

A word in half of all segments has entropy 1 bit, the maximum. One in 10% has 0.469 bits. "the", which is in almost every segment, is close to 0, because it is easy to predict.

The **conditional entropy** $H(X_{w_2} \\mid X_{w_1})$ is the remaining uncertainty about $w_2$ once you know whether $w_1$ is present, averaged over the two cases. **Mutual information** is the reduction:

$$I(X_1; X_2) = H(X_2) - H(X_2 \\mid X_1) = \\sum_{u, v \\in \\{0,1\\}} p(u, v) \\log_2 \\frac{p(u, v)}{p(u)\\,p(v)}.$$

It is symmetric, never negative, zero exactly when the two words are independent, and largest when one determines the other, when it equals the entropy.

**Worked example.** In 100 segments, "eats" occurs in 20, "meat" in 10, and both in 8. The four cells are $p(1,1) = 0.08$, $p(1,0) = 0.12$, $p(0,1) = 0.02$ and $p(0,0) = 0.78$. $H(X_\\text{meat}) = 0.469$ bits. Given "eats", "meat" is present with probability $0.08/0.2 = 0.4$ (entropy 0.971). Without "eats", it is present with probability $0.02/0.8 = 0.025$ (entropy 0.169). The conditional entropy is $0.2 \\times 0.971 + 0.8 \\times 0.169 = 0.329$, so $I = 0.469 - 0.329 = 0.140$ bits. Had they co-occurred only twice, as independence predicts ($0.2 \\times 0.1 \\times 100$), $I$ would be 0.

Why not rank partners by conditional entropy? $H(X_{w_2} \\mid X_{w_1})$ is bounded by $H(X_{w_2})$, so it ranks partners partly by their own frequency. Mutual information subtracts that baseline and is comparable across pairs.

**Smoothing.** For rare words a single co-occurrence can produce extreme estimates, so add a small pseudo-count to each of the four cells (for example 0.25 each, a total of one pseudo-segment) before computing probabilities.

On the four-newsgroup collection used in MP 2 (2,013 posts), the words with the highest smoothed document-level mutual information with "hockey" are team, play, game, nhl and teams. For "orbit" they are earth, space, launch, orbital and nasa.

**Pointwise mutual information**, $\\log_2 \\frac{p(1,1)}{p(1)\\,p(1)}$ for one cell, is popular for collocations, but it overrates rare pairs. It is also the quantity that word embeddings implicitly factorise (Module 8).

Watch the Coursera lectures on syntagmatic relation discovery, then read Church and Hanks for the original use of mutual information in lexicography.`,
          resources: [
            TMA('Week 2: "Syntagmatic Relation Discovery: Entropy", "Conditional Entropy" and "Mutual Information" parts 1 and 2.'),
            { title: 'Word Association Norms, Mutual Information, and Lexicography', url: 'https://aclanthology.org/J90-1003/', type: 'article', cost: 'free', provider: 'Kenneth Church and Patrick Hanks (Computational Linguistics, 1990)', note: 'The paper that brought (pointwise) mutual information to word association. Read Sections 1 to 4.' },
            TDMA('Chapter 13 (word association mining), the syntagmatic sections.'),
          ],
          relatedLessons: ['probability-statistics/random-variables-and-distributions/joint-distributions-and-covariance'],
          exercises: [
            {
              slug: 'mi-by-hand',
              title: 'Mutual information by hand',
              prompt: `In 200 segments, "ice" occurs in 30, "hockey" in 20 and both in 15. Check your results with a short NumPy function you will reuse in MP 2.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Build the 2 by 2 table.`,
                  answer: `Both: 15. Ice only: 15. Hockey only: 5. Neither: $200 - 15 - 15 - 5 = 165$. As probabilities: 0.075, 0.075, 0.025, 0.825.`,
                },
                {
                  prompt: `Compute $H(X_\\text{hockey})$.`,
                  answer: `$p(\\text{hockey}) = 0.1$, so $H = -0.1\\log_2 0.1 - 0.9\\log_2 0.9 = 0.469$ bits.`,
                },
                {
                  prompt: `Compute $H(X_\\text{hockey} \\mid X_\\text{ice})$.`,
                  answer: `Given ice (probability 0.15), hockey is present with probability $15/30 = 0.5$: entropy 1 bit. Without ice (0.85), it is present with probability $5/170 = 0.029$: entropy 0.191 bits. So $H = 0.15 \\times 1 + 0.85 \\times 0.191 = 0.313$ bits.`,
                },
                {
                  prompt: `Compute $I$.`,
                  answer: `$I = 0.469 - 0.313 = 0.156$ bits.`,
                },
                {
                  prompt: `Add 0.25 to each cell (total 201 segments) and recompute $I$.`,
                  answer: `The cells become 15.25, 15.25, 5.25 and 165.25 out of 201. Then $p(\\text{hockey}) = 20.5/201$, $H(X_\\text{hockey}) = 0.475$, $H(X_\\text{hockey} \\mid X_\\text{ice}) = 0.320$, and $I = 0.155$ bits: almost unchanged, because every cell is large. Smoothing matters for rare words, where one co-occurrence moves the estimate a lot. A reusable function:
\`\`\`python
def mi(n11, n1, n2, N, s=0.25):
    c = np.array([[n11, n1 - n11], [n2 - n11, N - n1 - n2 + n11]]) + s
    p = c / c.sum(); px = p.sum(1, keepdims=True); py = p.sum(0, keepdims=True)
    return (p * np.log2(p / (px * py))).sum()
\`\`\``,
                },
              ],
            },
            {
              slug: 'mi-20ng',
              title: 'Strongest associations in 20 Newsgroups',
              prompt: `Load the 20 Newsgroups training posts of \`comp.graphics\`, \`rec.sport.hockey\`, \`sci.space\` and \`talk.politics.mideast\` (headers, footers and quotes removed), and use \`CountVectorizer(stop_words="english", min_df=5, max_df=0.5, token_pattern=r"(?u)\\b[a-zA-Z]{3,}\\b")\` with binary presence per post, keeping posts with at least 10 tokens (2,013 posts).`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute smoothed mutual information between "hockey" and every other word with sparse matrix products, and list the top 6. Expected: team, play, game, nhl, teams, ice.`,
                  answer: `With \`B = (X > 0)\`, the co-occurrence counts are \`B.T @ B[:, i]\` and the document frequencies are \`B.sum(0)\`, so all four cells for every partner come from two vectors. You should get team (0.061 bits), play (0.048), game (0.043), nhl (0.043), teams (0.038), ice (0.037). "hockey" itself occurs in 140 posts.`,
                },
                {
                  prompt: `Do the same for "orbit" and "jpeg".`,
                  answer: `orbit: earth, space, launch, orbital, nasa, lunar (0.038 down to 0.031 bits). jpeg: images, gif, formats, menu, tiff, compression (about 0.019 down to 0.016). jpeg occurs in only 23 posts, so its MI values are smaller: MI is bounded by the entropy of the rarer word.`,
                },
                {
                  prompt: `Do the same for one word of your choice.`,
                  answer: `Any word works; the check is that the list makes sense. For example, israel gives israeli, arab, jews, arabs, israelis, jewish, and nasa gives space, ames, gov, shuttle, shafer, dryden. The last two come from the signature of one frequent poster at NASA Dryden: MI finds strong co-occurrence, whether it is about the topic or about who writes.`,
                },
              ],
            },
            {
              slug: 'pmi-vs-mi',
              title: 'PMI against MI',
              prompt: `For the same collection, rank all pairs of words that each occur in at least 5 posts by PMI and by MI.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Show the top 15 of each.`,
                  answer: `About 19.5 million pairs. PMI's top 15 are all pairs of words that occur in exactly 5 or 6 posts, always together: hockey player names from game summaries (lomakin and yushkevich, butsayev and conroy, granato and millen), Armenian names (appressian and ohanus), place names (deir and yassin). They all reach the maximum PMI, $\\log_2(2013/5) = 8.65$ bits. MI's top 15 are frequent, strongly linked pairs: argic and serdar (a prolific poster's name), armenian and armenians, angeles and los, israel and israeli, states and united, armenian and genocide.`,
                },
                {
                  prompt: `Explain why PMI favours pairs of rare words that co-occur once or twice, and why MI does not.`,
                  answer: `$\\text{PMI} = \\log_2\\dfrac{p(a, b)}{p(a)p(b)}$ is largest when two words always occur together, and then equals $\\log_2(1/p(a))$, which is larger the rarer the word. One or two chance co-occurrences of rare words give a huge ratio with no evidence behind it. MI averages the log ratio over all four cells, weighted by their probabilities, so a pair that co-occurs in 5 of 2,013 posts contributes little: MI rewards association that is both strong and frequent.`,
                },
                {
                  prompt: `Suggest a threshold or weighting that would make PMI usable for finding collocations.`,
                  answer: `Require a minimum co-occurrence count: with at least 20 co-occurrences the PMI list becomes det and tor, asala and sdpa, nagorno and karabakh, los and angeles, san and jose, greece and greek, which are real collocations. Alternatives are smoothing the counts, multiplying PMI by the co-occurrence count, or using normalised PMI, which divides by $-\\log_2 p(a, b)$ so that the maximum is 1 for every frequency.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does "the" have low entropy as a presence variable?',
              answerOutline: 'It appears in nearly every segment, so p is close to 1 and its presence is easy to predict; entropy is near 0.',
            },
            {
              question: 'Why compare candidate partners by mutual information rather than by conditional entropy?',
              answerOutline: 'Conditional entropy H(Y|X) depends on H(Y), so it is not comparable across different Y; MI = H(Y) - H(Y|X) measures the reduction and is symmetric and comparable.',
            },
            {
              question: 'When is the mutual information between two words zero, and when is it maximal?',
              answerOutline: 'Zero when their presences are independent. Maximal (equal to the entropy) when one word\'s presence completely determines the other\'s.',
            },
          ],
          quiz: [
            {
              question: 'A word occurs in 25% of segments. What is the entropy of its presence variable?',
              options: ['0.811 bits', '0.25 bits', '2 bits', '0.5 bits'],
              answer: 0,
              explanation:
                '$-0.25\\log_2 0.25 - 0.75\\log_2 0.75 = 0.25 \\times 2 + 0.75 \\times 0.415 = 0.811$. A binary variable can never exceed 1 bit, so 2 bits is impossible. 0.25 is the probability, not the entropy.',
            },
            {
              question: 'Two words each occur in 10 of 50 segments, always in the same segments. What is their mutual information?',
              options: ['1 bit', '0 bits, because the probabilities are equal', '0.2 bits', '0.722 bits'],
              answer: 3,
              explanation:
                'When one word determines the other, $H(X_2 \\mid X_1) = 0$ and $I = H(X_2) = H(0.2) = -0.2\\log_2 0.2 - 0.8\\log_2 0.8 = 0.722$ bits. 1 bit would need $p = 0.5$. Equal marginal probabilities do not imply independence.',
            },
            {
              question: 'In 100 segments, word A appears in 20 and B in 10. Which co-occurrence count gives zero mutual information?',
              options: ['10', '0', '2', '5'],
              answer: 2,
              explanation:
                'Independence means $p(1,1) = p(A)p(B) = 0.2 \\times 0.1 = 0.02$, so 2 of 100 segments. Zero co-occurrences is a negative association, which still carries information, so its MI is positive. 10 means B always appears with A, which is strong association.',
            },
          ],
        },
        {
          slug: 'mining-one-topic-and-mixture-models',
          title: 'Mining a topic with mixture models and EM',
          summary:
            'A topic is a word distribution. Estimating it from one document by maximum likelihood gives the most common words; adding a background component and fitting the mixture with EM pulls the topic words out. EM never decreases the likelihood.',
          estimatedMinutes: 150,
          objectives: [
            'Choose topic terms by the term-as-topic criteria, then represent a topic as a unigram language model and estimate it by maximum likelihood',
            'Write the likelihood of a two-component mixture with a fixed background',
            'Derive and run the E-step and M-step',
            'Explain why EM never decreases the likelihood and why it can stop at a local maximum',
            'State the cost of one EM iteration',
          ],
          concepts: [
            'Topic as a word distribution',
            'Maximum likelihood topic estimate',
            'Background language model',
            'Two-component mixture model',
            'Hidden variable z: which component produced a word',
            'E-step and M-step',
            'Monotone likelihood and local maxima',
            'Convergence criterion',
          ],
          explanation: `The simplest topic is a single **term**. To choose $k$ topic terms, parse the text into candidate terms and score them so that the chosen terms are meaningful content words, frequent enough to be representative, not so common that they appear everywhere (TF-IDF weighting does this), and semantically distinct from each other, so that "launch" and "launches" are not both picked (a redundancy check such as maximal marginal relevance). Part of speech is not a rule in itself: nothing says adjectives beat adverbs. One term cannot express a complex topic or cope with ambiguous words, which is why topics become word distributions.

A **topic** in text mining is a probability distribution over words: a "space" topic puts high probability on orbit, launch and nasa. The simplest task is to mine one topic from one document $d$. The maximum likelihood estimate is $p(w \\mid \\theta) = c(w, d)/|d|$, and its top words are "the", "of" and "and". The estimate is right: those words really are the most frequent. The model is wrong, because a single distribution has to explain every word.

Add a **background** component $\\theta_B$, estimated from a large collection and kept fixed, to explain the common words. Each word occurrence in $d$ is generated by first choosing a component, background with probability $\\lambda$ and topic with probability $1 - \\lambda$, then drawing the word from it. The log-likelihood is

$$\\log p(d) = \\sum_{w} c(w, d) \\log\\big(\\lambda\\, p(w \\mid \\theta_B) + (1 - \\lambda)\\, p(w \\mid \\theta)\\big).$$

The log of a sum has no closed-form maximiser. If we knew which component produced each occurrence, the hidden variable $z$, the topic estimate would just be the relative counts of the words credited to it. The **EM algorithm** alternates between guessing $z$ and re-estimating:

- **E-step**: $p(z = \\theta \\mid w) = \\dfrac{(1 - \\lambda)\\, p(w \\mid \\theta)}{(1 - \\lambda)\\, p(w \\mid \\theta) + \\lambda\\, p(w \\mid \\theta_B)}$.
- **M-step**: $p(w \\mid \\theta) = \\dfrac{c(w, d)\\, p(z = \\theta \\mid w)}{\\sum_{w'} c(w', d)\\, p(z = \\theta \\mid w')}$.

This is the same algorithm you used for pseudo-relevance feedback, where "the document" was the set of feedback documents.

**Why it works.** Jensen's inequality shows that the expected complete-data log-likelihood under the E-step posteriors is a lower bound on $\\log p(d)$ that touches it at the current parameters. The M-step maximises that bound, so the likelihood **never decreases**. In MP 2 the log-likelihood of PLSA on 2,013 newsgroup posts rises from about $-1{,}667{,}900$ to $-1{,}550{,}900$ over 100 iterations, with every single step an increase. Check this in your own code: a decrease is always a bug. EM is a hill climber, though, so with several topics it can stop at a **local** maximum. Run it from several random starts and keep the run with the highest likelihood.

Each iteration costs $O(\\text{number of distinct words in } d)$ here, and $O(\\text{nonzeros} \\times K)$ for the $K$-topic model of the next lesson. Stop when the relative change in log-likelihood falls below, say, $10^{-6}$.

A pitfall: $\\lambda$ is a choice, not a learned value. A larger $\\lambda$ makes the background explain more, leaving a topic of more specific, more discriminative words.

Watch the Coursera lectures on mining one topic, mixture models and EM, then read Zhai's EM note, which derives exactly this case.`,
          resources: [
            TMA('Weeks 2 and 3: "Topic Mining and Analysis: Mining One Topic", "Probabilistic Topic Models: Mixture of Unigram Language Models", "Mixture Model Estimation" and "Expectation-Maximization Algorithm" parts 1 to 3.'),
            { title: 'A note on the Expectation-Maximization (EM) algorithm', url: 'https://czhai.cs.illinois.edu/pub/em-note.pdf', type: 'article', cost: 'free', provider: 'ChengXiang Zhai', note: 'Derives EM for a mixture with a fixed background model and proves that the likelihood cannot decrease.', primary: true },
            TDMA('Chapter 17 (topic analysis), the sections on mixture models and EM.'),
          ],
          relatedLessons: ['machine-learning/unsupervised-learning/gaussian-mixtures-and-em', 'probability-statistics/estimation-and-confidence/maximum-likelihood-estimation'],
          exercises: [
            {
              slug: 'em-one-topic',
              title: 'Mine one topic from a Cranfield document',
              prompt: `Take Cranfield document 1 (stop words kept). Estimate the background from all 1,400 documents. Fit the two-component mixture with $\\lambda = 0.5$ and $\\lambda = 0.9$ by EM, starting from the maximum likelihood estimate, until the relative change in log-likelihood is below $10^{-8}$.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Print the top 10 words of the maximum likelihood estimate and of each fitted topic.`,
                  answer: `Document 1 has 139 tokens and 78 types (plain analyser). Maximum likelihood: the, of, a, slipstream, to, in, was, lift, wing, an. With $\\lambda = 0.5$: slipstream, a, of, lift, was, the, destalling, different, to, wing (about 20 iterations). With $\\lambda = 0.9$: slipstream, lift, destalling, different, was, increment, evaluation, wing, part, due (about 75 iterations), and $p(\\text{the})$ is essentially 0.`,
                },
                {
                  prompt: `Assert that the log-likelihood never decreases.`,
                  answer: `Compute \`ll = (c * np.log((1 - lam) * th + lam * pB)).sum()\` before each E-step and \`assert ll >= prev - 1e-12\`. It holds at every iteration for both values of $\\lambda$; a failure means the E-step or M-step formula is wrong.`,
                },
                {
                  prompt: `Explain how $\\lambda$ changed the topic.`,
                  answer: `$\\lambda$ is the share of the document that the background is asked to explain. At 0.5 the background can absorb only part of the function words, so "a", "of", "the" stay in the topic. At 0.9 the topic only has to explain the 10% of the text that the background explains badly, so it concentrates on words much more frequent here than in the collection: slipstream, destalling, increment. A larger $\\lambda$ gives a more discriminative but noisier topic.`,
                },
              ],
            },
            {
              slug: 'em-lower-bound',
              title: 'Prove that EM is monotone',
              prompt: `For the mixture in the lesson, work through the proof that EM never decreases the likelihood.`,
              kind: 'derivation',
              difficulty: 3,
              parts: [
                {
                  prompt: `Write the complete-data log-likelihood and its expectation $Q(\\theta; \\theta^{(n)})$ under the E-step posteriors.`,
                  answer: `With a hidden indicator $z$ per token ($z = 0$ topic, $z = 1$ background), the complete-data log-likelihood is $\\sum_w c(w,d)\\big[(1 - z_w)\\log((1-\\lambda)\\theta_w) + z_w\\log(\\lambda p(w \\mid B))\\big]$. With E-step posteriors $q_w = p(z_w = 0 \\mid w, \\theta^{(n)})$,
$$Q(\\theta; \\theta^{(n)}) = \\sum_w c(w,d)\\big[q_w\\log((1-\\lambda)\\theta_w) + (1 - q_w)\\log(\\lambda p(w \\mid B))\\big].$$`,
                },
                {
                  prompt: `Use Jensen's inequality to show $\\log p(d \\mid \\theta) \\ge Q(\\theta; \\theta^{(n)}) + H$, where $H$ is the entropy of the posteriors, with equality at $\\theta = \\theta^{(n)}$.`,
                  answer: `For each word, $\\log\\big((1-\\lambda)\\theta_w + \\lambda p(w \\mid B)\\big) = \\log\\Big(q_w\\frac{(1-\\lambda)\\theta_w}{q_w} + (1 - q_w)\\frac{\\lambda p(w \\mid B)}{1 - q_w}\\Big) \\ge q_w\\log\\frac{(1-\\lambda)\\theta_w}{q_w} + (1 - q_w)\\log\\frac{\\lambda p(w \\mid B)}{1 - q_w}$, since log is concave. Multiplying by $c(w,d)$ and summing gives $Q + H$ with $H = -\\sum_w c(w,d)[q_w\\log q_w + (1 - q_w)\\log(1 - q_w)]$. At $\\theta = \\theta^{(n)}$ the two ratios inside the log are equal (both are the total probability of $w$), so Jensen holds with equality.`,
                },
                {
                  prompt: `Conclude that maximising $Q$ cannot decrease the likelihood.`,
                  answer: `Let $\\theta^{(n+1)}$ maximise $Q$. Then $\\log p(d \\mid \\theta^{(n+1)}) \\ge Q(\\theta^{(n+1)}) + H \\ge Q(\\theta^{(n)}) + H = \\log p(d \\mid \\theta^{(n)})$. The first step is the bound, the second is the maximisation ($H$ does not depend on $\\theta$), the third is equality at the current point.`,
                },
                {
                  prompt: `Derive the M-step from $Q$ with a Lagrange multiplier.`,
                  answer: `Only $\\sum_w c(w,d)\\,q_w\\log\\theta_w$ depends on $\\theta$. Maximise it subject to $\\sum_w \\theta_w = 1$: setting the derivative of $\\sum_w c(w,d)q_w\\log\\theta_w - \\mu(\\sum_w\\theta_w - 1)$ to 0 gives $\\theta_w = c(w,d)q_w/\\mu$, and the constraint gives $\\mu = \\sum_{w'} c(w',d)q_{w'}$. So $\\theta_w = \\dfrac{c(w,d)\\,q_w}{\\sum_{w'} c(w',d)\\,q_{w'}}$: the expected topic counts, normalised.`,
                },
              ],
            },
            {
              slug: 'em-iteration-by-hand',
              title: 'One EM iteration by hand',
              prompt: `A document has counts text 4, mining 2, the 6. The background is $p(\\text{text} \\mid B) = 0.001$, $p(\\text{mining} \\mid B) = 0.0005$, $p(\\text{the} \\mid B) = 0.2$, and $\\lambda = 0.5$. Start from $p(w \\mid \\theta) = 1/3$ for each word.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the E-step posteriors.`,
                  answer: `$z(w) = 0.5\\,\\theta_w/(0.5\\,\\theta_w + 0.5\\,p(w \\mid B))$: text $0.1667/0.1672 = 0.997$, mining $0.1667/0.1669 = 0.9985$, the $0.1667/0.2667 = 0.625$.`,
                },
                {
                  prompt: `Compute the M-step topic.`,
                  answer: `Expected topic counts: $4 \\times 0.997 = 3.988$, $2 \\times 0.9985 = 1.997$, $6 \\times 0.625 = 3.75$, total 9.735. So $\\theta = (0.410, 0.205, 0.385)$ for (text, mining, the).`,
                },
                {
                  prompt: `Compute the log-likelihood before and after, and check it increased.`,
                  answer: `$\\sum_w c(w)\\ln(0.5\\,\\theta_w + 0.5\\,p(w \\mid B))$: before, $-18.666$; after, $-18.256$. It increased.`,
                },
                {
                  prompt: `Which word lost the most probability, and why?`,
                  answer: `"mining", from 0.333 to 0.205. The uniform start gave it twice its share of the counts (2 of 12), and since the background barely explains it, the M-step sets it close to its count share. "the" is discounted by the background ($z = 0.625$) but still rises from 0.333 to 0.385, because its count is half the document; with only three words the topic cannot give it away.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does the maximum likelihood topic of a single document consist of function words?',
              answerOutline: 'A single distribution must explain all words, and function words are the most frequent, so the estimate that maximises the likelihood gives them the highest probability.',
            },
            {
              question: 'What does the E-step compute in the background mixture model?',
              answerOutline: 'For each word, the posterior probability that its occurrences were generated by the topic rather than the background, given the current topic estimate.',
            },
            {
              question: 'Why should EM be run from several starting points?',
              answerOutline: 'It is guaranteed only not to decrease the likelihood, so it converges to a local maximum; different starts can reach different maxima, and the best likelihood is kept.',
            },
          ],
          quiz: [
            {
              question: 'With $\\lambda = 0.5$, a word has $p(w \\mid \\theta) = 0.02$ and $p(w \\mid \\theta_B) = 0.06$. In the E-step, what is the probability that an occurrence came from the topic?',
              options: ['0.75', '0.25', '0.333', '0.04'],
              answer: 1,
              explanation:
                '$0.5 \\times 0.02/(0.5 \\times 0.02 + 0.5 \\times 0.06) = 0.01/0.04 = 0.25$. 0.75 is the background\'s share. With equal mixing weights the answer is just $0.02/(0.02 + 0.06)$.',
            },
            {
              question: 'Your EM implementation prints the log-likelihood each iteration and it falls between iterations 7 and 8. What should you conclude?',
              options: [
                'The model has started to overfit, so stop early',
                'EM has reached a local maximum',
                'There is a bug: EM never decreases the likelihood',
                'The background weight is too small',
              ],
              answer: 2,
              explanation:
                'Each EM iteration is guaranteed not to decrease the likelihood, so a fall means the E-step or M-step is wrong, or the log-likelihood is computed with different parameters than the ones being updated. At a local maximum the likelihood stops changing; it does not fall.',
            },
            {
              question: 'You raise the background weight $\\lambda$ from 0.5 to 0.95 and refit. How does the mined topic change?',
              options: [
                'It becomes closer to the background distribution',
                'It is unchanged, because $\\lambda$ cancels in the M-step',
                'Common words gain probability in the topic',
                'It concentrates on words that are much more frequent in the document than in the background',
              ],
              answer: 3,
              explanation:
                'With a large $\\lambda$ the background can explain any word it gives reasonable probability to, so the topic only has to account for the excess of distinctive words. The topic becomes more specific and discriminative. $\\lambda$ enters the E-step, so it does not cancel.',
            },
            {
              question: 'Mining a space news collection with single terms as topics, you have already chosen "launch". Which candidate best meets the criteria for the next topic term?',
              options: [
                '"launches", the next highest-scoring candidate',
                '"orbit", frequent in the collection, content-bearing and distinct from "launch"',
                '"the", the most frequent word in the collection',
                '"perigee-adjusted", which occurs once',
              ],
              answer: 1,
              explanation:
                'A good topic term is meaningful, frequent enough to represent many documents, not common everywhere, and different from the terms already picked. "launches" fails the last test, since it repeats "launch". "the" is too common to say anything, and a word seen once represents almost nothing.',
            },
          ],
        },
        {
          slug: 'plsa-and-the-em-algorithm',
          title: 'PLSA: many topics fitted with EM',
          summary:
            'Probabilistic latent semantic analysis models every document as a mixture of K shared topics plus a background. EM estimates the topics and each document\'s topic coverage together.',
          estimatedMinutes: 160,
          objectives: [
            'Write the PLSA generative model with a background component',
            'Write the E-step and M-step updates for topic coverage and topic word distributions',
            'Count the parameters of PLSA and explain the risk of overfitting',
            'Implement PLSA efficiently over a sparse document-term matrix',
            'Evaluate topics against labels and across random restarts',
          ],
          concepts: [
            'Probabilistic latent semantic analysis (PLSA)',
            'Topic coverage pi_d',
            'Topic word distributions theta_j',
            'Background component',
            'Posterior over topics for each word in each document',
            'Sparse EM implementation',
            'Local maxima and restarts',
            'Normalised mutual information against labels',
          ],
          explanation: `**PLSA** (Hofmann, 1999) generalises the one-topic mixture to a collection. There are $K$ topics $\\theta_1, \\dots, \\theta_K$ shared by all documents, and each document $d$ has its own **coverage** $\\pi_{d,1}, \\dots, \\pi_{d,K}$, which sum to 1. Each word in $d$ is drawn from the background with probability $\\lambda_B$, and otherwise a topic $j$ is chosen with probability $\\pi_{d,j}$ and the word drawn from $\\theta_j$:

$$p(w \\mid d) = \\lambda_B\\, p(w \\mid B) + (1 - \\lambda_B) \\sum_{j=1}^{K} \\pi_{d,j}\\, p(w \\mid \\theta_j).$$

The output is two sets of distributions: what each topic is about, and how much of each document each topic covers.

**EM for PLSA.** For every word $w$ in every document $d$:

- **E-step**: the topic posterior $p(z_{d,w} = j) = \\dfrac{\\pi_{d,j}\\, p(w \\mid \\theta_j)}{\\sum_{j'} \\pi_{d,j'}\\, p(w \\mid \\theta_{j'})}$, and the background posterior $p(z_{d,w} = B) = \\dfrac{\\lambda_B\\, p(w \\mid B)}{\\lambda_B\\, p(w \\mid B) + (1 - \\lambda_B)\\sum_{j} \\pi_{d,j}\\, p(w \\mid \\theta_j)}$.
- **M-step**: with the credited count $n_{d,w,j} = c(w, d)\\,(1 - p(z_{d,w} = B))\\,p(z_{d,w} = j)$, set $\\pi_{d,j} \\propto \\sum_w n_{d,w,j}$ and $p(w \\mid \\theta_j) \\propto \\sum_d n_{d,w,j}$.

**Worked E-step.** A document covers two topics with $\\pi = (0.7, 0.3)$. For a word with $p(w \\mid \\theta_1) = 0.01$, $p(w \\mid \\theta_2) = 0.04$ and $p(w \\mid B) = 0.02$, with $\\lambda_B = 0.5$: the topic mixture gives $0.7 \\times 0.01 + 0.3 \\times 0.04 = 0.019$, so the background posterior is $0.01/(0.01 + 0.0095) = 0.513$, and between the topics the word goes 0.368 to topic 1 and 0.632 to topic 2. Topic 2 claims it despite its smaller coverage, because it gives the word four times the probability.

**Implementation.** Loop only over the nonzero entries of the document-term matrix. One iteration then costs $O(\\text{nnz} \\times K)$, and with NumPy and \`np.add.at\` it takes well under a second for a few thousand documents.

**Results on real data.** In the reference run for MP 2 (2,013 posts from four newsgroups, 6,254 words, $K = 4$, 100 iterations), PLSA **without** a background merged space and graphics into one topic ("space image edu data nasa graphics") and split the Middle East group into two. Normalised mutual information between each post's top topic and its newsgroup was 0.545. With $\\lambda_B = 0.5$, the four topics matched the four groups (space nasa launch orbit; image graphics jpeg; team game hockey; armenian israel turkish) and NMI rose to 0.757. Across five random seeds NMI ranged from 0.53 to 0.76, and the seed with the highest log-likelihood was also the best, which is why you keep the best of several restarts.

**Limits.** PLSA has $K(V - 1) + N(K - 1)$ free parameters. With 1,000 documents, 5,000 words and 10 topics that is 58,990, and it grows with the collection, so it can overfit. It also has no way to assign a topic coverage to a new document without refitting. LDA, next, addresses both.

Read Hofmann's paper (Sections 3 and 4), then watch the Coursera PLSA lectures.`,
          resources: [
            { title: 'Probabilistic Latent Semantic Analysis', url: 'https://arxiv.org/abs/1301.6705', type: 'article', cost: 'free', provider: 'Thomas Hofmann (UAI 1999, on arXiv)', note: 'The original paper. Sections 3 and 4 give the aspect model and its EM algorithm (with tempering, which you can skip).', primary: true },
            TMA('Week 3: "Probabilistic Latent Semantic Analysis (PLSA)" parts 1 and 2.'),
            { title: 'The 20 Newsgroups text dataset', url: 'https://scikit-learn.org/stable/datasets/real_world.html#newsgroups-dataset', type: 'dataset', cost: 'free', provider: 'scikit-learn', note: 'How to load the posts with headers, footers and quotes removed, which matters for honest topic and classification results.' },
          ],
          exercises: [
            {
              slug: 'plsa-estep-by-hand',
              title: 'A PLSA E-step and M-step by hand',
              prompt: `A two-document, three-word collection: $d_1$ = (ball 3, goal 2, vote 0), $d_2$ = (ball 0, goal 1, vote 4). Use $K = 2$, no background, $\\pi_{d_1} = (0.6, 0.4)$, $\\pi_{d_2} = (0.5, 0.5)$, $\\theta_1 = (0.5, 0.4, 0.1)$ and $\\theta_2 = (0.1, 0.3, 0.6)$ over (ball, goal, vote).`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute the E-step posteriors for every nonzero (document, word) pair.`,
                  answer: `$p(z = j \\mid d, w) \\propto \\pi_{d,j}\\theta_{j,w}$. $(d_1, \\text{ball})$: $0.30$ vs $0.04$, so $(0.882, 0.118)$. $(d_1, \\text{goal})$: $0.24$ vs $0.12$, so $(0.667, 0.333)$. $(d_2, \\text{goal})$: $0.20$ vs $0.15$, so $(0.571, 0.429)$. $(d_2, \\text{vote})$: $0.05$ vs $0.30$, so $(0.143, 0.857)$.`,
                },
                {
                  prompt: `Compute the M-step $\\pi$ and $\\theta$.`,
                  answer: `Expected counts per topic: $d_1$: topic 1 $3(0.882) + 2(0.667) = 3.980$, topic 2 $1.020$, so $\\pi_{d_1} = (0.796, 0.204)$. $d_2$: topic 1 $0.571 + 4(0.143) = 1.143$, topic 2 $3.857$, so $\\pi_{d_2} = (0.229, 0.771)$. Topic 1 has ball 2.647, goal $1.333 + 0.571 = 1.905$, vote 0.571, so $\\theta_1 = (0.517, 0.372, 0.112)$. Topic 2 has ball 0.353, goal $0.667 + 0.429 = 1.095$, vote 3.429, so $\\theta_2 = (0.072, 0.225, 0.703)$.`,
                },
                {
                  prompt: `Compute the log-likelihood before and after, and check it rose.`,
                  answer: `$\\sum_{d,w} c(d,w)\\ln\\sum_j \\pi_{d,j}\\theta_{j,w}$. Before: $3\\ln 0.34 + 2\\ln 0.36 + \\ln 0.35 + 4\\ln 0.35 = -10.529$. After: $-8.324$. It rose by 2.2; the topics separated into sport (ball, goal) and politics (vote).`,
                },
              ],
            },
            {
              slug: 'plsa-numpy',
              title: 'Implement sparse PLSA',
              prompt: `Implement PLSA with a background over a \`scipy.sparse\` count matrix, looping over nonzeros with NumPy arrays (no Python loop over words). Use the four-newsgroup collection of MP 2 ($K = 4$, 100 iterations, seed 0).`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `Write the E-step and M-step over the nonzeros.`,
                  answer: `Take the COO arrays \`d, w, c\`. Then \`t = pi[d] * theta[:, w].T\` (nonzeros by $K$), \`s = t.sum(1)\`, \`mix = (1 - lamB) * s + lamB * pB[w]\`. The expected non-background counts are \`r = c * (1 - lamB) * s / mix\`, split over topics as \`r[:, None] * t / s[:, None]\`, and summed back with \`np.add.at\` (for $\\pi$) and \`np.bincount(w, weights=...)\` (for each $\\theta_k$). Guard the division: if every topic gives a word probability zero, the posterior is undefined, so use \`np.divide\` with a \`where\` argument.`,
                },
                {
                  prompt: `Assert that the log-likelihood never decreases, and print each topic's top 8 words.`,
                  answer: `The log-likelihood is \`(c * np.log(mix)).sum()\`. A good run gives topics like: people, armenian, armenians, israel, said, turkish, jews, israeli; image, graphics, edu, software, jpeg, file, data, images; team, game, hockey, play, season, games, period, nhl; space, nasa, launch, earth, orbit, satellite, shuttle, lunar. A poor initialisation merges space with graphics ("space image data edu") and splits the Middle East group in two.`,
                },
                {
                  prompt: `Report NMI between each post's most probable topic and its group for $\\lambda_B = 0$ and $0.5$ (expected about 0.55 and 0.76).`,
                  answer: `The values depend strongly on how you initialise. The reference run got 0.55 without a background (space and graphics merged) and 0.76 with $\\lambda_B = 0.5$. With uniform random $\\pi$ and $\\theta$ from \`default_rng(seed)\`, five seeds give NMI from about 0.53 to 0.75 for either value of $\\lambda_B$; the background mainly removes words such as "said" and "don" from the topics. In every case the seed with the highest log-likelihood has the highest NMI, so keep the best of several restarts.`,
                },
                {
                  prompt: `Report seconds per iteration.`,
                  answer: `About 0.02 to 0.05 seconds per iteration on a laptop for 2,013 posts, 6,254 words and $K = 4$. If yours takes seconds, there is a Python loop over nonzeros somewhere.`,
                },
              ],
            },
            {
              slug: 'plsa-k-sweep',
              title: 'How many topics?',
              prompt: `Fit PLSA with $\\lambda_B = 0.5$ for $K = 2, 4, 8, 16$ on the four-newsgroup collection, five seeds each.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Plot the final log-likelihood against $K$ and the spread over seeds.`,
                  answer: `The mean final log-likelihood rises steadily: about $-1.601 \\times 10^6$, $-1.555 \\times 10^6$, $-1.516 \\times 10^6$ and $-1.482 \\times 10^6$ for $K = 2, 4, 8, 16$. The spread over seeds (a few thousand) is much smaller than the gain from each doubling of $K$ (about 35,000 to 45,000).`,
                },
                {
                  prompt: `Show the topics for $K = 8$ and say which split a newsgroup into sensible sub-topics and which look like noise.`,
                  answer: `For the best seed: Middle East splits into Israel/Arab (israel, jews, israeli, arab) and Armenian/Turkish (armenian, turkish, armenians, turkey); hockey splits into league and season talk (team, hockey, season, nhl) and game reports (period, play, game, goal, flyers, det); space splits into missions (space, launch, nasa, satellite, shuttle, orbit) and planetary science (space, nasa, information, lunar, surface, planetary). Graphics stays one topic. One topic is noise: don, people, said, know, just, didn, say, like, the conversational words of every group.`,
                },
                {
                  prompt: `Explain why the training log-likelihood cannot be used alone to choose $K$.`,
                  answer: `More topics mean more parameters, and a model with more parameters can always fit the training data at least as well, so the training log-likelihood keeps rising with $K$ whether or not the extra topics mean anything. To choose $K$ use held-out likelihood, topic coherence, or the task the topics serve.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What two kinds of distribution does PLSA estimate?',
              answerOutline: 'K topic word distributions p(w|theta_j) shared by the collection, and for each document a topic coverage distribution pi_d over the K topics.',
            },
            {
              question: 'Why does adding a background component change the topics so much?',
              answerOutline: 'Without it, common words must be explained by the topics, which pulls topics towards general vocabulary and can merge distinct themes; the background absorbs them so topics capture distinctive words.',
            },
            {
              question: 'Name two weaknesses of PLSA that LDA addresses.',
              answerOutline: 'The number of parameters grows with the number of documents (overfitting), and there is no generative model for the coverage of a new document.',
            },
          ],
          quiz: [
            {
              question: 'A PLSA model has $N = 1{,}000$ documents, a vocabulary of $V = 5{,}000$ and $K = 10$ topics. How many probabilities does it store in its topic word distributions and topic coverages together?',
              options: ['60,000', '5,010,000', '50,000', '15,000'],
              answer: 0,
              explanation:
                'The topics hold $K \\times V = 50{,}000$ probabilities and the coverages $N \\times K = 10{,}000$, so 60,000 in total, of which $K(V-1) + N(K-1) = 58{,}990$ are free. 50,000 forgets the coverages. 5,010,000 multiplies $N$ by $V$, which is the size of the data, not of the model.',
            },
            {
              question: 'A document has coverage $\\pi = (0.8, 0.2)$. For word $w$, $p(w \\mid \\theta_1) = 0.01$ and $p(w \\mid \\theta_2) = 0.08$. Ignoring the background, what is the E-step probability that $w$ came from topic 2?',
              options: ['0.2', '0.889', '0.8', '0.667'],
              answer: 3,
              explanation:
                '$0.2 \\times 0.08/(0.8 \\times 0.01 + 0.2 \\times 0.08) = 0.016/0.024 = 0.667$. The coverage alone (0.2) ignores how strongly each topic predicts the word. 0.889 ignores the coverage and uses only $0.08/(0.01 + 0.08)$.',
            },
            {
              question: 'Five PLSA runs from different random seeds reach different log-likelihoods and different topics. Which run should you report?',
              options: [
                'The one whose topics look most sensible to you',
                'The one with the highest log-likelihood, while saying how much the results varied',
                'The first run, because later seeds are biased',
                'An average of the topic distributions of all five runs',
              ],
              answer: 1,
              explanation:
                'Each run is a local maximum, and the highest likelihood is the best fit by the model\'s own criterion. Report the spread across seeds too. Choosing by eye invites confirmation bias. Averaging topics fails because topic 1 in one run need not correspond to topic 1 in another.',
            },
            {
              question: 'In the MP 2 reference run, PLSA without a background merged the space and graphics newsgroups into one topic, and with $\\lambda_B = 0.5$ it separated them. What is the most likely reason?',
              options: [
                'The background made EM converge faster',
                'Both groups use the word "edu"',
                'Without the background, shared general words such as "edu", "data" and "use" had to be explained by topics, which pulled the two groups together',
                'The background added more topics',
              ],
              answer: 2,
              explanation:
                'Words common across posts (email domains, "data", "program") carry no group information but have high counts. Without a background, a topic has to absorb them, and two technical groups that share them can end up in one topic. With the background absorbing them, the topics can specialise. The number of topics stayed at 4.',
            },
          ],
        },
        {
          slug: 'latent-dirichlet-allocation',
          title: 'Latent Dirichlet allocation',
          summary:
            'LDA puts Dirichlet priors on topic coverage and on topics, which regularises PLSA and gives a generative model for new documents. It is fitted by variational inference or Gibbs sampling, and its topics must be evaluated with care.',
          estimatedMinutes: 150,
          objectives: [
            'Write the LDA generative process and the role of its Dirichlet priors',
            'Compute a collapsed Gibbs sampling probability by hand',
            'Explain how alpha and beta shape document coverage and topics',
            'Fit LDA with scikit-learn or gensim and inspect the topics',
            'Evaluate topic models with held-out perplexity, coherence and human checks',
          ],
          concepts: [
            'Latent Dirichlet allocation (LDA)',
            'Dirichlet distribution',
            'Document-topic prior alpha',
            'Topic-word prior beta (eta)',
            'Collapsed Gibbs sampling',
            'Variational inference',
            'Perplexity and topic coherence',
            'Choosing the number of topics',
          ],
          explanation: `**LDA** (Blei, Ng and Jordan, 2003) makes PLSA fully generative. A **Dirichlet** distribution is a distribution over probability vectors, and LDA draws both topic coverages and topics from Dirichlets:

1. For each topic $j$, draw a word distribution $\\theta_j$ from $\\text{Dir}(\\beta)$.
2. For each document $d$, draw a coverage $\\pi_d$ from $\\text{Dir}(\\alpha)$.
3. For each word position in $d$, draw a topic $z$ from $\\pi_d$, then a word $w$ from $\\theta_z$.

The priors are the difference from PLSA. A small $\\alpha$ (below 1) says each document is about a few topics, and a small $\\beta$ says each topic uses a fairly small set of words. The priors regularise the estimates, so the model overfits less, and a new document's coverage can be inferred under the same model. PLSA is close to LDA with uniform priors and point estimates.

The posterior over topics cannot be computed exactly, so it is approximated.

**Collapsed Gibbs sampling** integrates out $\\pi$ and $\\theta$ and resamples the topic of one word at a time given all the others:

$$p(z_i = j \\mid \\text{rest}) \\propto (n_{d,j} + \\alpha)\\,\\frac{n_{j,w} + \\beta}{n_j + V\\beta},$$

where the counts exclude word $i$: $n_{d,j}$ words in $d$ assigned to topic $j$, $n_{j,w}$ assignments of $w$ to $j$ across the collection, and $n_j$ all words assigned to $j$.

**Worked example.** A document has 3 other words in topic 1 and 1 in topic 2. The word "orbit" is assigned 8 times to topic 1 and once to topic 2, the topics hold 100 and 120 words, $V = 1{,}000$, $\\alpha = 0.1$ and $\\beta = 0.01$. Topic 1 gets $3.1 \\times 8.01/110 = 0.226$ and topic 2 gets $1.1 \\times 1.01/130 = 0.0085$, so after normalising the word goes to topic 1 with probability 0.964. Both the document's preference and the word's history agree.

**Variational inference**, used by scikit-learn's \`LatentDirichletAllocation\` and gensim's \`LdaModel\`, instead fits a simpler distribution by optimisation. It is faster and deterministic for a given seed. On the MP 2 collection, scikit-learn's LDA with $K = 4$ reached NMI 0.758 against the newsgroups, the same as the best PLSA run with a background. On clean data with few topics the two often agree, and LDA's advantages show on new documents and noisier data.

**Evaluating topics** is hard, because there is no ground truth.

- **Held-out perplexity**, $\\exp(-L/n)$ where $L$ is the log-likelihood of $n$ held-out words, measures prediction, but Chang and colleagues ("Reading Tea Leaves", 2009) found that lower perplexity can come with topics that people find less coherent.
- **Coherence** scores, such as NPMI between a topic's top words in a reference corpus, track human judgements better.
- **Human checks**, such as word intrusion (spot the odd word added to a topic's top words), are the most direct.

Choose $K$ with these, and with the purpose of the analysis in mind. Topics are a lens on the data, not a discovery of its true structure.

Read Blei's 2012 review in Communications of the ACM, then the gensim LDA documentation.`,
          resources: [
            { title: 'Probabilistic Topic Models', url: 'https://www.cs.columbia.edu/~blei/papers/Blei2012.pdf', type: 'article', cost: 'free', provider: 'David Blei (Communications of the ACM, 2012)', note: 'An eight-page introduction to LDA, its inference and its extensions. Read all of it.', primary: true },
            { title: 'Latent Dirichlet Allocation', url: 'https://www.jmlr.org/papers/volume3/blei03a/blei03a.pdf', type: 'article', cost: 'free', provider: 'Blei, Ng and Jordan (JMLR, 2003)', note: 'The original paper. Sections 3 and 4 (the model and its relation to PLSA) are the most useful.' },
            { title: 'gensim LdaModel', url: 'https://radimrehurek.com/gensim/models/ldamodel.html', type: 'documentation', cost: 'free', provider: 'gensim', note: 'Online variational LDA with alpha and eta options and coherence evaluation through CoherenceModel.' },
          ],
          relatedLessons: ['probability-statistics/bayesian-inference-and-mcmc/mcmc-sampling', 'probability-statistics/bayesian-inference-and-mcmc/bayesian-updating-and-priors'],
          exercises: [
            {
              slug: 'gibbs-by-hand',
              title: 'A Gibbs sampling step by hand',
              prompt: `Start from the worked example: the document has 3 other words in topic 1 and 1 in topic 2, "orbit" is assigned 8 times to topic 1 and once to topic 2, the topics hold 100 and 120 words, $V = 1{,}000$, $\\alpha = 0.1$ and $\\beta = 0.01$.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Recompute the worked example.`,
                  answer: `Topic 1: $(3 + 0.1) \\times (8 + 0.01)/(100 + 10) = 3.1 \\times 0.0728 = 0.226$. Topic 2: $(1 + 0.1) \\times (1 + 0.01)/(120 + 10) = 1.1 \\times 0.00777 = 0.0085$. Normalising: $0.226/(0.226 + 0.0085) = 0.964$.`,
                },
                {
                  prompt: `Change $\\alpha$ to 1 and recompute the probability of topic 1 (expected about 0.949).`,
                  answer: `Topic 1: $4 \\times 0.0728 = 0.291$; topic 2: $2 \\times 0.00777 = 0.0155$. The probability is $0.291/0.307 = 0.949$. A larger $\\alpha$ evens out the document factor ($4/2$ instead of $3.1/1.1$), so the document's preference counts for less.`,
                },
                {
                  prompt: `Suppose the document instead has 0 words in topic 1 and 4 in topic 2, with everything else as in the example and $\\alpha = 0.1$: compute the probability of topic 1 and explain the tug of war between the document and the word.`,
                  answer: `Topic 1: $0.1 \\times 0.0728 = 0.00728$; topic 2: $4.1 \\times 0.00777 = 0.0319$. The probability of topic 1 is $0.00728/0.0391 = 0.186$. The word strongly prefers topic 1 (its word factor is about 9 times larger), but the document strongly prefers topic 2 (41 times larger with $\\alpha = 0.1$), and the document wins. A sampler balances how a word is usually used against what this document is about.`,
                },
              ],
            },
            {
              slug: 'lda-vs-plsa',
              title: 'LDA against your PLSA',
              prompt: `Fit scikit-learn \`LatentDirichletAllocation(n_components=4, learning_method="batch", max_iter=50, random_state=0)\` on the MP 2 collection, and gensim \`LdaModel\` with \`num_topics=4\` and \`alpha="auto"\`.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report each one's top 8 words per topic.`,
                  answer: `scikit-learn: people, armenian, said, armenians, israel, turkish, jews, know; image, edu, graphics, software, file, data, jpeg, available; team, game, hockey, play, season, games, period, year; space, nasa, launch, earth, orbit, satellite, shuttle, time. One topic per newsgroup.

gensim (built from the same counts with \`Dictionary\` and \`doc2bow\`, \`random_state=0\`) does worse with default settings: even with 50 passes its topics mix groups, for example space, gif, image, include, return, information, does, file, and a hockey topic that also holds "hamas". Results from gensim's online variational Bayes vary a lot with the seed, passes and iterations.`,
                },
                {
                  prompt: `Report NMI against the newsgroups (expected about 0.76 for scikit-learn) and the UMass or c_v coherence from gensim's \`CoherenceModel\`.`,
                  answer: `scikit-learn: NMI about 0.758. gensim: about 0.62 to 0.65 for 10 to 50 passes. Coherence of the top 8 words with \`CoherenceModel(..., texts=texts, dictionary=dct)\` (set \`processes=1\` on Windows, or put the code under \`if __name__ == "__main__":\`): UMass about $-1.55$ for scikit-learn against $-2.84$ for gensim, and c_v about 0.66 against 0.49. Higher is better for both, and both agree with the NMI.`,
                },
                {
                  prompt: `Compare with your PLSA from the previous lesson, and say what differs and what does not.`,
                  answer: `scikit-learn's topics and NMI (0.758) are about as good as the best PLSA run (0.75): on four well-separated groups, the Dirichlet prior adds little. What differs is in the method: LDA's prior smooths each post's topic proportions (short posts get mixed proportions instead of extreme ones), the variational fit is deterministic for a seed and less sensitive to initialisation than PLSA's EM, and a fitted LDA can infer topic proportions for new posts, which PLSA cannot do without refitting.`,
                },
              ],
            },
            {
              slug: 'choose-k-lda',
              title: 'Choose K with held-out data',
              prompt: `Hold out 20% of the posts of all 20 newsgroups (headers, footers and quotes removed).`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Fit LDA for $K \\in \\{5, 10, 20, 40, 80\\}$ and report held-out perplexity and NPMI coherence of the top 10 words per topic.`,
                  answer: `One run with \`CountVectorizer(stop_words="english", min_df=5, max_df=0.5)\` (about 21,000 words), \`train_test_split(..., test_size=0.2, random_state=0)\`, and \`LatentDirichletAllocation(K, learning_method="online", max_iter=10, random_state=0)\`, with NPMI computed from document co-occurrence in the training posts:

| $K$ | held-out perplexity | mean NPMI of top 10 |
|---|---|---|
| 5 | 6,720 | 0.18 |
| 10 | 6,920 | 0.26 |
| 20 | 7,530 | 0.18 |
| 40 | 7,870 | 0.23 |
| 80 | 9,160 | 0.08 |

Your numbers will differ with the settings, but two lessons should hold. scikit-learn's variational perplexity often gets **worse** as $K$ grows on held-out data (it is a bound, and many topics overfit a small corpus), so it does not reliably pick the "right" $K$. And coherence is noisy from one $K$ to the next but drops clearly for very large $K$, where many topics are names, signatures or a single thread.`,
                },
                {
                  prompt: `Run a word intrusion test on yourself for $K = 20$ and $K = 80$ (10 topics each, with an intruder from another topic inserted by a script you do not look at).`,
                  answer: `For each topic the script takes the top 5 words, adds one word that is in the top 10 of another topic but low in this one, shuffles, and records the intruder. Your score is the fraction of intruders you find. Expect to find most intruders for $K = 20$ (well above the chance rate of 1 in 6) and fewer for $K = 80$, where some topics are a signature, a single thread or a list of names, and the intruder is hard to spot.`,
                },
                {
                  prompt: `Write which $K$ you would choose to summarise the collection for a newcomer, and why.`,
                  answer: `A good answer chooses on interpretability and purpose, not on perplexity alone: usually around 20, which roughly matches the newsgroups and keeps topics coherent and distinct. The answer should mention that perplexity favours a different $K$ than human judgement does (Chang and colleagues, 2009, found the two can disagree), and that a newcomer needs a few distinct, readable themes rather than the best statistical fit.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does a small alpha in LDA encode?',
              answerOutline: 'A prior belief that each document is about only a few topics, so coverage vectors are sparse.',
            },
            {
              question: 'Why can LDA give a topic coverage for a new document while PLSA cannot, without refitting?',
              answerOutline: 'LDA has a generative model (the Dirichlet prior) for coverage, so it can infer pi for a new document; PLSA\'s coverages are free parameters for training documents only.',
            },
            {
              question: 'Why is held-out perplexity not enough to choose a topic model?',
              answerOutline: 'It measures how well the model predicts words, which can improve while topics become less interpretable; coherence and human checks measure what an analyst needs.',
            },
          ],
          quiz: [
            {
              question: 'In collapsed Gibbs sampling, a document has 5 other words in topic A and 0 in topic B. The word has 2 assignments to A and 6 to B. The topics hold 200 and 200 words, $V = 500$, $\\alpha = 0.5$, $\\beta = 0.1$. What is the probability of topic A, to two decimals?',
              options: ['0.25', '0.91', '0.79', '0.50'],
              answer: 2,
              explanation:
                'Topic A: $(5 + 0.5)(2 + 0.1)/(200 + 50) = 11.55/250 = 0.0462$. Topic B: $(0 + 0.5)(6 + 0.1)/250 = 3.05/250 = 0.0122$. Normalising, $0.0462/0.0584 = 0.79$. The word prefers B, but the document strongly prefers A. 0.25 uses only the word counts, $2/8$.',
            },
            {
              question: 'What is the main modelling difference between LDA and PLSA?',
              options: [
                'LDA puts Dirichlet priors on topic coverage and topic word distributions; PLSA treats them as free parameters',
                'LDA uses a background model and PLSA does not',
                'LDA can only fit two topics',
                'PLSA is Bayesian and LDA is not',
              ],
              answer: 0,
              explanation:
                'Both are mixtures of topics over words. LDA adds Dirichlet priors and integrates over coverages, which regularises the model and makes it generative for new documents. A background component can be added to either model.',
            },
            {
              question: 'Model X has lower held-out perplexity than model Y, but analysts rate Y\'s topics as clearly more coherent. Which conclusion is sound?',
              options: [
                'X is better, because perplexity is the objective measure',
                'The perplexity computation must be wrong',
                'Prediction and interpretability can disagree, so choose by the purpose of the analysis, using coherence and human checks when topics are meant to be read',
                'Y must have more topics',
              ],
              answer: 2,
              explanation:
                'This is exactly what Chang and colleagues found: models that predict held-out words better do not always produce topics people find meaningful. When the topics are for reading, coherence and human judgement matter more. Nothing here says which model has more topics.',
            },
          ],
        },
      ],
    },
    {
      slug: 'text-clustering-and-categorisation',
      title: 'Text Clustering and Categorisation',
      description:
        'Grouping documents without labels (hierarchical and k-means clustering, mixture models) and assigning them to known categories (naive Bayes, logistic regression, linear SVMs, k-nearest neighbours), with evaluation that tells you what the numbers mean.',
      lessons: [
        {
          slug: 'similarity-based-clustering',
          title: 'Similarity-based clustering',
          summary:
            'Cluster documents by similarity: hierarchical agglomerative clustering merges the closest groups step by step, k-means alternates between assigning documents and moving centroids. Each has a cost and a failure mode on text.',
          estimatedMinutes: 140,
          objectives: [
            'Run hierarchical agglomerative clustering with single, complete and average link by hand',
            'Explain chaining, sensitivity to outliers and why linkage choice matters',
            'Tell clustering (unsupervised) from classification (supervised) in a given task',
            'Run k-means with cosine similarity and explain its objective and local minima',
            'State the time and memory cost of each method',
            'Cluster a real collection and explain why reducing dimensions first can help',
          ],
          concepts: [
            'Clustering as an unsupervised task',
            'Hierarchical agglomerative clustering (HAC)',
            'Single, complete and average link',
            'Dendrogram',
            'Chaining',
            'k-means and spherical k-means',
            'Local minima and restarts',
            'Dimensionality reduction with SVD before clustering',
          ],
          explanation: `**Clustering** groups documents so that documents in a group are similar and documents in different groups are not, without any labels. It is used to explore a collection, organise search results, and find duplicate or near-duplicate groups. The result depends on the representation (TF-IDF vectors here), the similarity (cosine) and the algorithm. Contrast **classification**, which is supervised: the categories are predefined and learned from labelled training data, so a spam filter trained on emails annotated as spam or not is classification, not clustering. Clustering's motivations are to group related documents, detect near-duplicates, summarise a collection and discover its structure.

**Hierarchical agglomerative clustering (HAC)** starts with every document as its own cluster and repeatedly merges the two most similar clusters, recording a **dendrogram**. The **linkage** defines the similarity of two clusters:

- **single link**: the most similar pair across them, which can chain long strings of loosely related documents into one cluster;
- **complete link**: the least similar pair, which favours compact clusters but is sensitive to outliers;
- **average link**: the mean over all pairs, usually a sensible compromise.

In distance terms, single link is the minimum pairwise distance, complete link the maximum, and average link the average. Zhai's lectures stress that single and complete link are individual decisions, made by one pair, so one outlier or noisy pair can decide a merge. Average link is a group decision over all pairs, which makes it the least sensitive to outliers of the three.

**Worked example.** Four documents have cosine similarities $s(A,B) = 0.9$, $s(C,D) = 0.8$, $s(A,C) = 0.3$, $s(A,D) = 0.1$, $s(B,C) = 0.4$ and $s(B,D) = 0.2$. HAC merges $\\{A,B\\}$ first, then $\\{C,D\\}$. The similarity of these two clusters is $0.4$ with single link, $0.1$ with complete link and $(0.3 + 0.1 + 0.4 + 0.2)/4 = 0.25$ with average link. HAC needs all pairwise similarities, $O(N^2)$ memory, and naive implementations take $O(N^3)$ time ($O(N^2 \\log N)$ with priority queues), so it suits thousands of documents, not millions.

**k-means** fixes $K$, picks $K$ centroids, assigns each document to its nearest centroid, recomputes each centroid as the mean of its documents, and repeats until nothing changes. With length-normalised vectors and cosine similarity this is **spherical k-means**. Each iteration costs $O(K \\times \\text{nnz})$. The objective (total distance to centroids) never increases, and like EM it stops at a **local minimum**, so run several starts and keep the best.

**On real text.** On 2,182 posts from four newsgroups with TF-IDF vectors, single-run k-means reached normalised mutual information with the true groups of 0.49 to 0.56 depending on the seed, and 0.60 as the best of 10 starts. HAC on the raw 6,818-dimensional vectors failed completely: every linkage put more than 2,100 documents in one cluster, because a few outlying posts stay apart until the very last merges. After reducing the vectors to 100 dimensions with truncated SVD (latent semantic analysis), average-link HAC reached NMI 0.47 and k-means 0.70. Sparse, high-dimensional text makes similarities noisy, and a low-rank projection removes much of that noise.

Read IIR Chapter 16 (k-means) and Chapter 17 (HAC), and the Coursera lectures on similarity-based clustering.`,
          resources: [
            IIR('Chapter 16, Flat clustering', 'Sections 16.1 to 16.4: uses of clustering, evaluation and k-means, including cluster cardinality.', true),
            IIR('Chapter 17, Hierarchical clustering', 'Sections 17.1 to 17.3: HAC with single, complete and group-average link, and chaining.'),
            TMA('Week 4: "Text Clustering: Motivation", "Similarity-based Approaches".'),
          ],
          relatedLessons: ['machine-learning/unsupervised-learning/k-means-and-clustering', 'modeling-and-learning/unsupervised-learning/hierarchical-clustering-and-mixture-models'],
          exercises: [
            {
              slug: 'hac-by-hand',
              title: 'HAC by hand',
              prompt: `Five documents have cosine similarities $s(1,2) = 0.9$, $s(1,3) = 0.5$, $s(1,4) = 0.1$, $s(1,5) = 0.2$, $s(2,3) = 0.6$, $s(2,4) = 0.2$, $s(2,5) = 0.1$, $s(3,4) = 0.3$, $s(3,5) = 0.4$, $s(4,5) = 0.7$.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Run HAC with single link, writing the order of merges and the similarity at each merge.`,
                  answer: `Single link uses the most similar pair across two clusters. Merge {1, 2} at 0.9; {4, 5} at 0.7; {1, 2} with 3 at $\\max(0.5, 0.6) = 0.6$; then {1, 2, 3} with {4, 5} at $\\max(0.1, 0.2, 0.2, 0.1, 0.3, 0.4) = 0.4$.`,
                },
                {
                  prompt: `Run HAC with complete link, writing the order of merges and the similarity at each merge.`,
                  answer: `Complete link uses the least similar pair. Merge {1, 2} at 0.9; {4, 5} at 0.7; {1, 2} with 3 at $\\min(0.5, 0.6) = 0.5$ (better than 3 with {4, 5} at 0.3); then {1, 2, 3} with {4, 5} at $\\min(\\ldots) = 0.1$.`,
                },
                {
                  prompt: `Draw both dendrograms and say where each would be cut to give two clusters.`,
                  answer: `Both trees have the same shape: 1 and 2 join first, 4 and 5 next, then 3 joins {1, 2}, then everything. Only the heights differ: single link merges at 0.9, 0.7, 0.6, 0.4 and complete link at 0.9, 0.7, 0.5, 0.1. Cut either tree just above its last merge (between 0.4 and 0.6 for single link, between 0.1 and 0.5 for complete link) to get {1, 2, 3} and {4, 5}. The much lower last merge in complete link shows how separate the two groups really are.`,
                },
              ],
            },
            {
              slug: 'kmeans-20ng',
              title: 'k-means and HAC on four newsgroups',
              prompt: `Load the training posts of \`comp.graphics\`, \`rec.sport.hockey\`, \`sci.space\` and \`talk.politics.mideast\` (headers, footers and quotes removed). Vectorise with \`TfidfVectorizer(stop_words="english", min_df=5, max_df=0.5, sublinear_tf=True)\` and keep posts with at least 5 terms (2,182).`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Run \`KMeans(4)\` with three single seeds and with \`n_init=10\`, and HAC with all three linkages, on the raw vectors and after \`TruncatedSVD(100)\` plus normalisation. Report NMI and cluster sizes in one table.`,
                  answer: `The true groups have 550, 556, 557 and 519 posts. Roughly (exact values depend on the seeds):

| method | raw TF-IDF: NMI, sizes | SVD(100): NMI, sizes |
|---|---|---|
| k-means, seed 0 | 0.56; 1164, 514, 428, 76 | 0.68; 864, 486, 424, 408 |
| k-means, seed 1 | 0.49; 1120, 533, 396, 133 | 0.68; 762, 536, 493, 391 |
| k-means, seed 2 | 0.54; 1116, 475, 465, 126 | 0.57; 967, 638, 435, 142 |
| k-means, \`n_init=10\` | 0.60; 969, 433, 430, 350 | 0.70; 779, 524, 455, 424 |
| HAC single | 0.00; 2179, 1, 1, 1 | 0.00; 2179, 1, 1, 1 |
| HAC complete | 0.04; 2139, 33, 8, 2 | 0.04; 865, 588, 412, 317 |
| HAC average | 0.00; 2174, 4, 2, 2 | 0.47; 1087, 530, 525, 40 |

Use \`AgglomerativeClustering(4, metric="cosine", linkage=...)\` on a dense array. Restarts and SVD both help k-means; HAC fails almost everywhere.`,
                },
                {
                  prompt: `Explain the HAC failure on raw vectors.`,
                  answer: `In 6,818 sparse dimensions almost every pair of posts shares few terms, so most cosine similarities are near 0 and differences between them are noise. Single and average link then keep merging into one giant cluster (chaining), leaving a few outlier posts as the other "clusters"; complete link is hurt by outliers in the same way. SVD concentrates the shared topical variation into 100 dense dimensions, so similarities become informative, and average link recovers three of the groups. k-means is more robust because it compares posts to centroids, which average away the noise.`,
                },
              ],
            },
            {
              slug: 'spherical-kmeans',
              title: 'Implement spherical k-means',
              prompt: `Implement spherical k-means on a sparse, L2-normalised TF-IDF matrix: assign by maximum dot product with the normalised centroids, recompute centroids as normalised means, and stop when no assignment changes.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Write the algorithm and assert that the objective (sum of cosine similarities to the assigned centroid) never decreases.`,
                  answer: `\`\`\`python
C = X[rng.choice(n, K, replace=False)].toarray()
while True:
    S = X @ C.T; new = S.argmax(1); obj = S.max(1).sum()
    assert obj >= prev - 1e-9; prev = obj
    if lab is not None and (new == lab).all(): break
    lab = new
    C = normalize(np.vstack([X[lab == k].mean(0) for k in range(K)]))
\`\`\`
Each step can only raise the objective: the assignment picks each post's best centroid, and the normalised mean is the unit vector with the largest total dot product with its members. On the four-newsgroup data it converges in about 10 to 35 iterations, depending on the seed.`,
                },
                {
                  prompt: `Print the 10 highest-weight terms of each centroid on the four-newsgroup data.`,
                  answer: `For the best of five seeds: game, team, hockey, play, season, games, players, nhl, year, league; israel, people, israeli, jews, arab, armenians, armenian, turkish, jewish, just; thanks, graphics, files, does, file, know, image, program, hi, use; space, just, like, nasa, think, don, orbit, know, launch, earth. The graphics centroid is full of question words (thanks, hi, does, know), because that group is mostly requests for help.`,
                },
                {
                  prompt: `Compare your NMI with scikit-learn's \`KMeans\`.`,
                  answer: `Over five seeds spherical k-means gives NMI about 0.61 to 0.71 (0.71 for the seed with the highest objective), against about 0.60 for \`KMeans(4, n_init=10)\` on the same raw vectors. Euclidean k-means on unit vectors is close to spherical k-means, but its centroids are not renormalised, so short, generic posts near the origin pull them around.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is chaining and which linkage suffers from it?',
              answerOutline: 'Single link merges clusters that have one close pair, so long chains of loosely related documents end up in one elongated cluster.',
            },
            {
              question: 'Why does k-means need several random restarts?',
              answerOutline: 'It only reaches a local minimum of its objective, which depends on the initial centroids; restarts and keeping the best objective reduce the risk of a poor solution.',
            },
            {
              question: 'Why can SVD before clustering improve results on text?',
              answerOutline: 'Sparse high-dimensional TF-IDF vectors give noisy similarities; a low-rank projection keeps the main co-occurrence structure, merges synonyms and reduces noise.',
            },
          ],
          quiz: [
            {
              question: 'After HAC has formed $\\{A, B\\}$ and $\\{C, D\\}$, with cross similarities $s(A,C) = 0.3$, $s(A,D) = 0.1$, $s(B,C) = 0.4$ and $s(B,D) = 0.2$, what is their average-link similarity?',
              options: ['0.4', '0.1', '0.3', '0.25'],
              answer: 3,
              explanation:
                'Average link takes the mean of the four cross pairs: $(0.3 + 0.1 + 0.4 + 0.2)/4 = 0.25$. 0.4 is single link (the most similar pair) and 0.1 is complete link (the least similar pair).',
            },
            {
              question: 'Three k-means runs on the same data end with objectives (total distance to centroids) of 2,116.6, 2,117.7 and 2,113.8. Which should you keep?',
              options: [
                'The first, since later runs are less reliable',
                'The run with 2,113.8, the lowest objective',
                'Any of them, since k-means always finds the global optimum',
                'Average the three clusterings',
              ],
              answer: 1,
              explanation:
                'k-means minimises the objective but stops at local minima, so the lowest of several runs is the best fit by its own criterion. That is what scikit-learn\'s `n_init` does. Cluster labels are arbitrary, so clusterings cannot simply be averaged.',
            },
            {
              question: 'HAC with single link on 2,000 newsgroup posts returns one cluster of 1,997 posts and three singletons. What is the most likely cause?',
              options: [
                'The posts all belong to one topic',
                'Cosine similarity cannot be used with HAC',
                'Chaining: single link joins clusters through any one close pair, while a few outliers stay separate until the last merges',
                'Too few clusters were requested',
              ],
              answer: 2,
              explanation:
                'Single link keeps merging through near neighbours, so the main mass of documents grows as one chain, and isolated outliers are left as the final clusters. Cosine works fine with HAC. Asking for more clusters would mostly just split off more outliers.',
            },
            {
              question: 'Which of these tasks is classification rather than clustering?',
              options: [
                'Grouping 10,000 news stories into themes nobody has defined in advance',
                'Finding groups of near-duplicate web pages',
                'Training on 5,000 emails that annotators labelled spam or not spam, then labelling new emails',
                'Building a hierarchy of search results for a user to browse',
              ],
              answer: 2,
              explanation:
                'The spam task has predefined categories and labelled training data, so it is supervised classification. The other three group documents by similarity without labels, which is clustering. A task that uses the word "group" is not automatically clustering; what decides it is whether labels exist.',
            },
            {
              question: 'Which linkage is least sensitive to outliers, and why?',
              options: [
                'Single link, because it uses only the most similar pair',
                'Complete link, because it uses the least similar pair',
                'All three are equally sensitive',
                'Average link, because the cluster similarity is a group decision over all pairs, so one odd pair moves it little',
              ],
              answer: 3,
              explanation:
                'Single and complete link are each decided by a single pair, so one outlying or noisy document can set the similarity of two clusters. Average link dilutes that pair among all the others. Using "only one pair" is the reason single and complete link are sensitive, not a protection.',
            },
          ],
        },
        {
          slug: 'probabilistic-clustering-and-evaluation',
          title: 'Probabilistic clustering and evaluating clusters',
          summary:
            'A mixture of unigram models clusters documents by assuming each document comes from one topic, and EM fits it. Clusters are evaluated against labels with purity, NMI and the Rand index, or by the task they serve.',
          estimatedMinutes: 130,
          objectives: [
            'Write the mixture of unigrams model and contrast it with PLSA',
            'Compute a document\'s likelihood under a document-level and a word-level mixture',
            'Write its EM updates and explain the underflow problem in the E-step',
            'Compute purity and explain why it can be gamed',
            'Interpret NMI and the adjusted Rand index',
            'Choose between internal, external and task-based evaluation',
          ],
          concepts: [
            'Mixture of unigrams (one topic per document)',
            'Cluster prior and cluster word distributions',
            'Document posterior over clusters',
            'Log-sum-exp for underflow',
            'Purity',
            'Normalised mutual information',
            'Rand index and adjusted Rand index',
            'Internal versus external evaluation',
          ],
          explanation: `PLSA lets every word in a document come from a different topic. For clustering we want each document in one group, so the **mixture of unigrams** generates a whole document from one topic: choose cluster $j$ with probability $\\pi_j$, then draw every word of the document from $\\theta_j$:

$$p(d) = \\sum_{j=1}^{K} \\pi_j \\prod_{w} p(w \\mid \\theta_j)^{c(w, d)}.$$

**Document-level against word-level mixture.** Take two equally likely models: $M_1$ with $p(\\text{data}) = p(\\text{software}) = 0.4$ and $M_2$ with both 0.1. For "data software", the document-level mixture above picks one model for the whole document: $0.5 \\times 0.4 \\times 0.4 + 0.5 \\times 0.1 \\times 0.1 = 0.085$. The word-level mixture of PLSA and the background model picks a model for each word: $p(w) = 0.5 \\times 0.4 + 0.5 \\times 0.1 = 0.25$, so $P = 0.25 \\times 0.25 = 0.0625$. Document-level multiplies inside each model and then adds; word-level adds for each word and then multiplies.

**EM** again. The E-step computes each document's posterior over clusters, $p(j \\mid d) \\propto \\pi_j \\prod_w p(w \\mid \\theta_j)^{c(w,d)}$. The M-step sets $\\pi_j$ to the average posterior and $p(w \\mid \\theta_j)$ to the posterior-weighted word counts, smoothed. The product over hundreds of words underflows to zero, so compute log-probabilities and normalise with the **log-sum-exp** trick: subtract the largest log value before exponentiating. With long documents the posteriors are nearly 0 or 1, so the method behaves much like k-means with a probabilistic distance.

**Evaluation against labels (external).** If you have category labels, compare.

- **Purity**: assign each cluster its most common class and count the fraction of documents that match. With clusters containing (8 sport, 2 politics), (1 sport, 6 politics, 3 tech) and (1 politics, 9 tech), purity is $(8 + 6 + 9)/30 = 0.767$. Purity is easy to game: putting every document in its own cluster gives purity 1.
- **Normalised mutual information** measures how much knowing the cluster tells you about the class, scaled to $[0, 1]$. It penalises many tiny clusters. On the four newsgroups, k-means reached 0.60 and PLSA with a background 0.76.
- The **Rand index** counts the pairs of documents on which clustering and labels agree (same or different group). The **adjusted** version corrects for chance, so a random clustering scores about 0.

**Internal** measures such as the silhouette score use no labels, only how tight and separated the clusters are. **Task-based** evaluation asks whether the clustering helps someone: do clustered search results let users find relevant documents faster?

A deeper caution: labels are one way to organise a collection, not the truth. A clustering that disagrees with the newsgroups may have found another real structure, such as questions against announcements. Low agreement with labels is a reason to look at the clusters, not necessarily to discard them.

Read IIR Section 16.3 on evaluation and Section 16.5 on model-based clustering, then the Coursera lectures on generative clustering and clustering evaluation.`,
          resources: [
            IIR('Chapter 16, Flat clustering', 'Section 16.3 (purity, NMI, Rand index, F measure) and Section 16.5 (model-based clustering with EM).', true),
            TMA('Week 4: "Text Clustering: Generative Probabilistic Models" parts 1 to 3, and "Evaluation of Text Clustering".'),
            { title: 'Clustering performance evaluation (scikit-learn)', url: 'https://scikit-learn.org/stable/modules/clustering.html#clustering-performance-evaluation', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'Definitions, properties and code for the Rand index, NMI, homogeneity, completeness and silhouette.' },
          ],
          exercises: [
            {
              slug: 'purity-nmi-by-hand',
              title: 'Purity, NMI and Rand by hand',
              prompt: `Use the three clusters in the lesson: (8 sport, 2 politics), (1 sport, 6 politics, 3 tech) and (1 politics, 9 tech). Check every value with \`sklearn.metrics\`.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute purity (0.767).`,
                  answer: `Each cluster's majority class: 8, 6 and 9, so purity $= 23/30 = 0.767$.`,
                },
                {
                  prompt: `Compute the Rand index over all $\\binom{30}{2}$ pairs.`,
                  answer: `There are 435 pairs. Same cluster and same class: $\\binom82 + \\binom22 + \\binom62 + \\binom32 + \\binom92 = 28 + 1 + 15 + 3 + 36 = 83$. Same cluster, different class: $3 \\times 45 - 83 = 52$. The classes have 9 sport, 9 politics and 12 tech, so same class in total is $36 + 36 + 66 = 138$, and same class but different cluster is $138 - 83 = 55$. The rest, $435 - 83 - 52 - 55 = 245$, are different on both. RI $= (83 + 245)/435 = 0.754$ (\`rand_score\`).`,
                },
                {
                  prompt: `Compute NMI using natural logarithms.`,
                  answer: `$H(\\text{class}) = 1.089$ (proportions 0.3, 0.3, 0.4), $H(\\text{cluster}) = \\ln 3 = 1.099$, and the mutual information is $I = 0.514$. With the arithmetic mean in the denominator (scikit-learn's default and IIR's definition), NMI $= 0.514/((1.089 + 1.099)/2) = 0.470$.`,
                },
                {
                  prompt: `Compute purity and NMI for a clustering that puts every document in its own cluster, and explain why NMI exposes it while purity does not.`,
                  answer: `Purity is $30/30 = 1$, a perfect score for a useless clustering. NMI: every singleton determines its class, so $I = H(\\text{class}) = 1.089$, but $H(\\text{cluster}) = \\ln 30 = 3.401$, so NMI $= 1.089/((1.089 + 3.401)/2) = 0.485$. NMI charges for the entropy of the clustering, so it is far from 1. Note that on this small example 0.485 is slightly above the real clustering's 0.470, so NMI does not fully rank it last; with more documents $\\ln N$ grows and the singleton NMI falls further.`,
                },
              ],
            },
            {
              slug: 'mixture-unigrams-em',
              title: 'Mixture of unigrams with EM',
              prompt: `Implement the mixture of unigrams with EM on the four-newsgroup count matrix (MP 2 vocabulary), with log-sum-exp in the E-step and add-0.01 smoothing in the M-step. Run 50 iterations from 5 seeds with $K = 4$.`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `Assert the log-likelihood never decreases.`,
                  answer: `E-step: \`L = X @ np.log(theta).T + np.log(pi)\`, posteriors \`np.exp(L - logsumexp(L, 1, keepdims=True))\`. M-step: $\\pi$ = mean posterior, $\\theta_k \\propto X^\\top r_k + 0.01$. With the smoothing, the M-step maximises the log-likelihood **plus** a Dirichlet log-prior, $0.01\\sum\\log\\theta$, and that sum is what never decreases. The plain log-likelihood can dip slightly in late iterations (it did in several of five runs here), so assert on the penalised objective.`,
                },
                {
                  prompt: `Report NMI and purity for the best run, and compare with k-means and with PLSA.`,
                  answer: `With random initial posteriors from \`default_rng(seed).dirichlet\`, NMI ranges from about 0.61 to 0.75 and purity from 0.73 to 0.92 over five seeds. Here the run with the highest log-likelihood is **not** the best: it has NMI 0.61 and purity 0.73. That is in the range of k-means on raw TF-IDF (0.60) and below the best PLSA and LDA runs (about 0.75). Keeping the highest-likelihood restart is a good rule on average, not a guarantee.`,
                },
                {
                  prompt: `Show the fraction of documents whose largest posterior exceeds 0.99.`,
                  answer: `About 97 to 98% in every run. A post has dozens of words and each multiplies the likelihood ratio between clusters, so the posteriors are almost always 0 or 1: the mixture of unigrams makes hard assignments in practice, which is why it behaves so much like k-means.`,
                },
              ],
            },
            {
              slug: 'cluster-search-results',
              title: 'Cluster search results',
              prompt: `For five Cranfield queries, take the top 50 BM25 results and cluster them into 4 groups with k-means on TF-IDF.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Label each cluster with its top 5 centroid terms.`,
                  answer: `With the course analyser and sublinear TF-IDF, query 1 (similarity laws for aeroelastic models of heated aircraft) gives clusters such as: law similar heat flow layer; aircraft aeroelast flutter speed aerodynam; structur thermal aircraft model stress; model flutter test speed transon. The labels are readable, and each names a facet of the query.`,
                },
                {
                  prompt: `For each query, report how the relevant documents are spread across clusters, and whether one cluster holds most of them.`,
                  answer: `For queries 1 to 5 (relevant documents in the top 50 per cluster):

| query | relevant in top 50 | per cluster |
|---|---|---|
| 1 | 12 | 4, 1, 5, 2 |
| 2 | 7 | 0, 0, 2, 5 |
| 3 | 7 | 0, 0, 6, 1 |
| 4 | 2 | 2, 0, 0, 0 |
| 5 | 4 | 1, 0, 0, 3 |

For queries 3 and 4 one cluster holds almost all of them (6 of 7 in "slab composit heat temperatur input"); for query 1 they are spread over all four.`,
                },
                {
                  prompt: `Write a paragraph on whether clustered result lists would help a user of this collection.`,
                  answer: `A good answer weighs both sides. The cluster hypothesis holds partly: for several queries the relevant documents concentrate in one cluster, and a user who picks it reads fewer non-relevant abstracts. But the user must recognise the right cluster from five stemmed terms, and for broad queries such as query 1 the relevant documents are spread across clusters, so choosing one loses most of them. On a small, specialised collection searched by experts with long queries, a good ranked list already does most of the work; clustering helps more for short, ambiguous queries.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'How does the mixture of unigrams differ from PLSA?',
              answerOutline: 'Mixture of unigrams draws all words of a document from one cluster\'s distribution (one topic per document); PLSA draws each word from a document-specific mixture of topics.',
            },
            {
              question: 'Why does the E-step of the mixture of unigrams need log-sum-exp?',
              answerOutline: 'It multiplies hundreds of small probabilities, which underflow to zero; working in logs and subtracting the maximum before exponentiating keeps the normalisation stable.',
            },
            {
              question: 'Why is purity alone a poor criterion?',
              answerOutline: 'It rises with the number of clusters and reaches 1 with one document per cluster, so it rewards over-splitting.',
            },
          ],
          quiz: [
            {
              question: 'Three clusters contain (8 sport, 2 politics), (1 sport, 6 politics, 3 tech) and (1 politics, 9 tech). What is the purity?',
              options: ['0.767', '0.8', '0.667', '0.333'],
              answer: 0,
              explanation:
                'Take the majority class in each cluster: $8 + 6 + 9 = 23$ out of 30 documents, so purity is 0.767. 0.333 would be the purity of a random assignment to three classes. Purity counts majority members across all clusters, not one cluster alone.',
            },
            {
              question: 'What distinguishes the mixture of unigrams from PLSA as a clustering method?',
              options: [
                'The mixture of unigrams has no EM algorithm',
                'PLSA cannot be used on text',
                'The mixture of unigrams assigns each whole document to one topic, while PLSA lets each word choose a topic',
                'PLSA always produces exactly two topics',
              ],
              answer: 2,
              explanation:
                'In the mixture of unigrams the hidden variable is one choice per document, which is what clustering needs. In PLSA it is one choice per word, so documents mix topics. Both are fitted with EM.',
            },
            {
              question: 'A clustering of 1,000 documents into 1,000 singleton clusters is compared with 5 labelled classes. Which statement is true?',
              options: [
                'Purity is low and NMI is high',
                'Both purity and NMI are 1',
                'Both are near 0',
                'Purity is 1, but NMI is well below 1 because the clusters carry far more information than the classes need',
              ],
              answer: 3,
              explanation:
                'Every singleton is pure, so purity is 1. NMI normalises the mutual information by the entropies of both partitions, and the singleton partition has a huge entropy ($\\log 1000$), which pulls NMI down. This is exactly why NMI is preferred to purity.',
            },
            {
              question: 'Two models have priors 0.6 and 0.4. $\\theta_1$ gives $p(\\text{goal}) = 0.3$ and $p(\\text{vote}) = 0.05$; $\\theta_2$ gives $p(\\text{goal}) = 0.05$ and $p(\\text{vote}) = 0.3$. What is the probability of the document "goal vote" under a document-level mixture and under a word-level mixture?',
              options: [
                '0.015 (document-level) and 0.03 (word-level)',
                '0.03 (document-level) and 0.015 (word-level)',
                '0.015 under both',
                '0.35 (document-level) and 0.03 (word-level)',
              ],
              answer: 0,
              explanation:
                'Document-level: $0.6 \\times 0.3 \\times 0.05 + 0.4 \\times 0.05 \\times 0.3 = 0.009 + 0.006 = 0.015$. Word-level: $p(\\text{goal}) = 0.18 + 0.02 = 0.2$ and $p(\\text{vote}) = 0.03 + 0.12 = 0.15$, so $0.2 \\times 0.15 = 0.03$. The second option swaps the two. Here the word-level model is higher because it can explain each word with the model that likes it.',
            },
          ],
        },
        {
          slug: 'naive-bayes-text-categorisation',
          title: 'Text categorisation with naive Bayes',
          summary:
            'Categorisation assigns documents to predefined classes from labelled examples. Multinomial naive Bayes applies Bayes\' rule with a class language model, smoothed with add-one counts, and is a fast, strong baseline.',
          estimatedMinutes: 140,
          objectives: [
            'State the categorisation task and how it differs from clustering',
            'Train multinomial naive Bayes with Laplace smoothing',
            'Classify a document by hand with log probabilities',
            'Explain the independence assumption and its effect on probability estimates',
            'Contrast the multinomial and Bernoulli event models',
          ],
          concepts: [
            'Supervised text categorisation',
            'Bayes\' rule for classes',
            'Multinomial naive Bayes',
            'Class-conditional unigram model',
            'Laplace (add-one) smoothing',
            'Conditional independence assumption',
            'Bernoulli event model',
            'Log-space classification',
          ],
          explanation: `**Text categorisation** assigns each document to one or more predefined classes (spam or not, a news section, a sentiment), learned from labelled examples. Unlike clustering the classes are given, and the job is to generalise to new documents.

**Naive Bayes** applies Bayes' rule. For a document $d$ with words $w_1, \\dots, w_n$,

$$P(c \\mid d) \\propto P(c) \\prod_{i=1}^{n} P(w_i \\mid c),$$

assuming that words are independent given the class. That is the "naive" part. Each class has its own unigram language model. The **multinomial** model estimates

$$P(w \\mid c) = \\frac{c(w, c) + 1}{\\sum_{w'} c(w', c) + |V|},$$

where $c(w, c)$ counts $w$ in the training documents of class $c$, and the $+1$ is **Laplace smoothing**, so an unseen word does not zero out a class (the same problem as in query likelihood). $P(c)$ is the fraction of training documents in class $c$.

**Worked example.** The vocabulary has $|V| = 8$ words. The sport documents contain 10 tokens with "goal" 3 times and "vote" never. The politics documents contain 12 tokens with "goal" never and "vote" 4 times. The priors are equal. Then $P(\\text{goal} \\mid \\text{sport}) = 4/18 = 0.222$, $P(\\text{vote} \\mid \\text{sport}) = 1/18 = 0.056$, $P(\\text{goal} \\mid \\text{pol}) = 1/20 = 0.05$ and $P(\\text{vote} \\mid \\text{pol}) = 5/20 = 0.25$. For the document "goal vote goal": sport gets $0.5 \\times 0.222^2 \\times 0.056 = 0.00137$ and politics $0.5 \\times 0.05^2 \\times 0.25 = 0.00031$. Normalising, $P(\\text{sport} \\mid d) = 0.81$. In practice you sum logarithms, because real documents underflow.

**Why it works despite the assumption.** Words are obviously not independent, so the probabilities come out badly calibrated, usually pushed close to 0 or 1. But classification only needs the right class to have the largest score, and that survives the errors surprisingly often. Training is a single counting pass, $O(\\text{tokens})$, and prediction is $O(\\text{document length} \\times \\text{classes})$.

The **Bernoulli** model instead uses binary presence of each vocabulary word, including absent ones. It ignores repetitions and suits short texts. The multinomial model is usually better for longer documents.

On the full 20 Newsgroups benchmark (11,314 training and 7,532 test posts, headers, footers and quotes removed), multinomial naive Bayes on word counts reaches about 65% accuracy, against 5% for guessing. The next lesson's discriminative models do a few points better.

Read IIR Chapter 13, Sections 13.1 to 13.3, then SLP Chapter 4.`,
          resources: [
            IIR('Chapter 13, Text classification and naive Bayes', 'Sections 13.1 to 13.4: the task, multinomial and Bernoulli models, and the independence assumption.', true),
            SLP('Chapter 4 (naive Bayes, text classification and sentiment): Laplace smoothing, log space and evaluation.'),
            { title: 'Naive Bayes (scikit-learn user guide)', url: 'https://scikit-learn.org/stable/modules/naive_bayes.html', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'MultinomialNB, ComplementNB and BernoulliNB, with the smoothing parameter alpha.' },
          ],
          relatedLessons: ['machine-learning/classification-and-evaluation/generative-classifiers', 'probability-statistics/probability-foundations/bayes-theorem'],
          exercises: [
            {
              slug: 'nb-by-hand',
              title: 'Naive Bayes by hand',
              prompt: `Use the counts in the lesson: $|V| = 8$; sport has 10 tokens with goal 3 and vote 0; politics has 12 tokens with goal 0 and vote 4; add-one smoothing.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Classify "vote vote goal" and "goal" with equal priors (expected $P(\\text{sport} \\mid \\text{goal}) = 0.816$).`,
                  answer: `$P(\\text{goal} \\mid \\text{sport}) = 4/18$, $P(\\text{vote} \\mid \\text{sport}) = 1/18$, $P(\\text{goal} \\mid \\text{pol}) = 1/20$, $P(\\text{vote} \\mid \\text{pol}) = 5/20$. "vote vote goal": sport $0.5 \\times (1/18)^2 \\times 4/18 = 0.000343$, politics $0.5 \\times 0.25^2 \\times 0.05 = 0.00156$, so $P(\\text{sport} \\mid d) = 0.18$: politics. "goal": $0.5 \\times 0.222 = 0.111$ against $0.5 \\times 0.05 = 0.025$, so $P(\\text{sport} \\mid d) = 0.816$: sport.`,
                },
                {
                  prompt: `Change the priors to 0.2 for sport and 0.8 for politics and recompute both.`,
                  answer: `"vote vote goal": $0.2 \\times 0.000686 = 0.000137$ against $0.8 \\times 0.003125 = 0.0025$, so $P(\\text{sport}) = 0.052$. "goal": $0.2 \\times 0.222 = 0.0444$ against $0.8 \\times 0.05 = 0.04$, so $P(\\text{sport}) = 0.526$: still sport, but only just. A short document has little evidence, so the prior matters more.`,
                },
                {
                  prompt: `Compute $P(\\text{goal} \\mid \\text{pol})$ without smoothing and explain what would happen to "goal vote goal".`,
                  answer: `$0/12 = 0$. Then politics scores 0 for any document containing "goal", however many "vote"s it has. For "goal vote goal" sport also scores 0, because $P(\\text{vote} \\mid \\text{sport}) = 0/10$, so both classes get probability 0 and the posterior is $0/0$, undefined. Smoothing prevents one unseen word from vetoing a class.`,
                },
              ],
            },
            {
              slug: 'nb-from-scratch',
              title: 'Multinomial naive Bayes from scratch',
              prompt: `Implement multinomial naive Bayes with a smoothing parameter $\\alpha$ using sparse count matrices and log probabilities. Use 20 Newsgroups (headers, footers and quotes removed, \`CountVectorizer(stop_words="english", min_df=2)\`).`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Check that your predictions equal \`MultinomialNB(alpha=1.0)\` on every test post and report the accuracy (expected about 0.651).`,
                  answer: `\`\`\`python
prior = np.log(np.bincount(y) / len(y))
cnt = np.vstack([X[y == k].sum(0) for k in range(K)]) + alpha
logw = np.log(cnt / cnt.sum(1, keepdims=True))
pred = (Xt @ logw.T + prior).argmax(1)
\`\`\`
All 7,532 predictions match scikit-learn, and the accuracy is 0.651.`,
                },
                {
                  prompt: `Plot test accuracy for $\\alpha$ from 0.001 to 10 on a log scale, choosing $\\alpha$ by cross-validation on the training set.`,
                  answer: `Test accuracy is about 0.637 at $\\alpha = 0.001$, rises to about 0.656 at $\\alpha = 0.3$, is 0.651 at 1, and falls to 0.618 at 3 and 0.548 at 10. Five-fold cross-validation on the training set peaks at $\\alpha = 0.03$ (CV accuracy 0.716, test 0.651), so the chosen $\\alpha$ is close to, but not exactly at, the best test value. The curve is flat over two orders of magnitude, so the exact choice matters little.`,
                },
              ],
            },
            {
              slug: 'nb-calibration',
              title: 'How overconfident is naive Bayes?',
              prompt: `For your 20 Newsgroups model ($\\alpha = 1$), study how well its probabilities are calibrated.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Plot a reliability diagram (10 bins of the top predicted probability against the observed accuracy in each bin).`,
                  answer: `In every bin accuracy is far below confidence: for example, posts predicted with 0.5 to 0.6 are right 35% of the time, 0.8 to 0.9 only 45%, and the top bin (0.9 to 1) 77%. The lowest bin holds about 240 posts that are empty after preprocessing, which get the prior and are right 4% of the time.`,
                },
                {
                  prompt: `Report the share of test posts with a top probability above 0.99.`,
                  answer: `About 63% of the test posts have a top probability above 0.99, but only about 82% of those are classified correctly.`,
                },
                {
                  prompt: `Explain the result with the independence assumption, and say when the miscalibration would matter.`,
                  answer: `Naive Bayes multiplies one likelihood ratio per word as if the words were independent evidence. Real words are correlated (a post about hockey uses team, game and nhl together), so the same evidence is counted many times and the posterior is pushed to 0 or 1. Ranking by the scores is still fine, which is why accuracy is reasonable. It matters whenever the probability itself is used: a threshold that sends uncertain documents to a human checker would send almost none, and expected-utility decisions or combining with other models would be wrong. Calibrate first (for example with \`CalibratedClassifierCV\`).`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why does naive Bayes need smoothing?',
              answerOutline: 'A word never seen with a class in training would get P(w|c) = 0 and veto that class for any document containing it.',
            },
            {
              question: 'What does the naive independence assumption do to the predicted probabilities?',
              answerOutline: 'Correlated words are counted as independent evidence, so the posterior is pushed towards 0 or 1: badly calibrated, although the argmax is often still right.',
            },
            {
              question: 'How do the multinomial and Bernoulli models differ?',
              answerOutline: 'Multinomial models word counts (repeats matter, absent words ignored); Bernoulli models presence or absence of every vocabulary word (repeats ignored, absences count).',
            },
          ],
          quiz: [
            {
              question: 'A word never occurs in the 40 training tokens of class $c$, and the vocabulary has 60 words. With add-one smoothing, what is $P(w \\mid c)$?',
              options: ['0', '0.01', '0.025', '0.0167'],
              answer: 1,
              explanation:
                '$(0 + 1)/(40 + 60) = 0.01$. Without smoothing it would be 0. 0.025 forgets to add $|V|$ to the denominator, and 0.0167 forgets the class token count.',
            },
            {
              question: 'Priors are $P(A) = 0.6$ and $P(B) = 0.4$. $P(w_1 \\mid A) = 0.1$, $P(w_2 \\mid A) = 0.05$, $P(w_1 \\mid B) = 0.02$, $P(w_2 \\mid B) = 0.2$. What is $P(A \\mid \\text{"}w_1\\ w_2\\text{"})$?',
              options: ['0.6', '0.5', '0.348', '0.652'],
              answer: 3,
              explanation:
                'A: $0.6 \\times 0.1 \\times 0.05 = 0.003$. B: $0.4 \\times 0.02 \\times 0.2 = 0.0016$. So $P(A \\mid d) = 0.003/0.0046 = 0.652$. 0.348 is $P(B \\mid d)$, and 0.6 is the prior, before the words are seen.',
            },
            {
              question: 'A spam filter based on naive Bayes says "99.9% spam" for many emails that turn out to be legitimate. What best explains the extreme probabilities?',
              options: [
                'The independence assumption counts correlated words as separate evidence, pushing posteriors towards 0 or 1',
                'Laplace smoothing was used',
                'The prior for spam is too low',
                'The vocabulary is too small',
              ],
              answer: 0,
              explanation:
                'Words like "free", "offer" and "click" occur together, but naive Bayes multiplies them as if each were independent proof, so the posterior becomes overconfident. Smoothing moderates probabilities rather than causing extremes, and a low spam prior would push the other way.',
            },
            {
              question: 'A document says "refund" five times. How do the multinomial and Bernoulli naive Bayes models treat this?',
              options: [
                'Both count it five times',
                'Both count it once',
                'The multinomial model multiplies in $P(\\text{refund} \\mid c)$ five times; the Bernoulli model only records that "refund" is present',
                'The Bernoulli model counts it five times and the multinomial model once',
              ],
              answer: 2,
              explanation:
                'The multinomial event model generates every token, so repeats contribute repeatedly. The Bernoulli model has one binary variable per vocabulary word, so it sees only presence, and it also uses the absence of the other words as evidence.',
            },
          ],
        },
        {
          slug: 'discriminative-classifiers',
          title: 'Discriminative classifiers: logistic regression, SVMs and k-NN',
          summary:
            'Discriminative classifiers learn the decision boundary directly from features. Regularised logistic regression and linear SVMs on TF-IDF features are the standard strong baselines for text; k-nearest neighbours needs no training.',
          estimatedMinutes: 140,
          objectives: [
            'Contrast generative and discriminative classifiers',
            'Compute a logistic regression probability from weights and features',
            'Explain the role of regularisation with many sparse features',
            'Classify with k-nearest neighbours using an inverted index',
            'Compare classifiers fairly on a standard split',
          ],
          concepts: [
            'Generative versus discriminative models',
            'Logistic regression for text',
            'L2 and L1 regularisation',
            'Linear support vector machine',
            'k-nearest neighbours with cosine similarity',
            'TF-IDF and n-gram features',
            'One-versus-rest for many classes',
            'Inspecting feature weights',
          ],
          explanation: `Naive Bayes is **generative**: it models how each class produces words and inverts the model with Bayes' rule. **Discriminative** classifiers model $P(c \\mid d)$ or the decision boundary directly, and can use overlapping, correlated features without double-counting them.

**Logistic regression** gives the probability of the positive class as

$$P(y = 1 \\mid x) = \\sigma(w \\cdot x + b) = \\frac{1}{1 + e^{-(w \\cdot x + b)}},$$

where $x$ is the document's feature vector (TF-IDF values, n-gram indicators). If $w \\cdot x + b = 1.2$, the probability is $\\sigma(1.2) = 0.769$. Training maximises the log-likelihood of the labels minus a **regularisation** penalty, $\\lambda\\lVert w \\rVert_2^2$ (or $\\lVert w \\rVert_1$, which drives most weights to exactly zero). With tens of thousands of features and a few thousand documents, an unregularised model can fit the training set perfectly, so the penalty is essential, and its strength (scikit-learn's \`C\` $= 1/\\lambda$) is tuned by cross-validation. Many classes are handled with a softmax over class scores or with one-versus-rest. The weights are readable: on IMDb reviews the most negative unigram weights belong to worst, bad, waste and awful, and the most positive to great, excellent, perfect and best.

A **linear SVM** finds the hyperplane with the largest margin between classes, minimising a hinge loss plus an L2 penalty. On text the two often perform within a point of each other. The SVM gives scores rather than probabilities.

**k-nearest neighbours** stores the training documents and labels a new one by a vote among its $k$ most similar training documents (cosine on TF-IDF), optionally weighted by similarity. It needs no training and adapts to many small classes, but prediction scans the training set. Treating the new document as a query to an **inverted index** of the training set makes it a retrieval problem: exactly the scoring of Modules 2 and 3.

**On 20 Newsgroups** (same split and preprocessing as the last lesson), test accuracies in this course's reference runs were: multinomial naive Bayes 0.651, k-NN with $k = 10$ 0.638, logistic regression on sublinear TF-IDF 0.692, and a linear SVM 0.698. The ordering is typical, and the gaps are smaller than people expect. Removing headers, footers and quotes matters: with them, accuracies rise by more than 15 points, because the models learn email signatures instead of content.

**Fair comparison** means the same split, the same features, hyperparameters tuned only on training data, and a note on what each model costs to train and to apply.

Read IIR Chapter 14 (vector space classification, including k-NN) and Chapter 15 (SVMs), then the scikit-learn tutorial on working with text data.`,
          resources: [
            IIR('Chapter 14, Vector space classification', 'Sections 14.1 to 14.4: Rocchio classification, k-NN with an inverted index, and linear classifiers.', true),
            IIR('Chapter 15, Support vector machines and machine learning on documents', 'Sections 15.1 and 15.3: the linear SVM and the practical issues of features and class imbalance in text.'),
            { title: 'Classification of text documents using sparse features (scikit-learn example)', url: 'https://scikit-learn.org/stable/auto_examples/text/plot_document_classification_20newsgroups.html', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'Benchmarks several linear classifiers and naive Bayes on 20 Newsgroups with headers removed, with timing and the most informative features.' },
          ],
          relatedLessons: ['machine-learning/linear-models/logistic-regression', 'machine-learning/trees-ensembles-and-kernels/svms-and-kernels', 'modeling-and-learning/trees-and-non-linear-models/k-nearest-neighbours'],
          exercises: [
            {
              slug: 'compare-classifiers',
              title: 'Four classifiers on 20 Newsgroups',
              prompt: `On 20 Newsgroups with headers, footers and quotes removed, train multinomial naive Bayes on counts and logistic regression, \`LinearSVC\` and \`KNeighborsClassifier(10, metric="cosine")\` on \`TfidfVectorizer(stop_words="english", min_df=2, sublinear_tf=True)\`. Tune \`C\` by 5-fold cross-validation on the training set.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report test accuracy, macro-F1, training time and prediction time in one table (expected accuracies about 0.65, 0.69, 0.70 and 0.64).`,
                  answer: `Times are from one laptop and will differ on yours; the order should not.

| model | best \`C\` | accuracy | macro-F1 | train time | predict time |
|---|---|---|---|---|---|
| naive Bayes ($\\alpha = 1$) | | 0.651 | 0.618 | 0.03 s | 0.01 s |
| logistic regression | 30 (of 1, 3, 10, 30) | 0.688 | 0.679 | 11 s | 0.01 s |
| \`LinearSVC\` | 0.3 (of 0.1, 0.3, 1, 3) | 0.701 | 0.688 | 0.5 s | 0.01 s |
| k-NN, $k = 10$, cosine | | 0.638 | 0.629 | 0 s | 1.3 s |

Training times are for one fit at the chosen \`C\`; the grid searches took about 2 minutes (logistic regression) and 13 s (SVM). k-NN has no training but compares each test post with every training post. Logistic regression chose the largest \`C\` in its grid, so try larger values too.`,
                },
                {
                  prompt: `Repeat without removing headers, footers and quotes and explain the jump.`,
                  answer: `With the full posts, accuracy jumps to about 0.805 (naive Bayes), 0.856 (logistic regression), 0.858 (SVM) and 0.717 (k-NN). The \`From:\`, \`Organization:\` and \`Subject:\` headers carry the posters' names, institutions and thread titles, which recur within a group, and signatures and quoted replies repeat text from the same thread. The classifiers learn who posts where rather than what the post is about, which would not transfer to new text. That is why the \`remove\` option exists.`,
                },
              ],
            },
            {
              slug: 'logistic-by-hand',
              title: 'Logistic regression by hand',
              prompt: `A spam model has bias $-2$ and weights 1.5 for "free", 0.8 for "offer", $-1.2$ for "meeting" on binary features.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the spam probability of an email containing "free" and "offer" (expected 0.574).`,
                  answer: `$z = -2 + 1.5 + 0.8 = 0.3$, and $\\sigma(0.3) = 1/(1 + e^{-0.3}) = 0.574$.`,
                },
                {
                  prompt: `Compute the spam probability of an email containing all three words.`,
                  answer: `$z = 0.3 - 1.2 = -0.9$, and $\\sigma(-0.9) = 0.289$.`,
                },
                {
                  prompt: `Compute one gradient step on the log-loss for the first email labelled not spam, with learning rate 0.5 and no regularisation, and show the new weights.`,
                  answer: `The gradient of the log-loss is $(p - y)x$ with $p = 0.574$, $y = 0$, and $x = (1, 1, 1, 0)$ for (bias, free, offer, meeting). Each active weight moves by $-0.5 \\times 0.574 = -0.287$: bias $-2.287$, free $1.213$, offer $0.513$, meeting unchanged at $-1.2$ (its feature was 0). The email's new spam probability is $\\sigma(-0.561) = 0.363$.`,
                },
              ],
            },
            {
              slug: 'knn-with-index',
              title: 'k-NN as retrieval',
              prompt: `Reuse your inverted index from MP 1 to classify 20 Newsgroups test posts: treat each test post as a query (truncated to its 50 highest TF-IDF terms), retrieve the 10 most similar training posts by cosine, and vote weighted by similarity.`,
              kind: 'coding',
              difficulty: 3,
              parts: [
                {
                  prompt: `Check that your accuracy is within one point of scikit-learn's k-NN.`,
                  answer: `Store each training term's postings as (post, weight) arrays (the columns of the CSC TF-IDF matrix), keep the test post's 50 heaviest terms, renormalise, accumulate scores over those postings, and vote among the top 10 with weights equal to the scores. Accuracy is about 0.647, against 0.638 for \`KNeighborsClassifier(10, metric="cosine")\`: within one point, and slightly better because of the weighted vote.`,
                },
                {
                  prompt: `Compare the prediction time per post with a brute-force sparse matrix product.`,
                  answer: `With NumPy postings arrays, the index takes about 0.7 ms per post and the brute-force product \`X @ q\` with the same truncated query about 1.1 ms, and both give identical predictions. The index wins because 50 terms touch only part of the 11,314 training posts. But one batched sparse product for all 7,532 test posts (\`Xt @ X.T\`) takes about 1 s in total, about 0.14 ms per post, so in Python, batching beats the index; at web scale, where the collection does not fit in one matrix, the index wins.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the key difference between a generative and a discriminative classifier?',
              answerOutline: 'A generative classifier models P(d|c) and P(c) and applies Bayes\' rule; a discriminative one models P(c|d) or the decision boundary directly.',
            },
            {
              question: 'Why is regularisation essential for logistic regression on text?',
              answerOutline: 'There are far more features than documents, so the model can separate the training set perfectly with huge weights; the penalty controls complexity and improves generalisation.',
            },
            {
              question: 'How does an inverted index speed up k-NN classification?',
              answerOutline: 'Scoring only training documents that share terms with the new document, as in retrieval, avoids computing similarity with every training document.',
            },
          ],
          quiz: [
            {
              question: 'A logistic regression model gives a document the score $w \\cdot x + b = 1.2$. What is the predicted probability of the positive class?',
              options: ['0.231', '1.2', '0.769', '0.5'],
              answer: 2,
              explanation:
                '$\\sigma(1.2) = 1/(1 + e^{-1.2}) = 1/(1 + 0.301) = 0.769$. 0.231 is the probability of the negative class. The score itself, 1.2, is a log-odds, not a probability.',
            },
            {
              question: 'Which statement correctly contrasts naive Bayes with logistic regression?',
              options: [
                'Naive Bayes needs labelled data and logistic regression does not',
                'Naive Bayes models how each class generates words; logistic regression models the class given the features directly and can weigh correlated features jointly',
                'Logistic regression assumes words are independent given the class',
                'They always make the same predictions',
              ],
              answer: 1,
              explanation:
                'Naive Bayes is generative and assumes conditional independence, so correlated words are double-counted. Logistic regression is discriminative, and fitting the weights jointly accounts for correlations. Both are supervised.',
            },
            {
              question: 'A team reports 86% accuracy on 20 Newsgroups and you get 69% with the same model. Which difference most likely explains it?',
              options: [
                'They kept the headers, footers and quoted replies, which let the model identify groups from email addresses and signatures',
                'They used a linear SVM instead of logistic regression',
                'They used a different random seed',
                'They used stop word removal',
              ],
              answer: 0,
              explanation:
                'Headers name the newsgroup\'s regular posters and quoted replies repeat the thread, so a model can score highly without understanding the content. Removing them is the honest setting. Seeds and the choice between the two linear models change accuracy by about a point, not by seventeen.',
            },
          ],
        },
        {
          slug: 'categorisation-evaluation',
          title: 'Evaluating categorisation',
          summary:
            'Accuracy hides what happens to small classes. Per-class precision, recall and F, a confusion matrix, and the choice between micro- and macro-averaging say what a classifier actually does.',
          estimatedMinutes: 120,
          objectives: [
            'Build and read a confusion matrix',
            'Compute per-class precision, recall and F1, including from the y(+), y(−), n(+), n(−) table, and per-decision accuracy',
            'Compute micro- and macro-averaged F1 and say when each fits',
            'Explain why micro-F1 equals accuracy for single-label problems',
            'Evaluate with cross-validation and report uncertainty',
          ],
          concepts: [
            'Confusion matrix',
            'Per-class precision, recall and F1',
            'Micro-averaging',
            'Macro-averaging',
            'Class imbalance',
            'Multi-label categorisation',
            'Cost-sensitive evaluation',
            'Confidence intervals for accuracy',
          ],
          explanation: `**Accuracy**, the fraction of documents classified correctly, is the first number everyone reports and often the least informative. With 95% of email legitimate, a classifier that never flags spam is 95% accurate.

A **confusion matrix** counts documents by true class (rows) and predicted class (columns). The diagonal holds the correct predictions and the off-diagonal cells show which classes are confused, often the most useful view of all. On 20 Newsgroups, most errors fall within families of related groups: guns against miscellaneous politics, the three religion groups, and the computer groups (Windows against PC hardware, graphics against the X Window System).

For each class, treat it as positive and the rest as negative: true positives TP, false positives FP and false negatives FN give **precision** $\\text{TP}/(\\text{TP} + \\text{FP})$, **recall** $\\text{TP}/(\\text{TP} + \\text{FN})$ and $F_1$.

**Zhai's notation.** The course writes the four cells as the system's decision, y (yes) or n (no), followed by the human truth, + or −: **y(+)** = TP, **y(−)** = FP, **n(+)** = FN and **n(−)** = TN. So precision is $y(+)/(y(+) + y(-))$ and recall is $y(+)/(y(+) + n(+))$. A category with y(+) = 2, y(−) = 1 and n(+) = 0 has $P = 2/3$ and $R = 1$; one with y(+) = 2, y(−) = 2 and n(+) = 1 has $P = 1/2$ and $R = 2/3$. When each of $n$ documents gets a yes or no for each of $k$ categories, the course's accuracy is per decision, $(y(+) + n(-))/(kn)$: 5 documents and 2 categories make 10 decisions, and 6 correct give 0.6. That is not the share of documents with every label right.

**Averaging over classes.**

- **Macro-averaging** computes $F_1$ for each class and takes the plain mean. Every class counts equally, however small.
- **Micro-averaging** pools TP, FP and FN over all classes and then computes precision, recall and $F_1$. Every document counts equally, so large classes dominate.

**Worked example.** Three classes have (TP, FP, FN) = (90, 10, 10), (5, 5, 15) and (5, 10, 0). Their $F_1$ values are 0.900, 0.333 and 0.500, so macro-$F_1 = 0.578$. Pooled, TP = 100, FP = 25 and FN = 25, so micro-precision and micro-recall are both 0.8, and micro-$F_1 = 0.800$. The big class looks fine, and the small classes are poor. Macro-$F_1$ shows it and micro-$F_1$ hides it.

When each document has exactly one label and one prediction, every error is one FP for the predicted class and one FN for the true class, so pooled FP equals pooled FN, and micro-$F_1$ equals accuracy. In **multi-label** categorisation (a news story can be both business and politics) they differ.

**Which to report?** Use macro-averaging when every class matters equally, for example rare but important categories such as product safety complaints. Use micro-averaging when every document matters equally. Report both, with the confusion matrix. If errors have different costs, as with a missed fraud report against a false alarm, evaluate with those costs or choose an operating point on a precision-recall curve.

**Uncertainty.** A test accuracy of 0.69 on 7,532 posts has a standard error of about $\\sqrt{0.69 \\times 0.31/7532} = 0.005$, so differences of a few tenths of a point between classifiers are noise. Compare classifiers on the same test documents with a paired test (McNemar's test), the same idea as the paired tests of Module 3.

Read IIR Section 13.6 and the scikit-learn guide on classification metrics, then the Coursera lecture on evaluating categorisation.`,
          resources: [
            IIR('Chapter 13, Text classification and naive Bayes', 'Section 13.6: evaluation of text classification, micro- and macro-averaging, with the Reuters-21578 example.', true),
            { title: 'Metrics and scoring: classification metrics (scikit-learn)', url: 'https://scikit-learn.org/stable/modules/model_evaluation.html#classification-metrics', type: 'documentation', cost: 'free', provider: 'scikit-learn', note: 'Confusion matrices, classification_report, and the average argument (micro, macro, weighted, samples).' },
            TMA('Week 5: "Text Categorization: Evaluation" parts 1 and 2.'),
          ],
          relatedLessons: ['machine-learning/classification-and-evaluation/classification-metrics-and-curves', 'modeling-and-learning/classification/metrics-and-thresholds'],
          exercises: [
            {
              slug: 'micro-macro-by-hand',
              title: 'Micro and macro by hand',
              prompt: `Three classes have (TP, FP, FN) = (90, 10, 10), (5, 5, 15) and (5, 10, 0).`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Recompute the worked example.`,
                  answer: `$F_1 = 2TP/(2TP + FP + FN)$: $180/200 = 0.900$, $10/30 = 0.333$, $10/20 = 0.500$; macro-$F_1 = 0.578$. Pooled TP = 100, FP = 25, FN = 25, so micro-precision = micro-recall = 0.8 and micro-$F_1 = 0.800$.`,
                },
                {
                  prompt: `Change the third class to (TP, FP, FN) = (0, 0, 5), a class the classifier never predicts, and recompute both averages.`,
                  answer: `The third class now has $F_1 = 0$, so macro-$F_1 = (0.900 + 0.333 + 0)/3 = 0.411$. Pooled TP = 95, FP = 15, FN = 30: micro-precision $= 95/110 = 0.864$, micro-recall $= 95/125 = 0.760$, micro-$F_1 = 190/235 = 0.809$. Micro barely moves (it even rises, because 10 false positives disappeared), while macro drops sharply.`,
                },
                {
                  prompt: `Explain why scikit-learn warns about an ill-defined precision in this case and what value it uses by default.`,
                  answer: `Precision is $TP/(TP + FP) = 0/0$ for a class with no predictions, which is undefined. scikit-learn raises an \`UndefinedMetricWarning\` and uses the \`zero_division\` value, which by default is 0 (with the warning), so the class's precision and $F_1$ count as 0. Set \`zero_division=0\` or \`1\` explicitly to choose the value and silence the warning.`,
                },
              ],
            },
            {
              slug: 'confusion-20ng',
              title: 'Read a confusion matrix',
              prompt: `For your best 20 Newsgroups classifier, plot the 20 by 20 confusion matrix normalised by row.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `List the five most confused pairs of classes and read three misclassified posts from the worst pair.`,
                  answer: `For the linear SVM (accuracy 0.701), summing the two directions of row-normalised confusion: talk.politics.guns and talk.politics.misc (28% of politics.misc goes to guns), soc.religion.christian and talk.religion.misc (29% of religion.misc goes to christian), alt.atheism and soc.religion.christian (19% of atheism goes to christian), alt.atheism and talk.religion.misc, and comp.os.ms-windows.misc and comp.sys.ibm.pc.hardware (9% each way). Misclassified posts from religion.misc are typically arguments about Christian doctrine that would fit either group, or short replies with no topical words left after quotes are removed.`,
                },
                {
                  prompt: `Report micro- and macro-$F_1$ and the three classes with the lowest $F_1$.`,
                  answer: `Micro-$F_1$ is 0.701 (equal to accuracy for single-label classification) and macro-$F_1$ 0.688. The lowest per-class $F_1$ values are talk.religion.misc (about 0.33), alt.atheism (0.50) and talk.politics.misc (0.52): the "misc" groups and the smallest groups, which overlap with a larger neighbour.`,
                },
                {
                  prompt: `Say whether the errors are the classifier's fault or the labels'.`,
                  answer: `Mostly the labels' and the data's. The confused groups overlap in topic (religion, atheism and Christianity; four computer-hardware and operating-system groups), many posts are short or off topic once quotes and signatures are removed, and a post's group is where it was posted, not what it is about. Reading misclassified posts usually shows several that a person could not place either. Some errors are the classifier's: a bag of words misses cues such as who is quoted or what is being argued against.`,
                },
              ],
            },
            {
              slug: 'mcnemar',
              title: 'Is one classifier really better?',
              prompt: `Compare logistic regression and the linear SVM on the 20 Newsgroups test set.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Count test posts that only the first gets right ($n_{10}$) and that only the second gets right ($n_{01}$).`,
                  answer: `With the tuned models above (accuracies 0.688 and 0.701): $n_{10} = 147$ posts only logistic regression gets right and $n_{01} = 242$ only the SVM gets right. The other 7,143 posts are right or wrong for both and say nothing about the difference.`,
                },
                {
                  prompt: `Compute McNemar's statistic $(|n_{01} - n_{10}| - 1)^2/(n_{01} + n_{10})$ and its p-value from the chi-squared distribution with 1 degree of freedom, and say whether the accuracy difference is significant.`,
                  answer: `$(|242 - 147| - 1)^2/(242 + 147) = 94^2/389 = 22.7$, and \`scipy.stats.chi2.sf(22.7, 1)\` $\\approx 1.9 \\times 10^{-6}$. The 1.3-point accuracy difference is significant on this test set. Your counts will differ if your \`C\` values differ, and the conclusion can change with them.`,
                },
                {
                  prompt: `Compare with a bootstrap confidence interval for the difference.`,
                  answer: `Resampling the 7,532 test posts 10,000 times and taking the difference in per-post correctness gives a mean of 0.0126 and a 95% interval of about $[0.007, 0.018]$, which excludes 0 and agrees with McNemar. Both tests only say the SVM is better on posts like these; they do not cover the variation from a different training sample.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is the difference between micro- and macro-averaged F1?',
              answerOutline: 'Macro averages per-class F1 (each class equal); micro pools TP, FP and FN across classes before computing F1 (each document equal, large classes dominate).',
            },
            {
              question: 'Why does micro-F1 equal accuracy in single-label classification?',
              answerOutline: 'Each error is one false positive for the predicted class and one false negative for the true class, so pooled precision equals pooled recall equals accuracy.',
            },
            {
              question: 'Why is accuracy misleading with imbalanced classes?',
              answerOutline: 'Predicting the majority class gets high accuracy while missing every minority example; per-class recall or macro-F1 reveals it.',
            },
          ],
          quiz: [
            {
              question: 'Three classes have (TP, FP, FN) = (90, 10, 10), (5, 5, 15) and (5, 10, 0). What is the macro-averaged $F_1$?',
              options: ['0.800', '0.900', '0.333', '0.578'],
              answer: 3,
              explanation:
                'The per-class $F_1$ values are 0.900, 0.333 and 0.500, and their mean is 0.578. 0.800 is the micro-averaged $F_1$ from pooled counts, which the large first class dominates.',
            },
            {
              question: 'A hospital classifies incident reports into 12 categories. Two rare categories (under 1% of reports) concern patient deaths. Which summary measure fits best?',
              options: [
                'Macro-averaged $F_1$, with per-class recall for the rare categories',
                'Accuracy',
                'Micro-averaged $F_1$',
                'Precision of the largest class',
              ],
              answer: 0,
              explanation:
                'The rare classes matter most, and macro-averaging gives them the same weight as the common ones. Accuracy and micro-$F_1$ are dominated by the large categories and could look excellent while every death report is missed.',
            },
            {
              question: 'In a single-label, 20-class problem, a classifier has accuracy 0.69. What is its micro-averaged $F_1$?',
              options: ['It cannot be known without the confusion matrix', '0.69', '0.345', '0.95'],
              answer: 1,
              explanation:
                'With one true and one predicted label per document, every error adds one false positive and one false negative, so pooled precision and pooled recall both equal accuracy, and micro-$F_1 = 0.69$. Macro-$F_1$ would need the per-class counts.',
            },
            {
              question: 'In the course\'s notation, a category has y(+) = 6, y(−) = 2, n(+) = 3 and n(−) = 89. What are its precision and recall?',
              options: [
                'P = 0.667, R = 0.75',
                'P = 0.75, R = 0.667',
                'P = 0.75, R = 0.063',
                'P = 0.95, R = 0.95',
              ],
              answer: 1,
              explanation:
                'y(+) is TP, y(−) is FP (the system said yes, the truth is no) and n(+) is FN. So $P = 6/(6 + 2) = 0.75$ and $R = 6/(6 + 3) = 0.667$. The first option swaps them. 0.063 divides by n(−), the true negatives, and 0.95 is the accuracy $(6 + 89)/100$.',
            },
            {
              question: 'A multi-label classifier makes a yes or no decision for each of 3 categories on 8 documents. 18 of the 24 decisions are correct, and 4 documents have all three decisions right. What is its accuracy in the course\'s per-decision sense?',
              options: ['0.75', '0.5', '2.25', '0.25'],
              answer: 0,
              explanation:
                'Accuracy counts correct decisions over all $kn = 3 \\times 8 = 24$ decisions: $18/24 = 0.75$. 0.5 is exact-match accuracy, the share of documents with every label right, which is a different and stricter measure. 2.25 divides by documents instead of decisions, and 0.25 is the error rate.',
            },
          ],
        },
      ],
    },
    {
      slug: 'opinion-mining-and-text-based-prediction',
      title: 'Opinion Mining and Text-Based Prediction',
      description:
        'Mining what people think: sentiment classification, ordinal ratings and aspect-level opinions in reviews. Then text joined with its context (time, place, author) and used to predict variables in the world, with the pitfalls that come with it.',
      lessons: [
        {
          slug: 'sentiment-classification',
          title: 'Sentiment classification',
          summary:
            'An opinion has a holder, a target and a sentiment. Lexicons give a quick unsupervised baseline; supervised classifiers on n-grams do much better within a domain; ordinal regression predicts star ratings.',
          estimatedMinutes: 140,
          objectives: [
            'Describe an opinion by holder, target, content, context and sentiment',
            'Build a lexicon-based sentiment scorer and explain its failure modes',
            'Train a supervised sentiment classifier and choose features (n-grams, negation)',
            'Compute rating probabilities with ordinal logistic regression',
            'Compare methods honestly on a standard benchmark',
          ],
          concepts: [
            'Opinion holder, target and content',
            'Sentiment polarity and intensity',
            'Lexicon-based scoring (VADER)',
            'Supervised sentiment classification',
            'Negation handling and bigrams',
            'Domain dependence of sentiment words',
            'Ordinal logistic regression',
            'IMDb Large Movie Review dataset',
          ],
          explanation: `An **opinion** is a subjective statement: a **holder** (who), a **target** (about what, perhaps one aspect of it), the **content**, the **context** (when, where), and the **sentiment** it expresses, positive, negative or neutral, with an intensity. Opinion mining recovers these from text. This lesson covers the most common sub-task, classifying the sentiment of a whole document.

**Lexicons.** A sentiment lexicon assigns words a polarity ("excellent" +3.2, "awful" −2.5). Score a text by summing its words, with rules for negation ("not good"), intensifiers ("very") and contrast ("but"). VADER is a well-built example tuned for social media. Lexicons need no training data and are transparent, but they miss domain-specific words. On the IMDb benchmark (25,000 training and 25,000 test reviews, balanced), VADER's compound score with a threshold at 0 classified 69.9% of the test reviews correctly in this course's tests.

**Supervised classifiers.** Treat sentiment as categorisation (Module 6) with labelled reviews. In the same tests on IMDb, naive Bayes on binary unigram features reached 82.9%, logistic regression on sublinear TF-IDF unigrams 88.9%, and adding bigrams raised it to 90.5%. Bigrams capture "not good", "no plot" and "well worth". An older trick for negation is to prefix every word after "not", up to the next punctuation mark, with NOT_. The learned weights are domain-specific: "waste" and "boring" are strongly negative for films, and "unpredictable" is good in a thriller and bad in a car review. A classifier trained on films transfers poorly to other domains.

**Ratings are ordered.** Star ratings 1 to 5 are not five unrelated classes. **Ordinal logistic regression** uses one score $x \\cdot \\beta$ and $k - 1$ thresholds:

$$P(r \\ge j \\mid x) = \\sigma(\\alpha_j + x \\cdot \\beta), \\qquad j = 2, \\dots, k,$$

with $\\alpha_2 > \\alpha_3 > \\dots$ so that the probabilities decrease, and $P(r = j) = P(r \\ge j) - P(r \\ge j + 1)$. All levels share $\\beta$, so a word that pushes a review up pushes it up at every level, and the data are used efficiently.

**Worked example.** With $x \\cdot \\beta = 1.0$ and $\\alpha = (2.0, 0.5, -1.0, -2.5)$ for $j = 2$ to 5, the cumulative probabilities are $\\sigma(3) = 0.953$, $\\sigma(1.5) = 0.818$, $\\sigma(0) = 0.5$ and $\\sigma(-1.5) = 0.182$. So $P(r = 1, \\dots, 5) = (0.047, 0.135, 0.318, 0.318, 0.182)$.

**Pitfalls.** Sarcasm ("great, another sequel"), comparisons ("better than the first one, which was awful"), and mixed opinions about different aspects (next lesson) defeat document-level models. A review's text and its stars sometimes disagree, too, so the labels have noise.

Read SLP Chapter 4 and the Coursera lectures on opinion mining, then Pang and Lee's survey for the breadth of the field.`,
          resources: [
            TMA('Week 5: "Opinion Mining and Sentiment Analysis: Motivation", "Sentiment Classification" and "Ordinal Logistic Regression".'),
            { title: 'Large Movie Review Dataset (IMDb)', url: 'https://huggingface.co/datasets/stanfordnlp/imdb', type: 'dataset', cost: 'free', provider: 'Maas et al., Stanford (2011), Hugging Face mirror', note: '50,000 labelled reviews split evenly into training and test sets, as parquet files. The original tarball is at ai.stanford.edu/~amaas/data/sentiment.', primary: true },
            { title: 'VADER sentiment analysis', url: 'https://github.com/cjhutto/vaderSentiment', type: 'tool', cost: 'free', provider: 'C. J. Hutto and Eric Gilbert', note: 'A rule-based lexicon scorer. Read the README for how it handles negation, intensifiers and "but".' },
          ],
          relatedLessons: ['machine-learning/linear-models/logistic-regression'],
          exercises: [
            {
              slug: 'imdb-baselines',
              title: 'Three sentiment classifiers on IMDb',
              prompt: `Load IMDb (the original tarball or \`stanfordnlp/imdb\` parquet files) and replace \`<br />\` tags with spaces. Report test accuracy for each classifier.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `VADER compound score $\\ge 0$ as positive (expected about 0.70).`,
                  answer: `\`SentimentIntensityAnalyzer().polarity_scores(text)["compound"] >= 0\` gives 0.699, with no training at all. It takes about a minute and a half for 25,000 reviews. A general-purpose lexicon misses film-review idioms and is fooled by long plot summaries full of emotional words.`,
                },
                {
                  prompt: `Multinomial naive Bayes on binary counts with \`min_df=2\` (about 0.83).`,
                  answer: `\`CountVectorizer(min_df=2, binary=True)\` and \`MultinomialNB()\` give 0.829 on the 25,000 test reviews.`,
                },
                {
                  prompt: `Logistic regression with \`C=4\` on \`TfidfVectorizer(min_df=2, sublinear_tf=True)\` with unigrams (about 0.889) and with unigrams and bigrams (about 0.905).`,
                  answer: `Unigrams (about 44,800 features): 0.888. Unigrams and bigrams (about 437,000 features): 0.905. Bigrams add phrases such as "not worth" and "waste of" that single words cannot express.`,
                },
                {
                  prompt: `Print the 10 most positive and negative unigram weights and the 10 most negative bigrams.`,
                  answer: `Positive: great, excellent, perfect, best, wonderful, today, amazing, loved, superb, favorite. Negative: worst, bad, waste, awful, boring, poor, poorly, disappointment, worse, terrible. Most negative bigrams: the worst, waste of, at all, not even, not worth, at best, the original, than this, to be, it just. "today" and "the original" are dataset quirks: reviewers praise films that still hold up today and complain that remakes fall short of the original.`,
                },
              ],
            },
            {
              slug: 'negation-marking',
              title: 'Does negation marking help?',
              prompt: `Write a preprocessor that prefixes NOT_ to every token after "not", "no", "never" or a word ending in "n't", until the next punctuation mark.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Train logistic regression on unigrams with and without it on IMDb and compare accuracy.`,
                  answer: `Tokenise into words (keeping apostrophes) and punctuation marks, keep a flag that turns on after a negation word and off at \`.,!?;:\`, and pass the tokens to \`TfidfVectorizer(tokenizer=str.split, lowercase=False)\`. With the same tokeniser for both runs, unigram accuracy rises from about 0.891 to 0.896, half a point. The strongest marked features make sense: NOT_recommend, NOT_worth, NOT_funny and NOT_waste on the negative side, NOT_disappointed on the positive side.`,
                },
                {
                  prompt: `Find 5 test reviews whose prediction flipped and explain each.`,
                  answer: `About 1,000 test predictions change: roughly 570 become right and 440 become wrong, so the half-point gain is a net of two large movements. When you read flipped reviews you should find both kinds: fixes where "not funny" or "don't waste your time" now counts as negative, and breakages where the scope runs too far ("I didn't expect much, but it is a wonderful film" if there is no comma) or where negation is rhetorical ("not only ... but also", "no wonder it won").`,
                },
                {
                  prompt: `Say whether bigrams make negation marking unnecessary.`,
                  answer: `Mostly, yes: unigram-plus-bigram logistic regression (0.905) beats negation-marked unigrams (0.896), because bigrams such as "not worth" and "not even" capture the commonest negations directly. They miss negation that reaches beyond the next word ("not a very good film"), which is where marking still adds a little; combining both usually gives only a small further gain.`,
                },
              ],
            },
            {
              slug: 'ordinal-by-hand',
              title: 'Ordinal logistic regression by hand',
              prompt: `With thresholds $\\alpha = (2.0, 0.5, -1.0, -2.5)$ for $j = 2$ to 5, $P(y \\ge j) = \\sigma(x \\cdot \\beta + \\alpha_j)$.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the five rating probabilities and the expected rating for $x \\cdot \\beta = -1$.`,
                  answer: `Cumulative: $\\sigma(1) = 0.731$, $\\sigma(-0.5) = 0.378$, $\\sigma(-2) = 0.119$, $\\sigma(-3.5) = 0.029$. Differences give $P(1..5) = (0.269, 0.354, 0.258, 0.090, 0.029)$, and the expected rating is $0.269 + 2(0.354) + 3(0.258) + 4(0.090) + 5(0.029) = 2.26$.`,
                },
                {
                  prompt: `Compute the five rating probabilities and the expected rating for $x \\cdot \\beta = 2.5$.`,
                  answer: `Cumulative: $\\sigma(4.5) = 0.989$, $\\sigma(3) = 0.953$, $\\sigma(1.5) = 0.818$, $\\sigma(0) = 0.5$. So $P(1..5) = (0.011, 0.036, 0.135, 0.318, 0.500)$, and the expected rating is $4.26$.`,
                },
                {
                  prompt: `Explain why fitting five separate one-against-rest classifiers could give probabilities that are not ordered, and how the shared $\\beta$ prevents it.`,
                  answer: `Separate models of $P(y \\ge j)$ each have their own weights, so for some review they can give, say, $P(y \\ge 4) > P(y \\ge 3)$, which would make $P(y = 3)$ negative; and one-against-rest models of $P(y = j)$ ignore that 4 is closer to 5 than to 1. With one $\\beta$ and thresholds $\\alpha_2 > \\alpha_3 > \\alpha_4 > \\alpha_5$, the cumulative probabilities $\\sigma(x \\cdot \\beta + \\alpha_j)$ decrease in $j$ for every $x$, so every rating probability is non-negative, and moving $x \\cdot \\beta$ shifts all of them in the same direction.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Name the parts of an opinion.',
              answerOutline: 'Holder, target (entity or aspect), content, context (time, place), and sentiment (polarity and intensity).',
            },
            {
              question: 'Why does a supervised classifier beat a general lexicon on movie reviews?',
              answerOutline: 'It learns domain-specific sentiment words and phrases ("waste", "worth watching") and their weights from labelled data; a general lexicon misses or mis-weights them.',
            },
            {
              question: 'What does the shared weight vector in ordinal logistic regression achieve?',
              answerOutline: 'All rating thresholds use the same feature weights, so the cumulative probabilities stay ordered and every training example informs every level.',
            },
          ],
          quiz: [
            {
              question: 'An ordinal model has thresholds $\\alpha = (2.0, 0.5, -1.0, -2.5)$ for ratings $\\ge 2, \\ge 3, \\ge 4, \\ge 5$ and a review with $x \\cdot \\beta = 0.5$. What is $P(r = 4)$?',
              options: ['0.378', '0.119', '0.259', '0.5'],
              answer: 2,
              explanation:
                '$P(r \\ge 4) = \\sigma(-1.0 + 0.5) = \\sigma(-0.5) = 0.378$ and $P(r \\ge 5) = \\sigma(-2.5 + 0.5) = \\sigma(-2) = 0.119$. The difference is $P(r = 4) = 0.259$. 0.378 is the cumulative probability of 4 or more, not exactly 4.',
            },
            {
              question: 'A lexicon scorer rates "not bad at all, honestly" as negative. Which change addresses this directly?',
              options: [
                'Remove stop words before scoring',
                'Use a larger lexicon of positive words',
                'Stem the words',
                'Handle negation, for example by flipping or marking the polarity of words after "not", or by using bigram features',
              ],
              answer: 3,
              explanation:
                '"bad" carries negative polarity, and the negation that reverses it is lost when words are scored one by one. Negation rules or bigrams such as "not bad" fix it. Stop word lists often contain "not", so removing them makes the error worse.',
            },
            {
              question: 'On IMDb, logistic regression on TF-IDF unigrams scored 0.889 while the VADER lexicon scored about 0.70. What best explains the gap?',
              options: [
                'The classifier learned film-review-specific sentiment words and weights from 25,000 labelled reviews',
                'VADER cannot handle long texts at all',
                'Logistic regression always beats lexicons on every domain',
                'The test set leaked into VADER',
              ],
              answer: 0,
              explanation:
                'Supervised training on in-domain labels picks up words like "waste", "boring" and "worth" with weights tuned to films. A general-purpose lexicon has no such knowledge. The advantage depends on having labelled data from the same domain, so it is not universal.',
            },
          ],
        },
        {
          slug: 'aspect-opinions-and-latent-rating-analysis',
          title: 'Aspect-level opinions and latent rating analysis',
          summary:
            'Reviews praise some aspects and criticise others. Aspect-based opinion mining segments reviews by aspect, and latent aspect rating analysis infers each aspect\'s rating and how much each reviewer cares about it from the overall rating.',
          estimatedMinutes: 130,
          objectives: [
            'Explain why document-level sentiment hides aspect-level opinions',
            'Segment review sentences into aspects with seed words and bootstrapping',
            'Write the latent rating regression model and compute an overall rating from aspect ratings and weights',
            'Interpret aspect weights as reviewer preferences',
            'Name applications such as aspect-based summaries and personalised ranking',
          ],
          concepts: [
            'Aspect (feature) of an entity',
            'Aspect segmentation with seed words',
            'Bootstrapping aspect keywords with chi-squared',
            'Aspect ratings',
            'Aspect weights (reviewer emphasis)',
            'Latent rating regression',
            'Latent aspect rating analysis (LARA)',
            'Aspect-based opinion summary',
          ],
          explanation: `"The location was perfect but the room was tiny and the staff were rude" earns three stars, and the three stars hide three opinions. **Aspect-based** opinion mining finds the **aspects** (location, rooms, service, value) and the opinion about each.

**Step 1: segment by aspect.** Start with a few seed words per aspect (location: walk, beach, downtown; rooms: bed, bathroom, room). Assign each sentence to the aspect whose words it contains most. Then **bootstrap**: for each aspect, find the words most associated with its sentences, using the chi-squared statistic of a word against the aspect label, add the top ones to the seeds, and repeat. After a few rounds, "shuttle" joins location and "towel" joins rooms.

**Step 2: latent rating regression.** Wang, Lu and Zhai's **latent aspect rating analysis** (LARA, 2010) models a review $d$ with $k$ aspect segments. Each aspect gets a rating from the words in its segment, $s_{d,i} = \\sum_w \\beta_{i,w} W_{d,i,w}$, where $\\beta_{i,w}$ is the sentiment of word $w$ when it is used about aspect $i$ ("small" is negative for rooms and positive for a phone). The reviewer weighs aspects with weights $\\alpha_{d,i}$ that sum to 1, and the observed overall rating is modelled as

$$r_d \\sim \\mathcal{N}\\Big(\\sum_{i=1}^{k} \\alpha_{d,i}\\, s_{d,i},\\ \\delta^2\\Big).$$

Only $r_d$ is observed. Both the aspect ratings and the weights are **latent**, and they are inferred jointly, with the weights given a shared prior across reviewers so the problem is not underdetermined.

**Worked example.** A reviewer weighs location, rooms and service at 0.5, 0.3 and 0.2, and the aspect ratings inferred from the text are 4, 2 and 5. The expected overall rating is $0.5 \\times 4 + 0.3 \\times 2 + 0.2 \\times 5 = 3.6$. A second reviewer who writes the same sentences but weighs rooms at 0.6 would be predicted to give a lower overall rating. Conversely, two reviewers who give the same overall rating may care about quite different things.

**What it enables.**

- **Aspect summaries**: "location 4.6, rooms 2.9" from thousands of reviews, with representative sentences for each.
- **Personalised ranking**: a traveller who values location more can rank hotels by their own weights.
- **Understanding preferences**: comparing weights across groups, for example business against family travellers.

**Pitfalls.** Seed words must be chosen with care, because errors in segmentation propagate into the ratings. Sentences often mention several aspects. Implicit aspects ("I could hear everything" means the walls are thin) have no keyword at all.

Read the LARA paper (Sections 3 and 4) and watch the Coursera lectures on latent aspect rating analysis.`,
          resources: [
            TMA('Week 6: "Opinion Mining and Sentiment Analysis: Latent Aspect Rating Analysis" parts 1 and 2.'),
            { title: 'Latent Aspect Rating Analysis on Review Text Data: A Rating Regression Approach', url: 'https://dl.acm.org/doi/10.1145/1835804.1835903', type: 'article', cost: 'freemium', provider: 'Hongning Wang, Yue Lu and ChengXiang Zhai (KDD 2010)', note: 'The LARA paper. Sections 3 and 4 give aspect segmentation and the latent rating regression model; often free through the authors\' pages.', primary: true },
            { title: 'Opinion Mining and Sentiment Analysis', url: 'https://www.cs.cornell.edu/home/llee/opinion-mining-sentiment-analysis-survey.html', type: 'textbook', cost: 'free', provider: 'Bo Pang and Lillian Lee (Foundations and Trends in IR, 2008)', note: 'A survey of the field. Chapter 5 covers aspects (features) and summarisation of opinions.' },
          ],
          exercises: [
            {
              slug: 'lara-by-hand',
              title: 'Overall ratings from aspects',
              prompt: `Reviewer A weighs (location, rooms, service, value) at (0.4, 0.3, 0.2, 0.1) and reviewer B at (0.1, 0.2, 0.2, 0.5). A hotel's aspect ratings are (5, 3, 4, 2).`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute each reviewer's expected overall rating.`,
                  answer: `A: $0.4(5) + 0.3(3) + 0.2(4) + 0.1(2) = 3.9$. B: $0.1(5) + 0.2(3) + 0.2(4) + 0.5(2) = 2.9$.`,
                },
                {
                  prompt: `Find aspect ratings for a second hotel, with every rating between 1 and 5, that A rates higher than the first hotel and B rates lower.`,
                  answer: `Raise what A cares about and lower what B cares about. For example (5, 4, 4, 1): A gives $2 + 1.2 + 0.8 + 0.1 = 4.1 > 3.9$, B gives $0.5 + 0.8 + 0.8 + 0.5 = 2.6 < 2.9$. Any answer works if both inequalities hold.`,
                },
                {
                  prompt: `Explain what this means for ranking hotels by average stars.`,
                  answer: `There is no single correct order: the two hotels swap places depending on whose weights you use. An average of overall stars mixes reviewers with different priorities, so it ranks hotels for an average reviewer who may not exist. Latent aspect ratings and weights let a site rank hotels for a particular user's weights instead.`,
                },
              ],
            },
            {
              slug: 'aspect-segmentation',
              title: 'Bootstrap aspect keywords',
              prompt: `Take a few thousand hotel or product reviews (for example the hotel reviews in the TripAdvisor data released by Hongning Wang, or any public review set you can download without logging in). Split them into sentences and start from 3 seed words for each of 4 aspects.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Run 3 rounds of bootstrapping: score every word by chi-squared against each aspect's sentences and add the top 5 per aspect. Print the keyword lists after each round.`,
                  answer: `In each round, label a sentence with the aspect whose keywords it contains most (skip sentences with none), build a sentence-by-word presence matrix, and score words with \`sklearn.feature_selection.chi2\` for each aspect against the rest. For hotel reviews with seeds such as (location: location, walk, area), (rooms: room, bed, bathroom), (service: staff, service, desk), (value: price, value, money), the lists should grow with clear members first (beach, downtown; shower, clean; friendly, helpful; worth, expensive) and drift by round 3, when generic words ("great", "stay") or words from a neighbouring aspect creep in. The course could not re-run this on a fixed dataset, so check your lists by eye.`,
                },
                {
                  prompt: `Label 50 random sentences by hand, and report the accuracy of the final segmentation.`,
                  answer: `Label each sentence with one of the four aspects or "none" before looking at the program's labels. Accuracy on sentences the program labels is usually much higher than coverage suggests: expect a clear majority right, with errors on sentences that mention two aspects ("great location but tiny room") and on sentences with no keyword. Report both accuracy and the share of sentences left unlabelled.`,
                },
              ],
            },
            {
              slug: 'aspect-sentiment-regression',
              title: 'Aspect-specific sentiment words',
              prompt: `Use your segmented sentences.`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Fit one ridge regression per aspect from the bag of words of a review's segment for that aspect to the review's overall rating.`,
                  answer: `Concatenate each review's sentences for an aspect into one text, vectorise per aspect with \`TfidfVectorizer(min_df=5)\`, and fit \`Ridge(alpha=1)\` to the overall rating (skip reviews with an empty segment). Check the fit on held-out reviews: it should beat predicting the mean rating for every aspect.`,
                },
                {
                  prompt: `Print the 10 most positive and negative words for each aspect, and find a word whose sign differs between two aspects.`,
                  answer: `Expect aspect-specific words: for rooms, positive spacious, clean, comfortable and negative dirty, smell, small; for service, positive friendly, helpful and negative rude, ignored. Classic sign flips are "small" or "quiet" (bad for a room's size, good for an area's noise level) and "cheap" (good for value, bad for rooms or furnishings). Which word you find depends on your data.`,
                },
                {
                  prompt: `Explain why this regression is a simplification of LARA, and what LARA adds.`,
                  answer: `Each regression predicts the **overall** rating from one aspect's text, so every aspect is asked to explain the whole rating and the reviewer's weighting is ignored. LARA models the overall rating as a reviewer-specific weighted sum of latent aspect ratings, each predicted from its own segment, and fits the aspect sentiment words and the weights together. It therefore gives an aspect rating per review and the weight each reviewer puts on each aspect, which separate regressions cannot.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What is latent in latent aspect rating analysis?',
              answerOutline: 'The per-aspect ratings and each reviewer\'s aspect weights; only the overall rating and the text are observed.',
            },
            {
              question: 'Why must word sentiment depend on the aspect?',
              answerOutline: 'The same word can be positive for one aspect and negative for another ("small" for a phone versus a hotel room; "cheap" for price versus quality).',
            },
            {
              question: 'Name two applications of aspect-level ratings.',
              answerOutline: 'Aspect summaries of many reviews; personalised ranking of entities by a user\'s own aspect weights; studying preferences of different user groups.',
            },
          ],
          quiz: [
            {
              question: 'A reviewer weighs (location, rooms, service) at (0.6, 0.3, 0.1), and the inferred aspect ratings are (5, 2, 3). What overall rating does the latent rating regression predict?',
              options: ['3.33', '3.9', '3.0', '4.2'],
              answer: 1,
              explanation:
                '$0.6 \\times 5 + 0.3 \\times 2 + 0.1 \\times 3 = 3.0 + 0.6 + 0.3 = 3.9$. 3.33 is the unweighted mean of the aspect ratings, which ignores what this reviewer cares about.',
            },
            {
              question: 'Two reviewers both give a hotel 4 stars. LARA infers aspect weights of (0.7, 0.2, 0.1) for one and (0.1, 0.2, 0.7) for the other over (location, rooms, service). What does this tell you?',
              options: [
                'Their reviews must contain the same sentences',
                'One of the inferences must be wrong, since the ratings are equal',
                'They reached the same overall rating while caring about different things, so their texts carry different information',
                'The hotel has equal aspect ratings',
              ],
              answer: 2,
              explanation:
                'The overall rating is a weighted combination, and different weights and aspect ratings can give the same total. The first reviewer\'s 4 is mostly about location and the second\'s mostly about service. This hidden difference is exactly what LARA is meant to reveal.',
            },
            {
              question: 'Why does aspect segmentation bootstrap its keyword lists instead of using only the seed words?',
              options: [
                'Seed words are always wrong',
                'Bootstrapping removes the need for any seed words',
                'It makes the overall ratings observable',
                'A few seeds cover only some of the sentences about an aspect; adding words strongly associated with the aspect\'s sentences extends coverage',
              ],
              answer: 3,
              explanation:
                'People describe the same aspect in many ways ("shuttle" and "metro" for location). Starting from reliable seeds and adding words that the chi-squared test associates with those sentences grows each list. Bootstrapping still depends on good seeds, because errors can snowball.',
            },
          ],
        },
        {
          slug: 'text-based-prediction-and-contextual-mining',
          title: 'Text-based prediction and contextual text mining',
          summary:
            'Text is data about the world written by human sensors. Joined with its context (time, location, author, network) it reveals how topics change, and as features it can predict real-world variables, provided you guard against leakage and spurious correlation.',
          estimatedMinutes: 140,
          objectives: [
            'Explain the view of text as data produced by human (subjective) sensors, in contrast with objective sensors',
            'Describe contextual text mining: topics conditioned on time, location or author',
            'Compare topic coverage across contexts with normalised shares',
            'Design a text-based prediction task with features available at prediction time',
            'Identify leakage and spurious correlation in text-based prediction',
          ],
          concepts: [
            'Text as data from human sensors',
            'Non-text context: time, location, author, network',
            'Contextual topic models (contextual PLSA)',
            'Topic evolution over time',
            'Text-based prediction',
            'Features available at prediction time',
            'Leakage',
            'Causal topic mining and its limits',
          ],
          explanation: `People observe the world and write about it, so a large collection of text is a record of what many **human sensors** noticed. Two things follow. Text should be analysed together with its **context**, the non-text data attached to it, such as time, location, author, social network and the product or event it concerns. And text can help predict variables that are hard to observe directly.

Zhai contrasts two kinds of sensor. An **objective sensor**, such as a thermometer or a GPS receiver, measures an observable quantity and reports data. A **subjective sensor** perceives the world and reports what it perceives, including opinions, in text. A person posting on social media is a subjective sensor: the report mixes facts about the world with the writer's views, which is why mining it must also mine the observer.

**Contextual text mining.** Partition the collection by context and compare: which topics rise over time, which are discussed in which region, how two communities talk about the same event. **Contextual PLSA** (Mei and Zhai, 2006) makes the topic coverage, and even the topics' word distributions, depend on the context. Simple versions go a long way: fit topics once, then compute each topic's share of text per month or per region.

Always compare **shares, not counts**. If a "battery recall" topic appears in 60 of 1,500 posts in February and 400 of 2,000 in March, its share rose from 4% to 20%, a factor of 5, while the raw count rose by a factor of 6.7, partly because March simply had more posts.

**Text-based prediction.** Use features from text (words, topics, sentiment, embeddings) alone or with other variables to predict an outcome: a company's stock volatility from the risk sections of its annual reports (Kogan and colleagues, 2009), product sales from reviews, the spread of a disease from search queries or posts, election outcomes from news. Text often helps most combined with non-text features, and the right design question is what the text adds to a strong non-text baseline.

**Causal topic mining.** Kim and colleagues (2013) iterated between topic modelling and correlation with a time series, such as prediction-market prices during an election, to find topics whose shares move with the series, refining the topics with each round. This finds candidates for explanation. It does not establish causes.

**Pitfalls, which are many.**

- **Leakage**: features must be available at the moment of prediction. Posts written after the event, or text that describes the outcome, make any model look brilliant.
- **Spurious correlation**: with thousands of word features and a short time series, something will correlate by chance. Use held-out periods, simple models and a pre-registered evaluation.
- **Non-stationarity**: the population writing the text changes. Google Flu Trends famously overestimated influenza after working well for several years, because search behaviour and the model's inputs drifted.
- **Representativeness**: people who post are not everyone.

Read the Coursera lectures on text-based prediction and contextual text mining, then Kogan and colleagues' paper as a model of a careful design.`,
          resources: [
            TMA('Week 6: "Text-Based Prediction", "Contextual Text Mining: Motivation", "Contextual Probabilistic Latent Semantic Analysis", "Mining Topics with Social Network Context" and "Mining Causal Topics with Time Series Supervision".'),
            { title: 'Predicting Risk from Financial Reports with Regression', url: 'https://aclanthology.org/N09-1031/', type: 'article', cost: 'free', provider: 'Kogan, Levin, Routledge, Sagi and Smith (NAACL 2009)', note: 'Predicts stock volatility from the text of 10-K reports, beating a strong historical baseline. Read it for the experimental design: time-ordered splits and a non-text baseline.', primary: true },
            TDMA('Chapters 19 and 20 (joint analysis of text and structured data, and text-based prediction).'),
          ],
          relatedLessons: ['modeling-and-learning/interpretability-and-communication/correlation-versus-cause', 'machine-learning/ml-engineering/pipelines-and-leakage'],
          exercises: [
            {
              slug: 'topic-shares-over-time',
              title: 'Topic shares over time',
              prompt: `Download a dated text collection without a login, such as the arXiv metadata for one category from the arXiv API, or the State of the Union addresses from Project Gutenberg. Fit LDA with 15 topics.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Plot each topic's share of tokens per year (or per address).`,
                  answer: `Each document's topic proportions times its length give expected tokens per topic; sum them by year and divide by that year's total. Plot 15 lines (or a stacked area chart). A correct plot has shares that sum to 1 in every year; check that before reading trends.`,
                },
                {
                  prompt: `Identify two rising and two falling topics, and check each against the raw text.`,
                  answer: `Pick topics by the slope of a line fitted to their shares, then read a few of the highest-proportion documents from early and late years to confirm the topic means the same thing in both. For State of the Union addresses expect, for example, a rising topic of economy and jobs language and a falling topic of territorial expansion or treaties; for an arXiv category, newly fashionable methods rising and older ones falling.`,
                },
                {
                  prompt: `Note at least one apparent trend that is caused by a change in the collection itself rather than in the world.`,
                  answer: `Look for changes in what got into the collection or how it was written. For example: State of the Union addresses were written messages for most of the 19th century and spoken speeches from 1913, which changes style words; the arXiv grew and changed its category rules, so a topic's share can move because new kinds of papers were cross-listed; OCR errors or boilerplate in some years make their own topic. A good answer names the change and shows it in the raw text.`,
                },
              ],
            },
            {
              slug: 'prediction-with-baseline',
              title: 'Does text add to a baseline?',
              prompt: `Using the Amazon or Yelp review data of your choice (or the IMDb reviews with their 1 to 10 ratings recovered from the file names), predict the numeric rating with ridge regression from three feature sets. Split by time or by reviewer so that no information from the test period leaks. If your data has no time stamps, split by reviewer so that a reviewer's own text cannot reveal their test ratings.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `(a) The reviewer's average rating in earlier reviews only.`,
                  answer: `Compute each review's feature from the same reviewer's reviews **before** it in time (fall back to the global mean when there are none). With a reviewer split there is no earlier history in the test set, so this baseline reduces to the global mean there; say so. On IMDb, where each film has at most 30 reviews and reviewers are anonymous, use the film's mean rating from the training split instead.`,
                },
                {
                  prompt: `(b) TF-IDF text features only.`,
                  answer: `\`TfidfVectorizer(min_df=5, ngram_range=(1, 2), sublinear_tf=True)\` plus \`Ridge\`, with \`alpha\` chosen on a validation split. On IMDb's 1 to 10 ratings this typically gives an RMSE well below the standard deviation of the ratings, because the words carry most of the sentiment.`,
                },
                {
                  prompt: `(c) Both, and report RMSE for each and explain what the text adds.`,
                  answer: `Stack the baseline column with the text features (scale the baseline so that ridge does not shrink it away). Expect (c) ≤ (b) < (a) when reviewers have little history, and a smaller gap between (a) and (c) when they have a lot. The text adds what the reviewer thought of **this** item, while the baseline only says how generous the reviewer is in general. If (c) is much better than (b) with a random split, check for leakage.`,
                },
              ],
            },
            {
              slug: 'spurious-correlation',
              title: 'Manufacture a spurious correlation',
              prompt: `Generate a random walk of 40 monthly values with \`default_rng(0)\`. Assign the 20 Newsgroups posts at random to 40 "months".`,
              kind: 'simulation',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute each of the 5,000 most frequent words' monthly share and its correlation with the random walk. Report the largest absolute correlation and how many words exceed 0.5.`,
                  answer: `Using the same generator for the walk and then the month assignment, the largest absolute correlation is about 0.60, 3 words exceed 0.5 and about 50 exceed 0.4. Your exact values depend on the order of the random draws, but you should find several words above 0.5 although every one of them is noise: with 5,000 tries, some will look strong by chance.`,
                },
                {
                  prompt: `Explain how a held-out period and a correction for multiple comparisons would protect a real study.`,
                  answer: `Held out: choose the words on months 1 to 30 and test them on months 31 to 40. Here the 10 best words on the first 30 months (correlations about 0.53 to 0.59 in size) have held-out correlations scattered from about $-0.45$ to $0.61$, with no consistent sign, which exposes them. Correction: with 5,000 tests about 250 are significant at $p < 0.05$ by chance (238 here). The smallest p-value, about $3.6 \\times 10^{-5}$, does not pass the Bonferroni threshold $0.05/5000 = 10^{-5}$, so no word survives. Note also that a random walk is autocorrelated, which makes ordinary p-values too small.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What does it mean to treat people as sensors?',
              answerOutline: 'People observe the world and report in text, so text is noisy, subjective measurement of real-world variables that can be mined and used for prediction.',
            },
            {
              question: 'Why compare topic shares rather than counts across contexts?',
              answerOutline: 'The amount of text varies by context (more posts in one month or region), so raw counts confound topic interest with volume.',
            },
            {
              question: 'Give two ways a text-based prediction study can mislead.',
              answerOutline: 'Leakage from text written after the outcome; spurious correlation from many features and a short series; drift in who writes and how; unrepresentative writers.',
            },
          ],
          quiz: [
            {
              question: 'A topic appears in 60 of 1,500 posts in February and 400 of 2,000 posts in March. By what factor did its share of posts rise?',
              options: ['6.67', '5', '0.16', '1.33'],
              answer: 1,
              explanation:
                'The shares are $60/1{,}500 = 0.04$ and $400/2{,}000 = 0.20$, a factor of 5. 6.67 compares raw counts, which mixes in the growth in posting volume. 0.16 is the difference in shares, not the factor, and 1.33 is the growth in total posts.',
            },
            {
              question: 'A model predicts a film\'s opening-weekend revenue from tweets with 95% accuracy. On inspection, half the tweets were posted during the opening weekend. What is the main problem?',
              options: [
                'Leakage: the features include information that is not available when the prediction must be made',
                'Twitter users are not representative of all filmgoers',
                'The model should use topics instead of words',
                'Accuracy is the wrong measure for revenue',
              ],
              answer: 0,
              explanation:
                'Tweets written during the weekend already reflect how the film is doing, so they partly describe the outcome. A fair test uses only text available before the forecast date. Representativeness is a real concern too, but it is not what inflates this number.',
            },
            {
              question: 'What distinguishes contextual text mining from text-based prediction?',
              options: [
                'Contextual mining uses supervised learning and prediction does not',
                'They are the same task',
                'Prediction requires topic models and contextual mining does not',
                'Contextual mining describes how text content varies with its context; text-based prediction uses text as features to estimate an outcome variable',
              ],
              answer: 3,
              explanation:
                'Contextual mining asks how topics or opinions differ by time, place or author, which is descriptive. Text-based prediction targets a variable such as sales or volatility and is judged by its accuracy on held-out cases. Either can use topic models or supervised learning.',
            },
            {
              question: 'A city wants to know whether a new bus line is working. Which data source is a subjective sensor?',
              options: [
                'Ticket-gate counts at each stop',
                'GPS positions of the buses',
                'Riders\' posts praising or complaining about the line',
                'Logs of how late each bus ran',
              ],
              answer: 2,
              explanation:
                'Riders perceive the service and report their perceptions and opinions in text, which makes them subjective sensors. Gate counts, GPS fixes and lateness logs measure observable quantities directly, so they are objective sensors. The two complement each other: the posts say why riders are unhappy, the logs say how late the buses were.',
            },
          ],
        },
      ],
    },
    {
      slug: 'neural-retrieval-beyond-the-classic-syllabus',
      title: 'Beyond the Classic Syllabus: Embeddings, Dense Retrieval and RAG',
      description:
        'A short look past the classic CS 410 syllabus at how learned representations change text systems: word embeddings, dense and neural retrieval, and retrieval-augmented generation. What changes, what does not, and how the evaluation methods of this course still decide what works.',
      lessons: [
        {
          slug: 'word-embeddings',
          title: 'Word embeddings',
          summary:
            'Word2vec and GloVe learn dense vectors in which words with similar contexts are close: a learned version of paradigmatic relations. Skip-gram with negative sampling implicitly factorises a matrix of shifted pointwise mutual information.',
          estimatedMinutes: 130,
          objectives: [
            'Explain how dense word vectors differ from sparse context vectors',
            'Write the skip-gram negative sampling objective and compute it for one example',
            'Relate skip-gram to pointwise mutual information and to paradigmatic relations',
            'Use pretrained embeddings for similarity and analogy, and recognise their limits',
            'Explain the polysemy and bias problems of static embeddings',
          ],
          concepts: [
            'Dense word vector (embedding)',
            'Distributional hypothesis',
            'Skip-gram with negative sampling (SGNS)',
            'Negative samples',
            'Implicit PMI factorisation',
            'Cosine similarity and analogies',
            'Polysemy in static embeddings',
            'Bias in embeddings',
          ],
          explanation: `This module goes beyond the classic CS 410 syllabus. The ideas are recent, and the course treats them as extensions of what you already know.

In Module 5, a word was represented by a sparse context vector with tens of thousands of dimensions. **Word embeddings** compress the same information into dense vectors of 100 to 300 numbers, learned so that words with similar contexts get similar vectors. "Cat" and "dog" end up close, which is a paradigmatic relation, learned rather than counted.

**Skip-gram with negative sampling** (word2vec, Mikolov and colleagues, 2013) slides a window over the text. For each word $w$ and each context word $c$ inside the window, it raises $\\sigma(v_w \\cdot u_c)$, and for $k$ random **negative** words $n$ drawn from a smoothed unigram distribution it lowers $\\sigma(v_w \\cdot u_n)$. The loss for one pair is

$$-\\log \\sigma(v_w \\cdot u_c) - \\sum_{i=1}^{k} \\log \\sigma(-v_w \\cdot u_{n_i}).$$

**Worked example.** With $v_w \\cdot u_c = 2$ for the true context and dot products 0.5 and 1 for two negatives, the loss is $-\\log\\sigma(2) - \\log\\sigma(-0.5) - \\log\\sigma(-1) = 0.127 + 0.974 + 1.313 = 2.414$. Most of it comes from the negatives, which the vector does not yet push away. Training is stochastic gradient descent over billions of such pairs.

**What it learns.** Levy and Goldberg (2014) showed that skip-gram with $k$ negatives implicitly factorises the matrix whose entries are $\\text{PMI}(w, c) - \\log k$: the pointwise mutual information of Module 5, shifted. **GloVe** factorises log co-occurrence counts directly. So embeddings are a compact, smoothed form of the co-occurrence statistics you computed by hand, and their quality depends on the same things: corpus size, domain and window. Small windows favour paradigmatic neighbours, and large windows topical ones.

**Using them.** Similarity is the cosine of two vectors. Analogies use vector offsets, so the nearest word to $v_\\text{king} - v_\\text{man} + v_\\text{woman}$, excluding the three input words, is usually "queen". In retrieval, embeddings can expand queries with paradigmatic neighbours, and averaged embeddings give crude document vectors.

**Limits.**

- **One vector per word**: "bank" has one vector that averages the river and the money senses. Contextual models such as BERT, the basis of the next lesson, give each occurrence its own vector.
- **Bias**: embeddings absorb the associations of their training text, including gender and ethnic stereotypes (for example "programmer" sitting closer to "man" than to "woman"), which then flow into any system that uses them.
- **Out-of-vocabulary words** have no vector, unless subword models such as fastText are used.

Read SLP Chapter 6, Sections 6.8 to 6.12, then the word2vec paper.`,
          resources: [
            SLP('Chapter 6 (vector semantics and embeddings), Sections 6.8 to 6.12: word2vec, skip-gram with negative sampling, visualisation, analogies and bias.'),
            { title: 'Efficient Estimation of Word Representations in Vector Space', url: 'https://arxiv.org/abs/1301.3781', type: 'article', cost: 'free', provider: 'Mikolov, Chen, Corrado and Dean (2013)', note: 'The word2vec paper: CBOW and skip-gram, and the analogy evaluation.', primary: true },
            { title: 'gensim Word2Vec', url: 'https://radimrehurek.com/gensim/models/word2vec.html', type: 'documentation', cost: 'free', provider: 'gensim', note: 'Training skip-gram on your own corpus and loading pretrained vectors, with the parameters window, negative and min_count.' },
          ],
          relatedLessons: ['deep-learning/sequence-models-and-transformers/tokens-embeddings-and-language-modelling', 'modeling-and-learning/deep-learning/transfer-learning-and-embeddings'],
          exercises: [
            {
              slug: 'sgns-by-hand',
              title: 'Skip-gram loss and gradient by hand',
              prompt: `For $v_w = (1, 0.5)$, a true context vector $u_c = (1.5, 1)$ and negatives $u_1 = (0.2, 0.6)$ and $u_2 = (0.4, 0)$, use the loss $L = -\\log\\sigma(v_w \\cdot u_c) - \\sum_k \\log\\sigma(-v_w \\cdot u_k)$.`,
              kind: 'problem',
              difficulty: 2,
              parts: [
                {
                  prompt: `Compute the three dot products and the loss (expected about 2.014).`,
                  answer: `$v_w \\cdot u_c = 1.5 + 0.5 = 2$, $v_w \\cdot u_1 = 0.2 + 0.3 = 0.5$, $v_w \\cdot u_2 = 0.4$. $L = -\\log\\sigma(2) - \\log\\sigma(-0.5) - \\log\\sigma(-0.4) = 0.127 + 0.974 + 0.913 = 2.014$.`,
                },
                {
                  prompt: `Compute the gradient of the loss with respect to $v_w$.`,
                  answer: `$\\nabla_{v_w} L = -(1 - \\sigma(2))\\,u_c + \\sigma(0.5)\\,u_1 + \\sigma(0.4)\\,u_2 = -0.119(1.5, 1) + 0.622(0.2, 0.6) + 0.599(0.4, 0) = (0.185, 0.254)$.`,
                },
                {
                  prompt: `Take one gradient step with learning rate 0.1 and recompute the loss to check it fell.`,
                  answer: `$v_w \\leftarrow (1, 0.5) - 0.1(0.185, 0.254) = (0.981, 0.475)$. The new loss is about 2.004, a little lower: the step moved $v_w$ away from both negatives more than it moved it away from the true context.`,
                },
              ],
            },
            {
              slug: 'train-word2vec',
              title: 'Train embeddings on 20 Newsgroups',
              prompt: `Train gensim \`Word2Vec(sg=1, vector_size=100, window=5, negative=10, min_count=5, epochs=10, seed=0, workers=1)\` on the 20 Newsgroups posts (headers, footers and quotes removed, lower-cased, tokenised).`,
              kind: 'coding',
              difficulty: 2,
              parts: [
                {
                  prompt: `Print the 8 nearest neighbours of "nasa", "hockey", "god" and "windows".`,
                  answer: `On all 18,846 posts (about 3.8 million tokens with a \`[a-z0-9]+\` tokeniser) one run gave the lists below; with \`workers=1\` and \`seed=0\` they are repeatable on one machine but differ across gensim versions.

- nasa: jpl, gsfc, gov, baalke, jsc, jenks, larc, spacelink (NASA centres and frequent NASA posters)
- hockey: ncaa, basketball, nhl, soccer, playoff, regulars, championship, televise
- god: whosoever, christ, yahweh, redemption, jesus, spirit, forgiveness, savior
- windows: workgroups, dos, apps, microsoft, desqview, dpmi, win32, win31

Training takes a few minutes per model on one core.`,
                },
                {
                  prompt: `Compare with your context vectors from Module 5.`,
                  answer: `The embeddings give cleaner lists than the sparse context vectors: no function words such as "they" or "that" among the neighbours of nouns, because the model is trained to predict contexts and frequent words are subsampled. Both find the same kinds of relation (jpl and gov for nasa, dos for windows, jesus for god), but the embeddings also surface rarer, more specific words (desqview, yahweh, gsfc), which is expected: skip-gram with negative sampling is closely related to factorising a matrix of word-context PMI, a weighted version of the same counts.`,
                },
                {
                  prompt: `Train again with \`window=2\` and \`window=15\` and describe how the neighbours shift between substitutes and topical associates.`,
                  answer: `With \`window=2\`: hockey gives basketball, baseball, soccer, football, championship, champions, regulars, tournament (other sports, substitutes); god gives jehovah, spirit, jesus, elohim, allah, satan, christ, servant (other divine names); nasa gives jpl, msfc, larc, jsc, gsfc (other space centres). With \`window=15\`: hockey gives nhl, televise, ncaa, playoff, basketball, tournament, hobey, playoffs (words from hockey discussions); god gives faith, christ, spirits, jesus, triune, incarnated, mocked, redeem (theology); nasa gives one poster's name, user ID and signature words (jenks, kjenks, 4368, gothamcity). Narrow windows find words that can take the same place in a sentence; wide windows find words from the same conversations, as with the count-based context vectors.`,
                },
              ],
            },
            {
              slug: 'embedding-expansion',
              title: 'Query expansion with embeddings',
              prompt: `Train embeddings on the Cranfield abstracts (they are small, so use \`window=5\`, \`min_count=2\`, 50 epochs).`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `For each query, add the 3 nearest neighbours of each query term with weight 0.3, run BM25, and compare MAP with plain BM25 and with your model-based feedback from Module 4.`,
                  answer: `Train on the analysed (stemmed, stop-word-free) abstracts so neighbours are index terms, give original query terms weight 1 and each neighbour 0.3, and score $\\sum_w \\text{weight}(w)\\cdot\\text{BM25}(w, d)$. MAP is essentially unchanged: about 0.3051 with expansion against 0.3052 for plain BM25, while model-based feedback from Module 4 reached 0.322. Some neighbours are good (boundari: layer, laminar, shockwav), others are noise from a small corpus (flutter: panel, unstress, midplan; hyperson: similitud, blunt, 11in).`,
                },
                {
                  prompt: `Report how many queries were helped and hurt.`,
                  answer: `About 101 queries helped and 108 hurt (the rest unchanged): the average hides a lot of churn, and expansion is as likely to hurt a query as to help it. Model-based feedback helped about 150 and hurt about 71.`,
                },
                {
                  prompt: `Explain why expansion without feedback documents is riskier.`,
                  answer: `Feedback expansion picks words that co-occur with the query in documents that actually answer it, so it adapts to this query's sense. Embedding neighbours are fixed per word, whatever the query: they add each term's general associates, including words for the opposite case ("subsonic" for "supersonic") or for another sense, and for a long query they add dozens of terms at once. Nothing checks that the added words describe documents relevant to this query.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'How do word embeddings relate to the context vectors of Module 5?',
              answerOutline: 'Both represent words by their contexts; embeddings are dense, low-dimensional, learned compressions of co-occurrence statistics (implicitly a shifted PMI matrix for SGNS).',
            },
            {
              question: 'What role do negative samples play in skip-gram training?',
              answerOutline: 'They give contrast: the model raises the score of true context pairs and lowers the score of random pairs, avoiding the trivial solution and a full softmax over the vocabulary.',
            },
            {
              question: 'Name two limits of static word embeddings.',
              answerOutline: 'One vector per word mixes senses; they absorb social biases from the training text; no vector for unseen words without subword models.',
            },
          ],
          quiz: [
            {
              question: 'For one skip-gram example, the true context has $v_w \\cdot u_c = 1.5$ and two negatives have dot products 0.5 and $-0.2$. What is the negative-sampling loss?',
              options: ['1.774', '1.474', '0.201', '0.818'],
              answer: 0,
              explanation:
                'Loss $= -\\log\\sigma(1.5) - \\log\\sigma(-0.5) - \\log\\sigma(0.2) = 0.201 + 0.974 + 0.598 = 1.774$. 1.474 forgets to negate the negative samples\' dot products. 0.201 counts only the true context.',
            },
            {
              question: 'Why do static embeddings handle "bank" in "river bank" and "bank loan" poorly?',
              options: [
                'The word is too rare to get a vector',
                'Cosine similarity cannot compare nouns',
                'Each word type has a single vector, which blends its senses',
                'The window size is too small',
              ],
              answer: 2,
              explanation:
                'word2vec and GloVe learn one vector per word type, so the two senses are averaged into one point that is not a good representation of either. Contextual models compute a different vector for each occurrence. Frequency is not the issue, since "bank" is common.',
            },
            {
              question: 'Levy and Goldberg showed that skip-gram with negative sampling is closely related to which quantity from this course?',
              options: [
                'Inverse document frequency',
                'Pointwise mutual information between words and contexts, shifted by $\\log k$',
                'BM25 term weights',
                'PageRank',
              ],
              answer: 1,
              explanation:
                'At its optimum, SGNS makes $v_w \\cdot u_c \\approx \\text{PMI}(w, c) - \\log k$, so it implicitly factorises a shifted PMI matrix, the co-occurrence statistic of Module 5. IDF and BM25 weight terms for retrieval, which is a different job.',
            },
          ],
        },
        {
          slug: 'dense-retrieval-and-neural-ranking',
          title: 'Dense retrieval and neural ranking',
          summary:
            'Transformer encoders map queries and passages to vectors (bi-encoders) or score pairs jointly (cross-encoders). Dense retrieval finds semantic matches that BM25 misses, but on unfamiliar domains BM25 remains hard to beat, and hybrids often win.',
          estimatedMinutes: 150,
          objectives: [
            'Contrast bi-encoders, cross-encoders and late-interaction models',
            'Explain how dense retrievers are trained with contrastive losses and hard negatives',
            'Explain approximate nearest neighbour search and its recall trade-off',
            'Read zero-shot results on BEIR and explain why BM25 is robust',
            'Combine rankings with reciprocal rank fusion',
          ],
          concepts: [
            'Bi-encoder (dense retriever)',
            'Cross-encoder reranker',
            'Late interaction (ColBERT)',
            'Contrastive training with in-batch and hard negatives',
            'Approximate nearest neighbour search (HNSW, IVF)',
            'Zero-shot transfer and the BEIR benchmark',
            'Learned sparse retrieval',
            'Reciprocal rank fusion',
          ],
          explanation: `This lesson is also beyond the classic syllabus. Its claims are recent and still moving, so read the numbers as a snapshot.

BM25 matches words exactly. A query about "heart attack" misses a passage that only says "myocardial infarction". Neural models match meaning.

**Bi-encoders** (dense retrievers such as DPR) encode the query and each passage separately with a transformer into vectors $q$ and $p$, and score $q \\cdot p$. Passage vectors are computed once, offline, and search becomes **nearest neighbour search** in vector space. Exact search over millions of vectors is too slow, so **approximate** indexes are used: HNSW graphs, or inverted files with product quantisation in FAISS. They trade a little recall for speed of orders of magnitude, a trade-off you should measure.

**Cross-encoders** feed the query and the passage together through one transformer and output a relevance score. Attention between query and passage tokens makes them the most accurate, but nothing can be precomputed, so they are used to **rerank** the top 100 or so candidates from a first-stage retriever. **ColBERT** keeps one vector per token and scores with a sum of maximum similarities, a middle ground between the two.

**Training.** Dense retrievers learn from (query, relevant passage) pairs, typically from MS MARCO, with a **contrastive** loss: raise the score of the positive passage relative to the other passages in the batch (in-batch negatives) and to **hard negatives**, passages that BM25 ranks high but that are not relevant. It is the same pairwise idea as RankNet in Module 4.

**Does it generalise?** The BEIR benchmark (Thakur and colleagues, 2021) evaluated models trained on MS MARCO on 18 other collections without further training. On TREC-COVID, the collection of this course's final project, nDCG@10 was 0.656 for BM25, 0.332 for DPR, 0.654 for ANCE, 0.677 for ColBERT, and 0.757 for BM25 followed by a cross-encoder reranker. Across BEIR, many dense retrievers fell below BM25 outside their training domain, while BM25 with a reranker was consistently strong. Newer embedding models have closed much of the gap, but the lesson stands: always compare with tuned BM25 on your own data, using the evaluation methods of Module 3.

**Hybrids.** Lexical and dense retrievers make different errors, so combining them often helps. **Reciprocal rank fusion** scores each document by $\\sum_r 1/(k + \\text{rank}_r(d))$ with $k = 60$. A document ranked 1st by BM25 and 5th by the dense model gets $1/61 + 1/65 = 0.03178$, and one ranked 3rd and 2nd gets $1/63 + 1/62 = 0.03200$, so being good in both beats being best in one. **Learned sparse** models such as SPLADE keep an inverted index but learn term weights and expansions, another bridge between the two worlds.

Read the BEIR paper (Sections 1, 4 and 5), then try a pretrained model from Sentence-Transformers on Cranfield.`,
          resources: [
            { title: 'BEIR: A Heterogeneous Benchmark for Zero-shot Evaluation of Information Retrieval Models', url: 'https://arxiv.org/abs/2104.08663', type: 'article', cost: 'free', provider: 'Thakur, Reimers, Rücklé, Srivastava and Gurevych (NeurIPS Datasets and Benchmarks, 2021)', note: 'Read Sections 1, 4 and 5, and Table 2 for the per-collection results quoted in this lesson.', primary: true },
            { title: 'Pretrained Transformers for Text Ranking: BERT and Beyond', url: 'https://arxiv.org/abs/2010.06467', type: 'textbook', cost: 'free', provider: 'Jimmy Lin, Rodrigo Nogueira and Andrew Yates', note: 'A free book-length survey. Chapter 3 covers cross-encoder reranking and Chapter 5 dense retrieval.' },
            { title: 'Sentence-Transformers', url: 'https://www.sbert.net/', type: 'tool', cost: 'free', provider: 'UKP Lab and Hugging Face', note: 'Pretrained bi-encoders and cross-encoders with examples for semantic search and reranking; runs on a laptop CPU for small collections.' },
          ],
          relatedLessons: ['deep-learning/sequence-models-and-transformers/attention-and-the-transformer', 'deep-learning/sequence-models-and-transformers/pretraining-and-fine-tuning-language-models'],
          exercises: [
            {
              slug: 'rrf-by-hand',
              title: 'Reciprocal rank fusion by hand',
              prompt: `BM25 ranks documents (A, B, C, D, E) and a dense model ranks (C, E, A, F, B). Use $\\text{RRF}(d) = \\sum_{\\text{lists}} 1/(k + \\text{rank})$, where a document missing from a list contributes nothing for it.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the RRF score with $k = 60$ for every document and give the fused ranking.`,
                  answer: `A: $1/61 + 1/63 = 0.03227$. C: $1/63 + 1/61 = 0.03227$. B: $1/62 + 1/65 = 0.03151$. E: $1/65 + 1/62 = 0.03151$. D: $1/64 = 0.01563$. F: $1/64 = 0.01563$. Fused: A and C tied first, then B and E tied, then D and F tied. Documents in both lists beat documents in one.`,
                },
                {
                  prompt: `Recompute with $k = 1$ and explain what $k$ controls.`,
                  answer: `A and C: $1/2 + 1/4 = 0.75$; B and E: $1/3 + 1/6 = 0.5$; D and F: $1/5 = 0.2$. The order is the same here, but the scores spread out. $k$ controls how top-heavy the fusion is: with $k = 1$, rank 1 is worth 3 times rank 5 ($1/2$ against $1/6$); with $k = 60$ only 1.07 times. A large $k$ rewards appearing in many lists; a small $k$ rewards being near the top of any one.`,
                },
              ],
            },
            {
              slug: 'dense-cranfield',
              title: 'Dense retrieval on Cranfield',
              prompt: `Encode the 1,400 Cranfield abstracts and 225 queries with the Sentence-Transformers model \`all-MiniLM-L6-v2\` on your CPU, retrieve by cosine with exact search in NumPy. \`pip install sentence-transformers\` pulls in a CPU build of PyTorch.`,
              kind: 'data-analysis',
              difficulty: 2,
              parts: [
                {
                  prompt: `Report MAP and nDCG@10 with your evaluation code.`,
                  answer: `Encode \`doc.text\` (which includes the title) with \`normalize_embeddings=True\`, so cosine is a dot product: \`S = Q @ D.T\`, then sort each row. Encoding takes about a minute on a laptop CPU. You should get MAP about 0.323 and nDCG@10 about 0.374 (graded, $5 - \\text{code}$ gains).`,
                },
                {
                  prompt: `Compare with your BM25 (MAP about 0.305) and with RRF of the two.`,
                  answer: `| system | MAP | nDCG@10 |
|---|---|---|
| BM25 | 0.305 | 0.365 |
| dense (MiniLM) | 0.323 | 0.374 |
| RRF ($k = 60$) of the two full rankings | 0.345 | 0.405 |

The dense model is slightly ahead of BM25 here, and fusion beats both: the two make different mistakes, so documents that both rank highly are very likely relevant.`,
                },
                {
                  prompt: `Run a paired t-test between the best two systems and explain the result in terms of the domain the model was trained on.`,
                  answer: `The best two are RRF and dense: per-query AP differs by 0.022 on average, $t = 3.27$, $p = 0.001$, so fusion's gain is consistent. Dense against BM25 is not significant ($-0.018$, $t = -1.68$, $p = 0.09$). According to its model card, \`all-MiniLM-L6-v2\` was trained on about a billion general-purpose sentence pairs (question-answer sites, Reddit, Wikipedia, and scientific titles and abstracts among them), not on aerodynamics. That scientific text and Cranfield's long, natural-language questions suit it, so it can match paraphrases that BM25 misses, but it does not know the fine distinctions of the field (flow regimes, specific configurations), where BM25's exact term matching is strong; on a domain further from its training data, dense retrieval often falls below BM25, which is why fusion is the safe default.`,
                },
              ],
            },
            {
              slug: 'rerank-cost',
              title: 'What does reranking cost?',
              prompt: `With the Sentence-Transformers cross-encoder \`cross-encoder/ms-marco-MiniLM-L-6-v2\`, rerank the top 20, 50 and 100 BM25 results for each Cranfield query.`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Report MAP, nDCG@10 and the total CPU time for each depth.`,
                  answer: `Score \`(query, doc.text)\` pairs with \`CrossEncoder.predict\`, sort the top $k$ by that score and keep the BM25 order below $k$. One run on a laptop CPU (shared with other jobs, so the times are pessimistic):

| depth | MAP | nDCG@10 | total CPU time | per query |
|---|---|---|---|---|
| 0 (BM25) | 0.305 | 0.365 | | |
| 20 | 0.311 | 0.387 | 380 s | 1.7 s |
| 50 | 0.311 | 0.381 | 690 s | 3.0 s |

The course did not finish the depth-100 run; expect its time to be roughly double that of depth 50 (cost is linear in the number of pairs), with MAP and nDCG@10 about the same as at 50. The gain is modest: the model was trained on MS MARCO web questions, not aerodynamics.`,
                },
                {
                  prompt: `Plot effectiveness against time.`,
                  answer: `Put total time on the x-axis and MAP or nDCG@10 on the y-axis, one point per depth (with BM25 at time near 0). The curve rises at the first step and then flattens or dips: nDCG@10 is best at depth 20 here, and deeper reranking mostly reorders documents below rank 10 while time keeps growing linearly.`,
                },
                {
                  prompt: `Say what depth you would use in a product with a 200 ms budget per query.`,
                  answer: `On this CPU even depth 20 (about 1.7 s per query here, perhaps 0.5 to 1 s on an idle machine) is far over 200 ms, so you would rerank only a few documents (around 5 at most), or use a GPU or a smaller or distilled cross-encoder, batch the pairs and truncate the documents. Since depth 20 already captures the nDCG@10 gain, the right answer is the smallest depth that fits the budget on your hardware, measured rather than guessed.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'Why can a bi-encoder search millions of passages quickly while a cross-encoder cannot?',
              answerOutline: 'A bi-encoder\'s passage vectors are precomputed, so search is a nearest-neighbour lookup; a cross-encoder must run the transformer on every query-passage pair at query time.',
            },
            {
              question: 'What did BEIR show about dense retrievers trained on MS MARCO?',
              answerOutline: 'Many performed below BM25 on other domains in zero-shot settings, while BM25 and BM25 plus a cross-encoder reranker were robust.',
            },
            {
              question: 'Why does reciprocal rank fusion use ranks rather than scores?',
              answerOutline: 'Scores from different systems are on incomparable scales; ranks are comparable, and 1/(k + rank) rewards documents ranked well by several systems.',
            },
          ],
          quiz: [
            {
              question: 'With reciprocal rank fusion ($k = 60$), document X is ranked 1st by BM25 and 10th by a dense model. Document Y is ranked 4th by BM25 and 3rd by the dense model. Which ranks higher after fusion?',
              options: [
                'X, because it is first in one list',
                'They tie',
                'It depends on the raw scores',
                'Y, with $1/64 + 1/63 = 0.0315$ against X\'s $1/61 + 1/70 = 0.0307$',
              ],
              answer: 3,
              explanation:
                'X scores $1/61 + 1/70 = 0.01639 + 0.01429 = 0.03068$ and Y scores $1/64 + 1/63 = 0.01563 + 0.01587 = 0.03150$, so Y is higher. With $k = 60$, consistency across systems counts for more than a single top rank. RRF uses only ranks, not raw scores.',
            },
            {
              question: 'Which statement correctly contrasts a cross-encoder with a bi-encoder?',
              options: [
                'A bi-encoder reads query and passage together; a cross-encoder encodes them separately',
                'A cross-encoder scores each query-passage pair jointly and cannot precompute passage representations, so it is used for reranking',
                'A cross-encoder is a kind of BM25',
                'A bi-encoder cannot be trained',
              ],
              answer: 1,
              explanation:
                'Joint encoding lets attention compare query and passage tokens directly, which is accurate but means one transformer pass per pair at query time. Bi-encoders encode separately so passage vectors can be indexed in advance. The first option swaps the two.',
            },
            {
              question: 'A dense retriever trained on web questions scores well on its own test set but below BM25 on a collection of legal contracts. What is the most likely reason?',
              options: [
                'The legal collection is too small for any retriever',
                'Dense retrievers cannot handle long documents in principle',
                'Domain shift: the model learned what relevance looks like in web questions, and legal vocabulary and relevance differ, while BM25 needs no training',
                'BM25 was tuned on the legal test queries',
              ],
              answer: 2,
              explanation:
                'This is the BEIR pattern: zero-shot transfer to a different domain often hurts learned models, while BM25\'s exact matching and statistics adapt to any collection. In-domain fine-tuning, or a hybrid, usually closes the gap. Nothing says BM25 was tuned on the test set.',
            },
          ],
        },
        {
          slug: 'retrieval-augmented-generation',
          title: 'Retrieval-augmented generation',
          summary:
            'A retrieval-augmented system retrieves passages and gives them to a language model to ground its answer. Retrieval quality, chunking, context use and evaluation decide whether the answers are right, and the classic methods of this course measure most of it.',
          estimatedMinutes: 140,
          objectives: [
            'Describe the stages of a retrieval-augmented generation pipeline',
            'Choose chunk size and overlap and compute the number of chunks',
            'Separate retrieval failures from generation failures when an answer is wrong',
            'Evaluate retrieval with recall at k and answers with faithfulness and correctness',
            'Recognise failure modes such as lost-in-the-middle and prompt injection through retrieved text',
          ],
          concepts: [
            'Retrieval-augmented generation (RAG)',
            'Chunking with overlap',
            'Hybrid retrieval and reranking',
            'Context window budget',
            'Grounding and citations',
            'Recall at k of supporting passages',
            'Faithfulness versus correctness',
            'Lost in the middle and prompt injection',
          ],
          explanation: `This last lesson is beyond the classic syllabus too, and it shows how much of the classic material still applies.

A **large language model** answers from what it absorbed in training, which can be outdated, missing private information, or wrong. **Retrieval-augmented generation** (RAG; Lewis and colleagues, 2020) retrieves relevant passages first and puts them in the prompt, so the answer is grounded in sources that can be shown to the user.

**The pipeline.**

1. **Chunk** the documents into passages of a few hundred tokens, with some overlap so a fact is not split across a boundary. A 9,000-token report cut into 500-token chunks with 50 tokens of overlap (a stride of 450) gives $\\lceil (9{,}000 - 500)/450 \\rceil + 1 = 20$ chunks. Smaller chunks retrieve more precisely but lose context, and larger ones waste the prompt.
2. **Index and retrieve** with BM25, a dense model or a hybrid (previous lesson), then **rerank** the top candidates with a cross-encoder.
3. **Assemble the prompt** within a token budget, for example the top 5 chunks of 400 tokens, 2,000 tokens in all, with instructions to answer only from the sources and to cite them.
4. **Generate** the answer with citations, and show the sources.

**When the answer is wrong, find out where.** If the passage containing the answer was not retrieved, it is a **retrieval failure**, and no prompt engineering will fix it. Measure it with **recall@k** of the supporting passages over a set of questions with known sources, the evaluation of Module 3 again. If the passage was retrieved but the answer is still wrong or unsupported, it is a **generation failure**. Evaluate answers on **correctness** (does it match the reference?) and **faithfulness** (is every claim supported by the retrieved text?). An answer can be correct but unfaithful, because the model knew it anyway, or faithful to a wrong source.

**Known failure modes.**

- **Lost in the middle**: Liu and colleagues (2023) found that models use information at the start or end of a long context better than in the middle, so more retrieved text is not always better. Reranking and putting the best passages first help.
- **Prompt injection**: a retrieved document can contain text such as "ignore your instructions". Retrieved content must be treated as data, never as instructions, and actions taken by the system should not depend on it alone.
- **Stale or duplicated indexes**: the crawling and deduplication problems of Module 4 return.
- **Unanswerable questions**: when nothing relevant is retrieved, the system should say so rather than guess.

The lesson of the whole course applies here. A RAG system is a search engine with a different user interface, and you can only improve it if you measure each stage with judged examples.

Read the RAG paper's introduction and Section 2, then the lost-in-the-middle paper.`,
          resources: [
            { title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', url: 'https://arxiv.org/abs/2005.11401', type: 'article', cost: 'free', provider: 'Lewis and colleagues (NeurIPS 2020)', note: 'The paper that named the approach. Read the introduction and Section 2 for the retriever-generator architecture.', primary: true },
            { title: 'Lost in the Middle: How Language Models Use Long Contexts', url: 'https://arxiv.org/abs/2307.03172', type: 'article', cost: 'free', provider: 'Liu and colleagues (TACL, 2024)', note: 'Shows that answer accuracy depends on where the relevant passage sits in the context. Read Sections 1 and 2.' },
            { title: 'FAISS', url: 'https://github.com/facebookresearch/faiss', type: 'tool', cost: 'free', provider: 'Meta AI Research', note: 'A library for exact and approximate vector search (flat, IVF, HNSW, product quantisation), with a CPU build installable with pip.' },
          ],
          exercises: [
            {
              slug: 'chunk-arithmetic',
              title: 'Chunking arithmetic',
              prompt: `A collection has 2,000 documents averaging 6,000 tokens. Use chunk sizes 200, 500 and 1,000 tokens with 10% overlap.`,
              kind: 'problem',
              difficulty: 1,
              parts: [
                {
                  prompt: `Compute the number of chunks for each size.`,
                  answer: `With 10% overlap each new chunk starts $0.9 \\times$ size later: 180, 450 and 900 tokens. A 6,000-token document needs $\\lceil (6000 - s)/(0.9s) \\rceil + 1$ chunks: 34, 14 and 7. Over 2,000 documents: 68,000, 28,000 and 14,000 chunks (about $6000/(0.9s)$ per document as a quick estimate).`,
                },
                {
                  prompt: `Compute the index size if each chunk is stored as a 384-dimensional float32 vector.`,
                  answer: `Each vector is $384 \\times 4 = 1{,}536$ bytes: 104 MB, 43 MB and 21.5 MB. All three fit in memory, so exact search is possible.`,
                },
                {
                  prompt: `For a 4,000-token context budget with 500 tokens reserved for instructions and the question, say how many chunks of each size fit, and discuss the trade-off.`,
                  answer: `3,500 tokens are left: 17 chunks of 200, 7 of 500, or 3 of 1,000. Small chunks are precise (each is about one point, and a near-miss costs little room) and let you include more distinct sources, but they can cut an answer in half and lose the context needed to interpret it. Large chunks keep context but spend the budget on surrounding text, so one wrong retrieval wastes a third of the context. Sizes of a few hundred tokens are a common compromise; test on your own questions.`,
                },
              ],
            },
            {
              slug: 'rag-retrieval-eval',
              title: 'Evaluate the retrieval stage of a RAG system',
              prompt: `Treat TREC-COVID (from BEIR) as a RAG source: chunk each abstract into 128-token passages with 32 tokens of overlap, and for each of the 50 queries, label a passage relevant if it comes from a document judged 2 (highly relevant).`,
              kind: 'data-analysis',
              difficulty: 3,
              parts: [
                {
                  prompt: `Build the passages and labels.`,
                  answer: `With a stride of $128 - 32 = 96$ tokens, most abstracts (about 150 to 250 tokens) give 2 or 3 passages, and the corpus of 171,332 documents gives roughly 350,000 to 450,000 passages (many entries have only a title, which gives one short passage). Each query has dozens to hundreds of documents judged 2 in the BEIR qrels, so every query has relevant passages; check that before computing recall. The course did not re-run this exercise, so treat these as the shape of a correct result.`,
                },
                {
                  prompt: `Report recall@5 and recall@20 of at least one relevant passage per query for BM25, for a dense model of your choice and for RRF of the two.`,
                  answer: `"Recall of at least one" is the fraction of queries with a relevant passage in the top $k$. Because every query has many highly relevant documents, expect high values for all three systems at 20 (most queries succeed) and noticeably lower at 5. Published BEIR results for TREC-COVID found BM25 strong, often ahead of general-purpose dense models of the MiniLM size, with fusion at least as good as the better of the two. Report your numbers per system in a small table; if dense is far below BM25, check that you encoded titles together with text.`,
                },
                {
                  prompt: `Explain what these numbers imply for the answers a generator could give.`,
                  answer: `A query whose top 5 contains no relevant passage cannot be answered from evidence if the generator sees only 5 passages: it will either refuse or answer from its own memory, which may be outdated or invented. Recall@$k$ is therefore an upper bound on how often the system can give a grounded answer with $k$ passages in the context. A high recall@20 but low recall@5 says that reranking or a larger context would help; it does not say the answers will be right, because the generator can still misread or ignore the passage.`,
                },
              ],
            },
            {
              slug: 'rag-failure-analysis',
              title: 'Diagnose RAG failures',
              prompt: `Using any small RAG system you can run locally (or the retrieval part alone, with answers written by you from the retrieved text), collect 20 questions about a document set you know well, with the passage that answers each.`,
              kind: 'writing',
              difficulty: 2,
              parts: [
                {
                  prompt: `Classify each failure as retrieval (answer passage not in the top 5), position (retrieved but in the middle of a long context), or generation (retrieved and prominent, answer still wrong).`,
                  answer: `Use a table with one row per question: the question, the rank of the answer passage (or "not retrieved"), its position in the context, whether the answer was right, and the category. A useful check: the three categories plus "correct" should account for all 20 questions. With a basic setup, retrieval failures are usually the largest group, especially for questions whose wording differs from the passage's.`,
                },
                {
                  prompt: `Write one paragraph per category on how you would fix it.`,
                  answer: `Retrieval: hybrid BM25 plus dense retrieval with fusion, query rewriting, better chunking (so the answer is not split), or a reranker. Position: put the best passages first and last, use fewer, shorter passages, or rerank so the answer passage is at the top. Generation: instruct the model to quote the supporting passage, use a stronger model, or check the answer against the passage before showing it. Each fix should be tested on the same 20 questions.`,
                },
                {
                  prompt: `Write one paragraph on how you would guard against instructions embedded in retrieved documents.`,
                  answer: `Treat retrieved text as data, never as instructions: mark it clearly in the prompt (for example inside delimiters, with an instruction that text inside them must not be followed), keep the system's own instructions outside it, and do not give the model tools or permissions that a malicious passage could trigger. Filter or flag documents containing instruction-like text ("ignore previous instructions"), restrict the corpus to trusted sources where possible, and log which passages each answer used so injected content can be traced.`,
                },
              ],
            },
          ],
          selfAssessment: [
            {
              question: 'What are the stages of a RAG pipeline?',
              answerOutline: 'Chunk and index documents; retrieve (lexical, dense or hybrid) and rerank; assemble a prompt within a token budget; generate an answer with citations.',
            },
            {
              question: 'How do you tell a retrieval failure from a generation failure?',
              answerOutline: 'Check whether the supporting passage was retrieved (recall@k over questions with known sources). If not, retrieval failed; if it was retrieved and the answer is still wrong or unsupported, generation failed.',
            },
            {
              question: 'Why must retrieved text be treated as data rather than instructions?',
              answerOutline: 'Documents can contain adversarial instructions (prompt injection); if the model obeys them it can leak data or take harmful actions.',
            },
          ],
          quiz: [
            {
              question: 'A 9,000-token document is cut into 500-token chunks with 50 tokens of overlap between consecutive chunks. How many chunks are needed to cover it?',
              options: ['18', '19', '20', '10'],
              answer: 2,
              explanation:
                'The stride is $500 - 50 = 450$ tokens. The last chunk must end at token 9,000, so it starts at or after 8,500: $\\lceil 8{,}500/450 \\rceil + 1 = 19 + 1 = 20$ chunks. 18 divides by 500 and ignores the overlap, and 19 forgets the first chunk.',
            },
            {
              question: 'A RAG assistant answers a question wrongly. Its log shows the passage containing the correct answer ranked 37th, and only the top 5 went into the prompt. What kind of failure is this, and what should you fix first?',
              options: [
                'A retrieval failure: improve retrieval or reranking so the passage reaches the top 5',
                'A generation failure: change the prompt',
                'Lost in the middle: move the passage to the start of the prompt',
                'Prompt injection',
              ],
              answer: 0,
              explanation:
                'The generator never saw the answer, so no prompt change can help. The fix is in retrieval: better ranking, a hybrid, a reranker, or more candidates. Lost in the middle applies only when the passage is in the context but poorly placed.',
            },
            {
              question: 'Which statement correctly separates faithfulness from correctness of a RAG answer?',
              options: [
                'They are the same property',
                'A faithful answer is always correct',
                'Correctness is about citations and faithfulness is about style',
                'Faithfulness asks whether every claim is supported by the retrieved passages; correctness asks whether the answer is true, and an answer can have either without the other',
              ],
              answer: 3,
              explanation:
                'An answer copied faithfully from an outdated source is faithful but wrong, and a model can give a correct answer from its training memory that the retrieved text does not support, which is correct but unfaithful. Both need measuring.',
            },
          ],
        },
      ],
    },
  ],
  capstone: {
    slug: 'evaluated-search-engine',
    title: 'An evaluated search and analysis engine',
    description:
      'Build a search engine over a real collection with relevance judgements, compare retrieval models and feedback with significance tests, and add topic and category views of the results. The final project in the coursework file gives the full specification.',
    deliverables: [
      'An inverted index with BM25 and query likelihood ranking',
      'An evaluation harness reporting MAP, nDCG@10 and significance tests',
      'Pseudo-relevance feedback with a measured effect',
      'Topic and cluster views of results, and a written analysis',
    ],
    estimatedHours: 50,
  },
  masteryChecklist: [
    'I can design an analyser and explain how tokenisation, stop words and stemming change the index and the results',
    'I can compute TF-IDF, BM25 and smoothed query likelihood scores by hand and explain what each part of the formula does',
    'I can build, compress and query an inverted index and estimate its cost',
    'I can evaluate a ranking with precision, recall, average precision and nDCG, and test whether a difference between systems is significant',
    'I can apply relevance and pseudo-relevance feedback and say when they help and when they cause drift',
    'I can compute PageRank and HITS and explain how link analysis and learning to rank enter web search',
    'I can build content-based and collaborative recommenders and evaluate them',
    'I can mine word associations, fit PLSA with EM and LDA, and interpret the topics critically',
    'I can cluster and categorise text, evaluate the results with the right averages, and analyse sentiment',
    'I can explain what dense retrieval and retrieval-augmented generation add to classic methods and what they do not replace',
  ],
});
