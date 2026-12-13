import { defineSubject } from '../define';
import type { ModuleInput, ResourceInput } from '../types';

/*
 * Running worked case used in exercises and quizzes (all figures fictional):
 * Fernway, a one-person online shop run by Maya, sells a refillable cleaning-spray kit: a glass
 * spray bottle and concentrate tablets that dissolve in tap water.
 *   Starter kit USD 36 (bottle + 3 tablets); refill pack of 6 tablets USD 18.
 *   First-order AOV USD 40; variable cost per first order USD 16, so contribution USD 24 (60%).
 *   Refill order: USD 20 average, contribution USD 14 (70%).
 *   35% of new customers reorder within 12 months; those who do average 3 refill orders.
 *   Ad budget USD 1,500 a month. Test month on Meta: CPM USD 12, link CTR 1.0%, click-to-purchase
 *   conversion rate 3.2%, average frequency 2.5: 125,000 impressions, 50,000 people reached,
 *   1,250 link clicks, 40 purchases, CPA USD 37.50, revenue USD 1,600, ROAS 1.07.
 *   12-month contribution per new customer (LTV) = 24 + 0.35 x 3 x 14 = USD 38.70.
 */

const openstax = (slug: string, title: string, note: string, primary = false): ResourceInput => ({
  title: `Principles of Marketing: ${title}`,
  url: `https://openstax.org/books/principles-marketing/pages/${slug}`,
  type: 'textbook',
  cost: 'free',
  provider: 'OpenStax (Albrecht, Green and Hoffman)',
  note,
  primary,
});

const metaHelp = (id: string, title: string, note: string, primary = false): ResourceInput => ({
  title,
  url: `https://www.facebook.com/business/help/${id}`,
  type: 'documentation',
  cost: 'free',
  provider: 'Meta Business Help Center',
  note,
  primary,
});

const googleHelp = (id: string, title: string, note: string, primary = false): ResourceInput => ({
  title,
  url: `https://support.google.com/google-ads/answer/${id}`,
  type: 'documentation',
  cost: 'free',
  provider: 'Google Ads Help',
  note,
  primary,
});

const ftc = (path: string, title: string, note: string, primary = false): ResourceInput => ({
  title,
  url: `https://www.ftc.gov/${path}`,
  type: 'documentation',
  cost: 'free',
  provider: 'US Federal Trade Commission',
  note,
  primary,
});

const mitOcw: ResourceInput = {
  title: 'Marketing Management (15.810), Fall 2010',
  url: 'https://ocw.mit.edu/courses/15-810-marketing-management-fall-2010/',
  type: 'course',
  cost: 'free',
  provider: 'MIT OpenCourseWare',
  note: 'The core MBA marketing course at MIT Sloan: lecture notes on situation analysis, strategy and the marketing programme.',
};

const uiucDigital: ResourceInput = {
  title: 'Digital Marketing Specialization',
  url: 'https://www.coursera.org/specializations/digital-marketing',
  type: 'course',
  cost: 'freemium',
  provider: 'University of Illinois Urbana-Champaign, Coursera',
  note: 'Seven UIUC courses from the digital marketing revolution to a capstone. Free to audit; the certificate is paid.',
};

const blueprint: ResourceInput = {
  title: 'Meta Blueprint: free courses on Meta advertising',
  url: 'https://www.facebook.com/business/learn',
  type: 'course',
  cost: 'free',
  provider: 'Meta',
  note: 'Meta\'s own free e-learning. The courses are official, so they describe Meta\'s tools accurately and its interests generously.',
};

const adLibrary: ResourceInput = {
  title: 'Meta Ad Library',
  url: 'https://www.facebook.com/ads/library/',
  type: 'tool',
  cost: 'free',
  provider: 'Meta',
  note: 'Search any Page to see every ad it is currently running on Facebook, Instagram and Meta\'s other apps.',
};

const experimentGuide: ResourceInput = {
  title: 'Trustworthy Online Controlled Experiments (Kohavi, Tang and Xu)',
  url: 'https://experimentguide.com/',
  type: 'textbook',
  cost: 'paid',
  provider: 'Cambridge University Press',
  note: 'The standard practitioner book on A/B testing, by people who ran experimentation at Microsoft, Google and LinkedIn.',
};

const m01: ModuleInput = {
  slug: 'marketing-foundations',
  title: 'Marketing Foundations',
  description:
    'What marketing is and where advertising fits, who to sell to and how to position against the alternatives, the unit economics that decide what an ad may cost, and the evidence on how brands actually grow.',
  lessons: [
    {
      slug: 'what-marketing-is',
      title: 'What marketing is, and where advertising fits',
      summary:
        'Marketing is the whole job of creating and delivering value that people will pay for. Advertising is one tool inside it, and it cannot rescue a weak product, price or channel.',
      estimatedMinutes: 75,
      objectives: [
        'Define marketing and distinguish it from advertising and from sales',
        'Describe a business with the 4Ps and, for services, the extra 3Ps',
        'Diagnose which part of the marketing mix a symptom points to before blaming the ad',
        'Compute the basic results of an ad test from spend, CPM, CTR and conversion rate',
      ],
      concepts: [
        'Marketing as creating and exchanging value',
        'Customer value: perceived benefits against costs',
        'The 4Ps: product, price, place, promotion',
        'The 7Ps for services: people, process, physical evidence',
        'Advertising as paid promotion',
        'Promotion mix',
        'Diagnosing before optimising',
      ],
      explanation: `The American Marketing Association defines **marketing** as the activity and processes for creating, communicating, delivering and exchanging offerings that have value for customers and others. Notice how little of that is advertising. Marketing decides *what* you sell, *to whom*, *at what price* and *through which channel*, and only then *how you tell people*.

A classic way to hold all of this in your head is the **marketing mix**, or **4Ps**:

| P | Question it answers | Fernway example |
|---|---|---|
| Product | What problem does it solve, and how well? | A glass spray bottle plus tablets that dissolve in tap water |
| Price | What does it cost the buyer, all in? | Starter kit USD 36, refills USD 18 |
| Place | Where and how do people get it? | Own website, shipped by post; refills fit a letterbox |
| Promotion | How do people hear about it and why believe it? | Meta ads, organic Instagram, reviews |

Services add three more: **people** (who delivers it), **process** (the steps a customer goes through) and **physical evidence** (what reassures them before they buy). Together these are the **7Ps**.

**Advertising** is paid promotion: you buy attention in someone else's medium. It is one part of the **promotion mix**, alongside public relations, sales promotion, personal selling, direct and digital marketing. Advertising amplifies whatever is already there. A good ad for a product people do not want gets you expensive proof that they do not want it.

That gives you the most useful habit in this course: **diagnose before you optimise**. When results are poor, ask which P the symptom points to. Lots of clicks but few purchases often means the price, the page or the offer is wrong, not the ad. Happy buyers who never reorder may point to the product or to delivery.

**The running case.** Throughout the course you will work with **Fernway**, a fictional one-person online shop run by Maya. A first order averages USD 40, of which USD 24 is left after product, packaging, shipping and payment fees. In a test month she spent USD 1,500 on Meta ads. You will build up her numbers lesson by lesson, then apply each step to your own product.

Start the OpenStax chapter for the vocabulary. Then skim the first MIT 15.810 lecture to see how a business school frames the same ideas.`,
      resources: [
        openstax('1-1-marketing-and-the-marketing-process', 'Marketing and the marketing process', 'Definitions of marketing, needs, wants and customer value.', true),
        openstax('1-2-the-marketing-mix-and-the-4ps-of-marketing', 'The marketing mix and the 4Ps', 'The 4Ps with examples, and how they fit together.'),
        mitOcw,
      ],
      exercises: [
        {
          slug: 'diagnose-the-p',
          title: 'Which P is the problem?',
          prompt: `Each situation below is something Maya sees at Fernway. Say which P of the marketing mix it points to, and what she should fix before touching her ads.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            {
              prompt: `Her ad has a high click-through rate, but only 0.5% of visitors buy, and several visitors email to say the kit "costs more than I expected".`,
              answer: `**Price** (or the offer as a whole). The ad is doing its job of earning clicks. The page and the price are losing people, so she should test the offer, for example a cheaper trial kit or a clearer comparison with what people spend on plastic bottles, before changing the ad.`,
            },
            {
              prompt: `Buyers rate the spray highly, but 30% of reviews complain that refills took two weeks to arrive.`,
              answer: `**Place** (distribution and fulfilment). Slow refills will kill repeat purchases, which is where most of her profit comes from. Fix shipping first.`,
            },
            {
              prompt: `Comments under the ad keep asking "how does a tablet clean anything?" and "is this just water?".`,
              answer: `**Promotion**, specifically the message. People do not understand the product, so the ad should show a tablet dissolving and the spray working, and answer the doubt directly.`,
            },
            {
              prompt: `One order in ten is returned because the trigger sprayer leaks.`,
              answer: `**Product**. No ad can fix a leaking bottle, and every extra sale adds returns and bad reviews. Pause scaling until the sprayer is fixed.`,
            },
          ],
        },
        {
          slug: 'first-test-month',
          title: 'Fernway\'s first test month',
          prompt: `Maya spent USD 1,500 on Meta ads. She paid a CPM (cost per 1,000 impressions) of USD 12, 1.0% of impressions became link clicks, and 3.2% of link clicks became purchases. Her average first order is USD 40.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `How many impressions did she buy, and how many link clicks did they produce?`, answer: `Impressions $= 1{,}500 / 12 \\times 1{,}000 = 125{,}000$. Link clicks $= 1\\% \\times 125{,}000 = 1{,}250$.` },
            { prompt: `How many purchases, and what did each one cost her in ad spend?`, answer: `Purchases $= 3.2\\% \\times 1{,}250 = 40$. Cost per purchase $= 1{,}500 / 40 =$ USD 37.50.` },
            { prompt: `What revenue did the ads bring in, and what is the ratio of revenue to ad spend?`, answer: `Revenue $= 40 \\times 40 =$ USD 1,600. Revenue / spend $= 1{,}600 / 1{,}500 \\approx 1.07$. Lesson 3 shows why this is not enough: only USD 24 of each USD 40 order is left after costs.` },
          ],
        },
        {
          slug: 'your-product-mix',
          title: 'Your product\'s marketing mix',
          prompt: `Write a one-page fact sheet for the product you want to advertise. Keep it: you will extend it in every module.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Fill in the 4Ps table for your product, as in the lesson, with one honest sentence per P.`,
              answer: `A good answer is specific enough that a stranger could act on it: a named problem, a real price including shipping, the actual channel and what promotion you have done so far. Model answer for Fernway: *Product*: glass bottle and dissolving tablets that replace plastic spray bottles. *Price*: USD 36 kit, USD 18 refills, shipping included. *Place*: own Shopify site, US only, post. *Promotion*: an Instagram account with 600 followers and USD 1,500 a month of Meta ads.`,
            },
            {
              prompt: `Name the P you think is weakest today and the evidence for it. What would you fix before spending more on ads?`,
              answer: `A good answer points to evidence (reviews, returns, conversion rate, questions from customers), not a feeling, and names one concrete fix. Fernway: Place is weakest, because refill delivery takes up to 12 days, and refills are where the profit is; she should switch refills to a faster postal service before scaling ads.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why is "we need better ads" often the wrong first response to poor sales?',
          answerOutline: 'Advertising amplifies the rest of the mix. Weak sales can come from product, price or place; check which stage of the funnel fails (attention, clicks, purchases, repeats) before blaming the ad.',
        },
        {
          question: 'What do the extra 3Ps add for a service business?',
          answerOutline: 'People (who delivers it), process (the steps the customer goes through) and physical evidence (what reassures them before buying), because a service cannot be inspected in advance.',
        },
        {
          question: 'Where does advertising sit in the marketing mix?',
          answerOutline: 'It is paid promotion, one element of the promotion mix alongside PR, sales promotion, personal selling and direct and digital marketing, which is itself one of the 4Ps.',
        },
      ],
      quiz: [
        {
          question: 'Customers love a cold-brew coffee subscription, but many cancel after the second box because deliveries arrive warm. Which part of the marketing mix should the founder fix first?',
          options: ['Place: how the product reaches the customer', 'Promotion: the ads that bring in subscribers', 'Price: the subscription is too expensive', 'People: the founder needs a sales team'],
          answer: 0,
          explanation: 'The product works and people sign up, so promotion is doing its job. Warm deliveries are a distribution and fulfilment failure, which is **place**. More ads would only bring in more people to be disappointed. Price is the tempting answer because cancellations look like value complaints, but the evidence names the delivery.',
        },
        {
          question: 'Which statement best describes how marketing and advertising relate?',
          options: [
            'They are two words for the same activity',
            'Advertising is one paid tool within promotion, which is one part of marketing',
            'Marketing is the strategy and advertising is everything that happens online',
            'Advertising decides the price and channel; marketing writes the messages',
          ],
          answer: 1,
          explanation: 'Marketing covers product, price, place and promotion. Advertising is paid promotion: one tool in the promotion mix alongside PR, sales promotion, personal selling and direct and digital marketing. Online versus offline is not the dividing line, since search ads and TV ads are both advertising.',
        },
        {
          question: 'A shop spends USD 800 on ads at a CPM of USD 10. 1.5% of impressions become link clicks and 2% of clicks become purchases. How many purchases does it get?',
          options: ['18', '240', '24', '1,200'],
          answer: 2,
          explanation: 'Impressions $= 800/10 \\times 1{,}000 = 80{,}000$. Clicks $= 1.5\\% \\times 80{,}000 = 1{,}200$. Purchases $= 2\\% \\times 1{,}200 = 24$. 1,200 stops at clicks, 240 reads 2% as 20%, and 18 applies the 1.5% click rate a second time instead of the 2% purchase rate.',
        },
      ],
    },
    {
      slug: 'segmentation-targeting-positioning',
      title: 'Segmentation, targeting and positioning',
      summary:
        'Split the market into groups that want different things, choose the ones you can win, and decide what you want those people to think of you compared with their alternatives.',
      estimatedMinutes: 85,
      objectives: [
        'Segment a market using demographic, geographic, psychographic and behavioural bases',
        'Choose a target segment using size, reachability, need and fit',
        'Write a positioning statement and test it against real alternatives',
        'Explain why, on today\'s ad platforms, segmentation shapes the message more than the targeting settings',
      ],
      concepts: [
        'Segmentation bases',
        'Behavioural segmentation: occasions, benefits sought, usage',
        'Target segment selection',
        'Positioning statement',
        'Competitive alternative, including doing nothing',
        'Perceptual map',
        'Point of difference',
      ],
      explanation: `**Segmentation** divides a market into groups whose members want similar things or respond to similar messages. The usual bases are **demographic** (age, income, household), **geographic** (country, city, climate), **psychographic** (values, lifestyle) and **behavioural** (the occasion, the benefit sought, how much and how often they buy). Behavioural bases are usually the most useful for advertising, because they describe a moment and a motive you can show in an ad.

For Fernway, three candidate segments are:

1. Renters in small flats who hate the clutter of half-empty plastic bottles (benefit: space and tidiness).
2. Parents who worry about harsh chemicals around children (benefit: reassurance). This benefit needs careful, substantiated claims, which Module 10 covers.
3. People already cutting single-use plastic (benefit: living their values).

**Targeting** chooses which segments to serve. Ask four questions: is it big enough, can you reach it, does it feel the need strongly, and can you serve it better than the alternatives? Small businesses usually do better with one sharply chosen segment than with a message for everyone.

**Positioning** is the place you want to hold in the buyer's mind, *relative to the alternatives they would otherwise choose*. A common template is:

> For [target] who [need], [brand] is the [category] that [key benefit]. Unlike [main alternative], it [point of difference].

For Fernway: *For people cutting plastic at home, Fernway is the refillable cleaning spray that works as well as the supermarket brand. Unlike refill pouches, the refills are tablets that post through your letterbox.* The alternative is rarely another startup. It is usually the supermarket brand, a habit or doing nothing.

A **perceptual map** plots brands on two attributes that buyers care about, such as price and how eco-friendly they seem, to find an empty, valuable position.

**A modern twist.** On Meta and TikTok, the delivery algorithm finds buyers better than detailed interest targeting usually does (Module 6). So segmentation now matters most for the *message*: each segment needs a different hook, image and proof. Your creative does much of the targeting.

Read OpenStax sections 5.5 and 5.6 and redraw their perceptual map for your own category.`,
      resources: [
        openstax('5-5-selecting-target-markets', 'Selecting target markets', 'How to evaluate segments and choose a targeting strategy.', true),
        openstax('5-6-product-positioning', 'Product positioning', 'Positioning statements and perceptual maps.'),
        mitOcw,
      ],
      exercises: [
        {
          slug: 'size-a-segment',
          title: 'Size Fernway\'s segments',
          prompt: `Maya sells only in the US. Use these made-up planning figures: 260 million adults; 36% rent their home; of renters, 15% say they are actively cutting single-use plastic. Separately, 40 million households have a child under 6, and in a survey 10% of those parents said they "always" choose cleaners labelled plant-based.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `How many adults are plastic-cutting renters?`, answer: `$260 \\text{ million} \\times 0.36 \\times 0.15 = 14.04$ million adults.` },
            { prompt: `How many households are in the "plant-based parents" segment?`, answer: `$40 \\text{ million} \\times 0.10 = 4$ million households.` },
            { prompt: `If 0.5% of the renter segment bought a USD 40 kit in a year, what first-order revenue would that be? Why is this number a ceiling-style guess rather than a forecast?`, answer: `$14.04 \\text{ million} \\times 0.005 = 70{,}200$ buyers, $\\times$ USD 40 $=$ USD 2,808,000. It is a guess because the 0.5% is assumed, survey answers overstate behaviour, and reaching that many people would cost far more than Maya's budget.` },
          ],
        },
        {
          slug: 'positioning-statement',
          title: 'Write and attack a positioning statement',
          prompt: `Use the template from the lesson.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Fernway's parents segment: write a positioning statement for it, naming the real alternative.`,
              answer: `A good statement names a narrow target, one need, the category, one benefit and a concrete point of difference against the alternative people actually use. Model: *For parents of young children who want fewer harsh products under the sink, Fernway is the refillable cleaning spray with a short, published ingredient list. Unlike the supermarket "natural" sprays in plastic bottles, it lists every ingredient on the site and the bottle is glass.* Note what it does not say: "non-toxic" or "safe for babies" are claims that need substantiation (Module 10).`,
            },
            {
              prompt: `Write a positioning statement for your own product, then write the strongest objection a sceptical buyer would raise against it.`,
              answer: `A good answer chooses one segment rather than everyone, names the real alternative (often a habit or doing nothing), and states a point of difference that is true and checkable. The objection should be the one you would least like to hear, for example for Fernway "my supermarket spray costs USD 4 and works fine", which then becomes something the ads must answer.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why are behavioural segments usually more useful than demographic ones when writing ads?',
          answerOutline: 'They describe an occasion and a motive (the benefit sought, when and how people buy), which you can show and speak to in an ad. Demographics describe who people are, not why they would buy.',
        },
        {
          question: 'What is the "competitive alternative" in a positioning statement, and why is it often not a competitor?',
          answerOutline: 'Whatever the buyer would do instead: the incumbent brand, a workaround, a habit or nothing. Positioning only means something relative to that alternative.',
        },
        {
          question: 'If the platform\'s algorithm finds buyers for you, why segment at all?',
          answerOutline: 'Segments decide the message, hook, imagery and proof. Different creatives speak to different segments, and the algorithm then finds people who respond to each one.',
        },
      ],
      quiz: [
        {
          question: 'A region has 5 million adults. A segment is 4% of them, and you expect 2% of the segment to buy a USD 40 product in a year. What revenue does that imply?',
          options: ['USD 8,000,000', 'USD 4,000', 'USD 200,000', 'USD 160,000'],
          answer: 3,
          explanation: 'Segment $= 5{,}000{,}000 \\times 0.04 = 200{,}000$ people. Buyers $= 200{,}000 \\times 0.02 = 4{,}000$. Revenue $= 4{,}000 \\times 40 =$ USD 160,000. USD 8,000,000 multiplies the whole segment by the price, as if everyone bought.',
        },
        {
          question: 'Which is a **positioning** decision rather than a **targeting** decision?',
          options: [
            'Choosing to sell to new parents rather than to students',
            'Deciding that buyers should see the brand as the refill that posts through the letterbox, unlike pouches',
            'Running ads only in cities with more than a million people',
            'Excluding people who already bought from the ad audience',
          ],
          answer: 1,
          explanation: 'Positioning is about the place you want to hold in buyers\' minds compared with their alternatives. Choosing parents over students, choosing cities and excluding past buyers are all decisions about *who* to serve or reach, which is targeting.',
        },
        {
          question: 'A small brand on Meta finds that broad targeting with three very different ad creatives beats a carefully built interest audience. What is the best interpretation?',
          options: [
            'Segmentation no longer matters for small brands',
            'Interest targeting is banned for small advertisers',
            'The creatives are doing the segmenting: each speaks to a different group, and delivery finds who responds',
            'Broad targeting always wins, so creative choices do not matter either',
          ],
          answer: 2,
          explanation: 'Segmentation moved from the targeting settings into the creative. Each creative attracts the segment its message speaks to, and the delivery system learns who responds. Concluding that segmentation or creative no longer matters reads the result the wrong way round.',
        },
      ],
    },
    {
      slug: 'value-proposition-and-unit-economics',
      title: 'Value proposition, offer and unit economics',
      summary:
        'State why someone should buy, then work out what a customer is worth, so you know the most you can pay an ad platform to win one.',
      estimatedMinutes: 95,
      objectives: [
        'Write a value proposition that names a customer, a problem and an outcome',
        'Compute contribution margin, break-even cost per acquisition and break-even ROAS',
        'Explain why ROAS above 1 can still lose money',
        'Set a target cost per acquisition that leaves the profit you need',
      ],
      concepts: [
        'Value proposition',
        'Offer: what you get, for what, on what terms',
        'Average order value (AOV)',
        'Contribution margin',
        'Break-even CPA',
        'Break-even ROAS',
        'Target CPA',
      ],
      explanation: `A **value proposition** says why a specific person should choose you: the customer, the problem, the outcome and why you are believable. "Eco-friendly cleaning" is a category, not a proposition. "One glass bottle for life, refills that post through your letterbox, and streak-free glass" is closer, because a buyer can picture the outcome and check it.

The **offer** is the concrete deal: what is in the box, the price, shipping, guarantee and any bonus. Ads often fail because the offer is weak, not the creative. Module 4 covers offers in detail.

Now the arithmetic that decides everything later. **Average order value (AOV)** is revenue per order. **Contribution** is what is left from an order after the costs that come with it: product, packaging, shipping, payment fees and returns. It ignores fixed costs such as software and your own time.

$$\\text{contribution margin} = \\frac{\\text{AOV} - \\text{variable cost per order}}{\\text{AOV}}$$

For Fernway: $\\text{AOV} = 40$, variable cost $= 16$, so contribution is USD 24 per first order and the margin is $24/40 = 60\\%$.

That USD 24 is the most Maya can spend on ads to win one first order without losing money. It is her **break-even CPA** (cost per acquisition).

**ROAS** (return on ad spend) is revenue divided by ad spend. A ROAS of 1 means you got back in revenue what you spent, but you still have to pay for the product. You break even when

$$\\text{break-even ROAS} = \\frac{\\text{AOV}}{\\text{break-even CPA}} = \\frac{1}{\\text{contribution margin}}$$

For Fernway that is $1/0.6 \\approx 1.67$. Her test month's ROAS of 1.07 *looks* positive and is in fact a loss: 40 orders brought in $40 \\times 24 =$ USD 960 of contribution for USD 1,500 of ads, a loss of USD 540.

A **target CPA** leaves the profit you want. If Maya wants USD 6 of profit from each first order, her target CPA is $24 - 6 =$ USD 18.

Two cautions. First, many customers buy again, so the first order understates what a customer is worth. Module 7 adds lifetime value. Second, a business with thin margins needs a very efficient ad funnel, and sometimes the right fix is the price or the cost, not the ad.

\`\`\`interactive
mkt-funnel
{"caption": "Fernway's test month: CPA USD 37.50 against a break-even of USD 24. Find two different ways to get CPA under USD 24: raise the conversion rate, raise the CTR, cut the CPM, or raise the order value. Notice that raising the margin moves the break-even lines instead."}
\`\`\`

Read HBS Online's article on the LTV to CAC ratio for how investors look at the same arithmetic, then build the calculation for your product in a spreadsheet.`,
      resources: [
        {
          title: 'LTV/CAC Ratio: What It Is and How to Calculate It',
          url: 'https://online.hbs.edu/blog/post/ltv-cac',
          type: 'article',
          cost: 'free',
          provider: 'Harvard Business School Online',
          note: 'What a customer is worth against what it costs to acquire one, and what ratios near 1 mean. Module 7 builds on it.',
          primary: true,
        },
        openstax('1-1-marketing-and-the-marketing-process', 'Marketing and the marketing process', 'Customer value as perceived benefits against costs: the idea behind a value proposition.'),
      ],
      exercises: [
        {
          slug: 'fernway-break-even',
          title: 'Fernway\'s break-even numbers',
          prompt: `Fernway's first order averages USD 40. Product, packaging, shipping and payment fees cost USD 16 per order.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Compute the contribution per order and the contribution margin.`, answer: `Contribution $= 40 - 16 =$ USD 24. Margin $= 24/40 = 60\\%$.` },
            { prompt: `What are the break-even CPA and the break-even ROAS?`, answer: `Break-even CPA $=$ USD 24. Break-even ROAS $= 40/24 = 1/0.6 \\approx 1.67$.` },
            { prompt: `Maya negotiates cheaper shipping, cutting the variable cost to USD 13. What are the new break-even CPA and ROAS?`, answer: `Contribution $= 40 - 13 =$ USD 27, margin $67.5\\%$. Break-even CPA $=$ USD 27, break-even ROAS $= 40/27 \\approx 1.48$. Cutting costs made every ad more affordable without touching the ads.` },
            { prompt: `With the original costs, Maya wants USD 6 of profit per first order. What is her target CPA, and what ROAS does it correspond to?`, answer: `Target CPA $= 24 - 6 =$ USD 18. ROAS at that CPA $= 40/18 \\approx 2.22$.` },
          ],
        },
        {
          slug: 'your-break-even',
          title: 'Your product\'s break-even',
          prompt: `Gather your real numbers (or honest estimates, clearly labelled as such).`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            {
              prompt: `List every variable cost of one order, then compute your AOV, contribution margin, break-even CPA and break-even ROAS.`,
              answer: `A good answer includes the costs people forget: payment fees (often around 3% plus a fixed fee), packaging, free-shipping subsidies, returns and breakage, and platform or marketplace fees. Fernway: product USD 7.50, packaging USD 1.50, shipping USD 5.30, payment fees USD 1.70, for USD 16 in total, giving margin 60%, break-even CPA USD 24 and break-even ROAS 1.67.`,
            },
            {
              prompt: `Write your value proposition in one sentence, then rewrite it so a stranger could check every part of it.`,
              answer: `A good rewrite replaces vague words (eco-friendly, premium, best) with things a buyer can verify: materials, quantities, time saved, a guarantee. Fernway before: "Eco-friendly cleaning, made simple." After: "One glass bottle for life and cleaning tablets that dissolve in tap water; refills post through your letterbox for USD 18."`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why can a ROAS of 1.5 lose money?',
          answerOutline: 'ROAS counts revenue, not profit. If the contribution margin is below 1/1.5 = 67%, the contribution from those sales is less than the ad spend.',
        },
        {
          question: 'What costs belong in contribution, and which do not?',
          answerOutline: 'Costs that come with each order: product, packaging, shipping, payment fees, returns. Fixed costs such as software, rent and salaries are left out because they do not change with one more order.',
        },
        {
          question: 'How is a target CPA different from a break-even CPA?',
          answerOutline: 'Break-even CPA is the contribution per order, the most you can pay without losing money. Target CPA is lower by the profit you want per order.',
        },
      ],
      quiz: [
        {
          question: 'A product sells for an average of USD 60 per order, and variable costs are USD 33 per order. What is the break-even ROAS?',
          options: ['1.82', '0.45', '2.00', '2.22'],
          answer: 3,
          explanation: 'Contribution $= 60 - 33 =$ USD 27, a margin of $45\\%$. Break-even ROAS $= 60/27 = 1/0.45 \\approx 2.22$. 1.82 is $60/33$, which divides by the cost instead of the contribution, and 0.45 is the margin itself.',
        },
        {
          question: 'A campaign spends USD 900 and produces 30 orders with an AOV of USD 50. The contribution margin is 55%. What is true?',
          options: [
            'ROAS is 1.67 and the campaign makes money, because ROAS is above 1',
            'CPA is USD 30 against a break-even CPA of USD 27.50, so first orders lose money',
            'CPA is USD 27.50 and first orders break even exactly',
            'ROAS is 0.6, so the campaign loses USD 360',
          ],
          answer: 1,
          explanation: 'CPA $= 900/30 =$ USD 30. Break-even CPA $= 50 \\times 0.55 =$ USD 27.50. Each order loses USD 2.50, USD 75 in all. ROAS is $1{,}500/900 \\approx 1.67$, which is below the break-even ROAS of $1/0.55 \\approx 1.82$, so "ROAS above 1" is the trap.',
        },
        {
          question: 'Which change raises the break-even CPA without changing anything about the ads?',
          options: [
            'Raising the click-through rate',
            'Cutting the CPM',
            'Raising the average order value with a bundle while costs per order stay the same',
            'Increasing the daily budget',
          ],
          answer: 2,
          explanation: 'Break-even CPA is the contribution per order, so it rises with order value or with lower variable costs. Better CTR or a lower CPM lowers the *actual* CPA, which also helps, but leaves the break-even line where it was. Budget changes neither.',
        },
      ],
    },
    {
      slug: 'how-brands-grow',
      title: 'How brands grow: availability, reach and the long and the short of it',
      summary:
        'The best evidence on how brands grow says reach many category buyers, be easy to recall and easy to buy, and balance long-term brand building with short-term sales activation.',
      estimatedMinutes: 95,
      objectives: [
        'Explain penetration, light buyers and double jeopardy from the Ehrenberg-Bass research',
        'Define mental availability, category entry points and physical availability',
        'Contrast brand building with sales activation and state the 60:40 finding with its limits',
        'Apply the evidence to a small direct-to-consumer brand with a performance budget',
      ],
      concepts: [
        'Penetration versus loyalty',
        'Light buyers',
        'Double jeopardy',
        'Mental availability',
        'Category entry points',
        'Physical availability',
        'Distinctive brand assets',
        'Brand building versus sales activation',
      ],
      explanation: `Two bodies of evidence shape modern advertising strategy, and both push against instincts that performance marketers often have.

**The Ehrenberg-Bass Institute** (Byron Sharp, *How Brands Grow*, and Jenni Romaniuk) studied buying data across many categories and countries. Its main findings:

- Brands grow mainly by increasing **penetration**, the number of people who buy them, not by making existing buyers more loyal.
- Most of a brand's buyers are **light buyers** who buy it rarely. You cannot grow by talking only to your best customers.
- **Double jeopardy**: small brands have far fewer buyers, and those buyers are also slightly less loyal. Low loyalty is a symptom of being small, not a separate problem.

The levers are **mental availability**, the chance your brand comes to mind in buying situations, and **physical availability**, how easy it is to find and buy. Romaniuk's **category entry points** are the cues that start a purchase: "the spray ran out", "guests are coming", "I'm trying to use less plastic". Ads build mental availability by linking your brand to those cues, using **distinctive brand assets** (a colour, a shape, a phrase) used consistently so people know the ad is yours without reading the name.

**Les Binet and Peter Field** (*The Long and the Short of It*, IPA) analysed hundreds of advertising effectiveness case studies. They separate **brand building**, broad-reach, emotional work whose effects grow slowly and last, from **sales activation**, targeted, rational, offer-led work that produces a quick sales spike that fades. On average across their cases, profit was greatest with about 60% of spend on brand building and 40% on activation. They are clear that the split is an average that varies by category and by the brand's situation, not a law.

**What this means for a small DTC brand.** Maya cannot afford a TV campaign, and almost all her budget will be measured as performance advertising. You can still apply the evidence:

- Prefer broad reach of category buyers over narrow targeting of people who already love you.
- Make every ad recognisably yours: the same colour, bottle shot, voice and phrase.
- Link the brand to two or three entry points, not twenty.
- Expect short-term metrics to under-credit ads that build memory, and keep some spend for them.

The critics' main point is that this evidence comes mostly from large consumer brands, so treat it as strong defaults rather than rules for every case.`,
      resources: [
        {
          title: 'Ehrenberg-Bass Institute for Marketing Science',
          url: 'https://marketingscience.info/',
          type: 'article',
          cost: 'free',
          provider: 'University of South Australia',
          note: 'The research institute behind How Brands Grow. Its articles summarise the laws of growth, mental availability and category entry points.',
          primary: true,
        },
        {
          title: 'The Long and the Short of It (presentation)',
          url: 'https://ipa.co.uk/knowledge/documents/the-long-and-the-short-of-it-presentation',
          type: 'article',
          cost: 'free',
          provider: 'IPA (Binet and Field)',
          note: 'The authors\' own slides on brand building, activation and the 60:40 finding.',
        },
        mitOcw,
      ],
      exercises: [
        {
          slug: 'penetration-or-frequency',
          title: 'Grow by penetration or by frequency?',
          prompt: `A brand has 50,000 buyers a year who each buy 1.6 times at USD 20, so annual sales are $50{,}000 \\times 1.6 \\times 20 =$ USD 1.6 million. It wants 25% more sales.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `How many purchases per buyer would it need if the number of buyers stayed the same?`, answer: `$1.6 \\times 1.25 = 2.0$ purchases per buyer.` },
            { prompt: `How many buyers would it need if purchase frequency stayed at 1.6?`, answer: `$50{,}000 \\times 1.25 = 62{,}500$ buyers, 12,500 more.` },
            { prompt: `Which route does the Ehrenberg-Bass evidence say is more typical of growing brands, and why?`, answer: `Penetration. Across categories, brands that grow mostly gain buyers while purchase frequency moves little, and a bigger brand's loyalty rises only slightly (double jeopardy). So expect most of the 25% to come from new, mostly light, buyers.` },
          ],
        },
        {
          slug: 'entry-points-and-assets',
          title: 'Category entry points and distinctive assets',
          prompt: `Think about how people come to buy in your category.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `List eight category entry points for cleaning sprays, then choose the two Fernway should own in its ads.`,
              answer: `Possible entry points: the bottle ran out; moving into a new flat; guests coming over; a new baby; spring cleaning; noticing plastic waste in the recycling bin; a bathroom that smells; a gift for a new home. Good choices are common and fit the product's strengths, for example "the bottle ran out" (frequent, and the refill is the answer) and "noticing plastic waste" (matches the point of difference).`,
            },
            {
              prompt: `For your own product, name three distinctive assets you will use in every ad and two entry points you will link the brand to.`,
              answer: `A good answer chooses assets that are ownable and repeatable (a colour, a shape, a sound, a phrase, a founder's face), not generic ones (a smiling customer, a leaf). Fernway: the green-tinted glass bottle always shot from the same angle, the tablet-dropping-into-water moment, and the line "One bottle. For good." Entry points: "the spray ran out" and "moving into a new place".`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is double jeopardy, and what does it imply for a small brand trying to fix low loyalty?',
          answerOutline: 'Small brands have fewer buyers who are also slightly less loyal. Low loyalty is mainly a consequence of small size, so the fix is more buyers (penetration), not loyalty schemes.',
        },
        {
          question: 'What is the difference between mental and physical availability?',
          answerOutline: 'Mental availability: how likely the brand is to come to mind in buying situations. Physical availability: how easy it is to find and buy (distribution, stock, site, checkout).',
        },
        {
          question: 'What does the 60:40 finding claim, and what does it not claim?',
          answerOutline: 'Across the IPA cases, profit was greatest on average with about 60% brand building and 40% activation. It is an average that varies by category and situation, not a rule that fits every brand.',
        },
      ],
      quiz: [
        {
          question: 'A brand\'s sales = buyers $\\times$ purchases per buyer $\\times$ price. It has 80,000 buyers buying 2.5 times a year at USD 12. Growth of 20% is wanted, all from new buyers. How many buyers does it need?',
          options: ['96,000', '100,000', '80,000', '84,000'],
          answer: 0,
          explanation: 'With frequency and price unchanged, sales scale with buyers: $80{,}000 \\times 1.2 = 96{,}000$. 100,000 adds 20,000 by mistake (25%), and 84,000 adds only 5%.',
        },
        {
          question: 'Which pair is correctly matched?',
          options: [
            'Mental availability: the product is in stock at more shops',
            'Physical availability: the brand comes to mind when the spray runs out',
            'Category entry point: a cue such as "guests are coming" that starts a purchase',
            'Distinctive asset: a discount code that changes every week',
          ],
          answer: 2,
          explanation: 'A category entry point is a situation or need that triggers buying in the category. Stock in shops is *physical* availability and coming to mind is *mental* availability, so the first two are swapped. A distinctive asset must be consistent to be recognised, so a weekly-changing code is the opposite.',
        },
        {
          question: 'A founder sees that ads aimed at existing customers have the best ROAS and moves all spend to them. What does the Ehrenberg-Bass evidence warn?',
          options: [
            'Nothing: the best ROAS should always get the budget',
            'Existing customers are illegal to retarget',
            'Loyal customers never respond to ads',
            'Growth comes mostly from reaching new, often light buyers; retargeting buyers who would have bought anyway can look efficient while growing nothing',
          ],
          answer: 3,
          explanation: 'Ads to existing customers often get credit for purchases that would have happened anyway, so their ROAS flatters them. Brands grow mainly by penetration, so starving reach to new category buyers stalls growth. Module 7 shows how to test this with incrementality experiments.',
        },
      ],
    },
  ],
  project: {
    slug: 'product-fact-sheet',
    title: 'Your product fact sheet',
    description: `Build the document every later module will extend: a two-page fact sheet for your product. It should let a stranger understand what you sell, to whom, against what, and what you can afford to pay for a customer.`,
    deliverables: [
      'The 4Ps for your product, with the weakest P identified and the evidence for it',
      'Two or three candidate segments with a rough size for each and the one you will target first',
      'A positioning statement naming the real competitive alternative',
      'A unit economics table: AOV, every variable cost, contribution margin, break-even CPA, break-even ROAS and a target CPA',
      'Three distinctive brand assets and two category entry points you will use',
    ],
    estimatedHours: 2,
    stretchGoals: ['Draw a perceptual map of your category on two attributes buyers care about and mark where you want to be'],
  },
};

const m02: ModuleInput = {
  slug: 'customer-and-market-research',
  title: 'Customer and Market Research',
  description:
    'Find the message before you write the ad: interview customers about real past behaviour, mine reviews for their words, size the market without fooling yourself, and study what competitors already run.',
  lessons: [
    {
      slug: 'customer-interviews-and-jobs-to-be-done',
      title: 'Customer interviews and jobs to be done',
      summary:
        'Ask about what people actually did, not what they say they would do, and frame what you learn as the progress they were trying to make.',
      estimatedMinutes: 75,
      objectives: [
        'Plan and run a customer interview that avoids leading and hypothetical questions',
        'Rewrite bad interview questions into questions about specific past behaviour',
        'Describe a purchase as a job to be done with functional, emotional and social dimensions',
        'Use the forces of progress (push, pull, anxiety, habit) to find ad angles',
      ],
      concepts: [
        'Past behaviour over future intentions',
        'Leading questions',
        'Compliments as noise',
        'Job to be done',
        'Functional, emotional and social dimensions',
        'Forces of progress: push, pull, anxiety, habit',
        'Switching moment',
      ],
      explanation: `The cheapest way to make a better ad is to know what your buyers were thinking when they bought. You find that out by talking to them, and the hard part is not fooling yourself.

**Ask about the past, not the future.** "Would you buy a refillable spray?" invites a polite yes that costs the speaker nothing. "When did you last buy a cleaning spray? Where? What did you pay? What did you do with the old bottle?" gets facts. Rob Fitzpatrick's *The Mom Test* sums it up: talk about their life rather than your idea, ask about specifics in the past, and listen more than you talk. Compliments ("what a great idea") are noise. Money, time and effort already spent are signal.

**Avoid leading questions.** "Don't you hate plastic waste?" tells the person the right answer. Ask "What, if anything, bothers you about the cleaning products you use now?" and see whether plastic comes up unprompted. If it does not, that tells you something important about your message.

**Jobs to be done.** Clayton Christensen argued that people "hire" a product to make progress in a particular situation. The job has a **functional** dimension (clean the kitchen counter), an **emotional** one (feel I am not adding to the plastic problem) and a **social** one (a counter I'm not embarrassed by when friends visit). Ads that name the situation and the progress feel written for the viewer.

**The forces of progress** explain switching. A **push** away from the current way (the recycling bin overflows with bottles), a **pull** towards the new one (a beautiful bottle that lasts), against **anxiety** about the new (will tablets clean as well?) and **habit** (I always grab the supermarket spray). Every force is an ad angle: dramatise the push, show the pull, answer the anxiety with proof, and make switching easy enough to beat habit.

**Who to interview.** Recent buyers (what tipped them?), people who looked and did not buy (what stopped them?) and people who switched away. Five to ten conversations usually reveal the main patterns. Record or take verbatim notes, because their exact words become your copy in the next lesson.

Read YC's guide to talking to users, then Christensen's article for the jobs framing.`,
      resources: [
        {
          title: 'How to Talk to Users',
          url: 'https://www.ycombinator.com/library/Iq-how-to-talk-to-users',
          type: 'article',
          cost: 'free',
          provider: 'Y Combinator',
          note: 'A short, practical guide to interviewing customers about past behaviour.',
          primary: true,
        },
        {
          title: 'Know Your Customers\' "Jobs to Be Done"',
          url: 'https://hbr.org/2016/09/know-your-customers-jobs-to-be-done',
          type: 'article',
          cost: 'freemium',
          provider: 'Harvard Business Review (Christensen, Hall, Dillon and Duncan)',
          note: 'The jobs-to-be-done framing in the authors\' own words. HBR allows a few free articles a month.',
        },
        {
          title: 'The Mom Test',
          url: 'https://www.momtestbook.com/',
          type: 'textbook',
          cost: 'paid',
          provider: 'Rob Fitzpatrick',
          note: 'A short book on asking questions that even your mother cannot lie to you about. The YC guide covers the essentials for free.',
        },
      ],
      exercises: [
        {
          slug: 'fix-the-questions',
          title: 'Fix the interview questions',
          prompt: `Maya drafted these questions for Fernway interviews. Say what is wrong with each and rewrite it as a question about specific past behaviour.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `"Would you switch to a refillable spray if it cost the same?"`, answer: `Hypothetical and about the future, so it invites a polite yes. Better: "Tell me about the last time you bought a cleaning spray. What did you buy, where, and what did it cost?"` },
            { prompt: `"Don't you think plastic bottles are wasteful?"`, answer: `Leading: it tells them the answer. Better: "What do you do with empty cleaning bottles? Has that ever bothered you?" and notice whether waste comes up on its own.` },
            { prompt: `"How much would you pay for our kit?"`, answer: `People are poor at pricing hypothetical products and anchor on whatever you suggest. Better: "What have you spent on cleaning products in the last month? Have you ever paid more for a version you thought was better? What was it?"` },
            { prompt: `"Do you like our bottle design?"`, answer: `Fishes for a compliment, which is noise. Better: show nothing and ask "What did you look at before you bought your current spray?" or, with a past buyer, "What made you pick Fernway over the alternatives you looked at?"` },
          ],
        },
        {
          slug: 'forces-of-progress',
          title: 'Map the forces of progress',
          prompt: `Use the four forces to turn interview notes into ad angles.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `From these Fernway interview quotes, classify each as push, pull, anxiety or habit: (1) "The recycling bin is half spray bottles." (2) "I wasn't sure a tablet would get grease off the hob." (3) "The glass bottle looks nice enough to leave out." (4) "I just grab whatever's on offer at the supermarket."`,
              answer: `(1) Push, away from the current way. (2) Anxiety about the new way. (3) Pull towards the new way. (4) Habit. Ad angles: show the overflowing bin (push), show grease wiped off a hob in one pass (answers anxiety), show the bottle on a tidy counter (pull), and make the first kit easy and low-risk, for example with a guarantee (beats habit).`,
            },
            {
              prompt: `Interview at least five people about the last time they bought in your category. Write the job to be done (functional, emotional, social) and one quote for each force.`,
              answer: `A good answer quotes real people verbatim, separates what they did from what they said they would do, and finds at least one surprise that contradicts your assumptions. A weak answer has only compliments or hypothetical answers. The Fernway job: "When the spray runs out, help me clean the kitchen quickly (functional) without adding another plastic bottle to the bin (emotional), with something that looks good on the counter (social)."`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why are questions about future behaviour unreliable in customer interviews?',
          answerOutline: 'Saying yes costs nothing and people want to be polite or consistent with an ideal self. Past behaviour (what they bought, paid, did) reveals what they actually value.',
        },
        {
          question: 'What are the three dimensions of a job to be done?',
          answerOutline: 'Functional (the practical task), emotional (how the person wants to feel) and social (how they want to be seen).',
        },
        {
          question: 'How does each force of progress become an ad angle?',
          answerOutline: 'Dramatise the push, show the pull, answer the anxiety with proof, and lower the effort of switching to beat habit (offers, guarantees, simple first steps).',
        },
      ],
      quiz: [
        {
          question: 'Which interview question will give the most reliable evidence about what a person values?',
          options: [
            '"Tell me about the last time you replaced your cleaning spray. What did you buy and why that one?"',
            '"Would you pay USD 36 for a refillable kit?"',
            '"On a scale of 1 to 10, how much do you care about plastic waste?"',
            '"Don\'t you find supermarket sprays wasteful?"',
          ],
          answer: 0,
          explanation: 'It asks about a specific past purchase, which reveals real choices and trade-offs. The price question is hypothetical, the rating invites people to describe their ideal self, and the last one is leading.',
        },
        {
          question: 'An interviewee says: "I liked the idea, but I worried the tablets would leave streaks on the mirror." Which force of progress is this, and what should an ad do with it?',
          options: [
            'Push: show how bad the current product is',
            'Habit: offer a discount',
            'Pull: show the bottle looking beautiful',
            'Anxiety: show proof, such as a streak-free mirror wiped on camera, or a guarantee',
          ],
          answer: 3,
          explanation: 'Worry about whether the new way will work is **anxiety**, and it stops people who already want to switch. The answer is proof and risk reversal. Showing a nice bottle (pull) does not address the doubt.',
        },
        {
          question: 'Five buyers in a row describe Fernway as "the one that fits in a small flat", and none mentions plastic. What is the best response?',
          options: [
            'Ignore it: the brand is about plastic, so keep the plastic message',
            'Test an ad angle built on space and tidiness for small homes alongside the plastic angle',
            'Stop interviewing until more people mention plastic',
            'Conclude that plastic waste is irrelevant to every customer',
          ],
          answer: 1,
          explanation: 'Interviews are for finding the angle buyers actually use, which may differ from the founder\'s. Five unprompted mentions justify testing that angle. Five interviews cannot prove plastic is irrelevant to everyone, so keep both and let a test decide.',
        },
      ],
    },
    {
      slug: 'voice-of-customer-and-message-mining',
      title: 'Voice of customer and message mining',
      summary:
        'Collect the exact words customers use, in reviews, comments and conversations, cluster them into themes, and let the strongest themes become hooks and proof.',
      estimatedMinutes: 75,
      objectives: [
        'Collect voice-of-customer data from reviews, forums, support messages and interviews',
        'Code quotes into themes with an affinity diagram and count how often each appears',
        'Pick hooks, objections and proof points from the themes',
        'Explain the limits of review data as evidence',
      ],
      concepts: [
        'Voice of customer (VoC)',
        'Review mining, especially 2-4 star reviews of competitors',
        'Verbatim language',
        'Affinity diagram',
        'Theme frequency',
        'Objection list',
        'Selection bias in reviews',
      ],
      explanation: `**Voice of customer (VoC)** is the collection of what customers say in their own words. Its value for advertising is simple: people respond to ads that sound like the thoughts already in their heads. "Streak-free" is marketer language. "My mirror finally doesn't look smeary in the morning light" is a customer's, and it makes a better hook.

**Where to find it:**

- Your own reviews, support emails, return reasons and post-purchase surveys ("What nearly stopped you buying?").
- **Competitors' reviews**, especially the 2 to 4 star ones on large marketplaces. Five-star reviews are vague praise and one-star reviews are often about delivery. The middle ratings say what people wanted and did not get, which is your opportunity.
- Forums and comment threads where people discuss the problem rather than any brand.
- Comments on your own and competitors' ads, which show objections in real time.

**Mining the text.** Copy quotes verbatim into a spreadsheet, one per row, with the source. Then code them. An **affinity diagram**, from user research, groups notes by similarity until themes emerge: "smell", "streaks", "price per bottle", "clutter", "plastic guilt", "will it work?". Count how many quotes fall into each theme. Frequency is a rough guide to importance, and the most vivid quote in each theme is a candidate headline.

**Turn themes into ad material:**

| Theme | Use in the ad |
|---|---|
| A desire customers repeat | Hook or headline in their words |
| A doubt or objection | Something the ad must answer with proof |
| A specific result | Proof point, such as a before and after or a number |

**Limits.** Reviews come from people motivated enough to write them, which over-represents the delighted and the angry (selection bias). A theme's share of reviews is not its share of all buyers. Some reviews are fake, and the FTC now bans buying or writing them (Module 10). So treat VoC as a source of language and hypotheses, then test the angles with real ads.

**Privacy and honesty.** Use themes and paraphrases freely, but get permission before quoting a named customer in an ad, and never edit a review to change its meaning.

Read the OpenStax section on research types for the vocabulary, then the NN/g guide to affinity diagrams and apply it to 50 quotes.`,
      resources: [
        {
          title: 'Affinity Diagramming: Collaboratively Sort UX Findings and Design Ideas',
          url: 'https://www.nngroup.com/articles/affinity-diagram/',
          type: 'article',
          cost: 'free',
          provider: 'Nielsen Norman Group',
          note: 'How to cluster quotes into themes. Works the same in a spreadsheet as on sticky notes.',
          primary: true,
        },
        openstax('6-1-marketing-research-and-big-data', 'Marketing research and big data', 'Primary and secondary research, and where customer feedback fits.'),
      ],
      exercises: [
        {
          slug: 'code-the-quotes',
          title: 'Code twelve quotes',
          prompt: `Here are twelve review snippets from two competing cleaning products. Group them into themes, count each theme, and pick a hook.

1. "Smells like a hospital." 2. "Works but I hate buying a new bottle every month." 3. "Leaves streaks on my glass shower door." 4. "Bottle leaked in my cupboard." 5. "So much plastic for something that's mostly water." 6. "Streaky on mirrors no matter how I wipe." 7. "The scent gives me a headache." 8. "Why am I paying to ship water?" 9. "Streaks on the oven door." 10. "Strong chemical smell, had to open a window." 11. "My bin is full of these bottles." 12. "Fine on counters, useless on glass."`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Sort the quotes into themes and count each theme.`, answer: `Streaks on glass: 3, 6, 9, 12 (4). Harsh smell: 1, 7, 10 (3). Plastic and repeat buying: 2, 5, 11 (3). Shipping water: 8 (1). Leaks: 4 (1). Reasonable people may merge "shipping water" into the plastic theme, giving 4.` },
            { prompt: `Which theme is the best opportunity for Fernway, and what hook would you write in customers' words?`, answer: `Streaks on glass is the largest theme and Fernway claims streak-free glass, so it is the best opportunity *if the claim is substantiated*. A hook in customers' words: "Streaky mirror no matter how you wipe?" The plastic theme is the natural second angle, for example "Your bin doesn't need another spray bottle."` },
            { prompt: `Name one reason the counts may mislead.`, answer: `Reviews over-represent strong feelings and people who write reviews; twelve quotes from two products is tiny; and the themes depend on how you coded them. The counts suggest which angles to test, not how all buyers feel.` },
          ],
        },
        {
          slug: 'your-voc-sheet',
          title: 'Build your voice-of-customer sheet',
          prompt: `Collect at least 50 verbatim quotes about your category from at least three sources.`,
          kind: 'data-analysis',
          difficulty: 2,
          parts: [
            {
              prompt: `Code them into themes, count them, and list the top three themes with the best quote for each.`,
              answer: `A good sheet has one quote per row with its source and date, themes that are specific ("streaks on glass", not "quality"), and counts. The best quotes are vivid and concrete. Fernway's top three: streaks on glass ("streaky on mirrors no matter how I wipe"), plastic guilt ("my bin is full of these bottles") and smell ("had to open a window").`,
            },
            {
              prompt: `Write the five objections your ads will have to answer, each with the proof you have or still need.`,
              answer: `A good list states each objection in the customer's words and pairs it with proof that exists today (a test, a demo, a guarantee, reviews), marking any claim you cannot yet support. Fernway: "Will tablets really clean?" (demo video; independent lab test still needed before claiming "as effective as"); "Glass will break" (thick glass and a silicone sleeve, shown in a drop demo); "It's expensive" (cost per refill compared with a supermarket bottle); "Refills will be a hassle" (letterbox delivery); "Smell?" (unscented option).`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why are 2 to 4 star reviews of competitors especially useful?',
          answerOutline: 'They describe what buyers wanted and did not get, in specific terms. Five-star reviews are vague and one-star reviews are often about delivery or one-off problems.',
        },
        {
          question: 'What is an affinity diagram used for here?',
          answerOutline: 'Grouping verbatim quotes by similarity until themes emerge, so you can count and compare themes and pick hooks, objections and proof.',
        },
        {
          question: 'Why is the share of reviews mentioning a theme not the share of all buyers who care about it?',
          answerOutline: 'Selection bias: reviewers are self-selected and skew to strong feelings, some reviews are fake, and coding choices affect counts.',
        },
      ],
      quiz: [
        {
          question: 'You code 200 competitor reviews: 46 mention streaks, 30 mention smell, 24 mention price. What share of the reviews mention streaks, and what can you conclude?',
          options: [
            '23%; streaks are a common complaint worth testing as an angle',
            '46%; nearly half of all buyers in the category hate streaks',
            '23%; exactly 23% of all buyers will respond to a streaks ad',
            '46%; streaks are the only theme worth using',
          ],
          answer: 0,
          explanation: '$46/200 = 23\\%$. That makes streaks a strong candidate angle, not a measured share of all buyers: reviewers are self-selected and over-represent strong feelings. 46% confuses the count with a percentage.',
        },
        {
          question: 'Which source of customer language is most likely to show objections to your offer as people see your ad?',
          options: ['Your five-star reviews', 'A government statistics table', 'Your own product description', 'Comments under your running ads'],
          answer: 3,
          explanation: 'Ad comments are written by people who have just seen the ad and are deciding, so they surface doubts ("is this just water?") in real time. Five-star reviews come from people who already bought, and your product description is your language, not theirs.',
        },
        {
          question: 'Which is the best use of a vivid customer review in an ad?',
          options: [
            'Edit it to mention a benefit the customer did not mention, to make it stronger',
            'Write a similar review yourself and post it under a made-up name',
            'Use the customer\'s phrasing as a hook, and quote them by name only with permission',
            'Quote it alongside a claim the product has never been tested for',
          ],
          answer: 2,
          explanation: 'Customer phrasing is valuable copy. Quoting someone by name needs permission, editing a review to change its meaning is deceptive, and writing fake reviews is banned by the FTC\'s 2024 rule on reviews and testimonials. Claims still need substantiation whoever says them.',
        },
      ],
    },
    {
      slug: 'surveys-and-market-sizing',
      title: 'Surveys and market sizing',
      summary:
        'Write survey questions that do not bias the answer, know how precise a sample can be, and size a market from the bottom up rather than from a flattering percentage of a big number.',
      estimatedMinutes: 85,
      objectives: [
        'Write neutral, single-barrelled survey questions with sensible answer options',
        'Compute and interpret the margin of error of a survey proportion',
        'Recognise sampling and response biases in marketing surveys',
        'Size a market bottom up as TAM, SAM and SOM and say which assumptions matter',
      ],
      concepts: [
        'Leading and double-barrelled questions',
        'Sampling frame and sampling bias',
        'Margin of error',
        'Stated versus revealed preference',
        'Post-purchase survey ("how did you hear about us?")',
        'TAM, SAM, SOM',
        'Bottom-up sizing',
      ],
      explanation: `Interviews tell you *why*; surveys tell you *how many*, if you ask well.

**Writing questions.** Pew Research Center, which writes surveys for a living, stresses neutral wording, one idea per question and answer options that cover every case. Common faults:

- **Leading**: "How much do you love our eco-friendly kit?"
- **Double-barrelled**: "Is the kit affordable and easy to use?" (two questions, one answer).
- **Missing options**: no "none of these" or "I don't know".
- **Stated preference**: "Would you buy...?" overstates behaviour, as with interviews.

One survey every small brand should run is a **post-purchase survey**: "How did you first hear about us?" with an open text box or a short list. It is imperfect, because people forget, but it catches channels that tracking misses, such as a friend's recommendation or a podcast.

**How precise is a survey?** For a proportion $\\hat p$ from a random sample of $n$ people, the 95% **margin of error** is approximately

$$\\text{MOE} = 1.96\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}$$

If 30% of 400 respondents say they refill products at home, MOE $= 1.96\\sqrt{0.3 \\times 0.7/400} \\approx 0.045$, so the true figure is plausibly 25.5% to 34.5%. To halve the margin of error you need four times the sample. And the formula assumes a *random* sample. Surveying your Instagram followers is not random: they already like you. That **sampling bias** is not reduced by asking more of them.

**Market sizing.** You will see three layers:

- **TAM** (total addressable market): everyone who buys in the category.
- **SAM** (serviceable available market): the part you can actually serve with your product, price and channel.
- **SOM** (serviceable obtainable market): what you can realistically win in the next few years.

Size **bottom up**: number of buyers you can reach $\\times$ purchases per year $\\times$ price. "1% of a USD 20 billion market" is top-down and tells you nothing about how you will win those sales. For Fernway, a made-up SAM of 5 million US households already buying refill cleaning products, at USD 72 in a first year (a kit and two refills), is USD 360 million. Winning 0.1% of them, 5,000 households, would be USD 360,000 of first-year revenue. For an advertiser, the useful output is not the big number but the assumption you can test cheaply: can ads reach those households at a cost per customer below your break-even?

Read Pew's guide to writing questions, then size your own market bottom up.`,
      resources: [
        {
          title: 'Writing Survey Questions',
          url: 'https://www.pewresearch.org/our-methods/u-s-surveys/writing-survey-questions/',
          type: 'article',
          cost: 'free',
          provider: 'Pew Research Center',
          note: 'How professionals word questions and order answers to avoid bias.',
          primary: true,
        },
        openstax('6-1-marketing-research-and-big-data', 'Marketing research and big data', 'The research process and the difference between primary and secondary data.'),
      ],
      exercises: [
        {
          slug: 'margin-of-error',
          title: 'How sure is the survey?',
          prompt: `Use the 95% margin-of-error formula from the lesson.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `In a random sample of 400 people, 30% say they refill some household product. Give the margin of error and the plausible range.`, answer: `$1.96\\sqrt{0.3 \\times 0.7/400} = 1.96 \\times 0.0229 \\approx 0.045$, so about $\\pm 4.5$ points: roughly 25.5% to 34.5%.` },
            { prompt: `How many respondents would halve that margin of error?`, answer: `Four times as many: 1,600. The margin shrinks with $1/\\sqrt{n}$.` },
            { prompt: `Maya instead surveys 2,000 of her Instagram followers and 60% say they refill. Why is this not better evidence about the US market?`, answer: `The sample is not random: followers already chose an eco refill brand, so they over-represent refillers. A larger biased sample gives a more precise estimate of the wrong population. The margin-of-error formula does not account for bias.` },
          ],
        },
        {
          slug: 'size-your-market',
          title: 'Size a market bottom up',
          prompt: `Build TAM, SAM and SOM from counts you can defend.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Fernway: with a SAM of 5 million households at USD 72 per household in the first year, what is the SAM in dollars, and what revenue would 0.1% of it represent?`, answer: `SAM $= 5{,}000{,}000 \\times 72 =$ USD 360 million. 0.1% is 5,000 households, or USD 360,000 in first-year revenue.` },
            {
              prompt: `For your product, write each step of a bottom-up estimate (who, how many, how often, what price) with the source of each number, and say which number you are least sure of.`,
              answer: `A good answer uses counts from a named source (a census table, an industry report, platform audience estimates) rather than a percentage of a big market figure, states purchases per year and price separately, and flags the weakest assumption honestly. For Fernway the weakest is how many households would pay a premium for refills; an ad test is the cheapest way to check it.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is a double-barrelled question, and how do you fix it?',
          answerOutline: 'A question that asks two things with one answer ("affordable and easy to use?"). Split it into two questions.',
        },
        {
          question: 'Does a bigger sample fix sampling bias?',
          answerOutline: 'No. Margin of error falls with sample size, but bias from a non-random sample stays. You get a precise estimate of the wrong population.',
        },
        {
          question: 'Why prefer bottom-up market sizing?',
          answerOutline: 'It is built from buyers, frequency and price that you can check and act on; top-down "1% of a big market" hides how you would win the sales.',
        },
      ],
      quiz: [
        {
          question: 'A random sample of 1,000 people finds 50% agree with a statement. What is the approximate 95% margin of error?',
          options: ['About 1.6 points', 'About 3.1 points', 'About 5 points', 'About 0.05 points'],
          answer: 1,
          explanation: '$1.96\\sqrt{0.5 \\times 0.5/1000} = 1.96 \\times 0.0158 \\approx 0.031$, about $\\pm 3.1$ points. 1.6 points is one standard error without the 1.96, and 0.05 points confuses a fraction with percentage points.',
        },
        {
          question: 'Which survey question is the best written?',
          options: [
            '"How did you first hear about Fernway?" with options including "Other (please describe)"',
            '"Is Fernway affordable and easy to use?"',
            '"How much do you love our plastic-free kit?"',
            '"Would you recommend Fernway, as most customers do?"',
          ],
          answer: 0,
          explanation: 'It is neutral, asks one thing and lets people answer outside the list. The second is double-barrelled, the third is leading, and the fourth pressures people with a claim about others.',
        },
        {
          question: 'Which is a **bottom-up** market estimate?',
          options: [
            'The cleaning products market is USD 20 billion, and we will take 1%',
            'Our category is growing 8% a year',
            '200,000 reachable households that buy refills, buying 3 times a year at USD 18',
            'Our investors think the market is huge',
          ],
          answer: 2,
          explanation: 'Bottom-up builds revenue from buyers $\\times$ frequency $\\times$ price ($200{,}000 \\times 3 \\times 18 =$ USD 10.8 million). "1% of USD 20 billion" is top-down: it says nothing about who buys or how you reach them.',
        },
      ],
    },
    {
      slug: 'competitor-ad-research',
      title: 'Competitor ad research with ad libraries',
      summary:
        'Use the public ad libraries to see what competitors and adjacent brands are running, infer what probably works, and find the gap your message can own.',
      estimatedMinutes: 75,
      objectives: [
        'Search the Meta Ad Library, the Google Ads Transparency Center and TikTok\'s Creative Center',
        'Infer what is probably working from how long ads run and how many variations exist, and state the limits of that inference',
        'Tear down an ad into angle, hook, format, offer, proof and call to action',
        'Find an unclaimed angle or format in your category',
      ],
      concepts: [
        'Meta Ad Library',
        'Google Ads Transparency Center',
        'TikTok Creative Center',
        'Longevity as a weak signal of performance',
        'Ad teardown',
        'Swipe file',
        'Differentiation over imitation',
      ],
      explanation: `You can see almost every ad your competitors are running, for free.

- **Meta Ad Library** shows all ads currently running across Meta's apps for any Page, with start dates, the platforms used and the different versions. Ads about social issues, elections or politics stay in the library for seven years with spend and reach ranges; ordinary commercial ads are shown while active (as of 2026; Meta also shows more detail for ads delivered in the EU).
- **Google Ads Transparency Center** shows ads by advertiser across Search, YouTube and Display.
- **TikTok Creative Center** shows top-performing ads by industry and region, with some engagement data, plus trending sounds and hashtags.

**What can you infer?** An ad that has been running for months, especially one with many variations of the same idea, has *probably* been profitable enough to keep. That is a weak signal, not proof. A big brand may leave an ad running out of inertia, a new ad may be the next winner, and you cannot see their margins, targeting or results. Treat longevity as a hypothesis to test, not as a template.

**Tear down each ad** into the same parts so you can compare:

| Part | Question |
|---|---|
| Angle | Which job, pain or desire does it lead with? |
| Hook | What happens in the first line or first three seconds? |
| Format | Static image, carousel, video, UGC-style, founder, demo? |
| Offer | Price, discount, bundle, guarantee, free shipping? |
| Proof | Reviews, demo, numbers, press, certification? |
| Call to action | What does it ask you to do? |

Keep the best in a **swipe file**: screenshots or links with your teardown notes.

**Look for the gap.** If every competitor leads with "eco-friendly" and shows a flat-lay product photo, the space for Fernway is a different angle (small-flat tidiness, streak-free glass) or a different format (a demo of a tablet dissolving and cleaning a mirror). Copying the leader's ad makes you the cheaper version of them, and copying their wording or imagery can infringe copyright or trademark. Borrow structures, not executions.

Also search adjacent categories that sell to the same people (reusable bottles, refill shops) and big brands in your category, whose ads show which claims and entry points they think matter.

Open the Meta Ad Library now and search three competitors before reading further in the course.`,
      resources: [
        { ...adLibrary, primary: true },
        {
          title: 'Google Ads Transparency Center',
          url: 'https://adstransparency.google.com/',
          type: 'tool',
          cost: 'free',
          provider: 'Google',
          note: 'Search an advertiser to see its Search, YouTube and Display ads.',
        },
        {
          title: 'TikTok Creative Center',
          url: 'https://ads.tiktok.com/business/creativecenter/',
          type: 'tool',
          cost: 'free',
          provider: 'TikTok',
          note: 'Top ads by industry and region, with trending sounds and hashtags.',
        },
      ],
      exercises: [
        {
          slug: 'read-the-library',
          title: 'Read the signals in an ad library',
          prompt: `Maya finds a competitor in the Meta Ad Library with these active ads: Ad A, a founder video, started 7 months ago, with 14 versions; Ad B, a 20%-off product photo, started 4 days ago, 1 version; Ad C, a customer before-and-after carousel, started 3 months ago, 6 versions.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Which ad is most likely to be a proven performer, and why is that only a likely?`, answer: `Ad A: seven months of running and 14 versions of the same concept suggest it keeps earning its budget. It is only likely because she cannot see their results, margins or targeting, and long-running ads can also be inertia.` },
            { prompt: `What can she conclude about Ad B?`, answer: `Almost nothing yet. Four days and one version means it is a new test. If it is still running in a month with new versions, that becomes a signal.` },
            { prompt: `Name one thing she should borrow from Ad A and one she must not.`, answer: `Borrow the structure: a founder speaking to camera and the order of the argument. Do not copy the script, footage, music or brand assets, which are theirs and may be protected, and which would make Fernway look like a copy.` },
          ],
        },
        {
          slug: 'your-swipe-file',
          title: 'Build your swipe file',
          prompt: `Find 15 ads: five from direct competitors, five from adjacent categories, five from any brand you think advertises well.`,
          kind: 'data-analysis',
          difficulty: 2,
          parts: [
            {
              prompt: `Tear each down with the six-part table, then count which angles and formats dominate your category.`,
              answer: `A good swipe file records start date and number of versions for each ad, fills every column, and ends with counts, for example "9 of 10 category ads lead with eco claims; 7 are static product photos; none shows the product being used on glass". The counts are what reveal the gap.`,
            },
            {
              prompt: `Write the one angle and one format your ads will use that the category is not already crowded with, and the evidence from your research that buyers care about that angle.`,
              answer: `A good answer links the gap to evidence from interviews or VoC (not just "nobody does it", since sometimes nobody does it because it does not work). Fernway: angle "streak-free glass in one wipe", format a 15-second phone demo on a bathroom mirror; supported by the "streaks" theme being the largest in the review mining.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does the Meta Ad Library show for an ordinary commercial advertiser, as of 2026?',
          answerOutline: 'The ads a Page is currently running across Meta\'s apps, with start dates, platforms and versions. Social issue, election and political ads are kept for seven years with spend and reach ranges.',
        },
        {
          question: 'Why is a long-running competitor ad only weak evidence that it works?',
          answerOutline: 'You cannot see results, margins or targeting; it may run from inertia or for brand reasons; and what works for them may not work for you.',
        },
        {
          question: 'What is the risk of copying the category leader\'s ads?',
          answerOutline: 'You become the cheaper look-alike with no distinct position, you blur your own brand assets, and you risk infringing copyright or trademark. Borrow structures, not executions.',
        },
      ],
      quiz: [
        {
          question: 'In an ad library, which observation is the strongest (though still imperfect) sign that an ad has been working for the advertiser?',
          options: [
            'It has many likes on one version',
            'It started yesterday with a big discount',
            'It uses a famous song',
            'It has run for many months and the advertiser keeps adding new versions of the same concept',
          ],
          answer: 3,
          explanation: 'Advertisers usually stop paying for ads that lose money, so long life plus repeated iteration on one concept suggests it earns its budget. Likes can be bought or come from the wrong people, and a brand-new ad is an untested guess.',
        },
        {
          question: 'Every competitor\'s ad leads with "eco-friendly" over a product photo. Interviews show buyers care most about streaks on glass. What should Fernway test first?',
          options: [
            'A demo-led ad about streak-free glass, because it is backed by research and unclaimed in the category',
            'An "eco-friendly" product photo, because the whole category does it',
            'A copy of the biggest competitor\'s best ad with Fernway\'s logo',
            'No ads until a competitor tries the streaks angle',
          ],
          answer: 0,
          explanation: 'The best first test combines evidence that buyers care (interviews) with a gap in the category (nobody owns it). Following the crowd makes you interchangeable, and copying a competitor\'s ad is risky legally and strategically.',
        },
        {
          question: 'A competitor\'s ad has run for 8 months with 12 versions. Maya concludes "this ad is profitable, so the same ad will be profitable for us". What is the flaw?',
          options: [
            'There is no flaw: longevity proves profitability for any brand',
            'Ads that run long are always unprofitable',
            'Their margins, audience, brand and offer differ, and longevity only suggests the ad works for them',
            'Ad libraries do not show start dates',
          ],
          answer: 2,
          explanation: 'Longevity is a weak signal that an ad works *for that advertiser*, with their margin, brand awareness, offer and audience. It does not transfer automatically, which is why you test borrowed structures with your own execution.',
        },
      ],
    },
  ],
  project: {
    slug: 'research-dossier',
    title: 'Message research dossier',
    description: `Find the message for your ads from evidence. Combine interviews, voice-of-customer mining, a small survey and a competitor teardown into a dossier that ends with the angles you will test and the proof each one needs.`,
    deliverables: [
      'Notes from at least five customer or prospect interviews, with the job to be done and the four forces',
      'A voice-of-customer sheet of at least 50 verbatim quotes, coded into themes with counts',
      'A bottom-up SAM and SOM with sources for each number',
      'A swipe file of 15 ads with teardowns and counts of angles and formats',
      'A one-page summary: three angles to test, ranked, each with its evidence, hook in customers\' words and the proof it needs',
    ],
    estimatedHours: 3,
  },
};

const m03: ModuleInput = {
  slug: 'strategy-and-the-brief',
  title: 'Strategy and the Creative Brief',
  description:
    'Turn business goals into advertising objectives and numbers, set a budget that can actually teach you something, and write the one-page brief every ad will be made from.',
  lessons: [
    {
      slug: 'objectives-kpis-and-the-funnel',
      title: 'Objectives, KPIs and the funnel',
      summary:
        'Work down from a business goal to the numbers each stage of the funnel must hit, and choose metrics that measure progress rather than vanity.',
      estimatedMinutes: 75,
      objectives: [
        'Translate a business objective into marketing and advertising objectives',
        'Describe the funnel from awareness to retention and the metrics that belong to each stage',
        'Work backwards from a sales target to the clicks, impressions and budget it requires',
        'Separate decision metrics from vanity metrics',
      ],
      concepts: [
        'Business, marketing and communication objectives',
        'SMART objectives',
        'Funnel: awareness, consideration, conversion, retention',
        'KPI per funnel stage',
        'Leading and lagging indicators',
        'Vanity metrics',
        'Working backwards from a target',
      ],
      explanation: `Ads exist to serve a business objective, so start there and work down.

| Level | Fernway example |
|---|---|
| Business objective | Reach USD 10,000 of monthly revenue within six months, profitably |
| Marketing objective | Win 120 new customers a month at a cost per customer no higher than first-order contribution |
| Advertising objective | Make people who are cutting plastic see Fernway as the refill that actually cleans glass, and get them to buy a starter kit |

Good objectives are **SMART**: specific, measurable, achievable, relevant and time-bound. "Grow brand awareness" fails on every count except relevance.

**The funnel** is a simplification of how people move from not knowing you to buying again:

| Stage | Question | Typical metrics |
|---|---|---|
| Awareness | Did the right people see it? | Reach, frequency, CPM, video views |
| Consideration | Did they engage or want to know more? | Link CTR, landing page views, time on page |
| Conversion | Did they buy? | Conversion rate, CPA, ROAS |
| Retention | Did they come back? | Repeat rate, lifetime value |

Real people do not move in a straight line, and one ad can do several jobs. The funnel is still useful because it tells you **where** a campaign is failing. A low CTR is a creative or targeting problem. A good CTR with a low conversion rate is usually a landing page, price or offer problem.

**Work backwards from the target.** Fernway's test month gives a CPM of USD 12, a link CTR of 1.0% and a click-to-purchase conversion rate of 3.2%. To win 120 customers she needs $120/0.032 = 3{,}750$ clicks, $3{,}750/0.01 = 375{,}000$ impressions, and $375{,}000/1{,}000 \\times 12 =$ USD 4,500 of spend. That is a CPA of USD 37.50, well above her break-even of USD 24. The arithmetic tells her which rates must improve:

$$\\text{CPA} = \\frac{\\text{CPM}}{1{,}000 \\times \\text{CTR} \\times \\text{CVR}}$$

**Vanity metrics** look good and do not change decisions: likes, follower counts, impressions bought without regard to who saw them. **Leading indicators** (CTR, add-to-cart rate) move quickly and predict **lagging indicators** (purchases, profit), which are what you finally care about. A small advertiser should keep one number at the top of every report: contribution after ad spend.

Read the OpenStax section on the IMC planning process for the textbook framing.`,
      resources: [
        openstax('13-4-steps-in-the-imc-planning-process', 'Steps in the IMC planning process', 'Setting objectives and budgets inside a promotion plan.', true),
        openstax('16-3-metrics-used-to-evaluate-the-success-of-online-marketing', 'Metrics used to evaluate online marketing', 'Definitions of the online metrics used at each funnel stage.'),
      ],
      exercises: [
        {
          slug: 'work-backwards',
          title: 'Work backwards from 120 customers',
          prompt: `Fernway's rates: CPM USD 12, link CTR 1.0%, conversion rate 3.2%, break-even CPA USD 24.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `How much spend do 120 purchases require at these rates, and what is the CPA?`, answer: `Clicks $= 120/0.032 = 3{,}750$; impressions $= 3{,}750/0.01 = 375{,}000$; spend $= 375 \\times 12 =$ USD 4,500. CPA $= 4{,}500/120 =$ USD 37.50.` },
            { prompt: `At a CPA of exactly USD 24, how much could she spend on 120 customers?`, answer: `$120 \\times 24 =$ USD 2,880.` },
            { prompt: `Holding CPM and CTR fixed, what conversion rate would bring CPA down to USD 24? Holding CPM and conversion rate fixed, what CTR would?`, answer: `From $\\text{CPA} = \\text{CPM}/(1{,}000 \\times \\text{CTR} \\times \\text{CVR})$: CVR $= 12/(1{,}000 \\times 0.01 \\times 24) = 0.05$, so 5.0%. Or CTR $= 12/(1{,}000 \\times 0.032 \\times 24) = 0.015625$, about 1.56%. Usually a mix of smaller improvements in both is more realistic.` },
          ],
        },
        {
          slug: 'your-objectives',
          title: 'Your objective cascade',
          prompt: `Write the cascade for your own product.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write a SMART business objective, a marketing objective and an advertising objective, then the KPI and target for each funnel stage.`,
              answer: `A good cascade links each level to the one above, uses numbers and dates, and sets the conversion-stage target from your unit economics (target CPA at or below break-even, or below lifetime value if you can fund the wait). Fernway: business, USD 10,000 a month in revenue by June; marketing, 120 new customers a month at CPA at most USD 24; advertising, 1.5% link CTR and 4% conversion rate on the streak-free angle; retention, 35% of customers reordering within a year.`,
            },
            {
              prompt: `List three metrics you currently look at that are vanity metrics for your goal, and what you will look at instead.`,
              answer: `A good answer replaces each vanity metric with a decision metric. Examples: followers (replace with new customers from social), likes on ads (replace with link CTR and cost per purchase), total impressions (replace with reach among the target audience and frequency).`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does a high CTR with a very low conversion rate usually tell you?',
          answerOutline: 'The ad earns clicks but the landing page, price, offer or a mismatch between ad and page loses them. Look after the click before changing the ad.',
        },
        {
          question: 'Write the formula linking CPA to CPM, CTR and conversion rate.',
          answerOutline: 'CPA = CPM / (1,000 × CTR × CVR), with CTR and CVR as fractions.',
        },
        {
          question: 'What makes a metric a vanity metric?',
          answerOutline: 'It can look good without the business improving and it does not change any decision, for example likes or follower counts.',
        },
      ],
      quiz: [
        {
          question: 'An ad has a CPM of USD 15, a link CTR of 1.5% and a click-to-purchase conversion rate of 2.5%. What is the CPA?',
          options: ['USD 4.00', 'USD 40.00', 'USD 400', 'USD 0.38'],
          answer: 1,
          explanation: '$\\text{CPA} = 15/(1{,}000 \\times 0.015 \\times 0.025) = 15/0.375 =$ USD 40. USD 0.38 is the denominator itself, and USD 4 and USD 400 come from slipping a factor of ten in the percentages.',
        },
        {
          question: 'Which of these is a SMART advertising objective?',
          options: [
            'Increase brand awareness',
            'Go viral on Instagram',
            'Get as many likes as possible this year',
            'Acquire 120 new customers in March at a cost per purchase of at most USD 24',
          ],
          answer: 3,
          explanation: 'Only the last is specific, measurable and time-bound, and it is tied to the unit economics. The others cannot be checked or do not connect to the business.',
        },
        {
          question: 'An ad\'s CTR is excellent but almost nobody who clicks buys. Which stage of the funnel is failing, and where should you look first?',
          options: [
            'Conversion: the landing page, price, offer or the match between ad and page',
            'Awareness: the ad reached the wrong people, so increase reach',
            'Retention: customers are not coming back',
            'None: a high CTR means the campaign is working',
          ],
          answer: 0,
          explanation: 'The ad has done its job of earning clicks; people are lost after the click, at the **conversion** stage. Check the page, the price and offer, and whether the page delivers what the ad promised. A high CTR alone pays no bills.',
        },
      ],
    },
    {
      slug: 'budget-and-media-planning',
      title: 'Budgets, reach and media planning',
      summary:
        'Choose a budget method, size a test budget that can produce a decision, understand reach and frequency, and know what share of voice says about growth.',
      estimatedMinutes: 85,
      objectives: [
        'Compare the common budget-setting methods and pick one for a small brand',
        'Size a test budget from the target CPA and the data a decision needs',
        'Relate impressions, reach and frequency',
        'Explain share of voice, excess share of voice and their limits',
      ],
      concepts: [
        'Affordable, percentage-of-sales and objective-and-task budgets',
        'Test budget',
        'Optimisation events and the learning phase',
        'Reach and frequency',
        'Paid, owned and earned media',
        'Share of voice and share of market',
        'Excess share of voice (ESOV)',
      ],
      explanation: `**Budget methods.** Textbooks list several:

- **Affordable**: spend what is left over. Common, and blind to opportunity.
- **Percentage of sales**: easy, but it cuts spend just when sales fall.
- **Competitive parity**: match competitors, whose goals may differ.
- **Objective and task**: cost out what the objective needs, as in the last lesson. This is the right method, with an affordability check.

A new advertiser has another need: a **test budget** big enough to produce a decision. If an ad needs about USD 24 per purchase to break even, spending USD 30 on it tells you almost nothing. A common practitioner rule is to let each ad spend at least two to three times your target CPA before judging it on purchases, and to judge earlier on cheaper leading signals such as CTR. Module 8 makes this precise with sample sizes.

**The platform also needs data.** Meta's delivery system optimises for the event you choose and, as of 2026, Meta says an ad set leaves its **learning phase** after about 50 optimisation events in the week after its last significant edit. The daily budget needed is roughly $50 \\times \\text{cost per event} / 7$. At Fernway's current USD 37.50 per purchase that is about USD 268 a day, against her USD 50. Module 6 covers what to do about it: optimise for a more frequent event, consolidate ad sets, or accept slower learning.

**Reach and frequency.** Impressions $=$ reach $\\times$ average frequency. 125,000 impressions at a frequency of 2.5 reach 50,000 people. Higher frequency helps memory up to a point, then wastes money and annoys people (Module 8). For a fixed budget you trade one against the other.

**Paid, owned and earned media.** Paid is what you buy (ads). Owned is what you control (site, email list, social accounts). Earned is what others give you (press, reviews, word of mouth). Good ads feed the other two: an email sign-up is owned media you can reach again for free.

**Share of voice.** Your **share of voice** (SOV) is your share of all advertising in the category, and **share of market** (SOM) your share of sales. Binet and Field's analysis of IPA cases found that brands whose SOV exceeds their SOM tend to grow, with a widely quoted rule of thumb of about half a point of extra market share a year for every 10 points of **excess share of voice**. It is an average from mostly large brands and has critics; for a tiny DTC brand it mainly says that being quieter than your share is a slow way to shrink.

Use the Meta learning-phase page to check today's threshold, and the OpenStax chapter summary for budgeting vocabulary.`,
      resources: [
        metaHelp('112167992830700', 'About the learning phase', 'Meta\'s current description of the learning phase and what resets it. Check the threshold here before planning.', true),
        openstax('14-chapter-summary', 'Advertising and public relations: chapter summary', 'The major advertising decisions, from objectives and budget to evaluation.'),
        {
          title: 'ESOV: an excessive focus on the wrong thing?',
          url: 'https://ipa.co.uk/knowledge/ipa-blog/esov-an-excessive-focus-on-the-wrong-thing/',
          type: 'article',
          cost: 'free',
          provider: 'IPA',
          note: 'A critique of the share-of-voice rule from inside the industry body that published it. Read it alongside the lesson.',
        },
      ],
      exercises: [
        {
          slug: 'fernway-budget-checks',
          title: 'Fernway\'s budget checks',
          prompt: `Fernway's monthly budget is USD 1,500 (about USD 50 a day). Current cost per purchase is USD 37.50. In her account, 12% of link clicks add to cart and 85% of link clicks become landing page views; a link click costs USD 1.20.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `What daily budget would roughly 50 purchases a week require at the current CPA?`, answer: `$50 \\times 37.50/7 \\approx$ USD 268 a day, more than five times her budget.` },
            { prompt: `What does an add-to-cart cost, and how many would USD 50 a day buy in a week?`, answer: `Cost per add-to-cart $= 1.20/0.12 =$ USD 10. USD 50 a day buys 5 a day, 35 a week: still short of 50.` },
            { prompt: `What does a landing page view cost, and how many a week? What is the catch in optimising for them?`, answer: `$1.20/0.85 \\approx$ USD 1.41, so about 35 a day or 248 a week: plenty of data. The catch is that the system will then find people who land on pages, who are not necessarily people who buy. Module 6 weighs this trade-off.` },
            { prompt: `Under the two-to-three-times-target-CPA rule of thumb with a target CPA of USD 24, how many ads can she judge on purchases in a month?`, answer: `Each ad needs about USD 48 to 72 of spend. USD 1,500 / 72 $\\approx$ 20 and USD 1,500 / 48 $\\approx$ 31, so roughly 20 to 30 ad-level judgements a month, far fewer if she wants each to run for a week. In practice she should test 3 to 6 concepts at a time.` },
          ],
        },
        {
          slug: 'your-test-budget',
          title: 'Your test budget',
          prompt: `Plan the first month of spend for your product.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Choose a monthly budget you can afford to lose entirely, then compute how many ad concepts it can fairly test using your target CPA.`,
              answer: `A good answer treats the first month as the price of information, not as a profit centre; derives the per-ad spend from the target CPA (2 to 3 times it); and limits the number of concepts so each gets enough spend. It should also state what will happen if nothing works (for example, revisit the offer or the landing page rather than raising the budget).`,
            },
            {
              prompt: `Estimate your share of voice and share of market in your niche (even roughly, from the Ad Library), and say what that implies.`,
              answer: `A good answer counts active ads or estimates spend for the main competitors, admits the uncertainty, and draws a modest conclusion: for a new brand SOM is near zero, so any consistent presence gives positive ESOV in a niche, but the rule of thumb was built on large brands and is no forecast.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why is percentage-of-sales budgeting risky?',
          answerOutline: 'It cuts spend when sales fall, which can deepen the fall, and it treats advertising as a result of sales rather than a cause.',
        },
        {
          question: 'How do impressions, reach and frequency relate?',
          answerOutline: 'Impressions = reach × average frequency. For a fixed number of impressions, more reach means lower frequency and vice versa.',
        },
        {
          question: 'Why does the learning phase matter to a small budget?',
          answerOutline: 'The delivery system needs about 50 optimisation events a week (Meta, as of 2026) to stabilise. A small budget with an expensive event never gets there, so you choose a more frequent event, consolidate, or accept slower learning.',
        },
      ],
      quiz: [
        {
          question: 'As of 2026, Meta says an ad set leaves learning after about 50 optimisation events a week. If each event costs about USD 15, roughly what daily budget does that need?',
          options: ['USD 750', 'USD 107', 'USD 50', 'USD 15'],
          answer: 1,
          explanation: '$50 \\times 15 = 750$ a **week**, so about $750/7 \\approx$ USD 107 a day. USD 750 forgets to divide by seven days.',
        },
        {
          question: 'A campaign delivered 300,000 impressions and reached 120,000 people. What is the average frequency?',
          options: ['0.4', '180,000', '2.5', '36'],
          answer: 2,
          explanation: 'Frequency $=$ impressions / reach $= 300{,}000/120{,}000 = 2.5$. 0.4 is the ratio upside down; 180,000 is the difference, which counts repeat impressions, not views per person.',
        },
        {
          question: 'A brand has 20% of category sales but only 12% of category advertising. What do share-of-voice findings suggest, and what is the main caveat?',
          options: [
            'It will grow fast, because 12% is a lot of advertising',
            'Nothing: share of voice and share of market are the same thing',
            'It should cut advertising, since it already sells more than it advertises',
            'Its negative excess share of voice (−8 points) tends to precede slow share loss; the rule is an average from mostly large brands, not a forecast',
          ],
          answer: 3,
          explanation: 'ESOV $=$ SOV $-$ SOM $= 12 - 20 = -8$ points. Brands below their fair share of voice tend to lose share slowly. Cutting spend would make that worse. The relationship is an average with critics, so treat it as a warning sign, not a prediction.',
        },
      ],
    },
    {
      slug: 'the-creative-brief',
      title: 'The creative brief',
      summary:
        'A one-page brief turns research and strategy into a single thought every ad must express, with the proof, tone, mandatories and specs a maker needs.',
      estimatedMinutes: 75,
      objectives: [
        'List the sections of a creative brief and what each must contain',
        'Distinguish an observation from an insight',
        'Write a single-minded proposition and the support for it',
        'Brief a designer, creator or yourself so the work can be judged against the brief',
      ],
      concepts: [
        'Creative brief',
        'Observation versus insight',
        'Single-minded proposition',
        'Reasons to believe',
        'Tone of voice',
        'Mandatories and specs',
        'Success measures in the brief',
      ],
      explanation: `A **creative brief** is a short document that tells whoever makes the ads, including future you, what the ad must achieve and why anyone would care. The IPA's *Better Briefs* guidance is blunt that poor briefs are among the main causes of poor work. Most good briefs fit on one page:

1. **Background**: the product and the situation, in three sentences.
2. **Objective**: what the ad must do, with a number (from the previous lessons).
3. **Audience**: who, described by situation and motive, not just demographics.
4. **Insight**: a truth about the audience that opens a door.
5. **Single-minded proposition**: the one thing the ad must communicate.
6. **Reasons to believe**: proof that makes the proposition credible.
7. **Tone**: how the brand should sound.
8. **Mandatories**: logo, disclosures, legal lines, brand assets.
9. **Deliverables and specs**: formats, aspect ratios, lengths, placements.
10. **Measures**: how you will judge success.

**Observation versus insight.** "People throw away a lot of spray bottles" is an observation. An **insight** explains behaviour in a way that suggests what to do: "People who recycle carefully feel quietly guilty about cleaning bottles, because they cannot avoid buying them." That opens a door: give them a way to stop buying them.

The **single-minded proposition** is one thought, not a list. "Cleans well, saves money, eco-friendly, looks great" is four briefs. Pick the one your research says matters most and push the rest into reasons to believe. For Fernway, built from the research module:

> **Proposition**: The last spray bottle you'll ever need to buy.
> **Reasons to believe**: a thick glass bottle with a silicone sleeve; refills are tablets that post through your letterbox; streak-free on glass in our own wipe test (to be confirmed by an independent test before claiming it in ads).

A brief also prevents arguments later. When an ad is finished, you can ask whether it delivers the proposition to the audience in the tone with the mandatories, rather than whether you happen to like it. When you brief a creator for user-generated content (Module 5), the brief also lists what they must and must not say, which matters legally (Module 10).

Read the IPA booklet, then rewrite your own brief until the proposition is a single sentence you could say in under five seconds.`,
      resources: [
        {
          title: 'Better Briefs',
          url: 'https://ipa.co.uk/media/12104/better-briefs-booklet_10_single-pages.pdf',
          type: 'article',
          cost: 'free',
          provider: 'IPA',
          note: 'The advertising industry body\'s guide to writing briefs, from research with clients and agencies.',
          primary: true,
        },
        openstax('13-3-integrated-marketing-communications', 'Integrated marketing communications', 'Why one consistent message across channels matters.'),
      ],
      exercises: [
        {
          slug: 'critique-a-brief',
          title: 'Fix a weak brief',
          prompt: `Maya's first draft brief says: "Objective: build awareness. Audience: women 25-45. Proposition: Fernway is eco-friendly, affordable, stylish and effective. Tone: fun."`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `What is wrong with the objective, and how would you rewrite it?`, answer: `It is not measurable or tied to the business. Rewrite: "Win 120 first-time buyers in March at a cost per purchase of at most USD 24, from people cutting plastic at home."` },
            { prompt: `What is wrong with the audience, and how would you rewrite it?`, answer: `Demographics say nothing about why someone would buy, and the research did not show the product is only for women. Rewrite by situation and motive: "People in small homes who already try to cut single-use plastic and feel stuck buying spray bottles."` },
            { prompt: `What is wrong with the proposition, and how would you rewrite it?`, answer: `It is four propositions. Choose one, backed by the research, and move the rest to reasons to believe: "The last spray bottle you'll ever need to buy."` },
          ],
        },
        {
          slug: 'write-your-brief',
          title: 'Write your brief',
          prompt: `Write a one-page brief for your product using the ten sections.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write the insight and the single-minded proposition, and show which research finding each comes from.`,
              answer: `A good insight explains a behaviour and suggests an action, and it traces to a quote, theme or interview pattern from Module 2. The proposition is one sentence a viewer could repeat. Fernway: insight from interviews ("I recycle everything but I still buy a new spray every month"); proposition "The last spray bottle you'll ever need to buy".`,
            },
            {
              prompt: `List the reasons to believe and mark each as proven, partly proven or not yet proven.`,
              answer: `A good list separates what you can show today from what you would like to claim, so the not-yet-proven items stay out of ads until substantiated. Fernway: glass bottle with sleeve (proven, physical); tablets post through a letterbox (proven); streak-free on glass (partly: own test only); "as effective as leading brands" (not proven, do not use).`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is the difference between an observation and an insight?',
          answerOutline: 'An observation states what people do. An insight explains why, revealing a tension or motive that suggests what the ad should do.',
        },
        {
          question: 'Why must the proposition be single-minded?',
          answerOutline: 'An ad has seconds of attention; several messages compete and none lands. One thought is remembered; the others become supporting proof.',
        },
        {
          question: 'How does a brief make creative work easier to judge?',
          answerOutline: 'It sets criteria in advance (objective, audience, proposition, tone, mandatories, measures), so work is judged against them rather than personal taste.',
        },
      ],
      quiz: [
        {
          question: 'Which is an **insight** rather than an observation?',
          options: [
            'People who recycle carefully feel quietly guilty about cleaning bottles because they cannot avoid buying them',
            'Most households buy cleaning spray every month',
            'Our customers are mostly aged 25 to 44',
            'Spray bottles are made of plastic',
          ],
          answer: 0,
          explanation: 'An insight explains behaviour through a motive or tension and suggests an action (offer a way out of buying bottles). The others are facts about behaviour, demographics or the product.',
        },
        {
          question: 'Which is the best single-minded proposition for Fernway?',
          options: [
            'Fernway is eco-friendly, affordable, stylish and streak-free',
            'The last spray bottle you\'ll ever need to buy',
            'Fernway: the best cleaning product in the world',
            'Buy now and get 20% off',
          ],
          answer: 1,
          explanation: 'It is one thought, distinctive and backed by the research. The first is four propositions, the third is an unprovable superlative, and the fourth is an offer, not a proposition.',
        },
        {
          question: 'A brief lists "Proven: glass bottle. Not yet proven: as effective as leading brands." What should the ads do with the unproven claim?',
          options: [
            'Use it, because competitors make similar claims',
            'Use it in small print only',
            'Leave it out until there is competent evidence such as an independent test',
            'Use it if a customer said it in a review',
          ],
          answer: 2,
          explanation: 'Objective claims need a reasonable basis *before* the ad runs (Module 10). Small print does not cure an unsupported claim, and a customer saying it in a review you then feature makes it your claim too.',
        },
      ],
    },
  ],
  project: {
    slug: 'campaign-plan-and-brief',
    title: 'Campaign plan and creative brief',
    description: `Turn your fact sheet and research into a plan: objectives from business to advertising, a worked-backwards funnel with targets for every rate, a test budget that can produce decisions, and a one-page brief.`,
    deliverables: [
      'An objective cascade with SMART targets',
      'A spreadsheet that works backwards from your customer target to clicks, impressions and spend, with the CPA formula',
      'A first-month test budget with the number of concepts it can fairly test, and the learning-phase check for your chosen optimisation event',
      'A one-page creative brief with all ten sections, an insight traced to research and one proposition',
    ],
    estimatedHours: 2,
  },
};

const m04: ModuleInput = {
  slug: 'making-the-ad-copy',
  title: 'Making the Ad: Copy',
  description:
    'Write the words: hooks that stop the scroll, offers and proof that make people believe and act, frameworks that structure an argument, and calls to action that match the page they lead to.',
  lessons: [
    {
      slug: 'hooks-and-headlines',
      title: 'Hooks and headlines',
      summary:
        'In a feed, most people see the first line and the image, and nothing else. Write the opening so it works on its own.',
      estimatedMinutes: 75,
      objectives: [
        'Explain why the first line and the headline do most of the work in a feed ad',
        'Write hooks of several types for the same proposition',
        'Fit copy to the platform\'s recommended lengths and the point where text is cut off',
        'Compare hooks with click-through rate correctly',
      ],
      concepts: [
        'The hook: first line or first seconds',
        'Truncation and "See more"',
        'Callout, question, specific number, bold claim, story and pattern-interrupt hooks',
        'Headline field versus primary text',
        'Specific beats vague',
        'Customer language',
        'Platform text recommendations',
      ],
      explanation: `In a social feed you are interrupting someone who came to see friends, news or entertainment. Most people see the image or the first moments of a video and the first line of text, then decide in a second or two whether to stop. That opening is the **hook**.

**The anatomy of a feed ad on Meta:** primary text above the creative, the creative itself, then a headline and a button below it. Long primary text is cut off with a "See more" link, so the part before the cut must carry the hook and the reason to care on its own. Meta's Ads Guide, as of 2026, recommends 50 to 150 characters of primary text and a headline of about 27 characters for a Facebook Feed image ad, and notes that text may be truncated depending on placement and device. Check the current specs in the Ads Guide before you build.

**Hook types** (write several for every brief):

| Type | Fernway example |
|---|---|
| Callout | "Renting a small flat? Your cleaning cupboard doesn't need six bottles." |
| Question | "Streaky mirror no matter how you wipe?" |
| Specific number | "One bottle. 0 plastic refills. 12 months." |
| Bold claim (must be true) | "The last spray bottle you'll ever buy." |
| Story | "I counted the spray bottles in our recycling last year. Twenty-three." |
| Pattern interrupt | "Drop this tablet in water. Now watch the mirror." |

**Write specifics, not adjectives.** "Amazing, eco-friendly, premium" is invisible. "A tablet the size of a coin makes 500 ml of glass cleaner" can be pictured. Use the words customers used in your voice-of-customer sheet.

**The headline field** below the image is short and often read last. Use it for the offer or the key benefit ("Starter kit, USD 36, refills by post"), not for a repeat of the hook.

**Comparing hooks.** The usual test metric for a hook is link click-through rate, clicks divided by impressions. Compare rates, not raw clicks: an ad with more clicks may simply have had more impressions. And a hook that wins clicks with a misleading promise will lose at the purchase stage, so confirm with cost per purchase once there is enough data (Module 8).

\`\`\`interactive
mkt-feed-mock
{"caption": "Edit the primary text and drag the 'See more' limit down to about 80 characters: does the part that remains still say why anyone should care? Then rewrite the opening so it does. Watch the counters against the recommended ranges."}
\`\`\`

Open the Ads Guide page for the placement you will use first and note today's recommendations.`,
      resources: [
        {
          title: 'Meta Ads Guide: image ad specs for Facebook Feed',
          url: 'https://www.facebook.com/business/ads-guide/update/image',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Current text and design recommendations by placement. As of 2026 it recommends 50-150 characters of primary text and a 27-character headline for Feed.',
          primary: true,
        },
        {
          title: 'How Users Read on the Web',
          url: 'https://www.nngroup.com/articles/how-users-read-on-the-web/',
          type: 'article',
          cost: 'free',
          provider: 'Nielsen Norman Group',
          note: 'The research behind front-loading: people scan, so the first words carry the load.',
        },
      ],
      exercises: [
        {
          slug: 'compare-hooks',
          title: 'Compare two hooks fairly',
          prompt: `Maya ran two hooks with the same image. Hook A ("Streaky mirror no matter how you wipe?") got 2,400 link clicks from 200,000 impressions. Hook B ("The last spray bottle you'll ever buy.") got 1,350 link clicks from 90,000 impressions.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Which hook had more clicks, and which had the higher CTR?`, answer: `A had more clicks (2,400 against 1,350). CTRs: A $= 2{,}400/200{,}000 = 1.2\\%$, B $= 1{,}350/90{,}000 = 1.5\\%$. B has the higher rate; A just got more impressions.` },
            { prompt: `What else must she check before declaring B the winner?`, answer: `Whether the difference is bigger than chance (Module 8), and whether B's clicks buy: a hook can earn clicks with curiosity and convert worse. She should compare cost per purchase once each has enough purchases.` },
          ],
        },
        {
          slug: 'six-hooks',
          title: 'Write six hooks',
          prompt: `Write one hook of each type in the table for your product's single-minded proposition.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write the six hooks, each under 100 characters, and mark the two you would test first.`,
              answer: `Good hooks are specific, use customer language, and make sense without the rest of the ad. The two to test first should come from the strongest research themes and differ in angle, not just wording (for example a pain-led question against a benefit-led claim). The Fernway table in the lesson is a model.`,
            },
            {
              prompt: `For each of your two chosen hooks, write the full primary text so that the first 80 characters carry the hook and the reason to care. Paste each into the mock-up and check what shows before "See more".`,
              answer: `A good answer reads well when cut at 80 characters, keeps any claim it makes true and provable, and puts details (ingredients, shipping, guarantee) after the cut. Fernway model: "Streaky mirror no matter how you wipe? Drop one tablet in water and wipe once. Then: glass bottle for life, refills by post, unscented option."`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why must the first line of primary text work on its own?',
          answerOutline: 'Text is cut off before "See more" depending on placement and device, and most people never expand it; the first line and the creative decide whether they stop.',
        },
        {
          question: 'Why compare hooks by CTR rather than by clicks?',
          answerOutline: 'Clicks depend on how many impressions each ad got; CTR normalises for that. Then confirm with cost per purchase, because clicks are not sales.',
        },
        {
          question: 'Where should the offer usually go in a Meta feed ad?',
          answerOutline: 'Often in the headline field below the creative or after the hook in the primary text; the opening line is for the hook.',
        },
      ],
      quiz: [
        {
          question: 'Ad X got 900 link clicks from 60,000 impressions. Ad Y got 1,500 link clicks from 125,000 impressions. Which has the higher link CTR?',
          options: ['Y, because it has more clicks', 'They are equal', 'Y, at 1.5%', 'X, at 1.5% against Y\'s 1.2%'],
          answer: 3,
          explanation: 'X: $900/60{,}000 = 1.5\\%$. Y: $1{,}500/125{,}000 = 1.2\\%$. Y has more clicks only because it had more impressions. CTR, not clicks, compares how well the hooks work.',
        },
        {
          question: 'Which opening line is the strongest hook for a refillable cleaning spray?',
          options: [
            'Introducing our amazing, premium, eco-friendly cleaning solution!',
            'Streaky mirror no matter how you wipe? One tablet, one wipe.',
            'Fernway is a company founded in 2024 that cares about the planet.',
            'Click here to learn more about our products.',
          ],
          answer: 1,
          explanation: 'It names a specific, familiar problem in customer language and promises a concrete outcome. The others are adjectives, company history or a bare instruction, none of which gives a reason to stop.',
        },
        {
          question: 'Maya\'s primary text puts the hook in its last sentence, after details about ingredients and shipping. What is the likely problem?',
          options: [
            'The hook may never be seen, because text is cut off before "See more" and most people do not expand it',
            'There is no problem: people read ads from start to finish',
            'Meta rejects ads with the hook at the end',
            'The headline field will automatically show the hook',
          ],
          answer: 0,
          explanation: 'Long primary text is truncated, and the cut-off point varies with device and placement. Details belong after the hook, not before it. Nothing moves the hook automatically.',
        },
      ],
    },
    {
      slug: 'offers-proof-and-claims',
      title: 'Offers, proof and honest claims',
      summary:
        'An ad needs a reason to act now and a reason to believe. Build the offer, price it so discounts do not destroy the margin, and back every claim with proof you could show a regulator.',
      estimatedMinutes: 85,
      objectives: [
        'Construct an offer from product, price, terms, risk reversal and bonuses',
        'Compute how much extra volume a discount must generate to break even',
        'Choose the right kind of proof for a claim: demonstration, reviews, numbers, third-party evidence',
        'Distinguish puffery from objective claims that need substantiation',
      ],
      concepts: [
        'The offer',
        'Risk reversal: guarantees and free returns',
        'Price framing: cost per use, comparison with the alternative',
        'Discount break-even',
        'Genuine urgency and scarcity',
        'Social proof',
        'Demonstration as proof',
        'Puffery versus objective claims',
      ],
      explanation: `Two questions sit in every viewer's head: *why now?* and *why should I believe you?* The **offer** answers the first and **proof** the second.

**The offer** is the whole deal: what is in the box, the price, shipping, the guarantee and any bonus. Strong offers lower the cost and risk of trying:

- **Risk reversal**: a guarantee ("streak-free on glass or your money back within 30 days") makes the seller carry the risk. It also makes you honest about the claim.
- **Price framing**: compare with the alternative or show cost per use. A Fernway refill pack of six tablets costs USD 18, so USD 3 per bottle of cleaner, against a made-up USD 4.50 for a supermarket bottle.
- **Bundles and starter kits**: lower the first decision to one simple product.
- **Urgency and scarcity**: only if true. A countdown that resets for every visitor is deceptive (Module 10).

**Discounts are expensive.** A discount comes straight out of contribution. With a contribution margin $m$ and a discount $d$ (both as shares of price), you need

$$\\frac{m}{m-d}$$

times as many orders to earn the same contribution. Fernway's margin is 60%. A 20% discount leaves USD 16 of contribution on a USD 40 order instead of USD 24, so she needs $0.6/0.4 = 1.5$ times the orders, 50% more, just to stand still. Discounts can still be right, for example to win a first order from a customer who will reorder at full price, but do the arithmetic first.

**Proof**, from strongest to weakest for most products:

1. **Demonstration**: show it working, ideally in one unbroken shot.
2. **Specific numbers** you can support: "500 ml per tablet", "4.7 from 312 reviews".
3. **Third-party evidence**: independent tests, certifications, press.
4. **Social proof**: real reviews, real customers, user-generated videos (disclosed if paid, Module 10).

**Puffery and claims.** Vague praise that nobody would take literally ("the nicest bottle on your counter") is **puffery** and generally needs no proof. **Objective claims** ("removes 99% of grease", "cleans as well as the leading brand", "plastic-free") need a reasonable basis *before* the ad runs, at the level of evidence the claim implies. "Clinically proven" needs clinical studies. The FTC's small-business advertising FAQs explain this in plain language.

Read the FTC FAQs now; you will return to them in Module 10.`,
      resources: [
        ftc('business-guidance/resources/advertising-faqs-guide-small-business', 'Advertising FAQs: A Guide for Small Business', 'Plain-language rules on claims, substantiation, free offers and endorsements.', true),
        openstax('15-6-main-types-of-sales-promotion', 'Main types of sales promotion', 'Coupons, rebates, samples, contests and their trade-offs.'),
      ],
      exercises: [
        {
          slug: 'discount-arithmetic',
          title: 'Does the discount pay?',
          prompt: `Fernway's first order: USD 40 at a 60% contribution margin, so USD 24 of contribution. Link clicks cost USD 1.20 and 3.2% of them buy.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `With 20% off, what is the contribution per order, and how many times as many orders does she need to earn the same total contribution?`, answer: `Price USD 32, variable cost still USD 16, so contribution USD 16. She needs $24/16 = 1.5$ times the orders, matching $m/(m-d) = 0.6/0.4$.` },
            { prompt: `Suppose the discount raises the conversion rate from 3.2% to 4.0%. Compare contribution per link click before and after.`, answer: `Before: $0.032 \\times 24 =$ USD 0.768 per click. After: $0.040 \\times 16 =$ USD 0.64 per click. The discount loses money per click despite more buyers.` },
            { prompt: `What CPA does she pay with the discount, and how much does she lose on each first order?`, answer: `CPA $= 1.20/0.04 =$ USD 30 against USD 16 of contribution: a loss of USD 14 per first order, slightly worse than USD 13.50 without the discount (CPA USD 37.50 against USD 24). Only strong repeat purchasing at full price could justify it.` },
          ],
        },
        {
          slug: 'claims-audit',
          title: 'Audit the claims',
          prompt: `Classify each Fernway claim as puffery or an objective claim, and say what evidence an objective claim needs.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `"The prettiest bottle on your counter."`, answer: `Puffery: a subjective opinion no reasonable person reads as a measurable fact. No substantiation needed.` },
            { prompt: `"Streak-free on glass."`, answer: `Objective: it can be tested. She needs reliable testing on typical glass surfaces under normal use, ideally an independent lab or a documented, repeatable method.` },
            { prompt: `"Plastic-free."`, answer: `Objective, and an environmental claim: every component, including the trigger sprayer, the tablet wrapping and the shipping packaging, must be plastic-free, or the claim must be qualified ("plastic-free bottle and refills"). The FTC's Green Guides apply.` },
            { prompt: `"Cleans as well as the leading brand."`, answer: `Objective comparative claim: needs head-to-head testing against the named or implied leading product, on the surfaces and soils the ad implies. Without it, leave it out.` },
          ],
        },
        {
          slug: 'your-offer',
          title: 'Design your offer',
          prompt: `Build the offer for your first campaign.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write your offer (product, price, shipping, guarantee, any bonus) and compute its contribution per order. If it includes a discount, compute $m/(m-d)$.`,
              answer: `A good offer lowers the risk of a first purchase without destroying the margin, states terms clearly, and has the arithmetic attached. A guarantee you are confident in is often cheaper than a discount. Fernway: USD 36 starter kit with 3 tablets, free shipping, 30-day streak-free guarantee; no discount, so contribution stays near USD 24 per first order.`,
            },
            {
              prompt: `List your proof points in order of strength and the claim each supports.`,
              answer: `A good list puts demonstrations and verifiable numbers first and marks which claims are not yet supported. Fernway: mirror demo video (streak-free, own test); review rating and count (satisfaction); refill weight and letterbox size (convenience); independent lab test (pending, needed before any comparative claim).`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'With a 60% contribution margin, how many times as many orders does a 20% discount need to break even?',
          answerOutline: 'm/(m − d) = 0.6/0.4 = 1.5 times, i.e. 50% more orders.',
        },
        {
          question: 'What is the difference between puffery and an objective claim?',
          answerOutline: 'Puffery is vague subjective praise nobody takes literally; an objective claim states something testable and needs a reasonable basis before the ad runs.',
        },
        {
          question: 'Why is a demonstration often the strongest proof?',
          answerOutline: 'Viewers see the result for themselves, in one take, which is harder to doubt than a statement, and it answers the "will it work?" anxiety directly.',
        },
      ],
      quiz: [
        {
          question: 'A product has a 50% contribution margin. You offer 10% off. By roughly what percentage must orders rise to earn the same total contribution?',
          options: ['10%', '20%', '25%', '100%'],
          answer: 2,
          explanation: '$m/(m-d) = 0.5/0.4 = 1.25$, so orders must rise 25%. 10% assumes the discount and the volume needed are equal, but the discount comes out of a margin that is only half the price, so it bites twice as hard.',
        },
        {
          question: 'Which statement is puffery rather than an objective claim needing substantiation?',
          options: [
            '"The nicest-looking bottle you\'ll own"',
            '"Removes 99% of household grease"',
            '"Plastic-free packaging"',
            '"Dermatologist tested"',
          ],
          answer: 0,
          explanation: 'Subjective praise that no reasonable person reads as a measurable fact is puffery. The other three state checkable facts, so the advertiser needs evidence before running them.',
        },
        {
          question: 'An ad shows a countdown timer: "Offer ends in 10:00". The timer restarts for every new visitor and the price never changes. What is the problem?',
          options: [
            'None: urgency always improves conversion',
            'Only that the timer is too short',
            'Timers are banned on all ad platforms',
            'It creates false urgency, which is deceptive and can break consumer protection law',
          ],
          answer: 3,
          explanation: 'Urgency is legitimate only when it is true. A fake deadline misleads buyers about the offer, which regulators treat as deceptive, and it is one of the dark patterns covered in Module 10.',
        },
      ],
    },
    {
      slug: 'copy-frameworks',
      title: 'Copy frameworks and making ideas stick',
      summary:
        'AIDA, problem-agitate-solution, before-after-bridge and features-to-benefits give an argument a shape. The Heaths\' research on sticky ideas explains why concrete, unexpected stories work.',
      estimatedMinutes: 75,
      objectives: [
        'Write the same proposition in AIDA, PAS and BAB structures',
        'Convert features into advantages and benefits',
        'Apply the SUCCESs principles to make copy concrete and credible',
        'Choose a framework to suit the audience\'s awareness of the problem',
      ],
      concepts: [
        'AIDA: attention, interest, desire, action',
        'PAS: problem, agitate, solution',
        'BAB: before, after, bridge',
        'Features, advantages, benefits',
        'SUCCESs: simple, unexpected, concrete, credible, emotional, stories',
        'Awareness levels',
        'Writing long, then cutting',
      ],
      explanation: `Frameworks do not write ads for you, but they stop you forgetting a step.

**AIDA** (attention, interest, desire, action), dating back to the early twentieth century, is the classic sequence: stop them, give them a reason to keep reading, make them want it, tell them what to do.

**PAS** (problem, agitate, solution) suits products that fix a felt pain:
> *Problem*: Streaky mirror no matter how you wipe? *Agitate*: And another plastic bottle in the bin every month. *Solution*: One tablet, tap water, one wipe. The bottle is glass and lasts for years.

**BAB** (before, after, bridge) paints the change:
> *Before*: a cupboard of half-empty sprays. *After*: one glass bottle on the counter. *Bridge*: Fernway tablets, posted through your letterbox.

**Features, advantages, benefits.** A **feature** is what it is, an **advantage** what that does, a **benefit** what it means for the buyer's life. "Tablet refills" (feature) means "refills weigh 20 grams" (advantage), which means "no trip to the shop and no bottle to carry or throw away" (benefit). Lead with benefits and use features as proof.

**Match the framework to awareness.** People who already know the problem and are comparing solutions want specifics and proof; open with the product and the offer. People who do not yet think of it as a problem need PAS or a story that names it first. Retargeting ads to recent site visitors can skip the problem entirely.

**Made to Stick.** Chip and Dan Heath studied why some ideas are remembered and found six traits, **SUCCESs**: *simple* (one core idea), *unexpected* (break a pattern), *concrete* (things you can picture), *credible* (details and proof that can be checked), *emotional* (make people care about one person, not statistics) and *stories*. The tablet dropping into water and a mirror wiped clean in one pass hits concrete, unexpected and credible at once.

**Process.** Write long, then cut. Draft three versions in different frameworks, read each aloud, and delete every word that a customer would not miss. Write at least three primary texts per concept: Meta lets you supply several text options per ad and rotates them (Module 6), which is a cheap way to learn which framing works.

Read the Made to Stick summary on the Heath Brothers' site, then rewrite one of your hooks with each principle.`,
      resources: [
        {
          title: 'Made to Stick',
          url: 'https://heathbrothers.com/books/made-to-stick/',
          type: 'textbook',
          cost: 'paid',
          provider: 'Chip Heath and Dan Heath',
          note: 'The book behind the SUCCESs principles. The authors\' site has a summary and free resources.',
          primary: true,
        },
        {
          title: 'Inverted Pyramid: Writing for Comprehension',
          url: 'https://www.nngroup.com/articles/inverted-pyramid/',
          type: 'article',
          cost: 'free',
          provider: 'Nielsen Norman Group',
          note: 'Put the conclusion first: the writing principle behind front-loaded ad copy.',
        },
        openstax('13-1-the-promotion-mix-and-its-elements', 'The promotion mix and its elements', 'Where advertising copy sits among the promotion tools.'),
      ],
      exercises: [
        {
          slug: 'name-the-framework',
          title: 'Name the framework',
          prompt: `Identify the framework behind each piece of copy.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `"Six half-empty bottles under the sink. Now: one glass bottle on the counter. Fernway tablets arrive by post."`, answer: `BAB: before (six bottles), after (one bottle), bridge (the tablets by post).` },
            { prompt: `"Tired of streaks? They show up every time the sun hits the mirror, right when guests arrive. One Fernway tablet, one wipe."`, answer: `PAS: problem (streaks), agitate (sun and guests), solution (tablet, one wipe).` },
            { prompt: `"Glass bottle (feature) that never cracks in the cupboard thanks to its sleeve (advantage), so you buy one bottle and never think about it again (benefit)."`, answer: `Features, advantages, benefits, in that order.` },
          ],
        },
        {
          slug: 'three-frameworks',
          title: 'One proposition, three structures',
          prompt: `Take your single-minded proposition and audience from your brief.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write the primary text three times: AIDA, PAS and BAB, each under 300 characters.`,
              answer: `Good versions differ in structure, not just wording; each keeps the hook in the first line, uses customer language, and makes only claims you can prove. The PAS and BAB examples in the lesson are models for Fernway.`,
            },
            {
              prompt: `Score each version against SUCCESs (one point per principle) and rewrite the weakest so it scores at least four.`,
              answer: `A good rewrite replaces abstractions with something you can picture (concrete), adds a checkable detail (credible), and focuses on one person or moment (emotional, story). Fernway: "eco-friendly cleaning for modern homes" (score 1) becomes "Maya counted 23 spray bottles in a year of recycling. Now she drops a tablet in tap water, and the mirror's clean in one wipe." (simple, unexpected, concrete, credible, story).`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is the difference between a feature, an advantage and a benefit?',
          answerOutline: 'Feature: what it is. Advantage: what it does. Benefit: what that means for the buyer\'s life.',
        },
        {
          question: 'When would you lead with the product and offer rather than the problem?',
          answerOutline: 'When the audience already knows the problem and is comparing solutions, for example retargeting recent visitors or search ads.',
        },
        {
          question: 'Name the six SUCCESs principles.',
          answerOutline: 'Simple, unexpected, concrete, credible, emotional, stories.',
        },
      ],
      quiz: [
        {
          question: 'Which line turns a **feature** into a **benefit**?',
          options: [
            '"Each tablet is 4 grams."',
            '"No more lugging bottles home from the shop: refills arrive in your letterbox."',
            '"Made with plant-derived surfactants."',
            '"Our bottle holds 500 ml."',
          ],
          answer: 1,
          explanation: 'It says what the feature (light tablet refills) means for the buyer\'s life. The others state features: true and useful as proof, but they leave the reader to work out why they matter.',
        },
        {
          question: 'An ad will be shown only to people who visited the product page in the last week. Which approach fits best?',
          options: [
            'A long problem-agitate opening explaining why streaks are annoying',
            'A brand story about the founder\'s childhood',
            'Lead with the product, proof and offer, since they already know the problem and the product',
            'An ad with no call to action, to avoid seeming pushy',
          ],
          answer: 2,
          explanation: 'Recent visitors are highly aware: they know the problem and have seen the product. Open with what helps them decide (proof, reviews, the offer, the guarantee). Re-explaining the problem wastes the opening.',
        },
        {
          question: 'Which copy best follows the Heaths\' advice to be **concrete**?',
          options: [
            '"A tablet the size of a coin makes 500 ml of glass cleaner."',
            '"Innovative, sustainable cleaning for the modern home."',
            '"Best-in-class performance you can trust."',
            '"Experience a new standard of clean."',
          ],
          answer: 0,
          explanation: 'You can picture a coin-sized tablet and a 500 ml bottle. The other lines use abstract words that leave nothing to picture or check.',
        },
      ],
    },
    {
      slug: 'calls-to-action-and-message-match',
      title: 'Calls to action and message match',
      summary:
        'Ask for one clear action, then make sure the page the click lands on delivers exactly what the ad promised, and tag every link so you can tell which ad sent which visitor.',
      estimatedMinutes: 70,
      objectives: [
        'Choose a call to action that matches the offer and the funnel stage',
        'Check message match between an ad and its landing page',
        'Build links with UTM parameters so traffic can be traced to the ad',
        'Diagnose a drop between clicks and landing page views',
      ],
      concepts: [
        'Call to action (CTA)',
        'One action per ad',
        'Message match',
        'Information scent',
        'Landing page view versus link click',
        'UTM parameters',
        'Deep links to the right product',
      ],
      explanation: `**The call to action.** Every ad should ask for one thing. On Meta the button is chosen from a fixed list (Shop now, Learn more, Sign up, Get offer and others, as of 2026), and the copy can reinforce it. Match the ask to the stage and the offer: "Shop now" for a ready buyer with a clear price, "Learn more" when the ad opens a longer story. Asking for a purchase from people who have never heard of you is fine on a conversion campaign, because the delivery system looks for people likely to buy, but the copy must give them enough to act.

**Message match.** The click is a promise. If the ad says "Starter kit, USD 36, refills by post" and the link lands on a home page with three products and no price, many people leave. User-experience researchers call this following **information scent**: people click because the link smells of what they want, and leave when the page does not. Check that the landing page:

- repeats the hook or offer in its headline, in similar words;
- shows the product from the ad, in the same variant;
- states the price and the offer above the fold on a phone;
- loads fast on mobile data.

**Clicks are not visits.** Meta reports **link clicks** (taps on the link) and **landing page views** (the page actually loaded, measured by the pixel). A big gap means slow pages, accidental taps or broken tracking. Fernway's account shows about 85 landing page views per 100 link clicks; if that fell to 50, she would fix page speed before touching the ads.

**Tag every link.** **UTM parameters** are labels added to a URL that analytics tools read:

\`\`\`
https://fernway.example/starter-kit?utm_source=meta&utm_medium=paid_social&utm_campaign=mar_streakfree&utm_content=mirror_demo_v2
\`\`\`

utm_source names the platform, utm_medium the type of traffic, utm_campaign the campaign and utm_content the specific ad. With them, your site analytics can report sales by ad independently of the ad platform's own reporting, which you will need in Module 7. Google's free Campaign URL Builder creates the links; Meta can fill in parameters automatically with dynamic values.

Look at Meta's list of available buttons for your objective, then build tagged links for your first three ads.`,
      resources: [
        metaHelp('410873986524407', 'Available call-to-action buttons in Ads Manager', 'Which buttons exist for which objectives, as of 2026.', true),
        {
          title: 'Information Scent: How Users Decide Where to Go Next',
          url: 'https://www.nngroup.com/articles/information-scent/',
          type: 'article',
          cost: 'free',
          provider: 'Nielsen Norman Group',
          note: 'The research idea behind message match between an ad and its page.',
        },
        {
          title: 'Campaign URL Builder',
          url: 'https://ga-dev-tools.google/campaign-url-builder/',
          type: 'tool',
          cost: 'free',
          provider: 'Google',
          note: 'Builds links with UTM parameters for any platform.',
        },
      ],
      exercises: [
        {
          slug: 'match-or-mismatch',
          title: 'Match or mismatch?',
          prompt: `For each Fernway ad and landing page, say whether the message matches and what to fix.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Ad: "Starter kit, USD 36, free shipping." Page: the home page, showing three kits and a blog.`, answer: `Mismatch: the visitor must hunt for the product and price. Link straight to the starter kit page, with USD 36 and free shipping visible at the top.` },
            { prompt: `Ad: a video of the mirror wiped streak-free. Page: the starter kit page, headline "Clean without the plastic", with the mirror video near the top.`, answer: `Mostly matches: same product and the same demo. Strengthen it by echoing the ad's promise in the headline, for example "Streak-free glass in one wipe, without the plastic."` },
            { prompt: `Ad: "20% off your first kit." Page: full price, with the discount applied only after entering an email address at checkout, which the page does not say.`, answer: `Mismatch that feels like a bait and switch. Show the discounted price on the page, or state clearly how to get it before the visitor reaches checkout.` },
          ],
        },
        {
          slug: 'tag-your-links',
          title: 'Tag your links',
          prompt: `Plan tracking for three ads.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            {
              prompt: `Write UTM-tagged links for Fernway's three March ads: the mirror demo video, the founder story video and the bottle-on-counter photo, all in campaign "mar_streakfree" on Meta.`,
              answer: `Use the same landing page link with utm_source=meta, utm_medium=paid_social and utm_campaign=mar_streakfree on all three, and set utm_content to mirror_demo, founder_story or counter_photo for each ad. Keep names lower case and consistent, because analytics tools treat "Meta" and "meta" as different sources.`,
            },
            {
              prompt: `Write the naming convention you will use for your own campaigns and ads, and the landing page each of your first three ads will use.`,
              answer: `A good convention is consistent, lower case, readable and encodes what you will want to group by later (month, angle, format, version), for example "2026-03_streak_video_v2". Each ad should land on the page that delivers its specific promise, not on the home page by default.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is message match, and why does it affect the conversion rate?',
          answerOutline: 'The landing page delivers what the ad promised, in similar words and visuals. If it does not, visitors lose the scent and leave, lowering conversion.',
        },
        {
          question: 'What does a large gap between link clicks and landing page views suggest?',
          answerOutline: 'Slow loading, accidental taps, redirects or broken pixel tracking. Fix the page or tracking before judging the ad.',
        },
        {
          question: 'What are UTM parameters for?',
          answerOutline: 'Labels in the URL (source, medium, campaign, content) that let site analytics attribute visits and sales to specific ads, independently of the ad platform.',
        },
      ],
      quiz: [
        {
          question: 'An ad gets 1,000 link clicks but only 480 landing page views. Which is the most likely first thing to fix?',
          options: [
            'The headline of the ad',
            'Landing page speed or tracking: about half the clicks never loaded the page',
            'The call-to-action button',
            'The audience targeting',
          ],
          answer: 1,
          explanation: 'Only $480/1{,}000 = 48\\%$ of clicks became page views, so people are lost before the page appears (slow load, redirects, accidental taps) or the pixel is not firing. Changing the ad cannot fix that.',
        },
        {
          question: 'Which pair shows good **message match**?',
          options: [
            'Ad: "Refills by post, USD 18." Page: the home page with no prices',
            'Ad: a mirror demo. Page: a blog post about plastic recycling statistics',
            'Ad: "20% off today." Page: full price with no mention of the discount',
            'Ad: "Starter kit, USD 36." Page: the starter kit, USD 36, in the headline area',
          ],
          answer: 3,
          explanation: 'The page repeats the ad\'s product and price where the visitor looks first. The others make the visitor hunt, change the subject, or contradict the ad.',
        },
        {
          question: 'Which UTM parameter would you use to tell apart two ads in the same campaign?',
          options: ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'],
          answer: 3,
          explanation: 'utm_content identifies the specific ad or link. utm_source is the platform (meta), utm_medium the traffic type (paid_social) and utm_campaign the campaign, which the two ads share.',
        },
      ],
    },
  ],
  project: {
    slug: 'copy-deck',
    title: 'Copy deck for three concepts',
    description: `Write the words for three distinct ad concepts from your brief. Each concept gets several hooks, primary texts in different frameworks, headlines, a call to action, an offer with its arithmetic, a claims audit and a tagged link to a matching landing page.`,
    deliverables: [
      'Three concepts, each with a different angle from your research',
      'For each concept: six hooks, three primary texts (different frameworks), three headlines and a CTA',
      'The offer with contribution per order and, for any discount, the m/(m − d) calculation',
      'A claims audit: every claim marked puffery or objective, with its evidence or a decision to drop it',
      'UTM-tagged links and a note on message match for each landing page',
    ],
    estimatedHours: 2,
  },
};

const m05: ModuleInput = {
  slug: 'making-the-ad-visuals-and-video',
  title: 'Making the Ad: Visuals and Video',
  description:
    'Make the creative: images that read in a split second at phone size, videos whose first three seconds earn the rest and work without sound, creator and founder formats, and a phone-only production process with captions.',
  lessons: [
    {
      slug: 'visual-design-for-the-feed',
      title: 'Visual design for the feed',
      summary:
        'A feed image is seen small, fast and next to content people chose. Design for a one-second read: one focal point, the product visible, high contrast, little text and the right shape for each placement.',
      estimatedMinutes: 75,
      objectives: [
        'Apply visual hierarchy, contrast and a single focal point to an ad image',
        'Choose aspect ratios and safe zones for feed, Stories and Reels placements',
        'Use distinctive brand assets consistently across creatives',
        'Check text contrast for legibility and accessibility',
      ],
      concepts: [
        'The one-second read',
        'Focal point and visual hierarchy',
        'Contrast and legibility',
        'Aspect ratios: 1:1, 4:5, 9:16',
        'Safe zones in full-screen placements',
        'Text on images',
        'Single image versus carousel',
        'Distinctive brand assets in creative',
      ],
      explanation: `People scroll quickly past content on a small screen. Your image has about a second to make someone stop, and it must make sense at thumbnail size.

**Design for a one-second read:**

- **One focal point.** The product in use, a face, or a striking before-and-after. If everything is equally prominent, nothing is.
- **Show the product and the outcome.** "What is it?" is the first question; answer it visually. Fernway's strongest image shows the bottle *and* a clean mirror.
- **Contrast.** Against the white or dark interface of a feed, saturated colours and clear figure-ground separation stand out. Text needs strong contrast: the WCAG accessibility standard asks for at least 4.5 to 1 for normal text, and meeting it also helps everyone reading in sunlight.
- **Little text on the image.** Meta dropped its old rule limiting the share of an image covered by text in 2020, but its guidance still favours short text. Five to eight words on the image, with the rest in the primary text, is a good default.
- **Faces and hands** draw attention and show scale and use.

**Shape for the placement.** As of 2026, Meta's Ads Guide recommends 4:5 vertical for single images in Facebook Feed (1440 by 1800 pixels), and Meta's aspect-ratio guidance recommends 9:16 for Stories and Reels so the creative fills the screen. In Reels, Meta advises keeping the bottom 35% of a 9:16 frame free of text, logos and key elements, because captions, buttons and the profile name sit there. Make each creative in at least 4:5 and 9:16, and check the automatic crops.

**Formats.** A **single image** is simplest to test. A **carousel** (several swipeable cards) suits step-by-step stories, several products or a before-during-after sequence. Video comes in the next lesson.

**Brand assets.** Use the same distinctive colours, bottle angle, typeface and phrase in every creative (Module 1). Over time viewers recognise the ad as yours before they read anything, which builds memory and lets each impression work harder.

\`\`\`interactive
mkt-feed-mock
{"ratio": "9:16", "imageText": "One tablet. One wipe.", "caption": "Switch between 1:1, 4:5 and 9:16 and see how much of the feed each shape fills. In 9:16 the shaded band shows where full-screen placements put their interface: keep the product and any words above it."}
\`\`\`

Read Meta's aspect-ratio page, then make your hero image in 4:5 and 9:16 and test its contrast with the WebAIM checker.`,
      resources: [
        metaHelp('103816146375741', 'Best practices for aspect ratios', 'Which shapes Meta recommends for Feed, Stories and Reels, and how it crops.', true),
        {
          title: 'Contrast Checker',
          url: 'https://webaim.org/resources/contrastchecker/',
          type: 'tool',
          cost: 'free',
          provider: 'WebAIM, Utah State University',
          note: 'Enter text and background colours to check WCAG contrast ratios.',
        },
        {
          title: 'Meta Ads Guide',
          url: 'https://www.facebook.com/business/ads-guide/update',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Current specs for every format and placement. Check it before each production round.',
        },
      ],
      exercises: [
        {
          slug: 'critique-three-images',
          title: 'Critique three images',
          prompt: `Maya has three candidate images. Say what each does well or badly for a one-second read and what to change.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `A flat-lay of the bottle, tablets, a plant, a towel and a candle on a beige background, with the words "Sustainable cleaning, reimagined for your modern home".`, answer: `No focal point (five objects of similar weight), low contrast (beige on beige), and abstract text that is too long. Change: bottle large and in use, a strong background colour, and five words such as "One bottle. Refills by post."` },
            { prompt: `A close-up of a hand wiping a sunlit bathroom mirror, half streaky and half clear, with the bottle in the other hand.`, answer: `Strong: one focal point, a visible outcome, the product in use and a built-in before and after. Check that the clear half really is the result of one wipe (it is an implied claim) and that it reads at thumbnail size.` },
            { prompt: `A 16:9 landscape photo of the kitchen with the bottle small on the counter, used for Reels.`, answer: `Wrong shape: in a 9:16 placement it will be letterboxed or cropped, and the bottle is too small to see on a phone. Reshoot vertically with the bottle large and above the bottom 35% of the frame.` },
          ],
        },
        {
          slug: 'contrast-check',
          title: 'Check contrast and safe zones',
          prompt: `Use the WebAIM checker and the mock-up.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Fernway's brand green is #4F7F6A. Is white text on it accessible for normal-size text under WCAG AA (4.5 to 1)? Check, then suggest a fix if needed.`, answer: `White on #4F7F6A is about 4.6 to 1 in the WebAIM checker, so it passes AA for normal text, narrowly. A slightly darker green (for example #3F6B58, about 6.1 to 1) gives more margin for text over photos, where the background varies.` },
            {
              prompt: `For your own hero image, report the text contrast ratio, the number of words on the image, and whether anything important sits in the bottom 35% of the 9:16 version.`,
              answer: `A good answer gives an actual measured ratio (at least 4.5 to 1 for normal text, 3 to 1 for large text), keeps on-image text to about eight words or fewer, and moves any product, price or logo out of the bottom 35% of the 9:16 frame.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Which aspect ratios would you produce for Meta, and why?',
          answerOutline: 'At least 4:5 for feeds (Meta recommends it for Feed single images, as of 2026) and 9:16 for Stories and Reels so the creative fills the screen; check automatic crops.',
        },
        {
          question: 'Why keep the bottom of a 9:16 Reels creative clear?',
          answerOutline: 'The interface (captions, buttons, profile name, CTA) covers it; Meta advises keeping the bottom 35% free of key elements.',
        },
        {
          question: 'What makes an image readable in one second?',
          answerOutline: 'One focal point, the product and outcome visible, strong contrast, little text, and a shape that fills the placement.',
        },
      ],
      quiz: [
        {
          question: 'A creative for Reels puts the price and the logo in the bottom fifth of a 9:16 frame. What is the likely problem?',
          options: [
            'Nothing: the bottom is the most-viewed part of the screen',
            'Logos are not allowed in Reels ads',
            'The interface (captions, buttons, profile) covers the bottom of the frame, so they may be hidden',
            'Reels only accepts 1:1 images',
          ],
          answer: 2,
          explanation: 'Full-screen placements overlay the bottom of the frame with captions, the call-to-action button and the profile. As of 2026 Meta advises keeping the bottom 35% of a 9:16 Reels creative free of key elements.',
        },
        {
          question: 'Which change most improves an image\'s chance of being understood in a one-second glance?',
          options: [
            'Making the product in use the single focal point, at high contrast',
            'Adding a second line of text explaining the brand mission',
            'Adding more props to make the scene feel rich',
            'Using a landscape 16:9 crop in the feed',
          ],
          answer: 0,
          explanation: 'One clear focal point that shows the product and outcome is readable fast. More text and more props compete for attention, and landscape crops fill less of a phone feed.',
        },
        {
          question: 'Text colour #767676 on white has a contrast ratio of about 4.5 to 1. Under WCAG AA, which is true?',
          options: [
            'It fails for all text',
            'It just meets the 4.5 to 1 minimum for normal text, so a darker colour would give a safer margin',
            'Contrast does not matter for ads, only for websites',
            'Only colour-blind viewers benefit from contrast',
          ],
          answer: 1,
          explanation: 'WCAG AA requires 4.5 to 1 for normal text and 3 to 1 for large text, so this sits right at the threshold. Ads are read on phones in all lighting, and good contrast helps everyone, not only people with low vision.',
        },
      ],
    },
    {
      slug: 'video-first-seconds-and-sound-off',
      title: 'Video: the first three seconds, sound off and captions',
      summary:
        'Most of a feed video\'s audience leaves in the first seconds. Structure videos so the opening earns the rest, make them understandable without sound, and caption them for everyone.',
      estimatedMinutes: 85,
      objectives: [
        'Structure a short ad video as hook, demonstration, proof and call to action',
        'Compute and interpret hook rate and hold rate from video metrics',
        'Design a video that works with the sound off and add accurate captions',
        'Apply Google\'s ABCD framework to a script',
      ],
      concepts: [
        'Hook in the first three seconds',
        'Hook, body, proof, call to action',
        '3-second video plays and ThruPlays',
        'Hook rate and hold rate',
        'Sound-off design',
        'Burned-in versus closed captions',
        'ABCD: attract, brand, connect, direct',
        'Retention curve',
      ],
      explanation: `Video can demonstrate, tell a story and show a face, which makes it the strongest format for most products. It is also where most attention is lost: people decide in the first moments whether to keep watching.

**A reliable structure for 15 to 30 seconds:**

1. **Hook (0 to 3 s)**: motion and the problem or the outcome at once. A tablet dropping into water, a streaky mirror, a face saying something surprising. No logo intro, no slow fade.
2. **Demonstration (3 to 12 s)**: show it working, ideally in one take.
3. **Proof (12 to 20 s)**: a number, a review on screen, a second use.
4. **Call to action (last 3 to 5 s)**: the offer and what to do.

**Google's ABCD** for YouTube says the same in four words: **attract** attention from the start, **brand** early and often, **connect** with emotion or story, **direct** people to act. Brand early matters on every platform: many viewers never reach the end card.

**Measure the opening.** Meta reports **3-second video plays** and **ThruPlays** (plays to 15 seconds or to completion if shorter, as Meta defined them as of 2026). Practitioners derive two ratios, which are conventions rather than official metrics:

$$\\text{hook rate} = \\frac{\\text{3-second plays}}{\\text{impressions}}, \\qquad \\text{hold rate} = \\frac{\\text{ThruPlays}}{\\text{3-second plays}}$$

A low hook rate means the first frames do not stop people; a low hold rate means the middle loses them. The platform's retention curve shows exactly where viewers leave.

**Design for sound off.** Many people scroll feeds with the sound off, so the story must be clear from images and on-screen text. Meta's Ads Guide marks captions and sound as optional but recommended. Reels and TikTok are more often watched with sound, so use sound there too; just do not *depend* on it.

**Captions.** **Burned-in** (open) captions are part of the video and always visible; **closed** captions are a separate file the viewer can switch on. For feed ads, burn them in, large, high-contrast and above the bottom safe zone. Captions are also an accessibility requirement for deaf and hard-of-hearing viewers: the W3C's guidance is that captions should be accurate, include who is speaking, and describe meaningful sounds. Check automatic captions word by word, especially the brand name and any claim.

Work through Google's ABCD article, then script your first video with the four-part structure.`,
      resources: [
        googleHelp('14783551', 'About the ABCDs of effective video ads', 'Google\'s attract, brand, connect, direct framework, with examples.', true),
        {
          title: 'Captions/Subtitles',
          url: 'https://www.w3.org/WAI/media/av/captions/',
          type: 'documentation',
          cost: 'free',
          provider: 'W3C Web Accessibility Initiative',
          note: 'What good captions include and how to check them.',
        },
        {
          title: 'Meta Ads Guide: video ad specs for Facebook Feed',
          url: 'https://www.facebook.com/business/ads-guide/update/video',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Ratios, lengths, captions and sound recommendations for video in Feed, as of 2026.',
        },
      ],
      exercises: [
        {
          slug: 'hook-and-hold',
          title: 'Read the video metrics',
          prompt: `Fernway's founder video had 120,000 impressions, 18,000 3-second plays and 2,700 ThruPlays. Her mirror demo had 80,000 impressions, 20,000 3-second plays and 2,000 ThruPlays.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Compute the hook rate and hold rate of each video.`, answer: `Founder: hook $18{,}000/120{,}000 = 15\\%$, hold $2{,}700/18{,}000 = 15\\%$. Demo: hook $20{,}000/80{,}000 = 25\\%$, hold $2{,}000/20{,}000 = 10\\%$.` },
            { prompt: `What should she change in each video?`, answer: `The demo's opening works much better (25% against 15%) but it loses more viewers after the hook, so tighten the middle and bring the proof forward. The founder video holds people once they stop, so give it a stronger first three seconds, for example by opening on the streaky mirror instead of her face.` },
            { prompt: `Why are these ratios not enough to pick the winning ad?`, answer: `They measure attention, not sales. A video can hold viewers and still not persuade them to buy. Use them to diagnose the creative, and judge the ad on cost per purchase once there is enough data.` },
          ],
        },
        {
          slug: 'script-your-video',
          title: 'Script a 20-second video',
          prompt: `Write a script for your product as a two-column table: what we see, what we read on screen (and hear).`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write the script with timings for hook, demonstration, proof and call to action. The first frame must show motion and the problem or outcome.`,
              answer: `A good script makes sense with the sound off (every key point appears as on-screen text), shows the brand in the first five seconds, demonstrates rather than describes, and ends with one action. Fernway model: 0-3 s, a tablet drops into water and fizzes, text "No more plastic spray bottles"; 3-10 s, one wipe across a streaky mirror, text "One wipe. No streaks."; 10-16 s, refills sliding through a letterbox, text "Refills by post, USD 18"; 16-20 s, bottle on the counter with logo, text "Starter kit USD 36. Tap Shop now."`,
            },
            {
              prompt: `Write the caption file text for your script, including any speaker labels or important sounds.`,
              answer: `Good captions are verbatim, correctly spelled (especially the brand and product names), split into short lines that are on screen long enough to read, and include meaningful sounds such as "[tablet fizzing]". They sit above the bottom safe zone if burned in.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What do hook rate and hold rate measure, and what does each tell you to fix?',
          answerOutline: 'Hook rate = 3-second plays / impressions (does the opening stop people?). Hold rate = ThruPlays / 3-second plays (does the middle keep them?). Low hook: change the first frames; low hold: tighten the body.',
        },
        {
          question: 'Why should a feed video work with the sound off?',
          answerOutline: 'Many people scroll feeds muted, so the story must be clear from visuals and on-screen text; captions also make it accessible.',
        },
        {
          question: 'What is the difference between burned-in and closed captions?',
          answerOutline: 'Burned-in captions are part of the video image and always visible; closed captions are a separate track the viewer can turn on or off.',
        },
      ],
      quiz: [
        {
          question: 'A video had 40,000 impressions, 9,600 3-second plays and 1,440 ThruPlays. What are its hook rate and hold rate?',
          options: ['24% and 15%', '15% and 24%', '24% and 3.6%', '4.2% and 6.7%'],
          answer: 0,
          explanation: 'Hook rate $= 9{,}600/40{,}000 = 24\\%$. Hold rate $= 1{,}440/9{,}600 = 15\\%$. 3.6% is ThruPlays over impressions, which mixes the two stages, and the last pair inverts the ratios.',
        },
        {
          question: 'Which opening is most likely to raise a video ad\'s hook rate?',
          options: [
            'A three-second animated logo',
            'A slow fade in from black with music',
            'The streaky mirror being wiped clean in one pass, with on-screen text naming the problem',
            'The founder introducing herself and the company history',
          ],
          answer: 2,
          explanation: 'Motion plus the problem or outcome in the first frames gives a reason to stop. Logo intros, fades and company history spend the most valuable seconds on things viewers do not care about yet.',
        },
        {
          question: 'Automatic captions on Maya\'s video render "Fernway" as "fern way" and "streak-free" as "streak three". What should she do?',
          options: [
            'Leave them: viewers will understand',
            'Correct them by hand before publishing, because captions must be accurate and the brand name matters',
            'Remove captions, since most people watch with sound',
            'Replace them with a music track',
          ],
          answer: 1,
          explanation: 'Captions serve viewers watching muted and people who are deaf or hard of hearing, so they must be accurate. A garbled brand name wastes the branding, and a garbled claim can mislead.',
        },
      ],
    },
    {
      slug: 'ugc-creator-and-founder-ads',
      title: 'UGC, creator and founder-led ads',
      summary:
        'Ads that look like content from real people often beat polished ads in feeds. Learn the main formats, how to brief and pay creators, how to get usage rights, and what must be disclosed.',
      estimatedMinutes: 85,
      objectives: [
        'Choose among UGC, testimonial, demo, founder, problem-solution and comparison formats',
        'Brief a creator with the angle, must-says, must-not-says and deliverables',
        'Secure usage rights and releases for content you advertise',
        'Disclose material connections and avoid misleading testimonials',
      ],
      concepts: [
        'User-generated content (UGC) style',
        'Creator-made versus customer-made content',
        'Founder-led ads',
        'Testimonial and demo formats',
        'Creator brief',
        'Usage rights and whitelisting (partnership ads)',
        'Material connection disclosure',
        'Typicality of results',
      ],
      explanation: `In feeds, ads that look like posts from real people often hold attention better than glossy studio work, because they match the surroundings. Three sources:

- **Customer content**: real buyers' photos, reviews and videos, used with permission.
- **Creator content** ("UGC-style"): people paid to make videos that look native, often unboxings, demos and reactions.
- **Founder-led**: the founder on camera explaining why the product exists. Credible, cheap, and very effective for small brands with a real story.

**Formats worth testing:**

| Format | What it does |
|---|---|
| Demo | Shows it working, ideally in one take |
| Testimonial | A customer describes before and after |
| Problem-solution | A short scene dramatising the push, then the product |
| Founder story | Why it exists, said by the person who made it |
| Comparison | Your product against the usual alternative (claims must be substantiated) |
| Unboxing or first use | What you get and how easy it is |

**Briefing a creator.** Send a short brief: the product and its single-minded proposition; the angle and hook ideas; **must-says** (the offer, the brand name in the first five seconds); **must-not-says** (no health claims, no "non-toxic", no comparisons you cannot back); deliverables (number of videos, lengths, aspect ratios, raw files and captions); deadline; payment; and usage rights.

**Usage rights.** Paying for a video does not automatically give you the right to run it as an ad, edit it or run it for a year. Write down where, for how long and in what form you may use it. Get a release from anyone recognisable on camera. Meta's **partnership ads** (formerly branded content ads) let you run an ad from a creator's handle with their permission, as of 2026; that needs the creator to grant access in the app.

**Disclosure and honesty.** Under the FTC's Endorsement Guides, a material connection between you and an endorser (payment, free product, a family tie) must be disclosed clearly, for example "#ad" or "Paid partnership" at the start, not buried in hashtags. Endorsements must reflect the endorser's honest experience, and if you show unusual results you must make clear what people can generally expect. A creator saying "it cleaned my oven in seconds" is your claim too, so it needs substantiation. Module 10 covers the rules in depth.

Read the FTC's influencer disclosure guide now; it is short and specific.`,
      resources: [
        ftc('business-guidance/resources/disclosures-101-social-media-influencers', 'Disclosures 101 for Social Media Influencers', 'When and how a paid or gifted endorsement must be disclosed.', true),
        {
          title: 'Branded content and partnership ads',
          url: 'https://creators.facebook.com/tools/branded-content/',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta for Creators',
          note: 'How creators tag brand partners and grant ad access, as of 2026.',
        },
        blueprint,
      ],
      exercises: [
        {
          slug: 'creator-brief-fixes',
          title: 'Fix a creator brief',
          prompt: `Maya's draft brief to a creator says: "Make a fun TikTok-style video about Fernway. Say it's non-toxic and safe for babies. Mention it cleans better than any other brand. Post it on your account; we'll use it in ads too."`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Which instructions create legal risk, and why?`, answer: `"Non-toxic and safe for babies" and "cleans better than any other brand" are objective claims needing competent evidence; health and safety claims face a high bar. Telling the creator to say them makes Fernway responsible for them.` },
            { prompt: `What is missing about disclosure and rights?`, answer: `The creator must disclose the paid relationship clearly (for example "#ad" or the platform's paid-partnership label at the start). The brief must also state usage rights: which platforms, how long, whether Fernway may edit the video, and whether it will run as a partnership ad from the creator's handle.` },
            { prompt: `Rewrite the brief's must-says and must-not-says.`, answer: `Must say: the brand name in the first five seconds, one tablet in tap water, one wipe on a mirror, refills by post, the USD 36 starter kit, and a clear paid-partnership disclosure. Must not say: non-toxic, safe for babies, better than any brand, or any result they did not personally see.` },
          ],
        },
        {
          slug: 'plan-your-creator-tests',
          title: 'Plan your first people-led ads',
          prompt: `Plan three people-led ads for your product.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Choose three formats from the table, and for each write the hook, who appears (you, a customer, a creator) and the proof shown on screen.`,
              answer: `A good plan uses three different formats so the test teaches something, puts the founder on camera if there is a genuine story, and pairs each format with proof that is actually available. Fernway: founder story (Maya, the 23 bottles), demo (hands only, mirror wipe), testimonial (a real customer, with permission, filmed on her phone).`,
            },
            {
              prompt: `Write the usage-rights and disclosure terms you will agree with any creator or customer who appears.`,
              answer: `Good terms name the platforms, duration (for example 12 months of paid use), edit rights, whether whitelisting or partnership ads are included, payment or product given, and the disclosure the person will use. Customer testimonials need written permission and must not be edited to change meaning.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why do UGC-style ads often perform well in feeds?',
          answerOutline: 'They look like the organic content around them, feel personal and credible, and usually show the product in real use.',
        },
        {
          question: 'Does paying a creator for a video give you the right to run it as an ad indefinitely?',
          answerOutline: 'Not unless the agreement says so; usage rights (platforms, duration, editing, partnership ads) must be agreed in writing.',
        },
        {
          question: 'What must a paid creator disclose, and where?',
          answerOutline: 'The material connection (payment or free product), clearly and where people will see it, such as "#ad" or a paid-partnership label at the start, not buried at the end.',
        },
      ],
      quiz: [
        {
          question: 'A creator received a free kit and USD 300 to post a review video that Fernway will also run as an ad. What disclosure does the FTC guidance expect?',
          options: [
            'None, because the creator really likes the product',
            'None for the free kit, only for the cash',
            'A note in the comments section',
            'A clear disclosure of the paid relationship, such as "#ad" or a paid-partnership label, where viewers will see it',
          ],
          answer: 3,
          explanation: 'Payment and free products are both material connections. The disclosure must be clear and hard to miss; comments or a hashtag buried at the end are unlikely to be enough, and liking the product does not remove the duty.',
        },
        {
          question: 'Maya films a customer\'s testimonial. Which step is required before running it as an ad?',
          options: [
            'Written permission from the customer for use in ads, without editing that changes the meaning',
            'Nothing, because the customer said it voluntarily',
            'Adding a stronger result than the customer described, to make it persuasive',
            'Removing any mention that the customer bought the product',
          ],
          answer: 0,
          explanation: 'You need the person\'s permission (a release) to use their likeness and words in advertising, and the testimonial must reflect their honest experience. Editing it to change the meaning would be deceptive.',
        },
        {
          question: 'A creator video for Fernway says "It cleaned my oven in ten seconds". Fernway has never tested ovens. What is the right reading?',
          options: [
            'It is the creator\'s opinion, so Fernway has no responsibility',
            'It is an objective claim that Fernway would be adopting in its ad, so it needs substantiation or must be cut',
            'It is puffery, so it is fine',
            'It is fine as long as the ad uses the creator\'s handle',
          ],
          answer: 1,
          explanation: 'Advertisers are responsible for claims made in endorsements they use. "Cleaned my oven in ten seconds" is specific and testable, so it needs evidence that it reflects typical results, or it must come out.',
        },
      ],
    },
    {
      slug: 'producing-on-a-phone',
      title: 'Producing ads with a phone and free tools',
      summary:
        'A modern phone, window light, a cheap microphone and a free editor are enough. Plan a shot list, shoot for several aspect ratios at once, batch variations, and stay clear of music and likeness problems.',
      estimatedMinutes: 85,
      objectives: [
        'Plan a shoot with a shot list designed for several hooks and aspect ratios',
        'Light, frame and record sound well enough for feed ads using a phone',
        'Edit, caption and export to platform specs with free tools',
        'Avoid music licensing and likeness problems',
      ],
      concepts: [
        'Shot list',
        'Window light and reflectors',
        'Lavalier microphone',
        'Framing for 9:16 and 4:5 at once',
        'B-roll',
        'Batching variations',
        'Export settings',
        'Music licensing',
      ],
      explanation: `You do not need a studio. Most successful small-brand ads are shot on phones.

**Plan the shoot.** Write a **shot list** from your scripts: every shot, its framing, the action and which ads use it. Plan to shoot several hooks for each concept, because the hook is what you will test most (Module 8). Fernway's list: tablet dropping into water (close-up, slow motion), streaky mirror being wiped (one take, from the side so the streaks catch light), refill sliding through a letterbox, bottle on the counter (the hero brand shot), Maya speaking to camera (three different opening lines).

**Light.** Face a window with soft daylight; avoid the window behind you. Turn off mixed-colour room lights. A white card or foam board opposite the window fills shadows. For glossy products such as glass, move the light until reflections help instead of glare.

**Sound.** Viewers forgive soft images more than bad sound. A small clip-on **lavalier microphone** is the best inexpensive upgrade for talking-head video. Record in a room with soft furnishings, and record ten seconds of silence for cleaning up noise.

**Frame for several placements.** Shoot vertically in 9:16, but keep the important action in the middle so a 4:5 crop also works, and above the bottom safe zone. Hold each shot a couple of seconds longer than you think, and shoot plenty of **b-roll** (close-ups, hands, details) to cut between.

**Edit with free tools.** Phone editors, CapCut and DaVinci Resolve's free version all handle cuts, text, captions and export. Export at the platform's recommended resolution (for 9:16, 1080 by 1920 pixels is standard), in H.264 or H.265, and check the current Ads Guide for length and file-size limits.

**Batch variations.** One shoot can produce many ads: 3 concepts $\\times$ 3 hooks $\\times$ 2 aspect ratios is 18 files. Change the first three seconds while reusing the body, so each test isolates the hook.

**Legal hygiene.** Popular songs are not licensed for advertising just because they are available in an app's organic music library. Use music you have a licence for, such as Meta's Sound Collection for Meta ads, or none. Get written releases from anyone recognisable, avoid showing other brands' logos prominently, and keep raw files and permissions in one folder.

Install a free editor and cut a rough version of your script before the module project.`,
      resources: [
        {
          title: 'DaVinci Resolve (free version)',
          url: 'https://www.blackmagicdesign.com/products/davinciresolve',
          type: 'tool',
          cost: 'free',
          provider: 'Blackmagic Design',
          note: 'A professional editor whose free version covers everything in this lesson, including captions.',
          primary: true,
        },
        {
          title: 'Sound Collection',
          url: 'https://www.facebook.com/sound/collection/',
          type: 'tool',
          cost: 'free',
          provider: 'Meta',
          note: 'Music and sound effects licensed for use in content on Meta\'s apps. Check the licence terms for ads.',
        },
        {
          title: 'Meta Ads Guide',
          url: 'https://www.facebook.com/business/ads-guide/update',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Export specs and length limits by placement, as of 2026.',
        },
      ],
      exercises: [
        {
          slug: 'batch-the-shoot',
          title: 'Batch a shoot',
          prompt: `Maya plans one afternoon of filming.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `She has 3 concepts, wants 3 hooks for each and exports in 4:5 and 9:16. How many video files will she deliver?`, answer: `$3 \\times 3 \\times 2 = 18$ files.` },
            { prompt: `If each concept's body (after the hook) is shared by its three hooks, how many distinct bodies and hooks must she edit, ignoring aspect ratios?`, answer: `3 bodies and 9 hooks: 12 segments, combined into 9 ads per aspect ratio.` },
            { prompt: `Why is reusing the body across hooks good test design?`, answer: `Only the first seconds differ, so any difference in hook rate or cost per purchase can be attributed to the hook rather than to many changes at once (Module 8).` },
          ],
        },
        {
          slug: 'your-shot-list',
          title: 'Write your shot list and shoot',
          prompt: `Produce your first creatives.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write a shot list (shot, framing, action, which ads use it) that supports at least three hooks for one concept, then shoot it.`,
              answer: `A good shot list includes close-ups and b-roll, notes the 9:16 framing with the action kept central and above the bottom 35%, and has at least three different opening shots. After shooting, check sound on headphones and light on a phone screen before leaving the set.`,
            },
            {
              prompt: `Edit one 15 to 20 second ad, add accurate burned-in captions, export 9:16 and 4:5, and list the licence for any music used.`,
              answer: `A good result opens with motion in the first second, shows the brand within five seconds, keeps captions above the safe zone and accurate, and either uses licensed music (with the source named) or none. Watch it muted on a phone before calling it done.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Which cheap upgrade improves talking-head ads the most, and why?',
          answerOutline: 'A lavalier microphone: viewers tolerate imperfect images more than bad sound.',
        },
        {
          question: 'How do you shoot once for both 9:16 and 4:5?',
          answerOutline: 'Shoot vertical 9:16 and keep the important action central and above the bottom safe zone, so a 4:5 crop still contains it.',
        },
        {
          question: 'Why is a song from an app\'s organic music library risky in an ad?',
          answerOutline: 'Organic libraries are often licensed for personal posts, not advertising; ads need music licensed for commercial use, such as a platform\'s ad-safe collection, or none.',
        },
      ],
      quiz: [
        {
          question: 'A shoot yields 4 concepts, each with 2 hooks, exported in 3 aspect ratios. How many ad files is that?',
          options: ['9', '12', '24', '8'],
          answer: 2,
          explanation: '$4 \\times 2 \\times 3 = 24$. 9 adds the numbers instead of multiplying, 8 forgets the aspect ratios, and 12 forgets the hooks.',
        },
        {
          question: 'Where should Maya stand relative to a window when filming herself?',
          options: [
            'With the window behind her, so she is backlit',
            'With mixed room lights on as well, for extra brightness',
            'In a dark room using only the phone screen as light',
            'Facing the window, so soft daylight falls on her face',
          ],
          answer: 3,
          explanation: 'Facing a window gives soft, flattering light. A window behind you turns you into a silhouette, and mixing daylight with room bulbs gives uneven colour.',
        },
        {
          question: 'Which choice keeps a phone-shot ad legally safest?',
          options: [
            'Using a chart-topping song found in a social app\'s music picker',
            'Using music licensed for ads, and written releases from anyone recognisable',
            'Filming strangers in a café without asking',
            'Showing a competitor\'s logo prominently to make a comparison',
          ],
          answer: 1,
          explanation: 'Commercial use needs licensed music and permission from identifiable people. Popular songs in organic music pickers are often not cleared for ads, and filming strangers or featuring others\' logos creates avoidable risk.',
        },
      ],
    },
  ],
  project: {
    slug: 'creative-set',
    title: 'A first creative set',
    description: `Produce the creatives for your three concepts using only a phone and free tools: images and short videos in the right shapes, with accurate captions, legal hygiene and enough hook variations to test.`,
    deliverables: [
      'For each of three concepts: at least one image (4:5 and 9:16) or one 15 to 30 second video (9:16 and 4:5)',
      'At least three hook variations for one concept, sharing the same body',
      'Accurate burned-in captions on every video, checked muted on a phone',
      'A creator or customer brief, and signed permissions for anyone who appears',
      'A rights log: the source and licence of every asset and piece of music',
    ],
    estimatedHours: 3,
  },
};

const m06: ModuleInput = {
  slug: 'meta-advertising-in-practice',
  title: 'Meta Advertising in Practice',
  description:
    'Run ads on Facebook and Instagram: set up the business portfolio and ad account, structure campaigns, choose objectives and optimisation events, audiences, placements, budgets and bids, get through the learning phase, track conversions with the Pixel and Conversions API, and stay inside Meta\'s policies. Platform details are as of 2026; check the linked Meta pages before relying on them.',
  lessons: [
    {
      slug: 'account-setup-and-campaign-structure',
      title: 'Account setup and campaign structure',
      summary:
        'Set up a business portfolio that owns your Page, Instagram account, ad account and Pixel, and learn the three levels of a Meta campaign and which decisions live at each.',
      estimatedMinutes: 70,
      objectives: [
        'Set up a business portfolio with the assets an advertiser needs and sensible access',
        'Describe the campaign, ad set and ad levels and the decisions made at each',
        'Name campaigns, ad sets and ads so reports can be read months later',
        'Avoid common setup mistakes that block delivery or lose data',
      ],
      concepts: [
        'Business portfolio (Meta Business Suite)',
        'Assets: Page, Instagram account, ad account, Pixel or dataset',
        'Roles and two-factor authentication',
        'Campaign level: objective, special ad category, campaign budget',
        'Ad set level: optimisation, audience, placements, budget, schedule',
        'Ad level: identity, format, creative, text, destination, tracking',
        'Naming conventions',
      ],
      explanation: `**The business portfolio.** As of 2026, Meta organises business assets in a **business portfolio**, managed in Meta Business Suite at business.facebook.com (older guides call it Business Manager). Create one in your business's real name, then add or create:

- your **Facebook Page** and **Instagram account** (the identities ads run under);
- an **ad account** (where campaigns, billing and reports live), with the right currency and time zone, which are hard to change later;
- a **Pixel or dataset** for conversion tracking (lesson 6);
- people, each with the least access they need, and two-factor authentication on every login.

Keeping assets in a portfolio you own, rather than in a freelancer's or a personal account, is what lets you keep your data and audiences if people change. Meta notes that new portfolios and ad accounts may not have every feature at first.

**Three levels.** Every Meta campaign has the same structure:

| Level | What you decide |
|---|---|
| Campaign | Objective; special ad category if any; budget if you use Advantage campaign budget; A/B test settings |
| Ad set | Conversion location and performance goal (the optimisation event); audience; placements; budget and schedule if set here; bid strategy; attribution setting |
| Ad | Page and Instagram identity; format; images or video; primary text, headline and call to action; destination URL with UTM parameters; tracking |

A campaign holds one or more ad sets; an ad set holds one or more ads. The delivery system decides which ad in an ad set each person sees, and with a campaign budget it also moves money between ad sets.

**Simple structures learn faster.** Each ad set learns separately (lesson 5), so a small budget split across many ad sets starves them all. A common starting structure for a small advertiser is one sales campaign, one or two ad sets with broad audiences, and three to six distinct ads in each.

**Naming.** Use a convention you can sort and filter, for example \`2026-03 | Sales | Purchase | Broad US\` for an ad set and \`streak_demo_video_v2\` for an ad, matching the UTM content value. Six months from now you will thank yourself.

Follow Meta's help page to create the portfolio, then sketch your first campaign's three levels on paper before opening Ads Manager.`,
      resources: [
        metaHelp('1710077379203657', 'Create a business portfolio', 'Step-by-step setup in Meta Business Suite, as of 2026.', true),
        metaHelp('621956575422138', 'What are the advertising levels in Meta Ads Manager?', 'The campaign, ad set and ad levels and what each controls.'),
        blueprint,
      ],
      exercises: [
        {
          slug: 'which-level',
          title: 'Which level?',
          prompt: `Say at which level of a Meta campaign (campaign, ad set or ad) each decision is made.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Choosing the Sales objective.`, answer: `Campaign.` },
            { prompt: `Choosing to optimise for purchases rather than add-to-cart.`, answer: `Ad set (the performance goal and conversion event).` },
            { prompt: `Writing the headline "Starter kit, USD 36".`, answer: `Ad.` },
            { prompt: `Restricting delivery to the US and excluding past purchasers.`, answer: `Ad set (audience).` },
            { prompt: `Declaring that the ads offer credit (a special ad category).`, answer: `Campaign.` },
          ],
        },
        {
          slug: 'your-structure',
          title: 'Plan your account and first campaign',
          prompt: `Plan before you click.`,
          kind: 'writing',
          difficulty: 1,
          parts: [
            {
              prompt: `List the assets your business portfolio will own, who will have access and at what level, and the ad account's currency and time zone.`,
              answer: `A good plan puts every asset (Page, Instagram account, ad account, Pixel or dataset, domain) in a portfolio owned by the business, gives freelancers partner or limited access rather than ownership, turns on two-factor authentication, and picks the currency and time zone you report in.`,
            },
            {
              prompt: `Draw your first campaign: the objective, how many ad sets and why, and which ads go in each, with names following your convention.`,
              answer: `A good first campaign is simple: one objective, one or two ad sets (enough budget per ad set to learn), and three to six genuinely different ads. Fernway: "2026-03 | Sales | Purchase | Broad US" with ads streak_demo_video, founder_story_video and counter_photo.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why should the business own the portfolio and ad account rather than a freelancer or a personal profile?',
          answerOutline: 'So the business keeps its ad history, Pixel data, audiences and access when people change, and can control permissions.',
        },
        {
          question: 'Name two decisions made at the ad set level.',
          answerOutline: 'Any two of: optimisation event / performance goal, audience, placements, budget and schedule (without a campaign budget), bid strategy, attribution setting.',
        },
        {
          question: 'Why do many small ad sets hurt a small budget?',
          answerOutline: 'Each ad set learns separately and needs enough optimisation events; splitting the budget starves them all.',
        },
      ],
      quiz: [
        {
          question: 'Maya wants to stop showing ads to people who bought in the last 30 days. Where does she set that?',
          options: ['At the campaign level, in the objective', 'At the ad level, in the primary text', 'In the business portfolio settings', 'At the ad set level, by excluding a custom audience of recent purchasers'],
          answer: 3,
          explanation: 'Who sees the ads is an audience decision, made in the ad set. The campaign sets the objective, and the ad holds the creative.',
        },
        {
          question: 'A small advertiser with USD 40 a day creates eight ad sets, each with its own budget. What is the main risk?',
          options: [
            'Each ad set gets about USD 5 a day, too little to collect enough optimisation events to learn',
            'Meta does not allow more than five ad sets',
            'The ads will be rejected for duplication',
            'There is no risk; more ad sets always means more reach',
          ],
          answer: 0,
          explanation: '$40/8 =$ USD 5 a day per ad set. Each one learns separately, so none gathers enough events to leave the learning phase. Consolidating into one or two ad sets usually helps.',
        },
        {
          question: 'Which is the best reason to use a consistent naming convention that matches your UTM values?',
          options: [
            'Meta requires it before approving ads',
            'It increases CTR',
            'Reports from Ads Manager and from your site analytics can be joined and filtered by month, angle and format later',
            'It lowers your CPM',
          ],
          answer: 2,
          explanation: 'Names are for you. Consistent names let you filter and compare across months and match platform data with your own analytics. They do not affect delivery or approval.',
        },
      ],
    },
    {
      slug: 'objectives-and-optimisation-events',
      title: 'Objectives and optimisation events',
      summary:
        'The objective and the optimisation event tell Meta\'s system whom to find. Choose the event closest to profit that still gives the system enough data.',
      estimatedMinutes: 75,
      objectives: [
        'Name Meta\'s six campaign objectives and match each to a business goal',
        'Explain how the optimisation event changes who sees the ads',
        'Trade off event value against event volume for a small budget',
        'Spot when a cheap result is the wrong result',
      ],
      concepts: [
        'Six objectives: awareness, traffic, engagement, leads, app promotion, sales',
        'Conversion location',
        'Performance goal and optimisation event',
        'Event volume versus event value',
        'Proxy events: add to cart, landing page view',
        'Value optimisation',
        'You get what you optimise for',
      ],
      explanation: `As of 2026, Meta Ads Manager offers six campaign **objectives**: **awareness**, **traffic**, **engagement**, **leads**, **app promotion** and **sales**. Within each, the ad set's **performance goal** sets the **optimisation event**: the specific action the delivery system tries to get at the lowest cost, such as purchases, add-to-carts, landing page views, link clicks or video views.

**You get what you optimise for.** The system finds the people in your audience most likely to do the chosen action. Optimise for link clicks and it finds people who click a lot, who are not necessarily buyers. Optimise for landing page views and you get people who wait for pages to load. Optimise for purchases and it looks for buyers. A traffic campaign with a cheap cost per click can produce far fewer sales than a sales campaign with expensive clicks. Judge every campaign on cost per purchase, whatever it optimised for.

**The volume problem.** The system needs data to learn whom to find. Meta's guidance is about 50 optimisation events per ad set per week (lesson 5). Fernway, at USD 50 a day and USD 37.50 per purchase, gets about 9 purchases a week. Her options:

| Event | Fernway cost | Per week at USD 50/day | Closeness to profit |
|---|---|---|---|
| Purchase | USD 37.50 | about 9 | Exact |
| Add to cart | USD 10 | about 35 | Close |
| Landing page view | USD 1.41 | about 248 | Weak |

There is no free lunch. A common choice for small shops is still to optimise for purchases with one consolidated ad set and accept slower learning, because a proxy event can teach the system to find the wrong people. Moving one step up (add to cart) is a reasonable compromise. Optimising for clicks rarely is.

**Value optimisation.** With purchase values sent through the Pixel or Conversions API, a sales campaign can optimise for *value* rather than count, aiming at bigger baskets. It needs enough purchase data to work.

**Awareness objectives** optimise for reach or ad recall at the lowest cost. They are right for building mental availability with broad audiences, measured with reach, frequency and lift studies rather than last-click sales.

Read Meta's objective guide and note the optimisation events available under the Sales objective in your account today.`,
      resources: [
        metaHelp('1438417719786914', 'How to choose the right ad objective', 'The six objectives and what each is for, as of 2026.', true),
        {
          title: 'Simplifying campaign objectives with outcome-driven ad experiences',
          url: 'https://developers.facebook.com/blog/post/2021/12/21/simplifying-campaign-objectives-outcome-driven-ad-experiences/',
          type: 'article',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'Why Meta consolidated eleven objectives into the current six. Useful when older guides use old names.',
        },
      ],
      exercises: [
        {
          slug: 'event-volume',
          title: 'Event volume and choice',
          prompt: `A different shop has USD 70 a day for one ad set. A purchase costs about USD 28, an add-to-cart USD 6 and a landing page view USD 0.90.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `How many of each event would a week of spend buy?`, answer: `Weekly spend $= 490$. Purchases $\\approx 490/28 = 17.5$; add-to-carts $\\approx 490/6 \\approx 82$; landing page views $\\approx 490/0.90 \\approx 544$.` },
            { prompt: `What daily budget would 50 purchases a week require?`, answer: `$50 \\times 28/7 =$ USD 200 a day.` },
            { prompt: `Which event would you optimise for, and why?`, answer: `A defensible answer: purchases if the shop can tolerate slower, noisier learning at USD 70, because it targets actual buyers; or add-to-cart, which gets well over 50 a week and is close to a purchase. Landing page views give volume but train the system on people who merely load pages. Whatever the choice, judge results on cost per purchase.` },
          ],
        },
        {
          slug: 'your-event-choice',
          title: 'Choose your objective and event',
          prompt: `Decide for your first campaign.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Estimate the weekly count of purchases, add-to-carts and landing page views your budget would buy, using your own or assumed rates, and choose the objective and optimisation event.`,
              answer: `A good answer shows the arithmetic, chooses the event closest to profit that the budget can feed, states the fallback if the ad set stays "learning limited", and commits to judging results by cost per purchase.`,
            },
            {
              prompt: `Name one situation in which an awareness objective would be right for your product.`,
              answer: `A good answer ties it to building memory among broad category buyers (a launch, a seasonal entry point, a new region), measured by reach, frequency and lift rather than last-click purchases. For a very small budget the honest answer may be "not yet".`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What are Meta\'s six campaign objectives (as of 2026)?',
          answerOutline: 'Awareness, traffic, engagement, leads, app promotion, sales.',
        },
        {
          question: 'Why can a traffic campaign with cheap clicks produce fewer sales than a sales campaign?',
          answerOutline: 'It optimises for people likely to click, not likely to buy; the system finds habitual clickers.',
        },
        {
          question: 'What is the trade-off in optimising for add-to-cart instead of purchase?',
          answerOutline: 'More events, so faster and more stable learning, but the system learns to find people who add to cart, who may not buy.',
        },
      ],
      quiz: [
        {
          question: 'An ad set has USD 70 a day and purchases cost about USD 28. Roughly how many purchases will it get per week?',
          options: ['17 to 18', '2 to 3', '50', '196'],
          answer: 0,
          explanation: 'A week of spend is $70 \\times 7 =$ USD 490, and $490/28 = 17.5$. Two to three is the daily figure. 196 multiplies instead of dividing.',
        },
        {
          question: 'A campaign optimised for link clicks has a CPC of USD 0.25 but almost no sales. What is the most likely explanation?',
          options: [
            'The Pixel is installed on the wrong page',
            'The system found people who click often, not people likely to buy',
            'The CPC is too low to be real',
            'Link clicks cannot lead to purchases on Meta',
          ],
          answer: 1,
          explanation: 'The delivery system optimises for the event you choose. Cheap clicks from habitual clickers are exactly what a click objective delivers. Switch to a sales objective optimising for purchases (or add-to-cart) and judge by cost per purchase.',
        },
        {
          question: 'Which pairing of objective and business goal is the best fit?',
          options: [
            'Engagement objective for maximising online purchases',
            'Traffic objective for building brand memory across a region',
            'App promotion objective for a website-only shop',
            'Sales objective optimising for purchases, for an online shop that wants orders',
          ],
          answer: 3,
          explanation: 'An online shop that wants orders should use the Sales objective with a purchase (or close proxy) event. Engagement finds people who react to posts, traffic finds clickers, and app promotion is for apps.',
        },
      ],
    },
    {
      slug: 'audiences-and-advantage-plus',
      title: 'Audiences: broad, interests, custom, lookalike and Advantage+',
      summary:
        'Meta\'s machine learning now does much of the targeting. Learn what each audience type is, when broad beats narrow, how retargeting can mislead, and what Advantage+ audience does with your inputs.',
      estimatedMinutes: 85,
      objectives: [
        'Define broad, detailed (interest), custom and lookalike audiences',
        'Explain what Advantage+ audience does with your audience suggestions',
        'Decide when to use broad targeting and when to constrain it',
        'Estimate retargeting frequency and spot over-crediting of retargeting',
      ],
      concepts: [
        'Broad targeting',
        'Detailed targeting (interests and behaviours)',
        'Custom audiences: website visitors, customer lists, engagers',
        'Lookalike audiences',
        'Advantage+ audience and audience suggestions',
        'Audience controls versus suggestions',
        'Retargeting and its over-crediting',
        'Exclusions',
      ],
      explanation: `**Audience types on Meta (as of 2026):**

- **Broad**: only location, age and perhaps language; the delivery system finds the buyers.
- **Detailed targeting**: interests and behaviours inferred by Meta ("interested in zero waste"). Meta has removed many sensitive options over the years.
- **Custom audiences**: people you already know: site visitors (from the Pixel), customer lists (uploaded and matched in hashed form), people who engaged with your Page, Instagram account or videos.
- **Lookalike audiences**: new people who resemble a custom audience "seed", such as past purchasers.

**Advantage+ audience.** For many campaigns Meta now applies **Advantage+ audience** by default: your age, interests, custom and lookalike audiences become *suggestions* that the system may go beyond when it predicts better results. A few settings stay hard **controls**, such as location, minimum age and exclusions. Read the current settings carefully: the same screen can mean "only these people" or "start with these people".

**Why broad often wins now.** The system sees far more signals than your interest list, and your **creative does much of the targeting** (Module 1): a video about small-flat tidiness attracts people in small flats. Narrow audiences also cost more per impression and run out faster. For most small advertisers with working conversion tracking, start broad in the countries you ship to, with strong distinct creatives, and test narrower audiences against it.

**When to constrain.** Legal age limits; products that make sense only in some places; exclusions of recent purchasers from acquisition campaigns; and special ad categories, where Meta itself restricts targeting (lesson 7).

**Retargeting.** Showing ads to recent visitors looks wonderful in reports, because those people were already close to buying; many would have bought anyway (Module 7). Retargeting pools are also small. Fernway gets about 1,060 landing page views a month. A retargeting ad set spending USD 10 a day at a USD 20 CPM buys 500 impressions a day, 15,000 a month, which is about 14 impressions per visitor if Meta could reach them all. Keep retargeting budgets small, cap or watch frequency, and test whether it adds sales.

**Lookalikes** were the workhorse before Advantage+; they still work as suggestions, best seeded from purchasers or high-value customers, not from all visitors.

Meta has also restricted custom and lookalike audiences that suggest health conditions or financial status. Read the Advantage+ audience page and the lookalike help article for the current rules.`,
      resources: [
        {
          title: 'Meta Advantage+ audience',
          url: 'https://www.facebook.com/business/ads/meta-advantage-plus/audience',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'What the automated audience does with your suggestions and which controls remain fixed, as of 2026.',
          primary: true,
        },
        metaHelp('164749007013531', 'About lookalike audiences', 'How lookalikes are built from a seed audience.'),
        metaHelp('666509013483225', 'Create a custom audience from website events', 'Retargeting audiences built from Pixel data.'),
      ],
      exercises: [
        {
          slug: 'retargeting-frequency',
          title: 'How big is the retargeting pool?',
          prompt: `Fernway gets 1,250 link clicks a month, of which 85% become landing page views. A retargeting ad set targets the last 30 days of visitors.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `About how many visitors are in the 30-day pool (ignore repeat visitors)?`, answer: `$1{,}250 \\times 0.85 \\approx 1{,}060$ visitors.` },
            { prompt: `The retargeting ad set spends USD 10 a day at a CPM of USD 20. How many impressions does it buy in 30 days, and what average frequency would that mean if every visitor could be reached?`, answer: `$10/20 \\times 1{,}000 = 500$ impressions a day, 15,000 in 30 days. Frequency $\\approx 15{,}000/1{,}060 \\approx 14$ per visitor, and higher in practice because Meta cannot match every visitor.` },
            { prompt: `The retargeting ad set reports a ROAS of 6. Why might that overstate what it adds?`, answer: `Visitors were already close to buying, so many would have purchased without the ad; the platform credits the ad for any purchase within the attribution window. Only a holdout test shows how many sales it actually adds (Module 7).` },
          ],
        },
        {
          slug: 'your-audience-plan',
          title: 'Your audience plan',
          prompt: `Plan audiences for your first campaign.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write your main prospecting audience: location, age, controls, suggestions and exclusions, and justify each.`,
              answer: `A good plan keeps hard controls to what is legally or practically required (where you ship, minimum age), excludes recent purchasers from prospecting, uses broad or Advantage+ audience with the creative doing the segmenting, and states what narrower audience it will test against broad.`,
            },
            {
              prompt: `Decide whether to run retargeting at all in month one, and if so, its budget share and frequency limit.`,
              answer: `A good answer recognises that with a small site the pool is tiny, keeps retargeting to a small share (for example 10 to 20% of spend or none at first), watches frequency, and plans to test its incrementality rather than trusting its ROAS.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does Advantage+ audience do with your age, interest and lookalike inputs?',
          answerOutline: 'Treats them as suggestions and may reach beyond them when it predicts better results; only some settings (location, minimum age, exclusions) remain hard controls.',
        },
        {
          question: 'Why does broad targeting often work for small advertisers today?',
          answerOutline: 'The delivery system uses far more signals than interest lists, creative attracts the right segment, and narrow audiences cost more and saturate faster.',
        },
        {
          question: 'Why is retargeting ROAS usually overstated?',
          answerOutline: 'It reaches people already likely to buy and gets credit for purchases that would have happened anyway.',
        },
      ],
      quiz: [
        {
          question: 'A retargeting ad set spends USD 6 a day at a CPM of USD 15 on a pool of about 800 visitors. Roughly what average frequency would 30 days produce if all could be reached?',
          options: ['About 2', 'About 400', 'About 15', 'About 0.5'],
          answer: 2,
          explanation: '$6/15 \\times 1{,}000 = 400$ impressions a day, 12,000 in 30 days, and $12{,}000/800 = 15$ per person. 400 is the daily impression count, not a frequency.',
        },
        {
          question: 'With Advantage+ audience on, Maya adds an interest "zero waste" and a lookalike of purchasers. What happens, as of 2026?',
          options: [
            'They are treated as suggestions; delivery may go beyond them when it predicts better results',
            'Ads are shown only to people who match both',
            'The interest is ignored and only the lookalike is used',
            'Advantage+ audience switches off when interests are added',
          ],
          answer: 0,
          explanation: 'Under Advantage+ audience, interests, lookalikes, age and gender become suggestions that guide the system rather than limits. Location, minimum age and exclusions remain controls.',
        },
        {
          question: 'Which is the best use of a lookalike audience today?',
          options: [
            'Seeded from everyone who liked any post, used as a hard limit',
            'Seeded from past purchasers or high-value customers, used as a suggestion or tested against broad',
            'Seeded from a list of competitors\' customers bought from a data broker',
            'Seeded from people with a particular health condition',
          ],
          answer: 1,
          explanation: 'The best seeds are people who did what you want more of, such as purchasers. Bought lists raise legal and policy problems, and Meta restricts audiences that suggest health conditions or financial status.',
        },
      ],
    },
    {
      slug: 'placements-budgets-bidding-and-the-auction',
      title: 'Placements, budgets, bidding and the auction',
      summary:
        'Understand how Meta\'s auction picks ads by total value, why placements are usually best left to the system, how campaign and ad set budgets differ, and when a bid strategy should cap costs.',
      estimatedMinutes: 85,
      objectives: [
        'Explain Meta\'s auction in terms of bid, estimated action rate and ad quality',
        'Choose between Advantage+ placements and manual placements',
        'Compare campaign-level (Advantage campaign budget) and ad-set-level budgets',
        'Choose among highest volume, cost per result goal, ROAS goal and bid cap',
      ],
      concepts: [
        'Auction total value: bid, estimated action rate, ad quality',
        'Advantage+ placements',
        'Daily and lifetime budgets',
        'Advantage campaign budget versus ad set budgets',
        'Highest volume (default)',
        'Cost per result goal and ROAS goal',
        'Bid cap',
        'The breakdown effect',
      ],
      explanation: `**The auction.** Each time there is a chance to show someone an ad, Meta runs an auction among eligible ads. The winner is not simply the highest bid. Meta describes the **total value** of an ad as combining the advertiser's **bid**, the **estimated action rate** (the predicted chance this person takes your optimisation action) and **ad quality** (from feedback such as people hiding the ad, and signals such as engagement bait). In a stylised form:

$$\\text{total value} = \\text{bid} \\times \\text{estimated action rate} + \\text{ad quality}$$

The exact scaling is not public, but the lesson is: **relevant ads win cheaper**. A creative people respond to raises your estimated action rate and lowers your costs. Your bid is rarely the best lever.

**Placements.** Meta can show ads in Facebook and Instagram feeds, Stories, Reels, Marketplace, search results, Messenger, Threads and the Audience Network of partner apps, among others, as of 2026. **Advantage+ placements** lets the system spread delivery to wherever results are cheapest. That is the sensible default; provide creatives in 4:5 and 9:16 so every placement looks right. Use manual placements only for a reason (brand safety, a format that only suits one placement), and check the placement breakdown.

**The breakdown effect.** In a breakdown by placement, one placement may show a higher CPA than the average. Turning it off often makes the average worse, because the system was already using each placement only up to the point where it was worthwhile, and the expensive results were the marginal ones. Meta's help pages call this the breakdown effect. Judge the ad set's overall result, not each slice.

**Budgets.** A **daily** budget is an average per day (spend can vary by day); a **lifetime** budget spreads spend over a set period. With **Advantage campaign budget**, you set one budget on the campaign and the system moves money among ad sets; with ad set budgets you control each. Campaign budget suits ad sets that are comparable; ad set budgets suit tests where each arm must get its share.

**Bid strategies:**

| Strategy | Use when |
|---|---|
| Highest volume (default) | You want the most results for the budget, and CPA may vary |
| Cost per result goal | You want average CPA held near a target |
| ROAS goal | You optimise for value and need a minimum return |
| Bid cap | You know your conversion rates well and want a hard cap per auction |

Caps and goals can stop delivery if set too tight. Start with highest volume, learn your real CPA, then consider a cost per result goal near your target CPA.

Read Meta's auction page and the bid strategy guide.`,
      resources: [
        {
          title: 'Ad auctions explained',
          url: 'https://www.facebook.com/business/ads/ad-auction',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Bid, estimated action rate and ad quality, in Meta\'s own words.',
          primary: true,
        },
        metaHelp('1619591734742116', 'About Meta bid strategies', 'Highest volume, cost per result goal, ROAS goal and bid cap, as of 2026.'),
      ],
      exercises: [
        {
          slug: 'stylised-auction',
          title: 'Run a stylised auction',
          prompt: `Use total value $=$ bid $\\times$ estimated action rate $+$ ad quality, with made-up numbers on a common scale.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Ad A bids 20 with an estimated action rate of 0.02 and quality 0.10. Ad B bids 10 with a rate of 0.05 and quality 0.05. Which wins?`, answer: `A: $20 \\times 0.02 + 0.10 = 0.50$. B: $10 \\times 0.05 + 0.05 = 0.55$. B wins with half the bid, because people are much more likely to act on it.` },
            { prompt: `How high would A need to bid to tie with B, all else equal?`, answer: `$0.02 \\times \\text{bid} + 0.10 = 0.55$ gives bid $= 22.5$.` },
            { prompt: `What is the cheaper way for A to win?`, answer: `Improve the creative or relevance so its estimated action rate rises; at 0.025, A\'s total value is $20 \\times 0.025 + 0.10 = 0.60$, beating B without a higher bid.` },
          ],
        },
        {
          slug: 'budget-and-bid-plan',
          title: 'Your budget and bid set-up',
          prompt: `Decide for your first campaign.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Choose campaign budget or ad set budgets, daily or lifetime, placements and bid strategy, with one reason each.`,
              answer: `A good first set-up: ad set budgets if you are testing arms that each need fair spend, otherwise Advantage campaign budget; daily budget; Advantage+ placements with 4:5 and 9:16 creatives; highest volume bidding until you know your real CPA. Each choice has a reason tied to learning or control.`,
            },
            {
              prompt: `A placement breakdown shows Audience Network CPA at USD 52 against an ad set average of USD 35. Maya wants to switch it off. What would you tell her?`,
              answer: `Beware the breakdown effect: the system already limits spend on each placement to where it helps the overall result, and removing it can raise the average CPA. Run a proper test (the ad set with and without the placement) before excluding it, or exclude it for a stated brand-safety reason.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why can an ad with a lower bid win Meta\'s auction?',
          answerOutline: 'The auction ranks by total value (bid × estimated action rate plus ad quality), so a more relevant ad with a higher predicted action rate can beat a higher bid.',
        },
        {
          question: 'What is the breakdown effect?',
          answerOutline: 'Segments in a breakdown can show worse averages than the whole, but removing them can worsen the overall result, because the system uses each segment only where it helps at the margin.',
        },
        {
          question: 'Why start with highest volume bidding?',
          answerOutline: 'It spends the budget and reveals your real CPA; goals and caps set before you know your costs can stop delivery.',
        },
      ],
      quiz: [
        {
          question: 'In a stylised auction, total value $=$ bid $\\times$ action rate $+$ quality. A bids 8 (rate 0.03, quality 0.20), B bids 5 (rate 0.05, quality 0.10), C bids 12 (rate 0.02, quality 0.05). Which wins?',
          options: ['C, because it bids the most', 'B', 'They tie', 'A'],
          answer: 3,
          explanation: 'A: $0.24 + 0.20 = 0.44$. B: $0.25 + 0.10 = 0.35$. C: $0.24 + 0.05 = 0.29$. The highest bidder, C, comes last because its ad is the least likely to be acted on and has the lowest quality.',
        },
        {
          question: 'A placement shows a higher CPA than the ad set average. What is the best response?',
          options: [
            'Turn it off immediately',
            'Test the ad set with and without it, because removing it can raise the overall CPA (the breakdown effect)',
            'Double the budget to fix the CPA',
            'Switch to a bid cap equal to the average CPA',
          ],
          answer: 1,
          explanation: 'The system already spends on each placement only up to where it helps the total. A slice that looks expensive may still be the cheapest *additional* results. Test before excluding.',
        },
        {
          question: 'Maya does not yet know her real CPA. Which bid strategy should she start with?',
          options: [
            'Highest volume, then consider a cost per result goal once she knows her CPA',
            'A bid cap of USD 5',
            'A ROAS goal of 10',
            'A cost per result goal of USD 2',
          ],
          answer: 0,
          explanation: 'Tight caps or goals set without data often stop delivery. Highest volume spends the budget and reveals real costs; a goal near the target CPA can come later.',
        },
      ],
    },
    {
      slug: 'the-learning-phase',
      title: 'The learning phase and small budgets',
      summary:
        'After launch or a significant edit, an ad set explores before it settles. Plan budgets and structure so ad sets can exit learning, and avoid edits that reset it.',
      estimatedMinutes: 70,
      objectives: [
        'Describe the learning phase and the "learning limited" status',
        'Compute the budget an ad set needs to exit learning',
        'List the edits that count as significant and reset learning',
        'Choose a remedy for an ad set stuck in learning limited',
      ],
      concepts: [
        'Learning phase',
        'About 50 optimisation events in a week',
        'Learning limited',
        'Significant edits',
        'Consolidation',
        'Patience versus intervention',
      ],
      explanation: `When an ad set launches, or after a **significant edit**, Meta's delivery system explores: it tries different people, placements and times to learn where your ads get results. During this **learning phase** performance is less stable and often more expensive.

**The threshold.** As of 2026, Meta says an ad set exits learning once it gets about **50 optimisation events in the week after its last significant edit**. If it is unlikely to get there, Ads Manager shows **learning limited**. That status is not a penalty, but it signals that the system has too little data to optimise well.

**Budget arithmetic.** The daily budget needed is roughly

$$\\text{daily budget} \\approx \\frac{50 \\times \\text{cost per event}}{7}$$

At Fernway's USD 37.50 per purchase that is about USD 268 a day; she has USD 50. Split across three ad sets of USD 16.67 each, each would get about 3 purchases a week; combined into one ad set, about 9.

**Significant edits.** Meta's help pages count pausing an ad set, and changing its optimisation event, audience or creative, as significant; bid and budget changes may count depending on how large they are. Each one restarts learning. So:

- Make changes in batches, not every day.
- Prefer adding a new ad set or campaign for big changes, rather than rebuilding a performing one.
- Raise budgets in steps rather than jumps (Module 8).

**Remedies for learning limited:**

1. **Consolidate**: fewer ad sets, each with more budget.
2. **Broaden** the audience so there is more room to find results.
3. **Move up the funnel**: optimise for a more frequent event such as add to cart (lesson 2).
4. **Raise the budget**, if the economics allow.
5. **Wait and stay still**: a small account can run in learning limited and still be profitable; judge it on cost per purchase over a few weeks.

**What not to do.** Do not panic-edit an ad set after one bad day. Daily results swing widely at low volumes: with about one purchase a day, three days with none is quite likely even when nothing is wrong. Set review dates in advance (Module 8) and stick to them.

Read Meta's pages on the learning phase and learning limited.`,
      resources: [
        metaHelp('112167992830700', 'About the learning phase', 'Meta\'s current threshold and what resets learning.', true),
        metaHelp('269269737396981', 'About learning limited', 'What the status means and Meta\'s suggested remedies.'),
      ],
      exercises: [
        {
          slug: 'learning-budget',
          title: 'Learning-phase arithmetic',
          prompt: `Use the approximation daily budget $\\approx 50 \\times$ cost per event $/ 7$.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Fernway optimises for purchases at USD 37.50 each. What daily budget would exit learning?`, answer: `$50 \\times 37.50/7 \\approx$ USD 268 a day.` },
            { prompt: `With USD 50 a day split equally across three ad sets, how many purchases a week does each get? With one ad set?`, answer: `Each: $16.67 \\times 7/37.50 \\approx 3.1$ purchases a week. One ad set: $50 \\times 7/37.50 \\approx 9.3$.` },
            { prompt: `If she optimised for add-to-cart at USD 10, what daily budget would exit learning?`, answer: `$50 \\times 10/7 \\approx$ USD 71 a day: much closer to her USD 50.` },
          ],
        },
        {
          slug: 'stuck-ad-set',
          title: 'Diagnose a stuck ad set',
          prompt: `An ad set has shown "learning limited" for two weeks at USD 30 a day, optimising for purchases at about USD 45 each, with an interest audience of 400,000 people. The owner edits the audience every two days.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `List everything that keeps it in learning.`, answer: `At USD 30 a day and USD 45 per purchase it gets about $30 \\times 7/45 \\approx 4.7$ purchases a week, far from 50; the narrow audience limits room to find results; and editing the audience every two days is a significant edit that restarts learning each time.` },
            { prompt: `What would you change first, and what would you leave alone?`, answer: `First stop editing. Then broaden the audience and, if possible, consolidate other ad sets into this one or move the event up to add-to-cart. Leave it alone for at least a week after the change and judge on cost per purchase, not daily swings.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does "learning limited" mean?',
          answerOutline: 'The ad set is unlikely to reach about 50 optimisation events in the week after its last significant edit, so the system has too little data to optimise well.',
        },
        {
          question: 'Name three significant edits.',
          answerOutline: 'Pausing the ad set; changing the optimisation event; changing the audience; changing the creative; large bid or budget changes.',
        },
        {
          question: 'Why is editing after one bad day a mistake?',
          answerOutline: 'Low daily volumes swing randomly, and each significant edit restarts learning, so you reset the system based on noise.',
        },
      ],
      quiz: [
        {
          question: 'An ad set spends USD 90 a day and each purchase costs about USD 21. Approximately how many purchases does it get per week, and will it exit learning on Meta\'s 50-event guideline?',
          options: [
            'About 4, so no',
            'About 30, so it is learning limited unless it gets cheaper',
            'About 50, so yes',
            'About 630, so yes easily',
          ],
          answer: 1,
          explanation: '$90 \\times 7 = 630$ a week, and $630/21 = 30$ purchases. That is below about 50, so it will likely show learning limited. 4 is the daily figure; 630 is the weekly spend, not purchases.',
        },
        {
          question: 'Which change does Meta treat as a significant edit that restarts learning?',
          options: [
            'Changing the optimisation event from purchase to add to cart',
            'Renaming the ad set',
            'Viewing the ad set\'s reports',
            'Adding a UTM parameter note to your spreadsheet',
          ],
          answer: 0,
          explanation: 'Changing the optimisation event, audience or creative, or pausing the ad set, are significant edits. Renaming and looking at reports do not affect delivery.',
        },
        {
          question: 'Fernway has three ad sets at about USD 17 a day each, all learning limited. Which remedy addresses the root cause most directly?',
          options: [
            'Edit each ad set\'s audience daily until one exits learning',
            'Add three more ad sets to find a winner faster',
            'Lower each budget so the losses are smaller',
            'Consolidate into one ad set so its budget buys about three times as many events',
          ],
          answer: 3,
          explanation: 'The root cause is too few events per ad set. Consolidation triples the events in one ad set. More ad sets and daily edits make the problem worse, and lower budgets mean even fewer events.',
        },
      ],
    },
    {
      slug: 'pixel-and-conversions-api',
      title: 'Tracking: the Pixel, the Conversions API and events',
      summary:
        'Without accurate conversion data, the system cannot find buyers and you cannot judge ads. Set up the Meta Pixel and the Conversions API, send standard events with values, deduplicate them, and respect consent.',
      estimatedMinutes: 85,
      objectives: [
        'Explain what the Meta Pixel and the Conversions API each send and why to use both',
        'Choose the standard events and parameters a shop should send',
        'Deduplicate browser and server events with event IDs',
        'Check event quality and consent before trusting the numbers',
      ],
      concepts: [
        'Meta Pixel (browser events)',
        'Conversions API (server events)',
        'Datasets in Events Manager',
        'Standard events: PageView, ViewContent, AddToCart, InitiateCheckout, Purchase',
        'Event parameters: value, currency, content IDs',
        'Deduplication with event_id and event name',
        'Event match quality',
        'Consent and data minimisation',
      ],
      explanation: `**The Pixel** is JavaScript on your site that sends events from the visitor's browser to Meta: page views, add-to-carts, purchases. Browsers and privacy tools increasingly block or limit it, so some events never arrive.

**The Conversions API (CAPI)** sends the same kinds of events from your server, store platform or CRM straight to Meta. Meta describes it as complementing the Pixel: server events are processed like Pixel events and help fill gaps. Many e-commerce platforms (Shopify and others) offer both through a built-in integration, with no code. Meta's developer docs also describe setting up CAPI from an existing Pixel in Events Manager.

**Standard events** to send for a shop: PageView, ViewContent (product page), AddToCart, InitiateCheckout and **Purchase**, with **value** and **currency** on purchases so Meta can report ROAS and optimise for value.

**Deduplication.** If both browser and server report the same purchase, Meta must count it once. As of 2026 Meta deduplicates when the Pixel's eventID matches the server's event_id **and** the event names match, for events received within 48 hours of the first one. Your platform integration usually handles this; check it. The arithmetic shows why it matters: if the browser reports 100 purchases and the server 90, and 80 of them are the same purchases with matching IDs, there were $100 + 90 - 80 = 110$ unique purchases. Without deduplication Meta would count 190, inflating ROAS and teaching the system the wrong lessons.

**Event match quality.** Server events carry customer information (email, phone and so on, hashed before sending) that helps Meta match the event to an account. Events Manager shows an **event match quality** score; higher matching means more conversions attributed and better optimisation.

**Check before you trust.** Place a test order and watch it arrive in Events Manager's test tools. Compare a week of Meta-reported purchases with your shop's orders: Meta will rarely match exactly (Module 7), but a gap of several times means broken tracking.

**Consent and privacy.** Send only the data you need. In the EU and UK, non-essential tracking needs consent; in many US states, people can opt out of the "sale" or "sharing" of their data for cross-context advertising. Never send sensitive data such as health conditions. Module 10 covers the law.

Work through Meta's Conversions API overview and the deduplication page, then run a test purchase.`,
      resources: [
        {
          title: 'Conversions API',
          url: 'https://developers.facebook.com/docs/marketing-api/conversions-api',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'What the Conversions API is, how it relates to the Pixel, and setup paths.',
          primary: true,
        },
        {
          title: 'Handling duplicate Pixel and Conversions API events',
          url: 'https://developers.facebook.com/docs/marketing-api/conversions-api/deduplicate-pixel-and-server-events',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'Deduplication by event ID and event name within 48 hours, as of 2026.',
        },
        {
          title: 'Meta Pixel',
          url: 'https://developers.facebook.com/docs/meta-pixel',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'Standard events and parameters, with examples.',
        },
      ],
      exercises: [
        {
          slug: 'dedup-arithmetic',
          title: 'Count unique purchases',
          prompt: `In one week, the Pixel reports 64 purchases and the Conversions API reports 70. Matching event IDs show that 58 purchases were reported by both.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `How many unique purchases did Meta receive?`, answer: `$64 + 70 - 58 = 76$.` },
            { prompt: `How many purchases would Meta count without deduplication, and by how much would that inflate the count?`, answer: `$64 + 70 = 134$, which is $134/76 \\approx 1.76$ times the true figure, or 76% too high.` },
            { prompt: `The shop's own system shows 81 orders from all sources that week. Is that consistent?`, answer: `Yes: Meta saw 76 purchase events, and the shop's 81 orders include any purchases whose events never reached Meta (blocked, no consent, failed sends) as well as orders from other channels. A gap of a few is normal; a gap of several times would mean broken tracking.` },
          ],
        },
        {
          slug: 'your-tracking-check',
          title: 'Check your tracking',
          prompt: `Set up and verify tracking on your site (or plan it, if your site is not live).`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `List the standard events your site will send, with the parameters for Purchase, and how browser and server events will be deduplicated.`,
              answer: `A good answer lists PageView, ViewContent, AddToCart, InitiateCheckout and Purchase with value, currency and content IDs; names the integration used (a platform plug-in or custom code); and states how event_id is generated once per order and shared by browser and server.`,
            },
            {
              prompt: `Describe the test you ran (or will run) and what you compared, and your consent setup.`,
              answer: `A good answer places a real test order, confirms both a browser and a server Purchase arrive and are deduplicated, compares a week of Meta purchases with shop orders, and explains how consent is collected and respected for visitors who decline tracking.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why use both the Pixel and the Conversions API?',
          answerOutline: 'The Pixel misses events blocked in the browser; server events fill gaps and add matching data. Together, deduplicated, they give more complete and reliable data.',
        },
        {
          question: 'How does Meta deduplicate browser and server events (as of 2026)?',
          answerOutline: 'By matching event_id and event name, for events received within 48 hours of the first one.',
        },
        {
          question: 'Why send value and currency with Purchase events?',
          answerOutline: 'So Meta can report revenue and ROAS and optimise for purchase value, not just count.',
        },
      ],
      quiz: [
        {
          question: 'The Pixel reports 120 purchases, the Conversions API 110, and 95 are reported by both with matching event IDs. How many unique purchases are there?',
          options: ['230', '120', '135', '25'],
          answer: 2,
          explanation: '$120 + 110 - 95 = 135$. 230 double-counts the 95 shared purchases, 120 ignores the 15 that only the server saw, and 25 is just the difference between the two sources.',
        },
        {
          question: 'What does the Conversions API add that the Pixel alone does not?',
          options: [
            'Events sent from your server, which are not lost when a browser blocks the Pixel',
            'Free ad credit',
            'Automatic approval of ads',
            'It replaces the need for consent',
          ],
          answer: 0,
          explanation: 'Server events reach Meta even when browser tracking is blocked or limited, improving coverage and matching. It does not change consent obligations: you still need a lawful basis to send the data.',
        },
        {
          question: 'A shop sends Purchase from both browser and server but generates a new random event_id in each. What happens?',
          options: [
            'Nothing: Meta deduplicates by order time',
            'Meta merges them by product name',
            'Meta rejects both events',
            'The purchases are likely double-counted, inflating reported conversions and ROAS',
          ],
          answer: 3,
          explanation: 'Deduplication needs the same event_id and event name from both sources. Different IDs look like two purchases, so reported conversions inflate and the system optimises on wrong data.',
        },
      ],
    },
    {
      slug: 'ad-policies-and-rejections',
      title: 'Ad policies, special categories and rejected ads',
      summary:
        'Every ad is reviewed against Meta\'s Advertising Standards. Learn the rules that most often catch small advertisers, the special ad categories, and how to fix or appeal a rejection.',
      estimatedMinutes: 70,
      objectives: [
        'Find and apply the relevant section of Meta\'s Advertising Standards',
        'Rewrite copy that asserts or implies personal attributes',
        'Recognise special ad categories and their targeting restrictions',
        'Handle a rejected ad: read the reason, edit or request another review',
      ],
      concepts: [
        'Advertising Standards',
        'Prohibited versus restricted content',
        'Personal attributes',
        'Before-and-after and health claims',
        'Special ad categories',
        'Ad review and Account Quality',
        'Landing page compliance',
      ],
      explanation: `Before ads run, Meta reviews them against its **Advertising Standards**, using automated systems and human reviewers. Meta says most ads are reviewed within 24 hours, though it can take longer. The review covers the ad's text, images, video, targeting and landing page.

**Prohibited and restricted.** Some products cannot be advertised at all (for example illegal products, tobacco and weapons); others are **restricted**, allowed only with conditions such as age targeting, country rules or prior permission (alcohol, dating, online gambling, some health products and financial services). Read the section for your category before you build.

**Personal attributes.** The rule that most often catches small advertisers: ads must not assert or imply that the viewer has a personal attribute, such as race, religion, age, sexual orientation, health condition, financial status or criminal record. Meta's own examples include "Are you Christian?" and "Do you have diabetes?". The fix is to talk about the product and its benefits, not about the reader's attributes:

| Not allowed | Allowed |
|---|---|
| "Struggling with your debt?" | "Learn how to make a debt repayment plan" |
| "Do you suffer from asthma?" | "A fragrance-free cleaner, for anyone who prefers no scent" |

**Other common rejections:** before-and-after images for health or weight loss; sensational or shocking images; misleading claims or fake buttons; a landing page that does not work, does not match the ad, or hides the price; and grammar or formatting gimmicks.

**Special ad categories.** As of 2026, ads about **housing**, **employment** and **financial products and services** (which replaced the older "credit" category in January 2025), and ads about **social issues, elections or politics** must be declared at campaign level. For the first three, Meta restricts targeting: no gender, a fixed age range of 18 to 65+, location radius limits, no lookalikes and limited detailed targeting, to prevent discrimination. Political and issue ads require authorisation and a "Paid for by" disclaimer, and Meta stopped allowing them in the EU from October 2025.

**When an ad is rejected:** read the reason in Ads Manager or Account Quality, check the cited policy, then either edit the ad (which resubmits it) or, if you believe the decision is wrong, request another review. Repeated violations can restrict an ad account, which is far worse than one rejected ad, so do not try to slip a rejected idea past review with small tweaks.

Read the introduction to the Advertising Standards and the personal attributes page.`,
      resources: [
        {
          title: 'Meta Advertising Standards',
          url: 'https://transparency.meta.com/policies/ad-standards/',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta Transparency Center',
          note: 'The full policy set: prohibited and restricted content, review process and enforcement.',
          primary: true,
        },
        {
          title: 'Privacy violations and personal attributes',
          url: 'https://transparency.meta.com/policies/ad-standards/objectionable-content/privacy-violations-personal-attributes/',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta Transparency Center',
          note: 'The personal attributes rule with Meta\'s own allowed and disallowed examples.',
        },
        {
          title: 'Special ad categories (Marketing API)',
          url: 'https://developers.facebook.com/documentation/ads-commerce/marketing-api/audiences/special-ad-category',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'The categories, their targeting restrictions and the dates rules changed.',
        },
      ],
      exercises: [
        {
          slug: 'rewrite-for-policy',
          title: 'Rewrite for policy',
          prompt: `Each line would likely be rejected under Meta's personal attributes rule. Rewrite it so it talks about the product, not the reader.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `"Are you allergic to harsh chemicals? Try Fernway."`, answer: `It implies a health condition. Rewrite: "A short, published ingredient list and an unscented option." (Any safety claim still needs substantiation.)` },
            { prompt: `"New parents: your baby deserves better than bleach."`, answer: `It asserts the viewer is a parent. Rewrite: "Cleaning tablets with every ingredient listed on our site."` },
            { prompt: `"Living paycheck to paycheck? Save on cleaning."`, answer: `It implies financial status. Rewrite: "USD 3 a bottle with refills by post."` },
          ],
        },
        {
          slug: 'your-policy-check',
          title: 'Check your ads against policy',
          prompt: `Review your three concepts before building them in Ads Manager.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Identify whether your product falls into any restricted category or special ad category, citing the policy page.`,
              answer: `A good answer checks the restricted goods list and the special ad categories, links the relevant policy page, and states what conditions apply (age targeting, permissions, targeting limits) or confirms none do.`,
            },
            {
              prompt: `Check every line of copy and every image against the personal attributes rule and the common rejection reasons, and rewrite anything at risk.`,
              answer: `A good answer flags "you/your" lines that imply an attribute, before-and-after imagery that touches health or appearance, fake buttons, and landing page problems, and shows the rewritten version for each.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does the personal attributes rule forbid?',
          answerOutline: 'Copy or images that assert or imply the viewer has a personal attribute such as race, religion, age, sexual orientation, health condition, financial status or criminal record.',
        },
        {
          question: 'Name the special ad categories (as of 2026) and one targeting restriction.',
          answerOutline: 'Housing, employment, financial products and services, and social issues/elections/politics. For the first three: no gender targeting, age fixed at 18-65+, location radius limits, no lookalikes.',
        },
        {
          question: 'What should you do when an ad is rejected?',
          answerOutline: 'Read the reason and the cited policy, then edit the ad (which resubmits it) or request another review if the decision is wrong. Avoid repeated violations, which can restrict the account.',
        },
      ],
      quiz: [
        {
          question: 'Which headline is most likely to pass Meta\'s personal attributes policy?',
          options: [
            '"Do you have sensitive skin?"',
            '"Are you over 50 and tired of cleaning?"',
            '"A fragrance-free cleaner with every ingredient listed"',
            '"Divorced? Make your new flat feel like home."',
          ],
          answer: 2,
          explanation: 'It describes the product, not the reader. The others imply a health condition, an age or a relationship status, which the policy prohibits.',
        },
        {
          question: 'A startup advertises personal loans to US users. What must it do in Ads Manager, as of 2026?',
          options: [
            'Nothing special; it is a normal sales campaign',
            'Declare the financial products and services special ad category, which restricts age, gender, location and lookalike targeting',
            'Target only people aged 25 to 40 who earn high incomes',
            'Declare the social issues category',
          ],
          answer: 1,
          explanation: 'Loans fall under financial products and services (which replaced "credit"). Declaring it applies targeting restrictions designed to prevent discrimination, so age bands and income targeting are not available.',
        },
        {
          question: 'An ad is rejected for a reason Maya thinks is a mistake. What is the right next step?',
          options: [
            'Request another review, citing why the ad complies with the policy',
            'Create ten copies of the ad with small wording changes until one passes',
            'Open a new ad account and run it there',
            'Run the same ad as an organic post and boost it',
          ],
          answer: 0,
          explanation: 'If you believe a rejection is wrong, request another review. Trying to slip the same ad through with tweaks, new accounts or boosts is circumvention, which can restrict or disable your accounts.',
        },
      ],
    },
  ],
  project: {
    slug: 'launch-ready-campaign',
    title: 'A launch-ready Meta campaign',
    description: `Build your first campaign in Meta Ads Manager up to the point of publishing (publishing is optional and your choice). Document every decision so you can explain it, and verify tracking with a test event.`,
    deliverables: [
      'A business portfolio owning the Page, Instagram account, ad account and Pixel or dataset, with roles and two-factor authentication',
      'A campaign with objective, optimisation event (with the volume arithmetic), audience, placements, budget and bid strategy, each with a one-line reason',
      'Three to six ads from your creative set with UTM-tagged destination URLs and consistent names',
      'A tracking check: a test Purchase received by browser and server and deduplicated, or a written plan if the site is not live',
      'A policy check of every ad and landing page',
    ],
    estimatedHours: 2,
    stretchGoals: ['Set up a second campaign structure (for example one consolidated ad set against three ad sets) on paper and predict which will exit learning'],
  },
};

const m07: ModuleInput = {
  slug: 'measuring-results',
  title: 'Measuring Results',
  description:
    'Read every metric in the chain from impressions to profit and trace a poor result to its cause, value customers over their lifetime, understand why platform attribution flatters itself, and measure what ads actually cause with lift and holdout tests.',
  lessons: [
    {
      slug: 'the-metric-chain',
      title: 'The metric chain and a weekly report',
      summary:
        'Every result is a product of rates: CPM, CTR, landing rate, conversion rate and order value. Know each one, find the weakest link, and build a weekly report that shows them side by side.',
      estimatedMinutes: 85,
      objectives: [
        'Define each metric from impressions to ROAS and compute it from raw counts',
        'Distinguish reach from impressions, and link CTR from all-clicks CTR',
        'Trace a high CPA to the stage of the chain that causes it',
        'Build a weekly reporting sheet with sanity checks',
      ],
      concepts: [
        'Impressions, reach and frequency',
        'CPM',
        'Link CTR versus CTR (all)',
        'CPC',
        'Landing page view rate',
        'Conversion rate',
        'CPA and ROAS',
        'Weakest-link diagnosis',
      ],
      explanation: `The **metric chain** links spend to results through a series of rates. Learn the definitions exactly, because platforms offer several similar-looking metrics.

| Metric | Definition | Fernway test month |
|---|---|---|
| Impressions | Times an ad was shown | 125,000 |
| Reach | Distinct people who saw it at least once | 50,000 |
| Frequency | Impressions / reach | 2.5 |
| CPM | Spend / impressions $\\times$ 1,000 | USD 12 |
| Link CTR | Link clicks / impressions | 1.0% |
| CPC (link) | Spend / link clicks | USD 1.20 |
| Landing page view rate | Landing page views / link clicks | 85% |
| Conversion rate | Purchases / link clicks | 3.2% |
| CPA | Spend / purchases | USD 37.50 |
| ROAS | Purchase revenue / spend | 1.07 |

Two traps. **Reach is not impressions**: 125,000 impressions reached 50,000 people. And **CTR (all)** counts every click on the ad, including likes, profile taps and "See more", so it is always at least the **link CTR**; use link CTR for the funnel. Also note whose denominator a conversion rate uses: per link click here, per landing page view or per session in your site analytics.

**Diagnose with the chain.** Because $\\text{CPA} = \\text{CPM}/(1{,}000 \\times \\text{CTR} \\times \\text{CVR})$, a high CPA always comes from at least one of three places:

- **High CPM**: a narrow or competitive audience, a seasonal peak (prices rise in the run-up to big shopping holidays), or low ad quality.
- **Low CTR**: the creative or hook does not stop the right people.
- **Low conversion rate**: the page, the price, the offer, or a mismatch with the ad. Check the landing page view rate too, for speed problems.

Compare each rate with your own history, not with "industry benchmarks" from blogs, which mix very different products.

**A weekly report.** Keep one sheet with a row per ad per week: spend, impressions, reach, frequency, link clicks, landing page views, add-to-carts, purchases and revenue. Compute every rate with formulas, never by hand. Add three **sanity checks**: platform purchases against shop orders (Module 6), landing page views against link clicks, and total spend against your bank statement. Put contribution after ad spend at the top.

\`\`\`interactive
mkt-funnel
{"caption": "Start from Fernway's month. Halve the CTR, then restore it and halve the conversion rate instead: both double the CPA. Now raise the CPM to USD 18: same effect on CPA as cutting CTR by a third. The chain multiplies: improving CTR, conversion rate and order value by 20% each raises ROAS by about 73%, because 1.2 × 1.2 × 1.2 ≈ 1.73."}
\`\`\`

Read the OpenStax section on online metrics, then build the weekly sheet with Fernway's numbers as the first row.`,
      resources: [
        openstax('16-3-metrics-used-to-evaluate-the-success-of-online-marketing', 'Metrics used to evaluate online marketing', 'The textbook definitions of the online metrics.', true),
        uiucDigital,
      ],
      exercises: [
        {
          slug: 'compute-the-chain',
          title: 'Compute the chain from raw counts',
          prompt: `A week of one Fernway ad: spend USD 420, impressions 30,000, reach 13,000, link clicks 390, landing page views 330, purchases 14, purchase revenue USD 574.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Compute frequency, CPM, link CTR and CPC.`, answer: `Frequency $= 30{,}000/13{,}000 \\approx 2.31$. CPM $= 420/30{,}000 \\times 1{,}000 =$ USD 14. Link CTR $= 390/30{,}000 = 1.3\\%$. CPC $= 420/390 \\approx$ USD 1.08.` },
            { prompt: `Compute the landing page view rate, the conversion rate per link click, CPA, AOV and ROAS.`, answer: `LPV rate $= 330/390 \\approx 84.6\\%$. CVR $= 14/390 \\approx 3.59\\%$. CPA $= 420/14 =$ USD 30. AOV $= 574/14 =$ USD 41. ROAS $= 574/420 \\approx 1.37$.` },
            { prompt: `Compared with the test month (CPM USD 12, CTR 1.0%, CVR 3.2%), which stages improved and which got worse?`, answer: `CPM worsened (USD 14 against 12), but CTR (1.3% against 1.0%) and conversion rate (3.59% against 3.2%) improved enough to cut CPA from USD 37.50 to USD 30. Still above the USD 24 break-even.` },
          ],
        },
        {
          slug: 'diagnose-the-chain',
          title: 'Find the weakest link',
          prompt: `For each ad, say which stage of the chain is the main problem and what you would try.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `CPM USD 11, link CTR 0.4%, conversion rate 3.5%.`, answer: `CTR: 0.4% is well below the account's 1.0%, while CPM and conversion are fine. Try new hooks and first frames for the same concept.` },
            { prompt: `CPM USD 12, link CTR 1.6%, conversion rate 1.1%, landing page view rate 82%.`, answer: `Conversion: the ad earns clicks but the page does not convert, and pages load normally. Check message match, the price and offer, and whether the hook over-promises.` },
            { prompt: `CPM USD 31, link CTR 1.1%, conversion rate 3.0%, in early December.`, answer: `CPM: auction prices rise in the run-up to big shopping holidays. Options: accept it for the season, shift budget to cheaper weeks, or rely more on owned channels such as email.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is the difference between reach and impressions?',
          answerOutline: 'Impressions count every showing; reach counts distinct people. Impressions = reach × frequency.',
        },
        {
          question: 'Why use link CTR rather than CTR (all) in the funnel?',
          answerOutline: 'CTR (all) includes clicks that do not go to your site (likes, profile, See more), so it overstates the traffic the ad sends.',
        },
        {
          question: 'Which three rates combine to give CPA?',
          answerOutline: 'CPM, CTR and conversion rate: CPA = CPM / (1,000 × CTR × CVR).',
        },
      ],
      quiz: [
        {
          question: 'An ad spent USD 600 for 48,000 impressions, 720 link clicks and 18 purchases. What are its CPM and conversion rate per link click?',
          options: ['USD 80 and 2.5%', 'USD 12.50 and 0.04%', 'USD 12.50 and 2.5%', 'USD 0.83 and 1.5%'],
          answer: 2,
          explanation: 'CPM $= 600/48{,}000 \\times 1{,}000 =$ USD 12.50. CVR $= 18/720 = 2.5\\%$. 0.04% divides purchases by impressions, and USD 0.83 is the cost per link click.',
        },
        {
          question: 'Which statement correctly separates **reach** and **impressions**?',
          options: [
            'Reach is always larger than impressions',
            'They are the same number measured in different tools',
            'Reach counts clicks; impressions count views',
            'Impressions count every time an ad is shown; reach counts the distinct people who saw it, so impressions are at least reach',
          ],
          answer: 3,
          explanation: 'One person seeing an ad three times adds three impressions and one to reach. Their ratio is the average frequency, which is at least 1.',
        },
        {
          question: 'An ad\'s CTR (all) is 3.1% but its link CTR is 0.9%. What explains the gap?',
          options: [
            'CTR (all) includes clicks such as likes, comments, profile taps and "See more" that do not go to the site',
            'Link CTR is calculated per person reached rather than per impression',
            'One of the numbers must be a reporting error',
            'CTR (all) is the true click rate and link CTR is a sample',
          ],
          answer: 0,
          explanation: 'CTR (all) counts any click on the ad. Only link clicks send traffic, so use link CTR for the funnel and for comparing hooks on traffic.',
        },
      ],
    },
    {
      slug: 'profit-ltv-and-mer',
      title: 'Profit, lifetime value and blended measures',
      summary:
        'Judge ads on profit, not revenue. Add repeat purchases with a contribution-based lifetime value, compare ROAS with ROI, and keep a blended marketing efficiency ratio that no platform can inflate.',
      estimatedMinutes: 85,
      objectives: [
        'Compute a contribution-based customer lifetime value from simple cohort figures',
        'Set an allowable acquisition cost from lifetime value and a payback goal',
        'Distinguish ROAS from ROI and compute both',
        'Compute and interpret the marketing efficiency ratio (MER)',
      ],
      concepts: [
        'Customer lifetime value (LTV), contribution-based',
        'Customer acquisition cost (CAC)',
        'LTV to CAC',
        'Payback period',
        'ROAS versus ROI',
        'Marketing efficiency ratio (MER), blended ROAS',
        'New versus returning customers',
      ],
      explanation: `**Lifetime value.** Many customers buy more than once, so the first order understates what a customer is worth. Use a **contribution-based LTV** over a fixed horizon, built from your own cohort data:

$$\\text{LTV}_{12\\text{m}} = c_1 + r \\times n \\times c_r$$

where $c_1$ is first-order contribution, $r$ the share who reorder within 12 months, $n$ their average number of repeat orders and $c_r$ the contribution per repeat order. For Fernway: $24 + 0.35 \\times 3 \\times 14 =$ USD 38.70. Revenue-based LTVs (using order value instead of contribution) are larger and wrong for this purpose: you cannot spend revenue you have to pay to the supplier.

**Allowable acquisition cost.** If Maya can wait 12 months to recover her ad spend, she can pay up to USD 38.70 per new customer and break even over a year. At her current CPA of USD 37.50 that leaves USD 1.20 per customer: barely positive, and only if the 35% reorder rate holds. Longer horizons raise LTV but tie up cash and add uncertainty, which is why small businesses often insist on a short **payback period**.

**CAC versus CPA.** CPA is the platform's cost per purchase, including purchases by returning customers. **CAC** is the cost of a *new* customer. Retargeting and brand-search ads often win cheap purchases from people who were already customers, so a low CPA can hide a high CAC.

**ROAS is not ROI.** ROAS is revenue over ad spend. **ROI** compares profit with spend:

$$\\text{ROI} = \\frac{\\text{contribution} - \\text{ad spend}}{\\text{ad spend}}$$

Fernway's test month: ROAS $= 1{,}600/1{,}500 \\approx 1.07$, but contribution was $40 \\times 24 =$ USD 960, so ROI $= (960 - 1{,}500)/1{,}500 = -36\\%$.

**The marketing efficiency ratio.** **MER** (or blended ROAS) is total revenue from all sources divided by total ad spend on all platforms. It ignores attribution entirely, so no platform can inflate it. If Fernway's shop made USD 4,100 in the month (including repeat orders and organic sales) on USD 1,500 of ads, MER $\\approx 2.73$. Watch MER and contribution after ad spend over time: if platform ROAS rises but MER and profit do not, the platform is probably taking credit for sales that would have happened anyway (next lessons).

Read the UIUC specialisation's analytics material or any customer-analytics course for cohort methods; the lesson's formula is the simplest useful version.`,
      resources: [
        {
          title: 'Customer Analytics',
          url: 'https://www.coursera.org/learn/wharton-customer-analytics',
          type: 'course',
          cost: 'freemium',
          provider: 'Wharton, University of Pennsylvania (Coursera)',
          note: 'Descriptive, predictive and prescriptive customer analytics, including customer value. Free to audit.',
          primary: true,
        },
        uiucDigital,
      ],
      exercises: [
        {
          slug: 'fernway-ltv',
          title: 'Fernway\'s lifetime value',
          prompt: `Fernway's cohort figures: first-order contribution USD 24; 35% of new customers reorder within 12 months; those who do average 3 refill orders at USD 14 contribution each.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Compute the 12-month contribution LTV.`, answer: `$24 + 0.35 \\times 3 \\times 14 = 24 + 14.70 =$ USD 38.70.` },
            { prompt: `At a CPA of USD 37.50 (all new customers), what is the 12-month contribution per customer after ad cost, and the LTV to CAC ratio?`, answer: `$38.70 - 37.50 =$ USD 1.20. LTV/CAC $= 38.70/37.50 \\approx 1.03$: essentially break-even over a year.` },
            { prompt: `If better refill delivery lifted the reorder rate to 50%, what would LTV become?`, answer: `$24 + 0.50 \\times 3 \\times 14 = 24 + 21 =$ USD 45. Fixing *place* (Module 1) raises what she can afford to pay for every customer.` },
          ],
        },
        {
          slug: 'roas-roi-mer',
          title: 'ROAS, ROI and MER',
          prompt: `In April, Fernway spent USD 2,000 on Meta, which reported USD 2,900 of purchase revenue. The shop's total revenue from all sources was USD 5,600. Contribution margin is 60% on first orders; assume it is 60% on all revenue for this exercise.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Compute Meta-reported ROAS and the ROI on the Meta-reported revenue.`, answer: `ROAS $= 2{,}900/2{,}000 = 1.45$. Contribution $= 0.6 \\times 2{,}900 =$ USD 1,740, so ROI $= (1{,}740 - 2{,}000)/2{,}000 = -13\\%$.` },
            { prompt: `Compute MER and the contribution after ad spend for the whole shop.`, answer: `MER $= 5{,}600/2{,}000 = 2.8$. Contribution $= 0.6 \\times 5{,}600 =$ USD 3,360; after ad spend USD 1,360 (before fixed costs).` },
            { prompt: `Why can the shop be profitable when Meta's ROAS is below break-even?`, answer: `Total revenue includes repeat orders from earlier customers, organic and word-of-mouth sales, and purchases the ads influenced but Meta did not attribute. The ads may contribute to some of those, or not; only an incrementality test can tell (lesson 4).` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why should LTV be based on contribution rather than revenue when setting a maximum CAC?',
          answerOutline: 'You can only spend what is left after variable costs; revenue-based LTV overstates what a customer is worth to the ad budget.',
        },
        {
          question: 'What is the difference between ROAS and ROI?',
          answerOutline: 'ROAS = revenue / ad spend; ROI = (contribution − ad spend) / ad spend. A ROAS above 1 can have a negative ROI.',
        },
        {
          question: 'What does MER measure, and why is it useful?',
          answerOutline: 'Total revenue / total ad spend, regardless of attribution; it cannot be inflated by any platform\'s reporting, so it checks whether platform ROAS gains are real.',
        },
      ],
      quiz: [
        {
          question: 'A campaign spends USD 2,000 and brings USD 5,000 of revenue at a 40% contribution margin. What are its ROAS and ROI?',
          options: ['ROAS 2.5, ROI 150%', 'ROAS 0.4, ROI 0%', 'ROAS 2.5, ROI 60%', 'ROAS 2.5, ROI 0%'],
          answer: 3,
          explanation: 'ROAS $= 5{,}000/2{,}000 = 2.5$. Contribution $= 0.4 \\times 5{,}000 =$ USD 2,000, so ROI $= (2{,}000 - 2{,}000)/2{,}000 = 0\\%$. 150% treats revenue as profit, the classic ROAS-ROI confusion.',
        },
        {
          question: 'First-order contribution is USD 30. 40% of customers reorder within a year, averaging 2.5 repeat orders at USD 20 contribution each. What is the 12-month contribution LTV?',
          options: ['USD 80', 'USD 32', 'USD 50', 'USD 130'],
          answer: 2,
          explanation: '$30 + 0.4 \\times 2.5 \\times 20 = 30 + 20 =$ USD 50. USD 80 forgets that only 40% reorder, and USD 130 treats repeat orders as if everyone made 2.5 of them at USD 40.',
        },
        {
          question: 'Platform ROAS doubled after Maya added a big retargeting campaign, but total shop revenue and MER did not change. What is the most likely explanation?',
          options: [
            'The retargeting campaign is taking credit for purchases that would have happened anyway',
            'MER is calculated wrongly whenever retargeting runs',
            'The ads are working twice as well and revenue will follow next month',
            'Shop revenue is lagging because of payment delays',
          ],
          answer: 0,
          explanation: 'If the ads caused more sales, total revenue would rise. Unchanged MER with rising platform ROAS is the signature of attribution claiming sales from people already on their way to buy. A holdout test would confirm it.',
        },
      ],
    },
    {
      slug: 'attribution-and-its-limits',
      title: 'Attribution and its limits',
      summary:
        'Attribution assigns credit for a sale to ads by rules. Learn the windows and models, why each platform over-claims, how privacy changes reduced tracking, and how to reconcile platform numbers with reality.',
      estimatedMinutes: 85,
      objectives: [
        'Explain click-through and view-through attribution and Meta\'s attribution windows',
        'Compare last-click, platform and data-driven attribution models',
        'Explain why platforms\' reported conversions add up to more than real orders',
        'Describe how Apple\'s App Tracking Transparency and modelled conversions affect reporting',
      ],
      concepts: [
        'Attribution',
        'Click-through and view-through conversions',
        'Attribution window (7-day click, 1-day view)',
        'Last-click and data-driven models',
        'Over-claiming across platforms',
        'App Tracking Transparency (ATT)',
        'Modelled conversions',
        'Post-purchase survey as a cross-check',
      ],
      explanation: `**Attribution** assigns credit for a conversion to the ads a person interacted with, by rule. It tells you about *association*, not cause.

**Windows.** Meta counts a conversion for an ad if it happens within an **attribution window** after a click or a view. As of 2026 the standard setting is **7-day click and 1-day view**: a purchase within 7 days of clicking the ad, or within 1 day of seeing it without clicking. Meta stopped returning the longer 7-day and 28-day view windows in its reporting API from 12 January 2026. View-through credit is the most generous: someone who scrolled past your ad and bought the next day for other reasons still counts.

**Models.** Your site analytics (for example Google Analytics 4) uses its own rules and data, usually crediting the last channel or a data-driven blend, and it cannot see views of ads on social apps. So the same sale can be credited to Meta in Ads Manager, to Google in Google Ads, and to "direct" in your analytics.

**Over-claiming.** Each platform counts conversions it can link to its own ads, and none subtracts the others. If Meta reports 52 purchases, Google Ads 31 and TikTok 18, the platforms claim 101 purchases, but the shop may have had 78 orders in total, some from people who never saw an ad. Never add platform-reported conversions together.

**Privacy changes.** Since iOS 14.5 (2021), Apple's **App Tracking Transparency** requires apps to ask permission before tracking people across other companies' apps and websites, and many people decline. Browsers also limit cookies. Platforms responded with server-side tracking (the Conversions API) and **modelled conversions**: statistical estimates of conversions they cannot observe directly. Modelled numbers are reasonable estimates, not counts.

**What to do about it:**

1. Use one attribution setting consistently, and note it in your report.
2. Reconcile weekly: platform purchases against shop orders, and MER against platform ROAS (lesson 2).
3. Ask new customers "How did you first hear about us?" after purchase. Self-reported answers are imperfect, but they catch word of mouth, podcasts and views that no pixel sees.
4. Use attribution to compare ads *within* one platform, where its biases are similar for every ad, and use experiments (next lesson) to decide how much a platform is really worth.

Read Meta's October 2025 announcement on attribution windows and Apple's page on App Tracking Transparency.`,
      resources: [
        {
          title: 'Ads Insights API metric availability updates',
          url: 'https://developers.facebook.com/blog/post/2025/10/16/ads-insights-api-metric-availability-updates/',
          type: 'article',
          cost: 'free',
          provider: 'Meta for Developers',
          note: 'Meta\'s notice that 7-day and 28-day view attribution windows would no longer be returned from 12 January 2026.',
          primary: true,
        },
        {
          title: 'User privacy and data use (App Tracking Transparency)',
          url: 'https://developer.apple.com/app-store/user-privacy-and-data-use/',
          type: 'documentation',
          cost: 'free',
          provider: 'Apple',
          note: 'What ATT requires of apps and what counts as tracking.',
        },
        uiucDigital,
      ],
      exercises: [
        {
          slug: 'which-get-credit',
          title: 'Which purchases does the ad get credit for?',
          prompt: `Use Meta's standard 7-day click, 1-day view setting. For each person, say whether the Fernway ad gets credit.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Clicked the ad on Monday, bought on Friday of the same week.`, answer: `Yes: a click-through conversion 4 days after the click, inside the 7-day click window.` },
            { prompt: `Saw the ad without clicking at 9 am, bought at 6 pm the same day after a friend recommended Fernway.`, answer: `Yes: a view-through conversion within 1 day of the view, even though the friend may have caused it. This is why view-through credit is generous.` },
            { prompt: `Clicked the ad, bought 10 days later.`, answer: `No: outside the 7-day click window (though the ad may well have helped).` },
            { prompt: `Saw the ad without clicking, bought 3 days later.`, answer: `No: outside the 1-day view window.` },
          ],
        },
        {
          slug: 'reconcile-platforms',
          title: 'Reconcile the platforms',
          prompt: `In May, Meta reports 52 purchases, Google Ads 31 and TikTok 18. The shop recorded 78 orders. A post-purchase survey of 60 of those buyers found: Instagram or Facebook 22, Google search 9, TikTok 4, friend or family 15, podcast 6, other 4.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `How many purchases do the platforms claim in total, and how does that compare with real orders?`, answer: `$52 + 31 + 18 = 101$ claimed against 78 orders: the platforms over-claim by at least 23, and more if some orders had no ad involvement.` },
            { prompt: `What share of surveyed buyers name each source? What does the survey suggest that pixels miss?`, answer: `Meta 22/60 $\\approx 36.7\\%$, Google 9/60 $= 15\\%$, TikTok 4/60 $\\approx 6.7\\%$, friend or family 15/60 $= 25\\%$, podcast 6/60 $= 10\\%$, other 4/60 $\\approx 6.7\\%$. A quarter cite word of mouth and a tenth a podcast, which no ad platform can see; some of those buyers are probably among the platforms' claimed purchases.` },
            { prompt: `Why is the survey itself imperfect evidence?`, answer: `People forget or simplify ("first heard" is often the most memorable touch, not the first), only some buyers answer, and the list of options shapes answers. Use it as a cross-check, not a replacement.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does Meta\'s 7-day click, 1-day view setting count?',
          answerOutline: 'Conversions within 7 days of clicking an ad, or within 1 day of viewing it without clicking.',
        },
        {
          question: 'Why do platform-reported conversions add up to more than actual orders?',
          answerOutline: 'Each platform credits any conversion linked to its own ads within its window and none deduplicates against the others; one sale can be claimed by several.',
        },
        {
          question: 'What are modelled conversions?',
          answerOutline: 'Statistical estimates of conversions the platform cannot observe directly (for example after ATT opt-outs); estimates, not counts.',
        },
      ],
      quiz: [
        {
          question: 'Meta reports 40 purchases, Google Ads 25 and Pinterest 10. The shop had 58 orders. Which statement is correct?',
          options: [
            'The ads caused 75 purchases',
            'The shop\'s records must be missing 17 orders',
            'The platforms claim 75 between them, 17 more than the shop recorded, so some sales are claimed by more than one platform (or happened without ads)',
            'Google Ads must be wrong because its number is smaller',
          ],
          answer: 2,
          explanation: '$40 + 25 + 10 = 75 > 58$. Each platform counts conversions linked to its own ads and none deduplicates against the others. The shop\'s order count is the ground truth.',
        },
        {
          question: 'A person sees a Fernway ad without clicking, then buys 30 hours later. Under a 7-day click, 1-day view setting, does the ad get credit?',
          options: [
            'Yes, as a click-through conversion',
            'No: 30 hours is outside the 1-day view window',
            'Yes, as a view-through conversion',
            'No: views never count',
          ],
          answer: 1,
          explanation: 'Without a click only the 1-day view window applies, and 30 hours exceeds one day. Had the person clicked, the 7-day click window would have applied.',
        },
        {
          question: 'Which use of platform attribution is most defensible?',
          options: [
            'Adding Meta\'s and Google\'s reported conversions to get total ad-driven sales',
            'Treating Meta-reported ROAS as the causal return on ads',
            'Turning off view-through windows to prove ads do not work',
            'Comparing two ads within the same Meta ad set, where the attribution biases are similar',
          ],
          answer: 3,
          explanation: 'Within one platform and one setting, biases affect all ads similarly, so comparisons between ads are informative. Summing across platforms double-counts, and attribution shows association, not cause.',
        },
      ],
    },
    {
      slug: 'incrementality-and-lift-tests',
      title: 'Incrementality: lift tests, holdouts and media mix models',
      summary:
        'The only way to know what ads cause is to compare people or places that saw them with comparable ones that did not. Learn conversion lift studies, geo tests and media mix models, and compute incremental CPA.',
      estimatedMinutes: 85,
      objectives: [
        'Explain why attributed conversions are not incremental conversions',
        'Compute lift, incremental conversions and incremental CPA from a holdout test',
        'Describe conversion lift studies, geo experiments and media mix models, with their requirements',
        'Design a simple holdout that a small advertiser can run',
      ],
      concepts: [
        'Incrementality',
        'Correlation versus causation',
        'Randomised holdout (control group)',
        'Conversion lift study',
        'Geo experiment',
        'Incremental CPA and incremental ROAS',
        'Media mix modelling (MMM)',
      ],
      explanation: `**Incrementality** is the difference ads make: the sales that happened *because* of the ads, compared with what would have happened without them. Attribution cannot measure it, because it counts sales *near* ads, including sales that would have happened anyway.

**The holdout idea.** Randomly split the audience. The **test group** can see the ads; the **control group** is held out. Because the split is random, the groups differ only in ad exposure, so any difference in purchases is caused by the ads.

$$\\text{incremental conversions} = \\text{test conversions} - \\text{test size} \\times \\text{control conversion rate}$$

**A worked example.** A brand's lift study: 400,000 people in the test group made 2,400 purchases (0.6%); 100,000 in the control group made 450 (0.45%). Without ads the test group would have made about $400{,}000 \\times 0.0045 = 1{,}800$ purchases, so the ads caused about **600**. Relative lift $= (0.6 - 0.45)/0.45 \\approx 33\\%$. If spend was USD 18,000, the **incremental CPA** is $18{,}000/600 =$ USD 30. If the platform reported 1,500 attributed purchases (a reported CPA of USD 12), only 40% of them were incremental. That ratio is the most useful number a lift test gives you: it converts platform-reported results into real ones.

**Ways to run one:**

- **Conversion lift studies** run inside the platform: Meta randomly withholds ads from a control group and compares conversions. They need enough budget and conversions to detect a difference, and availability depends on your account.
- **Geo experiments** turn ads off (or on) in randomly chosen regions and compare sales with matched regions. Meta's open-source **GeoLift** package helps design and analyse them. They need sales data by region.
- **A simple on-off test**: pause a channel for a few weeks and watch total orders and MER. Cheap but weak, because seasons and other changes interfere; do it only with a clear before and after plan.

**Media mix models (MMM)** use years of weekly spend and sales data across channels to estimate each channel's contribution statistically. Meta's **Robyn** and Google's **Meridian** are free open-source tools. MMM needs a lot of history and variation in spend, so it suits larger advertisers, and its estimates are best calibrated with experiments.

**Detecting small effects needs big samples** (Module 8): a test that cannot detect the lift you care about is wasted money. For a small shop, the practical steps are to keep retargeting small, watch MER, and run a geo or on-off test before scaling a channel heavily.

Read the GeoLift introduction and skim Robyn's documentation to see what the inputs look like.`,
      resources: [
        {
          title: 'GeoLift',
          url: 'https://facebookincubator.github.io/GeoLift/',
          type: 'tool',
          cost: 'free',
          provider: 'Meta Open Source',
          note: 'Design and analyse geographic lift experiments. The introduction explains the method without code.',
          primary: true,
        },
        {
          title: 'Robyn',
          url: 'https://facebookexperimental.github.io/Robyn/',
          type: 'tool',
          cost: 'free',
          provider: 'Meta Open Source',
          note: 'An open-source media mix modelling package; read the "Analyst\'s guide" to see what MMM needs.',
        },
        {
          title: 'Meridian',
          url: 'https://developers.google.com/meridian',
          type: 'tool',
          cost: 'free',
          provider: 'Google',
          note: 'Google\'s open-source Bayesian media mix model, with documentation on calibrating with experiments.',
        },
      ],
      exercises: [
        {
          slug: 'read-a-lift-study',
          title: 'Read a lift study',
          prompt: `A conversion lift study for a larger shop: test group 250,000 people with 1,500 purchases; control group 50,000 people with 240 purchases. Spend in the period was USD 12,000, and the platform attributed 1,000 purchases to the campaign.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Compute the conversion rates of both groups and the relative lift.`, answer: `Test: $1{,}500/250{,}000 = 0.60\\%$. Control: $240/50{,}000 = 0.48\\%$. Lift $= (0.60 - 0.48)/0.48 = 25\\%$.` },
            { prompt: `How many purchases did the ads cause, and what is the incremental CPA?`, answer: `Expected without ads: $250{,}000 \\times 0.0048 = 1{,}200$. Incremental: $1{,}500 - 1{,}200 = 300$. Incremental CPA $= 12{,}000/300 =$ USD 40.` },
            { prompt: `What share of the platform-attributed purchases were incremental, and what should the shop do with that number?`, answer: `$300/1{,}000 = 30\\%$. The shop can multiply future platform-reported conversions for similar campaigns by about 0.3 to estimate incremental ones (reported CPA USD 12 becomes roughly USD 40), and decide budgets on that basis. One study has uncertainty, so repeat it periodically.` },
          ],
        },
        {
          slug: 'design-a-holdout',
          title: 'Design a holdout you could run',
          prompt: `Plan an incrementality test for your own ads, sized to your budget.`,
          kind: 'writing',
          difficulty: 3,
          parts: [
            {
              prompt: `Choose a method (platform lift study, geo test or on-off test), and write the hypothesis, the groups, the duration, the metric and what result would change your budget.`,
              answer: `A good design randomises where possible, fixes duration and decision rule in advance, uses total orders or revenue as the metric rather than platform conversions, and says what lift would justify keeping or cutting the channel. For Fernway, a realistic first test is pausing retargeting for four weeks while prospecting continues, comparing total orders and MER with the previous four weeks and the same weeks last year, and accepting that it can only reveal large effects.`,
            },
            {
              prompt: `State the main threats to your test's validity and how you would reduce them.`,
              answer: `Threats include seasonality and holidays, other marketing changes during the test (an email campaign, press), too few conversions to detect the effect, spill-over between groups (people travelling between regions), and stopping early. Reduce them by randomising, freezing other changes, running long enough, and deciding the analysis before seeing results.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why can\'t attribution measure incrementality?',
          answerOutline: 'It credits sales that occur near ads, including those that would have happened anyway; it has no comparison group that did not see the ads.',
        },
        {
          question: 'How do you compute incremental conversions from a holdout test?',
          answerOutline: 'Test conversions minus test size × control conversion rate.',
        },
        {
          question: 'When is media mix modelling appropriate?',
          answerOutline: 'For advertisers with long, varied spend history across channels and enough sales data; best calibrated with experiments. Usually not for a new small shop.',
        },
      ],
      quiz: [
        {
          question: 'A holdout test: 200,000 people in the test group convert at 1.2%, and the control group converts at 1.0%. Spend was USD 8,000. What is the incremental CPA?',
          options: ['USD 3.33', 'USD 0.04', 'USD 4', 'USD 20'],
          answer: 3,
          explanation: 'Incremental conversions $= 200{,}000 \\times (0.012 - 0.010) = 400$. Incremental CPA $= 8{,}000/400 =$ USD 20. USD 3.33 divides spend by all 2,400 test-group conversions, treating every sale as caused by the ads.',
        },
        {
          question: 'Which statement correctly separates **attributed** and **incremental** conversions?',
          options: [
            'They are always equal when tracking works perfectly',
            'Incremental conversions are always larger, because attribution misses views',
            'Attributed conversions happened near an ad by the platform\'s rules; incremental conversions would not have happened without the ads',
            'Attributed conversions are those from search ads, incremental those from social ads',
          ],
          answer: 2,
          explanation: 'Attribution is a crediting rule; incrementality is a causal effect measured against a control group. Perfect tracking does not make them equal, because attribution still credits sales that would have happened anyway.',
        },
        {
          question: 'A small shop with 80 orders a month wants to know if its retargeting is incremental. What is the most realistic approach?',
          options: [
            'Build a media mix model from two months of data',
            'Pause retargeting for a fixed period with prospecting unchanged, and compare total orders and MER against plan, knowing only large effects will show',
            'Trust the retargeting ROAS reported by the platform',
            'Ask the platform\'s sales representative',
          ],
          answer: 1,
          explanation: 'MMM needs far more history and spend variation. Platform ROAS is the thing in question. A planned on-off test is crude but cheap and honest about its limits: it will catch a big effect, and if total orders do not fall, the retargeting was adding little.',
        },
      ],
    },
  ],
  project: {
    slug: 'reporting-sheet',
    title: 'Your reporting sheet',
    description: `Build the spreadsheet you will use every week: the full metric chain per ad, contribution after ad spend, LTV, MER, sanity checks against shop orders, and a section that converts platform-reported results into estimated incremental results.`,
    deliverables: [
      'A raw-data tab with one row per ad per week (spend, impressions, reach, clicks, landing page views, add-to-carts, purchases, revenue)',
      'A metrics tab computing every rate by formula, with conditional formatting against your break-even and target CPA',
      'A summary showing contribution after ad spend, MER and new-customer CAC by week',
      'An LTV calculation from your own (or assumed and labelled) cohort figures',
      'A reconciliation of platform purchases against shop orders, with a note on the attribution setting used',
    ],
    estimatedHours: 2,
  },
};

const m08: ModuleInput = {
  slug: 'testing-and-iterating',
  title: 'Testing and Iterating',
  description:
    'Turn spend into learning: decide what to test, size tests honestly, read results without fooling yourself, spot and fix creative fatigue, and run a weekly loop of killing, refreshing and scaling ads.',
  lessons: [
    {
      slug: 'what-to-test-and-hypotheses',
      title: 'What to test, and writing hypotheses',
      summary:
        'Test the things that make big differences first: the concept and the hook, then the format and offer, and only later the small details. Write each test as a hypothesis with a metric and a decision rule.',
      estimatedMinutes: 75,
      objectives: [
        'Rank test variables by their likely effect size',
        'Write a test hypothesis with evidence, change, metric and decision rule',
        'Choose a primary metric that the budget can actually measure',
        'Set up a fair comparison rather than letting delivery pick favourites',
      ],
      concepts: [
        'Test hierarchy: concept, hook, format, offer, details',
        'Hypothesis template',
        'Primary metric and guardrail metric',
        'Leading metric (CTR, hook rate) versus lagging metric (CPA)',
        'Uneven delivery inside one ad set',
        'Meta A/B test tool',
        'Test log',
      ],
      explanation: `With a small budget you can run only a few tests a month, so test the things most likely to make a big difference.

**A test hierarchy**, from largest typical effect to smallest:

1. **Concept or angle**: streak-free glass versus plastic guilt versus small-flat tidiness. Different angles reach different people and can change results several-fold.
2. **Hook**: the first line or first three seconds for the same concept.
3. **Format**: static image, carousel, demo video, founder video, creator video.
4. **Offer**: guarantee, bundle, free shipping, price point.
5. **Details**: button label, headline wording, colours. Rarely worth a test on a small budget.

**Write a hypothesis** before spending:

> Because *[evidence]*, we believe *[change]* will *[effect on a metric]* for *[audience]*. We will run it until *[sample or spend]* and decide by *[rule]*.

For Fernway: *Because "streaks" was the largest review theme, we believe a mirror-demo video will get a higher link CTR than the bottle photo among broad US adults. We will run each until 28,000 impressions and switch budget to the demo if its CTR is significantly higher, provided its cost per add-to-cart is no worse.*

**Choose a metric the budget can measure.** The ideal metric is cost per purchase, but purchases are rare: lesson 2 shows Fernway would need years of traffic to detect a 20% change in conversion rate. Earlier, more frequent metrics, **leading metrics** such as link CTR or hook rate, can be measured in days. Pair the primary metric with a **guardrail**: a hook that wins clicks by over-promising will show it in cost per add-to-cart or purchase.

**Fair comparisons.** When several ads sit in one ad set, Meta's delivery system shifts spend quickly towards the ad it predicts will do best, often after very little data. That is good for results and bad for learning: the loser may never get a fair chance. For a real test, use Meta's **A/B test** tool, which splits the audience so nobody sees both versions and compares cost per result with a confidence level (as of 2026 a test runs between 1 and 30 days), or give each variant its own ad set with an equal budget.

**Keep a test log**: hypothesis, dates, spend, result, decision and what you learned. A log turns a year of ads into a body of knowledge about your customers.

Read Meta's A/B testing page and its best-practice notes.`,
      resources: [
        metaHelp('1738164643098669', 'About A/B testing', 'How Meta\'s A/B test tool splits audiences and reports a winner, as of 2026.', true),
        metaHelp('290009911394576', 'Best practices for A/B tests', 'Meta\'s advice on variables, budgets and duration.'),
        experimentGuide,
      ],
      exercises: [
        {
          slug: 'rank-the-tests',
          title: 'Rank the test ideas',
          prompt: `Maya has budget for two tests this month. Her ideas: (a) green versus blue button colour; (b) mirror demo video versus founder story video; (c) "Shop now" versus "Learn more"; (d) three different opening lines for the demo video; (e) 30-day guarantee versus free shipping.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Which two should she run first, and why?`, answer: `(b) and (d). A concept or format test (b) can change results the most, and hooks (d) are the next biggest lever and cheap to measure through CTR or hook rate. Offers (e) come next. Button colour and label (a, c) rarely matter enough to detect on her budget.` },
            { prompt: `Write the hypothesis for the hook test with a primary metric and a guardrail.`, answer: `"Because the streak theme dominated reviews, we believe opening on a streaky mirror will raise link CTR over opening on the tablet dropping, among broad US adults. Primary metric: link CTR, judged after about 28,000 impressions each. Guardrail: cost per add-to-cart no more than 20% worse."` },
          ],
        },
        {
          slug: 'your-test-backlog',
          title: 'Your test backlog',
          prompt: `Build the list of tests you will run over the next two months.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `List eight test ideas, rank them by expected effect and cost to measure, and write full hypotheses for the top three.`,
              answer: `A good backlog leads with concept and hook tests grounded in research, gives each hypothesis a metric the budget can measure and a guardrail, and states the decision rule in advance. Detail tests should be at the bottom or absent.`,
            },
            {
              prompt: `Say how each of the top three will be run: Meta's A/B test tool, separate ad sets with equal budgets, or ads within one ad set, and why.`,
              answer: `A good answer uses the A/B tool or equal-budget ad sets when the goal is learning a clear answer, and accepts uneven delivery inside one ad set only when the goal is simply getting results from several decent ads.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why test concepts and hooks before button colours?',
          answerOutline: 'They usually make much larger differences, and small effects need samples far beyond a small budget.',
        },
        {
          question: 'Why is putting several ads in one ad set not a fair test?',
          answerOutline: 'Delivery shifts spend towards the ad it predicts will win, often early, so others get little spend and their results are not comparable.',
        },
        {
          question: 'What is a guardrail metric?',
          answerOutline: 'A second metric that must not get worse, so a test cannot "win" on its primary metric by harming what matters (e.g. CTR up but purchases down).',
        },
      ],
      quiz: [
        {
          question: 'Which test is most likely to produce a difference big enough for a small advertiser to detect?',
          options: ['"Shop now" versus "Order now" buttons', 'A founder video versus a product demo video', 'Two shades of green in the logo', 'A full stop versus an exclamation mark in the headline'],
          answer: 1,
          explanation: 'Different concepts and formats can change results several-fold. Button labels, colours and punctuation usually make small differences that need huge samples to detect.',
        },
        {
          question: 'Maya puts three ads in one ad set. After two days, one ad has received 85% of the spend. What can she conclude?',
          options: [
            'The other two ads are proven losers',
            'Meta has made an error',
            'The delivery system predicted that ad would do best, which is not a fair test of the other two',
            'The favoured ad has a significantly lower CPA',
          ],
          answer: 2,
          explanation: 'Delivery allocates spend on early predictions, not on a completed test. The other ads simply did not get enough spend to be judged. For a fair comparison, use the A/B test tool or equal-budget ad sets.',
        },
        {
          question: 'Which is the best-written test hypothesis?',
          options: [
            '"Because streaks are the top review theme, a mirror-demo opening will raise link CTR over the tablet opening; we judge after 28,000 impressions each, with cost per add-to-cart as a guardrail."',
            '"Let\'s see which ad people like."',
            '"The new video will do better."',
            '"We will run the test until one ad looks like it is winning."',
          ],
          answer: 0,
          explanation: 'It states the evidence, the change, the metric, the sample and a guardrail in advance. "Until one looks like it is winning" is the peeking mistake of lesson 3.',
        },
      ],
    },
    {
      slug: 'sample-size-and-significance',
      title: 'Sample size and significance',
      summary:
        'A test can only detect differences bigger than its noise. Compute the sample a test needs before running it, and read the result with a p-value and a confidence interval.',
      estimatedMinutes: 95,
      objectives: [
        'Explain significance level, power and minimum detectable effect',
        'Compute the sample each variant needs to detect a given lift',
        'Run and interpret a two-proportion z-test with a confidence interval',
        'Decide which metric a small budget can test at all',
      ],
      concepts: [
        'Null hypothesis',
        'Significance level α and false positives',
        'Power and false negatives',
        'Minimum detectable effect (MDE)',
        'Sample size per variant',
        'Two-proportion z-test',
        'Confidence interval for a difference',
      ],
      explanation: `Two ads with identical true performance will still show different CTRs in any finite sample, just from chance. A test asks whether the observed difference is bigger than chance would usually produce.

**The pieces.** The **null hypothesis** is that the variants perform the same. The **significance level** $\\alpha$ (usually 0.05) is the false-positive rate you accept: how often you would declare a winner when there is none. **Power** (usually 0.8) is the chance of detecting a real difference of a chosen size, the **minimum detectable effect** (MDE). Choose the MDE as the smallest lift worth acting on.

**Sample size.** For rates $p_1$ and $p_2 = p_1(1 + \\text{lift})$, with $\\bar p = (p_1 + p_2)/2$, the sample per variant for a two-sided test is

$$n = \\frac{\\left(z_{1-\\alpha/2}\\sqrt{2\\bar p(1-\\bar p)} + z_{1-\\beta}\\sqrt{p_1(1-p_1) + p_2(1-p_2)}\\right)^2}{(p_2 - p_1)^2}$$

with $z_{0.975} \\approx 1.96$ and $z_{0.8} \\approx 0.84$. Because $n$ grows like $1/(p_2 - p_1)^2$, halving the lift roughly quadruples the sample, and low base rates need large samples.

**What this means for Fernway.** To detect a 20% lift in her 3.2% conversion rate she needs about 13,000 link clicks *per variant*. She gets about 42 link clicks a day in total, so a 50/50 split would take over 600 days. Even a 50% lift needs about 2,350 clicks per variant, over 110 days. A CTR test is different: detecting a 25% lift on a 1.0% CTR needs about 28,000 impressions per variant, roughly two weeks of her impressions and about USD 670 of spend. So small advertisers test **big swings** on **frequent metrics**, and use purchases as a guardrail.

\`\`\`interactive
mkt-ab-test
{"modes": ["size", "test"], "baseline": 1, "lift": 25, "daily": 2083, "unit": "impressions", "caption": "Fernway's CTR test: about 28,000 impressions per version and 14 days. Now set the baseline to 3.2% and the lift to 20% with 21 visitors a day to see why conversion-rate tests are out of reach. Switch to 'Read' to test a result."}
\`\`\`

**Reading a result.** The two-proportion **z-test** compares the observed rates. The **p-value** is the probability of a difference at least this large if the variants were truly equal. It is *not* the probability that B is better. Always look at the **confidence interval** for the difference too: "B beats A by 0.24 points, interval 0.03 to 0.45" tells you the effect could be tiny or large. A non-significant result means the data are consistent with no difference, not that there is none.

Use the related probability lesson for the theory, and Evan Miller's sample size calculator to check your numbers.`,
      resources: [
        {
          title: 'Sample Size Calculator',
          url: 'https://www.evanmiller.org/ab-testing/sample-size.html',
          type: 'tool',
          cost: 'free',
          provider: 'Evan Miller',
          note: 'A widely used calculator for conversion-rate tests. Its formula differs slightly from the lesson\'s, so numbers can differ by a few percent.',
          primary: true,
        },
        experimentGuide,
      ],
      exercises: [
        {
          slug: 'size-fernway-tests',
          title: 'Size Fernway\'s tests',
          prompt: `Use $\\alpha = 0.05$ (two-sided) and power 0.8. Fernway gets about 1,250 link clicks and 125,000 impressions a month, split equally between two variants in a test. Use the widget or the formula.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `How many link clicks per variant are needed to detect a 20% lift in a 3.2% conversion rate, and how long would it take?`, answer: `About 13,000 per variant (13,015 by the lesson's formula). Each variant gets about $1{,}250/30/2 \\approx 21$ clicks a day, so roughly 625 days: not feasible.` },
            { prompt: `How many impressions per variant are needed to detect a 25% lift in a 1.0% CTR, how many days, and what will it cost at a USD 12 CPM?`, answer: `About 27,900 per variant (27,937). Each variant gets about $125{,}000/30/2 \\approx 2{,}083$ impressions a day, so about 14 days. Total impressions $\\approx 55{,}900$, costing about $55.9 \\times 12 \\approx$ USD 670.` },
            { prompt: `What does this mean for how Maya should test?`, answer: `Test big differences (concepts and hooks) on frequent metrics such as CTR and hook rate, use cost per add-to-cart or purchase as a guardrail rather than the primary test metric, and pool learning across months.` },
          ],
        },
        {
          slug: 'read-two-results',
          title: 'Read two results',
          prompt: `Use the widget's "Read" mode or compute the z-test.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Hook A: 200 link clicks from 20,000 impressions. Hook B: 248 from 20,000. Is B's CTR significantly higher at $\\alpha = 0.05$?`, answer: `CTRs 1.00% and 1.24%, a 24% lift. $z \\approx 2.28$, two-sided $p \\approx 0.023 < 0.05$: significant. The 95% interval for the difference is roughly 0.03 to 0.45 points, so the true lift could be small.` },
            { prompt: `Page A: 45 purchases from 1,500 visitors. Page B: 60 from 1,500. B looks 33% better. Is it significant?`, answer: `Rates 3.0% and 4.0%. $z \\approx 1.49$, $p \\approx 0.14 > 0.05$: not significant. The data are consistent with no difference; this test was too small to detect a 33% lift reliably. With 80% power it would need about 5,300 visitors per page.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What do α and power mean in an A/B test?',
          answerOutline: 'α is the false-positive rate accepted (declaring a winner when none exists); power is the chance of detecting a true difference of the chosen size.',
        },
        {
          question: 'Why do conversion-rate tests need so much more traffic than CTR tests for small shops?',
          answerOutline: 'Sample size depends on the number of events; purchases per click are rare and clicks are few, while impressions are plentiful.',
        },
        {
          question: 'What does a p-value of 0.03 mean?',
          answerOutline: 'If the variants were truly equal, a difference at least this large would occur about 3% of the time. It is not the probability that B is better.',
        },
      ],
      relatedLessons: ['probability-statistics/hypothesis-testing-and-regression/hypothesis-testing-and-p-values'],
      quiz: [
        {
          question: 'A test needs 10,000 visitors per variant to detect a 20% lift. Roughly how many per variant would it need to detect a 10% lift, with everything else the same?',
          options: ['5,000', '20,000', '14,000', '40,000'],
          answer: 3,
          explanation: 'Sample size grows roughly with $1/(\\text{difference})^2$, so halving the lift about quadruples the sample: about 40,000. Doubling to 20,000 is the common linear guess.',
        },
        {
          question: 'An A/B test gives $p = 0.04$. Which interpretation is correct?',
          options: [
            'There is a 96% chance that B is better',
            'If A and B were truly equal, a difference at least this large would appear about 4% of the time',
            'B is 4% better than A',
            'The test has 96% power',
          ],
          answer: 1,
          explanation: 'A p-value is computed assuming the null hypothesis is true. It is not the probability that the hypothesis is false, and it says nothing about the size of the effect, which is what the confidence interval is for.',
        },
        {
          question: 'Landing page A converts 45 of 1,500 visitors; page B 60 of 1,500 ($p \\approx 0.14$). What is the right conclusion?',
          options: [
            'B is 33% better, so switch to it',
            'A and B are proven to be equal',
            'The data are consistent with no difference; the test was too small to detect even a 33% lift reliably',
            'The test should be rerun until it becomes significant',
          ],
          answer: 2,
          explanation: 'Not significant does not mean equal: the interval is wide. Switching on an unproven difference is a gamble, and rerunning until significance appears is the peeking mistake.',
        },
      ],
    },
    {
      slug: 'peeking-and-false-positives',
      title: 'Peeking, many variants and false winners',
      summary:
        'Checking a test daily and stopping when it looks significant, or testing many variants at once, manufactures false winners. See it in a simulation and learn the habits that prevent it.',
      estimatedMinutes: 75,
      objectives: [
        'Explain why repeatedly checking a test and stopping early inflates false positives',
        'Compute the chance of at least one false winner among several comparisons',
        'Explain regression to the mean and the winner\'s curse',
        'Adopt stopping rules that keep test results honest',
      ],
      concepts: [
        'Peeking (optional stopping)',
        'Fixed-horizon test',
        'Multiple comparisons',
        'Family-wise error rate and Bonferroni correction',
        'Regression to the mean',
        'Winner\'s curse',
        'Sequential testing',
      ],
      explanation: `A significance level of 0.05 promises a 5% false-positive rate **only if you look once**, at the sample size you planned. Real advertisers look every day.

**Peeking.** Each look is another chance for random noise to cross the significance line. If you stop the first time it does, you will often stop on a fluke. The simulation below runs many A/A tests, where the two versions are identical, so every "winner" is false. Checked once at the end, about 5% cross the line. Checked 20 times and stopped at the first crossing, roughly a quarter of identical pairs are declared different.

\`\`\`interactive
mkt-peeking
{"caption": "Every test here compares two identical ads. Move 'Number of looks' from 1 to 20 to 50 and watch the stop-at-first-significance rate climb far above 5%. Then give B a true +15% lift: early stopping catches some real winners, but it also exaggerates how big they are."}
\`\`\`

**Many variants.** Testing ten ads against a control at $\\alpha = 0.05$ each, the chance that at least one shows a false win (if none truly differ) is $1 - 0.95^{10} \\approx 40\\%$. The simplest correction, **Bonferroni**, divides $\\alpha$ by the number of comparisons: $0.05/10 = 0.005$ per comparison. It is conservative but honest.

**Regression to the mean and the winner's curse.** An ad that looks best after a few days is partly best by luck. When it keeps running, its results usually fall back towards average, and the size of the win you measured was probably exaggerated. This is why "the winner got worse after we scaled it" is so common.

**Habits that prevent it:**

1. Decide the sample size or duration before the test starts, and do not declare a winner earlier.
2. Look at the data if you must, but do not act on significance before the planned end. Stop early only for a clear harm, such as a broken page.
3. Run at least one full week, so weekday and weekend patterns are both included.
4. Limit the number of variants per test, or correct for them.
5. When a test wins, expect a smaller effect when you roll it out, and confirm with a follow-up.

Platforms' testing tools use their own statistical methods, and some use **sequential** methods designed to allow continuous monitoring, but the principle stands: a rule for stopping must be set in advance. As of 2026, Meta's A/B test tool reports a winner with a confidence percentage once the scheduled test ends.

Read Evan Miller's classic essay on this mistake.`,
      resources: [
        {
          title: 'How Not To Run an A/B Test',
          url: 'https://www.evanmiller.org/how-not-to-run-an-ab-test.html',
          type: 'article',
          cost: 'free',
          provider: 'Evan Miller',
          note: 'The short essay that made the peeking problem famous among marketers.',
          primary: true,
        },
        metaHelp('1738164643098669', 'About A/B testing', 'How Meta schedules tests and reports confidence, as of 2026.'),
        experimentGuide,
      ],
      exercises: [
        {
          slug: 'multiple-comparisons',
          title: 'Count the false winners',
          prompt: `Assume no variant truly differs from the control and comparisons are independent.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `Five variants are each compared with a control at $\\alpha = 0.05$. What is the chance of at least one false winner?`, answer: `$1 - 0.95^5 \\approx 0.226$, about 23%.` },
            { prompt: `With ten variants?`, answer: `$1 - 0.95^{10} \\approx 0.401$, about 40%.` },
            { prompt: `What per-comparison $\\alpha$ does Bonferroni give for ten comparisons, and what is the trade-off?`, answer: `$0.05/10 = 0.005$. It keeps the chance of any false winner at or below about 5%, at the cost of needing larger samples (lower power) for each comparison.` },
          ],
        },
        {
          slug: 'peek-simulation',
          title: 'Run the peeking simulation',
          prompt: `Use the widget with the default 3% rate and 10,000 visitors per version.`,
          kind: 'simulation',
          difficulty: 2,
          parts: [
            { prompt: `Record the false-positive rate for 1, 5, 20 and 50 looks when stopping at the first significant look. What pattern do you see?`, answer: `With one look it is close to 5%. It climbs with more looks: in typical runs roughly 13-16% at 5 looks, about 24-25% at 20 and 30-34% at 50. Exact values vary with the random seed ("Run again").` },
            {
              prompt: `Write the stopping rule you will use for your own tests.`,
              answer: `A good rule fixes the sample size or duration in advance (at least a full week), forbids declaring a winner before that point, allows early stopping only for clear harm, limits the number of variants, and plans a confirmation run for surprising winners.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why does peeking inflate false positives?',
          answerOutline: 'Each look is another chance for noise to cross the threshold; stopping at the first crossing turns the 5% per-look rate into a much higher overall rate.',
        },
        {
          question: 'What is the chance of at least one false winner among k independent comparisons at level α?',
          answerOutline: '1 − (1 − α)^k; for k = 10 and α = 0.05, about 40%.',
        },
        {
          question: 'What is the winner\'s curse?',
          answerOutline: 'The variant that looks best is partly lucky, so its measured advantage is exaggerated and usually shrinks when it keeps running.',
        },
      ],
      relatedLessons: ['probability-statistics/hypothesis-testing-and-regression/model-selection-and-multiple-comparisons'],
      quiz: [
        {
          question: 'Eight ad variants are each compared with a control at $\\alpha = 0.05$, and none truly differs. Approximately what is the chance of at least one false winner?',
          options: ['5%', '40%', '34%', '8%'],
          answer: 2,
          explanation: '$1 - 0.95^8 \\approx 0.337$, about 34%. 40% is the figure for ten comparisons; 5% would hold only for a single comparison.',
        },
        {
          question: 'Maya checks her test every morning and stops the first day it shows $p < 0.05$. What is the problem?',
          options: [
            'Repeated looks give noise many chances to cross the line, so her real false-positive rate is far above 5%',
            'Nothing: a significant result is significant whenever it appears',
            'Checking daily makes the ads more expensive',
            'p-values cannot be computed more than once',
          ],
          answer: 0,
          explanation: 'The 5% guarantee applies to one look at a pre-planned sample. Stopping at the first crossing among many looks inflates false positives, as the simulation shows.',
        },
        {
          question: 'An ad that won a test with a measured 40% lift performs only 10% better than the old ad after a month at full budget. What is the most likely explanation?',
          options: [
            'The ad has been sabotaged by competitors',
            'Meta penalises winning ads',
            'The test was run on the wrong objective',
            'Regression to the mean: the test winner\'s measured lift was partly luck and exaggerated (the winner\'s curse)',
          ],
          answer: 3,
          explanation: 'The variant that looks best in a test is partly lucky, so its measured effect overstates the true one. Some shrinkage after rollout is expected; fatigue (next lesson) can add to it.',
        },
      ],
    },
    {
      slug: 'creative-fatigue-and-frequency',
      title: 'Creative fatigue and frequency',
      summary:
        'Showing the same ad to the same people again and again wears it out: frequency climbs, CTR falls, CPA rises. Learn to see fatigue in the numbers and plan refreshes.',
      estimatedMinutes: 75,
      objectives: [
        'Explain how audience size, budget and frequency produce creative fatigue',
        'Recognise fatigue in reports: rising frequency, falling CTR, rising CPA',
        'Distinguish fatigue from seasonality and auction changes',
        'Plan a refresh cadence and decide between new concepts and new executions',
      ],
      concepts: [
        'Frequency over time',
        'Reach saturation',
        'Creative fatigue (wear-out)',
        'Refresh: new execution versus new concept',
        'Audience size and budget',
        'Seasonality versus fatigue',
      ],
      explanation: `Each extra view of the same ad by the same person tends to be worth less: they have already decided, or they have stopped noticing it. As spend accumulates in a limited audience, **reach saturates** (fewer new people are left), **frequency** climbs, CTR falls and CPA rises. That is **creative fatigue**.

**The arithmetic.** If impressions land on an audience of $N$ people at random, after $T$ impressions the reach is about $N(1 - e^{-T/N})$. Average frequency $= T/\\text{reach}$. The widget combines this with a simple assumption: each repeat view of the same creative keeps a fixed share of the CTR of the previous one.

\`\`\`interactive
mkt-fatigue
{"audience": 50000, "ctr": 1.2, "decay": 0.85, "days": 30, "caption": "A narrow audience of 50,000 at USD 50 a day: by day 30 frequency is about 2.7 and the daily CPA has risen from about USD 34 to USD 48. Set a refresh every 10 days, then widen the audience to 200,000: both slow the decline. Switch the plot to Frequency and Reach to see saturation."}
\`\`\`

In that example, refreshing the creative every 10 days lifts the month's purchases from about 37.5 to about 42 and cuts the blended CPA from about USD 40 to about USD 35. Widening the audience to 200,000 does about as well. The model holds CPM fixed; real auctions usually also get more expensive as an audience is used up, so real fatigue is often worse.

**Seeing fatigue in reports.** Look at a single ad over time: frequency rising, link CTR and hook rate falling, CPM often rising, and CPA following. If CTR falls for *all* ads at once, including new ones, suspect seasonality or an auction change (for example the expensive weeks before major shopping holidays) rather than fatigue.

**How fast?** It depends on audience size and budget. A broad national audience at USD 50 a day may run the same ad for months; a narrow retargeting audience can fatigue in days. Advantage+ audience and broad targeting slow fatigue because the pool is large.

**Refreshing.** There are two kinds:

- **New execution** of a working concept: new hook, new first frames, new person on camera, new background. Cheap, keeps what works.
- **New concept**: a different angle entirely. Needed when every execution of an idea is tiring, and the main source of big wins.

A healthy account always has new creatives in testing, so a replacement is ready before the current winner wears out. Many small brands aim to launch a few new ads every week or two.

Read Meta's ads guide on creative variety and keep your refresh plan in the test log.`,
      resources: [
        blueprint,
        {
          title: 'Meta Ads Guide',
          url: 'https://www.facebook.com/business/ads-guide/update',
          type: 'documentation',
          cost: 'free',
          provider: 'Meta',
          note: 'Formats to vary when refreshing, with current specs.',
        },
      ],
      exercises: [
        {
          slug: 'fatigue-numbers',
          title: 'Fatigue in a narrow audience',
          prompt: `Use the widget with an audience of 50,000, USD 50 a day, CPM USD 12, first-view CTR 1.2%, 85% kept per repeat view, 3% conversion, 30 days.`,
          kind: 'simulation',
          difficulty: 1,
          parts: [
            { prompt: `How many impressions a day does the budget buy, and what is the average frequency on day 30?`, answer: `$50/12 \\times 1{,}000 \\approx 4{,}167$ impressions a day, 125,000 over 30 days. Reach is about $50{,}000(1 - e^{-2.5}) \\approx 45{,}900$, so frequency $\\approx 125{,}000/45{,}900 \\approx 2.72$.` },
            { prompt: `How do the daily CPA on day 1 and day 30 compare, and the purchases over the month?`, answer: `About USD 33.50 on day 1 and USD 48.20 on day 30; about 37.5 purchases in the month, a blended CPA of about USD 40.` },
            { prompt: `With a refresh every 10 days, what happens to purchases and blended CPA?`, answer: `About 42.3 purchases and a blended CPA of about USD 35.50: each refresh resets the repeat-view penalty for the new creative.` },
          ],
        },
        {
          slug: 'diagnose-the-decline',
          title: 'Fatigue or something else?',
          prompt: `For each pattern, say whether it is likely fatigue, and what to do.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `One ad: frequency 1.6 to 4.1 over three weeks, CTR 1.4% to 0.8%; other ads in the account steady.`, answer: `Fatigue: rising frequency and falling CTR on one ad while others hold. Launch new executions of the concept and broaden the audience if it is narrow.` },
            { prompt: `All ads, including two launched yesterday: CPM up 60% and CTR flat in the last week of November.`, answer: `Not fatigue: new ads would be fresh. This is seasonal auction pressure. Decide whether to ride it, cut spend for the peak, or lean on email.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What pattern in a single ad\'s metrics signals creative fatigue?',
          answerOutline: 'Rising frequency with falling CTR (and hook rate), often rising CPM and CPA, while other ads in the account hold steady.',
        },
        {
          question: 'Why does a narrow audience fatigue faster?',
          answerOutline: 'The same budget concentrates impressions on fewer people, so frequency rises quickly and reach saturates.',
        },
        {
          question: 'What is the difference between a new execution and a new concept?',
          answerOutline: 'A new execution changes the hook, visuals or person for the same angle; a new concept changes the angle itself.',
        },
      ],
      quiz: [
        {
          question: 'An ad set buys 5,000 impressions a day in an audience of 20,000 people. After 10 days, roughly what is the reach, and the average frequency? (Use reach $\\approx N(1 - e^{-T/N})$.)',
          options: ['Reach about 18,400, frequency about 2.7', 'Reach 50,000, frequency 1', 'Reach 20,000, frequency 2.5', 'Reach about 5,000, frequency 10'],
          answer: 0,
          explanation: '$T = 50{,}000$, so $T/N = 2.5$ and reach $\\approx 20{,}000(1 - e^{-2.5}) \\approx 18{,}360$. Frequency $\\approx 50{,}000/18{,}360 \\approx 2.7$. Reach cannot exceed the audience, and random delivery never reaches all 20,000 exactly.',
        },
        {
          question: 'Every ad in an account, including ones launched yesterday, shows a 50% higher CPM this week. What is the likeliest cause?',
          options: ['Creative fatigue in every ad', 'A broken Pixel', 'Seasonal competition in the auction, since new ads cannot be fatigued', 'The learning phase'],
          answer: 2,
          explanation: 'Fatigue is per creative and builds with repeated exposure, so brand-new ads cannot have it. An account-wide CPM jump points to auction pressure, typical before major shopping holidays.',
        },
        {
          question: 'Maya\'s best concept is fatiguing. Which refresh is the cheapest way to keep what works?',
          options: [
            'Pause the account for a month',
            'Raise the budget so more people see it',
            'Switch to a completely different product',
            'New executions of the same concept: new hooks and opening shots, a different person on camera',
          ],
          answer: 3,
          explanation: 'New executions keep the proven angle while giving viewers something new to notice. Raising the budget in the same audience accelerates fatigue, and pausing loses momentum.',
        },
      ],
    },
    {
      slug: 'weekly-iteration-loop-and-scaling',
      title: 'The weekly iteration loop and scaling',
      summary:
        'Run a fixed weekly routine: review, decide with rules set in advance, kill, keep, refresh and scale, and record why. Scale winners knowing that each extra dollar buys less than the last.',
      estimatedMinutes: 85,
      objectives: [
        'Run a weekly review with pre-set kill, keep and scale rules',
        'Compute marginal CPA and use it to decide how far to scale',
        'Choose between vertical and horizontal scaling',
        'Keep a creative pipeline so a replacement is always ready',
      ],
      concepts: [
        'Weekly review ritual',
        'Kill, keep and scale rules',
        'Average versus marginal CPA',
        'Diminishing returns',
        'Vertical scaling (budget) and horizontal scaling (new audiences, creatives, platforms)',
        'Gradual budget changes',
        'Creative pipeline',
      ],
      explanation: `Improvement comes from a steady loop, not from daily tinkering. Pick one day a week and follow the same routine.

**The weekly review (about an hour):**

1. Update the report (Module 7): spend, the metric chain per ad, contribution after ad spend, MER, frequency.
2. Run sanity checks: platform purchases against shop orders, spend against the bank.
3. Apply the decision rules, written in advance.
4. Make all changes in one batch, then leave ad sets alone until next week.
5. Log what you changed and why, and the next tests to launch.

**Decision rules** (an example for Fernway, with target CPA USD 24 and break-even LTV USD 38.70):

- **Kill** an ad that has spent three times the target CPA (USD 72) with no purchase, or whose CPA is above USD 50 after USD 150 of spend.
- **Keep** an ad with CPA between target and break-even LTV, and test new executions of it.
- **Scale** an ad set whose CPA has been below target for two weeks with stable frequency.

Rules stop you reacting to one lucky or unlucky day, and they make decisions consistent over months.

**Scaling and diminishing returns.** Spending more on the same audience reaches people who are less and less likely to buy, so the **average** CPA rises with spend. The number that matters is the **marginal** CPA, the cost of the *extra* purchases:

$$\\text{marginal CPA} = \\frac{\\Delta\\text{spend}}{\\Delta\\text{purchases}}$$

If USD 50 a day buys purchases at USD 30 (1.67 a day) and USD 100 a day at USD 36 (2.78 a day), the extra USD 50 bought 1.11 purchases: a marginal CPA of USD 45. Scale only while the marginal CPA is below what a customer is worth to you.

**How to scale.** **Vertical**: raise the budget of a winning ad set. Do it in steps (many advertisers use about 20% at a time) so the change does not count as a large edit and restart learning (Module 6). **Horizontal**: add new creatives, audiences, placements or platforms, which reach new people and usually scale further than budget alone.

**The pipeline.** Since winners fatigue, keep a steady flow: research feeds briefs, briefs feed new concepts and executions, tests feed the next round. A small brand that launches a few new ads every week and kills the weakest will usually outperform one that searches for a single perfect ad.

Write your rules now, before you see your own numbers.`,
      resources: [
        metaHelp('112167992830700', 'About the learning phase', 'Why large edits and budget jumps can restart learning, as of 2026.', true),
        blueprint,
        experimentGuide,
      ],
      exercises: [
        {
          slug: 'marginal-cpa',
          title: 'Average and marginal CPA',
          prompt: `Fernway's best ad set at three budgets: USD 50 a day at a CPA of USD 30; USD 100 a day at USD 36; USD 150 a day at USD 42.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Compute purchases per day at each budget.`, answer: `$50/30 \\approx 1.67$; $100/36 \\approx 2.78$; $150/42 \\approx 3.57$.` },
            { prompt: `Compute the marginal CPA of going from 50 to 100 and from 100 to 150.`, answer: `$50/(2.78 - 1.67) = 50/1.11 \\approx$ USD 45. $50/(3.57 - 2.78) = 50/0.79 \\approx$ USD 63.` },
            { prompt: `With a 12-month LTV of USD 38.70, which budget should she choose?`, answer: `USD 50 a day. The extra purchases from USD 100 cost about USD 45 each, more than they are worth over 12 months, even though the average CPA (USD 36) looks acceptable. Scale only if LTV rises or creatives improve.` },
          ],
        },
        {
          slug: 'your-rules',
          title: 'Write your weekly rules',
          prompt: `Write the operating manual for your account.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write kill, keep and scale rules with numbers derived from your target CPA and LTV.`,
              answer: `Good rules use thresholds tied to your unit economics (for example kill at 2-3x target CPA with no purchase), require minimum spend or time before judging, include frequency and CTR trend checks for fatigue, and limit budget increases to steps.`,
            },
            {
              prompt: `Describe your weekly review: day, duration, steps, and what goes in the log.`,
              answer: `A good routine is fixed in the calendar, starts with data hygiene and sanity checks, applies rules in one batch of changes, plans next week's launches, and logs decisions with reasons so later you can tell which ideas worked.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why decide based on marginal rather than average CPA when scaling?',
          answerOutline: 'Average CPA includes the cheap early purchases; the extra spend buys purchases at the marginal CPA, which can exceed what customers are worth even when the average looks fine.',
        },
        {
          question: 'What is the difference between vertical and horizontal scaling?',
          answerOutline: 'Vertical raises the budget on what works; horizontal adds new creatives, audiences, placements or platforms to reach new people.',
        },
        {
          question: 'Why batch changes once a week?',
          answerOutline: 'Daily results are noisy, and frequent significant edits restart learning; batching makes decisions on more data and keeps delivery stable.',
        },
      ],
      quiz: [
        {
          question: 'At USD 70 a day an ad set\'s CPA is USD 28; at USD 140 a day it is USD 35. What is the marginal CPA of the extra USD 70?',
          options: ['USD 35', 'USD 31.50', 'USD 7', 'About USD 46.70'],
          answer: 3,
          explanation: 'Purchases go from $70/28 = 2.5$ to $140/35 = 4.0$ a day, so the extra USD 70 buys 1.5 purchases: $70/1.5 \\approx$ USD 46.70. USD 35 is the new average and USD 31.50 the mean of the two averages.',
        },
        {
          question: 'A winning ad set has a CPA well below target for two weeks. What is the most sensible first scaling step?',
          options: [
            'Raise its budget in steps (for example about 20%) while watching CPA and frequency',
            'Increase the budget tenfold overnight',
            'Duplicate it twenty times',
            'Change its audience and creative to reach more people',
          ],
          answer: 0,
          explanation: 'Gradual increases let you watch marginal CPA and avoid a large edit that can restart learning. Changing audience and creative at once is a significant edit and loses what made it work.',
        },
        {
          question: 'Which rule best protects against reacting to noise?',
          options: [
            'Pause any ad with no purchase today',
            'Kill an ad only after it has spent about three times the target CPA without a purchase, reviewed weekly',
            'Double the budget of any ad that had a good day',
            'Change the audience every two days until CPA falls',
          ],
          answer: 1,
          explanation: 'With roughly one purchase a day, days with none happen by chance. A spend threshold tied to target CPA and a weekly cadence give each ad a fair chance, while still cutting real losers.',
        },
      ],
    },
  ],
  project: {
    slug: 'test-plan-and-operating-manual',
    title: 'Test plan and operating manual',
    description: `Write the plan that turns your budget into learning: a ranked test backlog with sized hypotheses, the stopping rules that keep results honest, a fatigue and refresh plan, and the weekly decision rules for killing, keeping and scaling.`,
    deliverables: [
      'A ranked backlog of at least eight tests with full hypotheses for the top three',
      'A sample size calculation for each of the top three tests, showing whether your budget can detect the effect',
      'Written stopping rules covering duration, peeking and the number of variants',
      'A refresh plan based on your audience size and budget, using the fatigue widget',
      'Kill, keep and scale rules with numbers from your unit economics, and a weekly review checklist',
    ],
    estimatedHours: 2,
  },
};

const m09: ModuleInput = {
  slug: 'beyond-meta',
  title: 'Beyond Meta: Search, Video, Landing Pages and Retention',
  description:
    'Apply the same craft and measurement elsewhere: Google Search ads that meet existing demand, Performance Max, YouTube and TikTok, landing pages that convert, and the owned channels (email, organic social, creators) that make every paid customer worth more. Platform details are as of 2026.',
  lessons: [
    {
      slug: 'google-search-ads',
      title: 'Google Search ads',
      summary:
        'Search ads answer people who are already looking. Choose keywords and match types, write responsive search ads within the limits, read the search terms report, and treat Quality Score as a diagnostic.',
      estimatedMinutes: 85,
      objectives: [
        'Explain why search ads capture demand while social ads create it',
        'Choose keywords and match types and add negative keywords from the search terms report',
        'Write a responsive search ad within Google\'s headline and description limits',
        'Use Quality Score components to diagnose weak ads and pages',
      ],
      concepts: [
        'Intent: demand capture versus demand creation',
        'Keywords and match types: broad, phrase, exact',
        'Search terms report and negative keywords',
        'Responsive search ads (RSA)',
        'Quality Score: expected CTR, ad relevance, landing page experience',
        'Brand versus non-brand search',
        'Cost per click and search CPA',
      ],
      explanation: `On social platforms you interrupt people; on **search**, people come to you with a need already formed. Search ads **capture demand** that exists; social ads mostly **create** it. Search volume for a new category is often small, so a new product like Fernway's may find few searches for "refillable cleaning spray tablets", but the people who do search are close to buying.

**Keywords and match types.** You bid on keywords, and the **match type** controls which searches can trigger the ad: **broad** match (related searches, as Google's systems judge), **phrase** match (searches that include the meaning of the phrase) and **exact** match (searches with the same meaning). Broad match finds new searches but spends on irrelevant ones unless the account has good conversion data. Check the **search terms report** every week, and add **negative keywords** for searches that will never buy (for Fernway: "diy", "recipe", "free").

**Responsive search ads.** As of 2026, a responsive search ad can have up to 15 headlines of up to 30 characters and up to 4 descriptions of up to 90 characters, with display path fields of up to 15 characters; Google assembles combinations and learns which work. Write each headline so it makes sense next to any other: include the keyword, the benefit, the offer and proof as separate headlines.

\`\`\`interactive
mkt-feed-mock
{"mode": "search", "caption": "Edit the headlines and descriptions: counters turn red past Google's 30 and 90 character limits (as of 2026). Read the preview in a different order in your head: each headline must work beside any other, because Google assembles them."}
\`\`\`

**Quality Score.** Google reports a 1 to 10 **Quality Score** for keywords, based on **expected CTR**, **ad relevance** and **landing page experience**, each rated above average, average or below average. Google describes it as a diagnostic tool, not a direct input to the auction; use it to find which part to fix.

**Brand search.** People searching your brand name were going to find you anyway in many cases, so brand campaigns show high ROAS that is partly not incremental. They can still be worth a small budget if competitors bid on your name. Report brand and non-brand separately.

**The arithmetic is the same.** CPA $=$ CPC $/$ conversion rate. With a USD 0.90 CPC and a 5% conversion rate, search CPA is USD 18, well below Fernway's USD 24 break-even, but the volume of such searches may be only a few a day.

Work through the Google Ads Skillshop search certification for the platform mechanics.`,
      resources: [
        googleHelp('7684791', 'About responsive search ads', 'Headline and description counts and limits, as of 2026, and how assets are combined.', true),
        googleHelp('6167118', 'About Quality Score for Search campaigns', 'The three components and how to use them as a diagnostic.'),
        {
          title: 'Google Skillshop',
          url: 'https://skillshop.withgoogle.com/',
          type: 'course',
          cost: 'free',
          provider: 'Google',
          note: 'Free official training and certifications for Google Ads, including Search and Performance Max.',
        },
      ],
      exercises: [
        {
          slug: 'search-economics',
          title: 'Search economics for Fernway',
          prompt: `A non-brand search campaign for Fernway: CPC USD 0.90, conversion rate 5%, budget USD 15 a day, AOV USD 40, contribution USD 24.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `What are the CPA and the clicks and purchases per day if the budget is fully spent?`, answer: `CPA $= 0.90/0.05 =$ USD 18. Clicks $= 15/0.90 \\approx 16.7$ a day; purchases $\\approx 0.83$ a day.` },
            { prompt: `The campaign spends only USD 6 a day because few people search. What does that tell her?`, answer: `Demand is the limit, not budget: search can capture only existing searches. It is profitable (CPA USD 18 against USD 24) but small; growth must come from creating demand on social platforms, which in turn can raise searches for the brand.` },
            { prompt: `Name three negative keywords and explain why.`, answer: `For example "diy", "recipe" (people making their own cleaner), "free" or "sample" (not buyers), "job" or "wholesale" (not consumers). Each removes searches unlikely to lead to a purchase.` },
          ],
        },
        {
          slug: 'write-an-rsa',
          title: 'Write a responsive search ad',
          prompt: `Use the search mock-up.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write 8 headlines (at most 30 characters) and 3 descriptions (at most 90) for your product's main keyword, each able to stand next to any other.`,
              answer: `A good set includes the keyword in some headlines, separate headlines for benefit, offer, proof and brand, no headline that depends on another to make sense, and no unsupported claims. Fernway examples: "Refillable Cleaning Spray", "Glass Bottle for Life", "Refills by Post from USD 18", "Streak-Free on Glass", "30-Day Guarantee".`,
            },
            {
              prompt: `List ten keywords with match types and five negatives for your product.`,
              answer: `A good list mixes exact and phrase match for high-intent terms, uses broad match only where conversion tracking is reliable, includes problem-based searches people actually type (check with Google's Keyword Planner), and adds negatives for DIY, jobs, free and unrelated meanings.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Why do search ads often have a lower CPA but less volume than social ads for a new product?',
          answerOutline: 'Searchers already want something, so they convert well, but only existing demand can be captured; a new category has few searches.',
        },
        {
          question: 'What are the limits of a responsive search ad, as of 2026?',
          answerOutline: 'Up to 15 headlines of up to 30 characters, up to 4 descriptions of up to 90, and display paths of up to 15 characters.',
        },
        {
          question: 'Why report brand search separately?',
          answerOutline: 'Brand searchers often would have found you anyway, so brand ROAS is inflated relative to its incremental value.',
        },
      ],
      quiz: [
        {
          question: 'A search campaign has a budget of USD 30 a day, a CPC of USD 1.50 and a 6% conversion rate. What is its CPA, and how many purchases a day can it buy?',
          options: ['CPA USD 9, 3.3 a day', 'CPA USD 25, 1.2 a day', 'CPA USD 1.50, 20 a day', 'CPA USD 25, 20 a day'],
          answer: 1,
          explanation: 'CPA $= 1.50/0.06 =$ USD 25. The budget buys $30/1.50 = 20$ clicks a day, and $20 \\times 0.06 = 1.2$ purchases. 20 a day is the click count, not purchases.',
        },
        {
          question: 'Which statement about Google\'s Quality Score is correct, as of 2026?',
          options: [
            'It is the price you pay per click',
            'It is calculated only from your bid',
            'It is a 1 to 10 diagnostic based on expected CTR, ad relevance and landing page experience',
            'A Quality Score of 10 guarantees the top position',
          ],
          answer: 2,
          explanation: 'Google describes Quality Score as a keyword-level diagnostic from three components. It is not the price, not based on bid, and not a direct auction input.',
        },
        {
          question: 'The search terms report shows Fernway\'s broad-match keyword triggering "how to make cleaning spray at home". What should Maya do?',
          options: [
            'Add negative keywords such as "how to make" and "diy"',
            'Raise the bid to win more of these searches',
            'Nothing: all searches are good searches',
            'Switch the whole account to broad match',
          ],
          answer: 0,
          explanation: 'People looking for a DIY recipe are unlikely to buy a kit. Negative keywords stop the ad showing for them, saving budget for buyers.',
        },
      ],
    },
    {
      slug: 'performance-max-youtube-and-tiktok',
      title: 'Performance Max, YouTube and TikTok',
      summary:
        'Automated cross-channel campaigns, long and short video platforms, and a feed built around entertainment. Learn what each needs from you and how to judge it honestly.',
      estimatedMinutes: 85,
      objectives: [
        'Describe Performance Max, asset groups and what it needs to work',
        'Apply the ABCD framework to YouTube ads and choose formats',
        'Adapt creative to TikTok\'s native style and use Spark Ads',
        'Judge automated and new channels with incrementality, not platform ROAS alone',
      ],
      concepts: [
        'Performance Max and asset groups',
        'Automation needs conversion data',
        'Brand exclusions and transparency limits',
        'YouTube skippable in-stream and Shorts',
        'TikTok native creative',
        'Spark Ads',
        'Platform-specific tracking (pixels and events APIs)',
      ],
      explanation: `**Performance Max (PMax).** As of 2026, Google describes Performance Max as a goal-based campaign that uses Google AI with your assets and settings to optimise for conversions across all Google Ads inventory: YouTube, Display, Search, Discover, Gmail and Maps. You supply **asset groups** (headlines, descriptions, images, videos, logos) around a theme or audience, and the system assembles ads. It needs good conversion tracking and enough conversions to learn; with little data it can spend on cheap, low-value placements. It also reports less detail than a Search campaign, and it can pick up branded searches, which flatters its ROAS. Use **brand exclusions** where available, keep a separate Search campaign for your best keywords, and judge PMax by MER and holdouts.

**YouTube.** YouTube ads are mostly video before or during other videos (skippable in-stream ads, where viewers can skip after a few seconds) and in **Shorts**, a vertical feed like Reels. Google's **ABCD** framework from Module 5 was built for YouTube: attract from the first frame, brand early, connect emotionally, and direct to an action. Because many viewers skip, the first seconds and early branding matter even more than in feeds. YouTube is largely watched with sound on, so use sound; keep captions for accessibility.

**TikTok.** TikTok's feed rewards content that looks and sounds like TikTok: vertical 9:16, a person talking to camera, quick cuts, trending sounds (licensed for commercial use), text on screen, and an immediate hook. Polished brand videos often look like ads and are scrolled past. **Spark Ads** let you promote an existing organic post, your own or a creator's with their authorisation, keeping its likes and comments. TikTok's **Creative Center** shows top ads and trends by industry (Module 2). As of 2026 TikTok's help pages recommend 9:16 video for in-feed ads; check its current specs and ad text limits before producing.

**Same principles, different defaults:**

| | Meta | Google Search | PMax / YouTube | TikTok |
|---|---|---|---|---|
| Intent | Low, interrupt | High, searching | Mixed | Low, entertainment |
| Creative | Image and video | Text | Video and images | Native vertical video |
| Main risk | Over-attribution | Small volume | Opaque, brand cannibalisation | Creative fatigue is fast |

Each platform has its own pixel and server events API and its own attribution, which will each claim conversions (Module 7). Add channels one at a time, with a test budget, a fixed evaluation period and a check against MER.

Read Google's Performance Max overview and TikTok's in-feed ad specs.`,
      resources: [
        googleHelp('10724817', 'About Performance Max campaigns', 'What PMax is, its inventory and asset groups, as of 2026.', true),
        googleHelp('14783551', 'About the ABCDs of effective video ads', 'Google\'s framework for YouTube creative.'),
        {
          title: 'TikTok auction in-feed ads',
          url: 'https://ads.tiktok.com/help/article/tiktok-auction-in-feed-ads',
          type: 'documentation',
          cost: 'free',
          provider: 'TikTok Ads Manager Help',
          note: 'Specs and text limits for in-feed video ads, as of 2026.',
        },
      ],
      exercises: [
        {
          slug: 'which-channel-next',
          title: 'Which channel next?',
          prompt: `Fernway is profitable on Meta at a small scale and wants to add one channel.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Search shows only a few hundred monthly searches for refillable cleaning tablets in the US. What does that imply for Google Search?`, answer: `Search can capture that small demand efficiently, so a small exact- and phrase-match campaign is worth running, but it cannot be the main growth channel until awareness, built elsewhere, raises searches.` },
            { prompt: `Why might PMax look excellent in its own reports but add little?`, answer: `PMax can serve on branded searches and to people already on the way to buy, claiming conversions that would have happened anyway, and its reporting is limited. Exclude the brand, keep Search separate, and judge it by MER or a geo holdout.` },
            { prompt: `What would have to change in Fernway's creative to run on TikTok?`, answer: `Vertical, native-looking video: Maya or a creator talking to camera, the tablet and mirror demo in the first second, on-screen text, licensed trending audio, fast cuts. Re-posting polished Meta ads usually underperforms.` },
          ],
        },
        {
          slug: 'your-second-channel',
          title: 'Plan your second channel',
          prompt: `Choose one channel beyond Meta for your product.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Justify the choice with evidence about where your customers are and how they search or browse, and set a test budget and evaluation period.`,
              answer: `A good plan cites evidence (search volumes, where competitors advertise, survey answers about where people heard of you), sets a budget large enough to judge on the platform's own CPA within the period, and defines success by MER or incremental orders as well as platform ROAS.`,
            },
            {
              prompt: `List the creative and tracking work needed before launch.`,
              answer: `A good list includes platform-native creative (text ads for Search, vertical native video for TikTok or Shorts), the platform's pixel and server events with deduplication, UTM conventions, and a naming scheme consistent with Meta.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does Performance Max need to work well?',
          answerOutline: 'Reliable conversion tracking, enough conversions to learn, varied quality assets, and guard rails such as brand exclusions; judge it by blended and incremental measures.',
        },
        {
          question: 'What are Spark Ads?',
          answerOutline: 'TikTok ads that promote an existing organic post (yours or a creator\'s with authorisation), keeping its engagement.',
        },
        {
          question: 'Why add channels one at a time?',
          answerOutline: 'So you can see each channel\'s effect on total orders and MER, with its own test budget and evaluation period, without confounding changes.',
        },
      ],
      quiz: [
        {
          question: 'A PMax campaign reports a ROAS of 8, but when it was paused for three weeks, total orders barely changed. What is the most likely explanation?',
          options: [
            'PMax was mainly capturing branded and already-intending buyers, so its attributed sales were not incremental',
            'Pausing a campaign always increases orders',
            'The ROAS figure must be a bug',
            'Orders are delayed by three weeks',
          ],
          answer: 0,
          explanation: 'If a channel caused sales, removing it would reduce total orders. A high reported ROAS with no drop on pausing suggests it was claiming purchases that would have happened anyway, often through branded search.',
        },
        {
          question: 'Which creative is most likely to work on TikTok?',
          options: [
            'A landscape TV commercial with a voice-over',
            'A static product photo with a long caption',
            'A polished studio video that opens on a logo',
            'A vertical video of a person showing the product in use in the first second, with on-screen text and licensed audio',
          ],
          answer: 3,
          explanation: 'TikTok rewards native-looking vertical video with an immediate hook. Landscape commercials, static images and logo openings look like ads and get scrolled past.',
        },
        {
          question: 'A brand runs ads on Meta, Google and TikTok. How should it judge whether adding TikTok worked?',
          options: [
            'By TikTok\'s reported ROAS alone',
            'By the number of likes on its TikTok ads',
            'By total orders and MER before and after (or a geo holdout), alongside TikTok\'s reported CPA',
            'By adding up all three platforms\' reported conversions',
          ],
          answer: 2,
          explanation: 'Each platform claims conversions by its own rules; adding them double-counts. Total orders, MER and holdouts show whether the new channel added sales.',
        },
      ],
    },
    {
      slug: 'landing-pages-and-cro',
      title: 'Landing pages and conversion-rate optimisation',
      summary:
        'Half of the CPA formula happens after the click. Build a landing page that loads fast, delivers the ad\'s promise, answers objections and makes buying easy, and know when page tests are worth running.',
      estimatedMinutes: 85,
      objectives: [
        'Structure a product landing page around the ad\'s promise and the buyer\'s objections',
        'Explain how page speed and landing page view rate affect CPA',
        'Remove friction from the path to purchase',
        'Decide whether your traffic is enough to A/B test page changes',
      ],
      concepts: [
        'Above the fold on mobile',
        'Message match',
        'Objection handling and proof on the page',
        'Page speed and Core Web Vitals',
        'Friction: steps, forms, surprise costs',
        'Conversion-rate optimisation (CRO)',
        'Testing pages with limited traffic',
      ],
      explanation: `Since $\\text{CPA} = \\text{CPC}/\\text{CVR}$, raising the conversion rate cuts CPA as surely as cheaper clicks do. For Fernway, lifting conversion from 3.2% to 4.0% at a USD 1.20 CPC moves CPA from USD 37.50 to USD 30.

**The first screen on a phone** must confirm the visitor is in the right place: a headline that echoes the ad's promise, the product image from the ad, the price and offer, and a clear button. Most ad traffic is mobile, so design and check on a phone first.

**Then answer the objections** from your research (Module 2), in roughly the order buyers have them: Does it work? (demo video, reviews with photos) What exactly do I get? (contents, sizes) What does it cost over time? (refill pricing) What if I don't like it? (guarantee, returns) How soon does it arrive? Each answer is proof placed where the doubt arises.

**Speed.** A slow page loses people before it appears, which shows up as a low landing page view rate (Module 4). Google's **Core Web Vitals** measure loading (Largest Contentful Paint, good at 2.5 seconds or less), responsiveness and visual stability. Compress images, remove unnecessary scripts and apps, and test on mobile data. If Fernway's landing page view rate fell from 85% to 60% of clicks while the rate of purchases per page view stayed at about 3.8%, purchases per click would fall to about 2.3% and CPA would rise to about USD 53.

**Friction.** Every extra step, form field, forced account creation or surprise cost at checkout loses buyers. Show shipping costs early, offer express wallets, and keep the cart simple. Usability research on checkouts (Baymard Institute's is the best known) finds surprise extra costs among the most common reasons people abandon.

**Testing pages.** Conversion-rate optimisation (CRO) uses A/B tests on pages, but Module 8 applies: a small shop's traffic can detect only large differences. Make the obvious fixes first (speed, message match, price visible, proof, fewer steps) without a test, test big changes (a new page structure, a different offer) rather than button colours, and use qualitative evidence, such as watching five people try to buy on their phones, to find problems.

**Honesty on the page.** Reviews must be real and representative, scarcity claims true, prices clear and the guarantee honoured. Module 10 covers the rules.

Run your page through PageSpeed Insights, then watch someone buy from it on their phone without helping them.`,
      resources: [
        {
          title: 'Web Vitals',
          url: 'https://web.dev/articles/vitals',
          type: 'documentation',
          cost: 'free',
          provider: 'Google (web.dev)',
          note: 'The Core Web Vitals and their "good" thresholds, with how to measure them.',
          primary: true,
        },
        {
          title: 'PageSpeed Insights',
          url: 'https://pagespeed.web.dev/',
          type: 'tool',
          cost: 'free',
          provider: 'Google',
          note: 'Measures a page\'s speed on mobile and desktop and lists fixes.',
        },
        {
          title: 'Checkout usability research',
          url: 'https://baymard.com/research/checkout-usability',
          type: 'article',
          cost: 'freemium',
          provider: 'Baymard Institute',
          note: 'Large-scale research on why people abandon checkouts. The summary statistics are free.',
        },
      ],
      exercises: [
        {
          slug: 'page-speed-cost',
          title: 'What a slow page costs',
          prompt: `Fernway's CPC is USD 1.20. Normally 85% of link clicks become landing page views and 3.2% of clicks purchase.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `What is the purchase rate per landing page view?`, answer: `$0.032/0.85 \\approx 3.76\\%$.` },
            { prompt: `A heavy new homepage video drops the landing page view rate to 60%. If the rate per page view stays the same, what are the new conversion rate per click and CPA?`, answer: `$0.60 \\times 3.76\\% \\approx 2.26\\%$ per click. CPA $= 1.20/0.0226 \\approx$ USD 53, up from USD 37.50, from page speed alone.` },
            { prompt: `If page changes raised the conversion rate per click to 4.0%, what would the CPA be?`, answer: `$1.20/0.04 =$ USD 30.` },
          ],
        },
        {
          slug: 'audit-your-page',
          title: 'Audit your landing page',
          prompt: `Audit the page your first ads will use.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `On a phone, list what the first screen shows, the page's mobile performance score and Largest Contentful Paint, and every step from landing to paid order.`,
              answer: `A good audit records real measurements from PageSpeed Insights, checks that the first screen echoes the ad and shows price and a button, counts steps and form fields, and notes any surprise costs or forced account creation.`,
            },
            {
              prompt: `Watch three people try to buy without help. Write the top five problems and the fix for each, marking which need a test and which are obvious fixes.`,
              answer: `A good answer reports what people did, not what they said, prioritises problems by how many people hit them, and fixes obvious problems directly, reserving tests for big uncertain changes that traffic can actually measure.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What should the first screen of a landing page on a phone show?',
          answerOutline: 'A headline echoing the ad, the product as in the ad, price and offer, and a clear call to action.',
        },
        {
          question: 'How does page speed show up in ad metrics?',
          answerOutline: 'A low landing page view rate relative to link clicks, which lowers conversions per click and raises CPA.',
        },
        {
          question: 'When should a small shop not A/B test a page change?',
          answerOutline: 'When the change is an obvious fix (speed, clarity, visible price) or the effect is too small for its traffic to detect; fix directly and test only big changes.',
        },
      ],
      quiz: [
        {
          question: 'Clicks cost USD 2.00 and the conversion rate per click is 8%. Page improvements would raise it to 10%. What happens to CPA?',
          options: ['It falls from USD 25 to USD 20', 'It falls from USD 16 to USD 10', 'It stays at USD 25', 'It rises from USD 20 to USD 25'],
          answer: 0,
          explanation: 'CPA $= \\text{CPC}/\\text{CVR}$: $2.00/0.08 =$ USD 25 before and $2.00/0.10 =$ USD 20 after. A higher conversion rate always lowers CPA at the same CPC.',
        },
        {
          question: 'Which finding from checkout research is most relevant to a shop that adds shipping costs only at the final step?',
          options: [
            'Visitors prefer longer forms',
            'Surprise extra costs at checkout are among the most common reasons people abandon',
            'Shipping costs do not affect purchases',
            'Visitors read every word of the returns policy',
          ],
          answer: 1,
          explanation: 'Unexpected costs revealed late are a leading cause of abandonment. Show shipping early or include it in the price.',
        },
        {
          question: 'A shop with 600 visitors a month wants to test a new button colour. What is the best advice?',
          options: [
            'Run the test for a week and pick the winner',
            'Test ten colours at once to find the best faster',
            'Skip it: the effect will be too small to detect with this traffic; fix obvious problems and test only big changes',
            'Stop the test as soon as one colour leads',
          ],
          answer: 2,
          explanation: 'Small effects need samples far beyond 600 visitors a month (Module 8). Ten variants add false winners, and stopping early adds more.',
        },
      ],
    },
    {
      slug: 'email-retention-organic-and-influencers',
      title: 'Email, retention, organic social and creators',
      summary:
        'Owned channels turn one paid purchase into several. Build email flows that drive repeat orders, follow the email rules, keep organic social consistent, and work with creators honestly and measurably.',
      estimatedMinutes: 85,
      objectives: [
        'Design the core email flows for a small online shop',
        'State the main requirements of CAN-SPAM and the EU consent rule for marketing email',
        'Explain how retention raises the CPA you can afford',
        'Plan organic and creator activity with measurable goals and proper disclosure',
      ],
      concepts: [
        'Owned media and the email list',
        'Flows: welcome, abandoned cart, post-purchase, replenishment, win-back',
        'Campaign emails versus automated flows',
        'CAN-SPAM requirements',
        'Consent for marketing email in the EU and UK',
        'Retention and lifetime value',
        'Organic social consistency',
        'Creator partnerships and tracking codes',
      ],
      explanation: `Paid ads rent attention. **Owned** channels, your email list, SMS list and social accounts, let you reach people again for almost nothing. For a refill business like Fernway, they are where the profit is.

**Email flows** are automated sequences triggered by behaviour:

| Flow | Trigger | Job |
|---|---|---|
| Welcome | Sign-up | Introduce the brand, answer objections, give a reason to buy |
| Abandoned cart | Cart left without buying | Remind and reassure (guarantee, shipping) |
| Post-purchase | Order placed | Set expectations, show how to use it, ask for a review |
| Replenishment | Expected time to run out | "Your tablets are nearly gone: refill?" |
| Win-back | No order for months | A reason to come back |

**Retention raises what you can pay for a customer.** Module 7 showed that lifting Fernway's reorder rate from 35% to 50% raises 12-month LTV from USD 38.70 to USD 45. A replenishment email sent to 1,000 customers that gets 6% of them to reorder a USD 20 refill brings in 60 orders, USD 1,200 of revenue and USD 840 of contribution, for the cost of the email tool.

**The rules.** In the US, the **CAN-SPAM Act** covers commercial email. The FTC's compliance guide sets out the main requirements: no false or misleading header information or deceptive subject lines, identify the message as an ad where required, include a valid physical postal address, and give a clear way to opt out that you honour within 10 business days. As of 2026 the FTC guide gives penalties of up to USD 53,088 per violating email. In the EU and UK, marketing email to individuals generally needs prior consent (with a limited exception for existing customers buying similar products, who must be able to opt out), so a pre-ticked box is not enough. Buy no lists.

**Organic social** builds the brand assets and social proof your ads use. Consistency beats volume: a few posts a week showing the product in use, customers' photos (with permission) and behind-the-scenes. Organic posts that do well are also candidates for ads (Spark Ads, partnership ads).

**Creators and influencers.** Gifting product, paying for posts, affiliate commissions and partnership ads are all options. Measure with unique discount codes and UTM links, expect most posts to drive little, and look for creators whose audience matches your segment rather than the biggest follower counts. Every paid or gifted post needs a clear disclosure (Module 5 and 10), and you are responsible for what a creator claims on your behalf.

Read the FTC's CAN-SPAM guide; it is short.`,
      resources: [
        ftc('business-guidance/resources/can-spam-act-compliance-guide-business', 'CAN-SPAM Act: A Compliance Guide for Business', 'The requirements for commercial email and the current penalty amounts.', true),
        openstax('16-2-social-media-and-mobile-marketing', 'Social media and mobile marketing', 'Organic social, mobile and their role alongside paid media.'),
        ftc('business-guidance/resources/disclosures-101-social-media-influencers', 'Disclosures 101 for Social Media Influencers', 'What creators must disclose; share it with every creator you work with.'),
      ],
      exercises: [
        {
          slug: 'replenishment-value',
          title: 'What is a replenishment email worth?',
          prompt: `Fernway has 1,000 customers due to run out of tablets this month. A refill order is USD 20 with USD 14 contribution.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `If 6% reorder from the email, what revenue and contribution does it bring?`, answer: `60 orders, USD 1,200 of revenue and $60 \\times 14 =$ USD 840 of contribution.` },
            { prompt: `How many new customers at a CPA of USD 37.50 would cost the same as that contribution?`, answer: `$840/37.50 = 22.4$: the contribution from one email equals the ad cost of about 22 new customers.` },
            { prompt: `If flows raised the reorder rate from 35% to 50%, what would 12-month LTV become (3 refill orders at USD 14 for those who reorder, USD 24 first order)?`, answer: `$24 + 0.5 \\times 3 \\times 14 =$ USD 45, up from USD 38.70, which lifts the CPA she can afford over a year.` },
          ],
        },
        {
          slug: 'your-flows',
          title: 'Plan your flows and creator test',
          prompt: `Plan owned-channel work for your product.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Write the trigger, timing and one-line purpose for each email in your welcome and post-purchase flows, and the compliance elements every email will include.`,
              answer: `A good plan has 3 to 5 emails per flow with clear triggers and delays, purposes linked to objections and repeat purchase, and compliance built in: accurate sender and subject, postal address, one-click unsubscribe honoured promptly, and consent records for EU or UK subscribers.`,
            },
            {
              prompt: `Plan a test with three small creators: selection criteria, what they receive, disclosure, tracking and what result would justify continuing.`,
              answer: `A good plan selects creators by audience fit, sets clear terms (gift or fee, usage rights), requires clear disclosure, tracks with unique codes and UTMs, and sets a success threshold such as cost per new customer below target CPA, judged over a fixed period.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'Name four core email flows for an online shop.',
          answerOutline: 'Any four of: welcome, abandoned cart, post-purchase, replenishment, win-back.',
        },
        {
          question: 'What are the main CAN-SPAM requirements?',
          answerOutline: 'No false header information or deceptive subject lines, identify ads, include a physical postal address, provide an opt-out and honour it within 10 business days.',
        },
        {
          question: 'How does better retention change advertising decisions?',
          answerOutline: 'It raises LTV, so the maximum affordable CPA rises and more ads and audiences become profitable.',
        },
      ],
      quiz: [
        {
          question: 'An abandoned-cart flow goes to 500 people a month; 8% complete their purchase, at USD 40 with USD 24 contribution. What contribution does it add each month?',
          options: ['USD 1,600', 'USD 960', 'USD 480', 'USD 12,000'],
          answer: 1,
          explanation: '$500 \\times 0.08 = 40$ orders, and $40 \\times 24 =$ USD 960 of contribution. USD 1,600 is the revenue, not contribution. (Some of these buyers would have returned anyway, so the incremental value is lower; a holdout of the email would measure it.)',
        },
        {
          question: 'Which practice breaks CAN-SPAM?',
          options: [
            'Including the shop\'s registered postal address',
            'Processing an unsubscribe request within five business days',
            'Using the subject line "Re: your order" on a promotional email to people who never ordered',
            'Sending a receipt for a purchase',
          ],
          answer: 2,
          explanation: 'Deceptive subject lines are prohibited. Including a postal address and prompt unsubscribes are requirements, and transactional emails such as receipts are largely exempt.',
        },
        {
          question: 'A creator with 2 million followers posts about Fernway and drives 3 sales; a creator with 15,000 followers in a zero-waste niche drives 40. What is the best lesson?',
          options: [
            'Audience fit matters more than follower count; measure each creator with codes or UTMs',
            'Follower count is the only thing that matters',
            'Creator marketing never works',
            'The large creator\'s post must have been undisclosed',
          ],
          answer: 0,
          explanation: 'A smaller audience that matches the product\'s segment can outperform a huge general one. Tracking each creator separately is what reveals this.',
        },
      ],
    },
  ],
  project: {
    slug: 'beyond-meta-plan',
    title: 'Channel and retention plan',
    description: `Extend your campaign beyond Meta: one second paid channel with platform-native creative, a landing page audit with fixes made, and the email flows that turn first orders into repeat ones.`,
    deliverables: [
      'A second-channel plan (Search, TikTok or YouTube) with creative, tracking, test budget and evaluation rule',
      'For Search: an RSA and keyword list with match types and negatives; for video platforms: a native script',
      'A landing page audit with PageSpeed measurements, a usability observation and the fixes made',
      'Welcome and post-purchase email flows written out, with CAN-SPAM (and if relevant EU/UK consent) compliance noted',
      'A one-paragraph estimate of how better retention would change your affordable CPA',
    ],
    estimatedHours: 2,
  },
};

const m10: ModuleInput = {
  slug: 'ethics-and-law',
  title: 'Ethics and Law',
  description:
    'Advertise honestly and legally: substantiate claims, disclose endorsements and never fake reviews, respect privacy and consent in tracking, avoid manipulative design, and understand why some ad categories are restricted. US federal rules as of 2026, with notes on the EU and UK. Education, not legal advice.',
  lessons: [
    {
      slug: 'truth-in-advertising-and-substantiation',
      title: 'Truth in advertising and substantiation',
      summary:
        'US law prohibits deceptive advertising and requires a reasonable basis for objective claims before an ad runs. Learn how regulators read an ad, what evidence different claims need, and where environmental and health claims face stricter rules.',
      estimatedMinutes: 85,
      objectives: [
        'Apply the FTC\'s test for deception: a material representation likely to mislead a reasonable consumer',
        'Identify express and implied claims and the net impression of an ad',
        'Match each claim to the level of substantiation it requires',
        'Recognise the extra care needed for environmental and health claims',
      ],
      concepts: [
        'Section 5 of the FTC Act',
        'Deception: representation, reasonable consumer, materiality',
        'Express and implied claims',
        'Net impression',
        'Substantiation before dissemination',
        'Establishment claims ("tests prove")',
        'Green Guides',
        'Disclaimers cannot cure contradictions',
      ],
      explanation: `In the US, **Section 5 of the FTC Act** prohibits unfair or deceptive acts in commerce, and the Federal Trade Commission enforces it against advertisers of every size. States have their own consumer protection laws, and competitors can sue over false advertising under the Lanham Act. In the UK, the Advertising Standards Authority enforces the CAP Code; in the EU, the Unfair Commercial Practices Directive plays a similar role.

**Deception.** An ad is deceptive if it contains a representation or omission that is likely to mislead a consumer acting reasonably, and that is **material**, meaning it affects their decision. Regulators judge the **net impression** of the whole ad, including images, not just individual words.

**Express and implied claims.** "Removes 99% of grease" is express. A video of a greasy hob wiped clean in one pass implies the product does that in normal use. You are responsible for every reasonable interpretation, including implied claims you did not intend.

**Substantiation.** Under the FTC's policy statement on advertising substantiation, you must have a **reasonable basis** for objective claims **before** the ad runs. Evidence gathered afterwards does not cure an unsupported claim. What counts as reasonable depends on the claim, the product, the consequences of being wrong and what experts in the field would expect. If the ad states a level of support ("tests prove", "clinically shown"), you need at least that level: these are **establishment claims**.

**Stricter areas:**

- **Health and safety**: the FTC's health products guidance expects competent and reliable scientific evidence, generally good-quality studies, not anecdotes or customer surveys. "Non-toxic" and "safe for babies" are health and safety claims.
- **Environmental claims**: the FTC's **Green Guides** say broad claims such as "eco-friendly" are hard to substantiate and should be avoided or qualified with a specific, prominent benefit. "Plastic-free" must be true of everything the claim reasonably covers; "recyclable" depends on whether recycling facilities are actually available to most buyers.

**Disclaimers** can clarify, but cannot contradict the main claim. "Plastic-free!" in large type with "*except sprayer and packaging" in small print is still deceptive.

For Fernway this means: keep "the prettiest bottle on your counter" (puffery); support "streak-free on glass" with documented testing; qualify "plastic-free" to what is true ("plastic-free bottle and refills"); and drop "non-toxic" unless she has the evidence it implies.

Read the FTC's small-business advertising FAQs and the substantiation policy statement.`,
      resources: [
        ftc('legal-library/browse/ftc-policy-statement-regarding-advertising-substantiation', 'FTC Policy Statement Regarding Advertising Substantiation', 'The reasonable-basis rule and the factors that decide what evidence a claim needs.', true),
        ftc('news-events/topics/truth-advertising/green-guides', 'Green Guides', 'The FTC\'s guides for environmental claims such as "eco-friendly", "recyclable" and "plastic-free".'),
        ftc('business-guidance/resources/health-products-compliance-guidance', 'Health Products Compliance Guidance', 'What evidence health and safety claims need.'),
      ],
      exercises: [
        {
          slug: 'claim-evidence-match',
          title: 'Match claims to evidence',
          prompt: `For each proposed Fernway claim, say whether it is express or implied, what evidence it needs, and whether to keep, qualify or drop it.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `"Lab-tested: streak-free on glass."`, answer: `Express establishment claim: it promises lab testing. She needs an actual lab test on glass under normal use, documented before the ad runs. Keep only once that exists; otherwise drop "lab-tested".` },
            { prompt: `A video showing a greasy oven door wiped clean in one pass.`, answer: `Implied claim that the product does this in typical use. She needs evidence it does (her own documented, repeatable tests on typical soils at least), and the demo must not be staged or edited. Keep if supported, otherwise film a realistic demo.` },
            { prompt: `"Eco-friendly cleaning."`, answer: `A general environmental benefit claim that the Green Guides say is very hard to substantiate. Drop it or qualify it with the specific, true benefit, for example "a glass bottle you refill instead of buying plastic ones".` },
            { prompt: `"Safe around kids and pets."`, answer: `A health and safety claim requiring competent and reliable scientific evidence about the product's safety in realistic use. Drop it unless she has that evidence; it is also the kind of claim regulators prioritise.` },
          ],
        },
        {
          slug: 'your-claims-file',
          title: 'Build your claims file',
          prompt: `Create a substantiation file for your ads.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `List every objective claim (express and implied) in your current ads and landing page, with the evidence you hold for each and its date.`,
              answer: `A good file lists implied claims from images and demos as well as words, attaches the actual evidence (test reports, data, certificates) dated before the ad ran, and marks claims without adequate support for removal or qualification.`,
            },
            {
              prompt: `Rewrite your three riskiest claims so they are true, specific and supported.`,
              answer: `A good rewrite narrows the claim to what the evidence shows, replaces general environmental or health language with specific facts, and avoids small-print qualifiers that contradict the headline.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What makes an ad deceptive under the FTC\'s approach?',
          answerOutline: 'A representation or omission likely to mislead a reasonable consumer that is material to their decision, judged by the ad\'s net impression.',
        },
        {
          question: 'When must substantiation exist?',
          answerOutline: 'Before the ad runs. Evidence gathered later does not cure an unsupported claim.',
        },
        {
          question: 'Why is "eco-friendly" risky?',
          answerOutline: 'The Green Guides treat it as a general environmental benefit claim implying broad benefits that are almost impossible to substantiate; qualify it with a specific benefit or avoid it.',
        },
      ],
      quiz: [
        {
          question: 'An ad says "Clinically proven to reduce allergies". The company has customer testimonials but no clinical studies. What is the problem?',
          options: [
            'None: testimonials are evidence',
            'It is puffery',
            'Only that the font is too small',
            'It is an establishment and health claim that requires clinical evidence of at least the stated level, which the company lacks',
          ],
          answer: 3,
          explanation: '"Clinically proven" states a level of support, so the advertiser needs clinical studies. Health claims also need competent and reliable scientific evidence; anecdotes and testimonials are not enough.',
        },
        {
          question: 'An ad\'s headline says "100% plastic-free" in large type; a footnote says "excluding sprayer and packaging". How do regulators view this?',
          options: [
            'The footnote fully cures the claim',
            'The disclaimer contradicts the headline, so the net impression is still deceptive',
            'It is fine if the footnote is on the landing page',
            'Environmental claims are not regulated',
          ],
          answer: 1,
          explanation: 'Disclaimers can clarify but cannot contradict. The net impression is "everything is plastic-free", which is false. Qualify the headline itself ("plastic-free bottle and refills").',
        },
        {
          question: 'Maya plans to run "streak-free on glass" and to commission a lab test next quarter to confirm it. What does substantiation doctrine say?',
          options: [
            'She must have a reasonable basis before the ad runs; later evidence does not cure an unsupported claim',
            'That is fine: the test will confirm the claim later',
            'She only needs evidence if a customer complains',
            'Substantiation applies only to large companies',
          ],
          answer: 0,
          explanation: 'The FTC requires a reasonable basis at the time the claim is made. She should run the ad only once she has adequate evidence, or rephrase it to what she can already support.',
        },
      ],
    },
    {
      slug: 'endorsements-reviews-and-influencers',
      title: 'Endorsements, reviews and influencers',
      summary:
        'Testimonials, creator content and reviews are powerful because people trust them, which is why the law polices them closely. Learn the Endorsement Guides and the 2024 rule banning fake reviews.',
      estimatedMinutes: 85,
      objectives: [
        'Apply the Endorsement Guides\' rules on honest opinions, material connections and typical results',
        'Write disclosures that are clear and conspicuous on each platform',
        'List what the FTC\'s Consumer Reviews and Testimonials Rule prohibits',
        'Run a review and incentive programme that stays within the rules',
      ],
      concepts: [
        'Endorsement Guides (16 CFR Part 255, revised 2023)',
        'Material connection',
        'Clear and conspicuous disclosure',
        'Honest opinion and actual use',
        'Typical results',
        'Consumer Reviews and Testimonials Rule (16 CFR Part 465)',
        'Review gating and suppression',
        'Fake social media indicators',
      ],
      explanation: `**The Endorsement Guides** (revised in 2023) explain how the FTC applies deception law to endorsements and testimonials. The core principles:

- Endorsements must reflect the endorser's **honest opinion** and **actual experience** with the product.
- A **material connection** between the advertiser and the endorser, one that a significant share of the audience would not expect, must be disclosed. Payment, free products, affiliate commissions, employment and family ties all count.
- Disclosures must be **clear and conspicuous**: hard to miss, in plain words, in the same medium as the endorsement. The FTC's staff guidance says starting a post with "Ad:" or "#ad" is likely effective, while disclosures buried in a string of hashtags, in comments or behind "more" are not. A platform's paid-partnership label may not be enough on its own; the brand and the creator remain responsible.
- If an ad shows results that are not typical, it must clearly disclose what people can generally expect.
- **Advertisers are liable** for claims their endorsers make, and should monitor creators and correct problems.

**The Consumer Reviews and Testimonials Rule** took effect on 21 October 2024 and allows the FTC to seek civil penalties for knowing violations (the FTC cited up to USD 53,088 per violation in late 2025). It prohibits:

- writing, buying or selling **fake reviews or testimonials**, including ones attributed to people who do not exist or who did not use the product, and AI-generated fakes;
- giving incentives **conditioned on the review being positive** (incentives for honest reviews are allowed, but the connection must be disclosed under the Endorsement Guides);
- undisclosed reviews by company **insiders** or their relatives;
- company-controlled "independent" review sites;
- **suppressing** negative reviews through threats or by hiding them;
- buying or selling **fake social media indicators** such as followers or views.

**What a small brand can do:** ask every customer for a review (not only happy ones, which would be "review gating"), offer the same small thank-you regardless of the rating if you offer one at all, publish negative reviews as well as positive ones, and keep records of permissions for any testimonial used in ads.

Read the FTC's endorsement FAQs and the reviews rule Q&A.`,
      resources: [
        ftc('business-guidance/resources/ftcs-endorsement-guides-what-people-are-asking', 'FTC\'s Endorsement Guides: What People Are Asking', 'Detailed answers on disclosures, influencers, reviews and free products.', true),
        ftc('business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers', 'The Consumer Reviews and Testimonials Rule: Questions and Answers', 'What the 2024 rule prohibits and how it applies to small businesses.'),
      ],
      exercises: [
        {
          slug: 'review-programme-check',
          title: 'Check a review programme',
          prompt: `Say whether each practice Maya is considering is allowed, and why.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `Emailing every customer after delivery to ask for an honest review.`, answer: `Allowed and good practice: everyone is asked, regardless of how they feel.` },
            { prompt: `Sending a USD 5 refill credit only to customers who leave four or five stars.`, answer: `Prohibited: an incentive conditioned on positive sentiment violates the reviews rule. A credit for any honest review is allowed if the incentive is disclosed with the review.` },
            { prompt: `Asking her brother and two friends to post five-star reviews.`, answer: `Prohibited unless the relationship is clearly disclosed, and they must actually have used the product; undisclosed insider and family reviews are covered by the rule.` },
            { prompt: `Hiding one-star reviews from the product page.`, answer: `Prohibited as review suppression when it misrepresents that the displayed reviews are all or most of the reviews. Show negative reviews; respond to them.` },
            { prompt: `Buying 5,000 Instagram followers to look established.`, answer: `Prohibited: buying fake social media indicators to misrepresent influence is banned by the rule.` },
          ],
        },
        {
          slug: 'disclosure-rewrite',
          title: 'Fix the disclosures',
          prompt: `Rewrite each disclosure so it is clear and conspicuous.`,
          kind: 'writing',
          difficulty: 1,
          parts: [
            { prompt: `An Instagram caption: "Loving my new spray! ✨ #cleantok #home #glass #sp #fernway" (the creator was paid).`, answer: `"#sp" is unclear and buried. Start the caption with "Ad:" or "#ad", or "Paid partnership with Fernway:", and use the platform's paid-partnership label as well.` },
            { prompt: `A 30-second video where the creator was gifted the kit, with "gifted" only in the video description.`, answer: `Say it in the video itself, early ("Fernway sent me this kit"), with on-screen text, because many viewers never open the description.` },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What counts as a material connection?',
          answerOutline: 'Any relationship a significant share of the audience would not expect and that could affect how they weigh the endorsement: payment, free products, commissions, employment, family ties.',
        },
        {
          question: 'Name four practices the 2024 reviews rule prohibits.',
          answerOutline: 'Any four of: fake reviews or testimonials (including AI-generated), incentives conditioned on positive sentiment, undisclosed insider reviews, company-controlled review sites, review suppression, fake social media indicators.',
        },
        {
          question: 'Is a platform\'s paid-partnership label always enough?',
          answerOutline: 'Not necessarily; the FTC says responsibility remains with the brand and creator, and recommends a clear disclosure in the content itself.',
        },
      ],
      quiz: [
        {
          question: 'A brand offers customers a free refill for leaving a review. Which version is permitted?',
          options: [
            'A free refill only for five-star reviews',
            'A free refill for any honest review, with the incentive disclosed',
            'A free refill for reviews that mention "streak-free"',
            'A free refill for reviews posted by employees under made-up names',
          ],
          answer: 1,
          explanation: 'Incentives may not be conditioned on sentiment or content, and fake or undisclosed insider reviews are prohibited. An incentive for any honest review is allowed if disclosed.',
        },
        {
          question: 'A paid creator\'s TikTok mentions the payment only in hashtag number 12 at the end of a long caption. What is the issue?',
          options: [
            'None, the hashtag is there',
            'Only TikTok\'s rules matter, not the FTC\'s',
            'The brand is not responsible for the creator\'s post',
            'The disclosure is not clear and conspicuous; it should come first, in plain words, and ideally in the video itself',
          ],
          answer: 3,
          explanation: 'Disclosures buried among hashtags are easy to miss. The FTC expects them to be hard to miss and in the same medium, and the advertiser shares responsibility for the creator\'s compliance.',
        },
        {
          question: 'An ad shows a customer saying "I saved USD 200 in my first month", far more than most customers save. What do the Endorsement Guides require?',
          options: [
            'Nothing, because it is the customer\'s honest experience',
            'A statement that results may vary is always enough',
            'A clear disclosure of the results people can generally expect, or using a typical testimonial instead',
            'Removing the customer\'s name',
          ],
          answer: 2,
          explanation: 'Atypical results imply typicality. The advertiser must clearly disclose what people generally achieve; a vague "results may vary" is not adequate under the revised guides.',
        },
      ],
    },
    {
      slug: 'privacy-tracking-and-consent',
      title: 'Privacy, tracking and consent',
      summary:
        'Ad tracking runs on personal data. Learn what consent and opt-out laws require, why health and other sensitive data are especially dangerous to share with ad platforms, and how to track responsibly.',
      estimatedMinutes: 75,
      objectives: [
        'Explain App Tracking Transparency and its effect on advertisers',
        'Summarise consent requirements for tracking in the EU and UK and opt-out rights in US states',
        'Explain why sharing health and other sensitive data with ad platforms creates serious legal risk',
        'Apply data minimisation to Pixel, Conversions API and customer list uploads',
      ],
      concepts: [
        'App Tracking Transparency',
        'Consent for cookies and similar tracking (EU and UK)',
        'Opt-out of sale or sharing (US state laws)',
        'Global Privacy Control',
        'Sensitive data, especially health',
        'Customer list uploads and hashing',
        'Data minimisation',
        'Privacy notice',
      ],
      explanation: `Every pixel event and customer list is personal data, so advertising sits squarely inside privacy law.

**Apple's App Tracking Transparency** (since iOS 14.5 in 2021) requires apps to ask permission before tracking people across other companies' apps and websites; many people decline, which is one reason platforms now rely on server events and modelled conversions (Module 7).

**EU and UK.** Under the ePrivacy rules and GDPR (and the UK's PECR and UK GDPR), storing or reading non-essential cookies and similar trackers, including advertising pixels, generally requires prior, informed, freely given **consent**. A banner that tracks before anyone clicks, or makes "reject" much harder than "accept", does not meet that standard. You also need a lawful basis to upload customer lists to ad platforms.

**United States.** There is no single federal privacy law, but a growing number of **state laws**, led by California's CCPA as amended by the CPRA, give residents rights including opting out of the **sale or sharing** of personal information for cross-context behavioural advertising. California requires businesses to honour the **Global Privacy Control** browser signal as an opt-out. The FTC also treats broken privacy promises as deception.

**Sensitive data.** Health information is the clearest danger. In 2023 the FTC took action against GoodRx and BetterHelp for sharing consumers' health information with advertising platforms, including through tracking pixels, contrary to their promises. As of 2026 Meta also restricts custom and lookalike audiences that suggest specific health conditions or financial status. If your product touches health, finances, sexuality, religion or children, take legal advice before using pixels on sensitive pages, and never send condition-revealing events (such as "viewed: incontinence products") to ad platforms.

**Hashing is not anonymising.** Platforms hash emails and phone numbers before matching, but the purpose is to identify people, so it remains personal data under privacy law.

**Practical rules for a small advertiser:**

1. Use a consent tool that blocks tracking until consent where required, and honours opt-outs and Global Privacy Control.
2. Send only the events and parameters you need; no free-text fields.
3. Upload customer lists only where your privacy notice and consents allow it.
4. Say clearly in your privacy notice which ad platforms you share data with and why.
5. Check your setup after every site or app change, because new plug-ins add trackers silently.

Read the California Attorney General's CCPA page and the OpenStax section on ethics in digital marketing.`,
      resources: [
        {
          title: 'California Consumer Privacy Act (CCPA)',
          url: 'https://oag.ca.gov/privacy/ccpa',
          type: 'documentation',
          cost: 'free',
          provider: 'State of California Department of Justice',
          note: 'Consumers\' rights, including opting out of sale and sharing, and business obligations.',
          primary: true,
        },
        {
          title: 'User privacy and data use (App Tracking Transparency)',
          url: 'https://developer.apple.com/app-store/user-privacy-and-data-use/',
          type: 'documentation',
          cost: 'free',
          provider: 'Apple',
          note: 'What ATT requires and what counts as tracking.',
        },
        openstax('16-4-ethical-issues-in-digital-marketing-and-social-media', 'Ethical issues in digital marketing and social media', 'Privacy, data collection and transparency from a marketing perspective.'),
      ],
      exercises: [
        {
          slug: 'tracking-audit',
          title: 'Audit a tracking set-up',
          prompt: `A small online pharmacy-style shop selling sleep aids and fertility tests uses the Meta Pixel on every page, sends "ViewContent" with the product name, and uploads its full customer list to Meta weekly. It sells in the US and the UK.`,
          kind: 'problem',
          difficulty: 2,
          parts: [
            { prompt: `What is the most serious problem?`, answer: `Sending product views that reveal health conditions (fertility, sleep problems) to an ad platform: this is sensitive health information, the pattern behind the FTC's 2023 GoodRx and BetterHelp actions, and it also conflicts with Meta's restrictions on health-related data.` },
            { prompt: `What does the UK traffic require?`, answer: `Prior consent before the Pixel or similar trackers run (PECR and UK GDPR), with reject as easy as accept, and a lawful basis for the customer list upload.` },
            { prompt: `What should the shop change?`, answer: `Remove pixels from sensitive product pages or stop sending product-level events, send only generic events if any, block tracking until consent where required, honour opt-outs and Global Privacy Control, stop uploading customer lists unless consent and notices support it, and take legal advice.` },
          ],
        },
        {
          slug: 'your-privacy-setup',
          title: 'Your privacy set-up',
          prompt: `Document your own tracking.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `List every tracker on your site (pixels, analytics, plug-ins), the events and parameters each sends, and whether any could reveal sensitive information.`,
              answer: `A good list comes from actually inspecting the site (browser developer tools or a tag inspector), not memory, and flags any parameter that could reveal health, finance or other sensitive traits.`,
            },
            {
              prompt: `Describe how consent and opt-outs work for visitors in each region you sell to, and what your privacy notice says about advertising.`,
              answer: `A good answer blocks non-essential tracking until consent where required, makes rejecting as easy as accepting, honours opt-out of sale or sharing and Global Privacy Control in US states that require it, and names the ad platforms in the privacy notice.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What does App Tracking Transparency require?',
          answerOutline: 'iOS apps must ask permission before tracking users across other companies\' apps and websites.',
        },
        {
          question: 'Why is a hashed email still personal data?',
          answerOutline: 'Hashing is used precisely to match and identify the person on the platform; it is pseudonymisation, not anonymisation.',
        },
        {
          question: 'Why is health data especially risky in ad tracking?',
          answerOutline: 'It is sensitive, privacy promises about it are scrutinised, the FTC has acted against companies sharing it via pixels, and platforms restrict its use.',
        },
      ],
      quiz: [
        {
          question: 'A UK shop\'s cookie banner loads the Meta Pixel immediately and hides "Reject" behind two extra clicks. What is the problem?',
          options: [
            'None, because the banner exists',
            'Only the colour of the buttons',
            'UK rules apply only to large companies',
            'Tracking starts before consent and rejecting is harder than accepting, so the consent is not valid',
          ],
          answer: 3,
          explanation: 'Under PECR and UK GDPR, non-essential trackers need prior, freely given consent, and refusing should be as easy as accepting. Loading the Pixel first defeats the purpose of asking.',
        },
        {
          question: 'Which practice most resembles the conduct behind the FTC\'s 2023 actions against GoodRx and BetterHelp?',
          options: [
            'Sending email receipts',
            'Sharing information that reveals health conditions with advertising platforms through tracking, contrary to privacy promises',
            'Running a brand awareness campaign',
            'Using UTM parameters',
          ],
          answer: 1,
          explanation: 'Both cases involved sharing consumers\' health information with advertising platforms despite promises not to. Receipts, awareness campaigns and UTM tags do not involve that.',
        },
        {
          question: 'A California visitor\'s browser sends a Global Privacy Control signal. What does California law expect of a business that "shares" data for cross-context advertising?',
          options: [
            'Ignore it unless the visitor also emails a request',
            'Show more ads to compensate',
            'Treat it as an opt-out of selling or sharing that visitor\'s personal information',
            'Ask the visitor to disable it',
          ],
          answer: 2,
          explanation: 'California regulations require businesses to honour Global Privacy Control as a valid request to opt out of sale and sharing.',
        },
      ],
    },
    {
      slug: 'dark-patterns-and-responsible-advertising',
      title: 'Dark patterns, special categories and responsible advertising',
      summary:
        'Persuasion becomes manipulation when design tricks people into choices they would not make. Learn to spot dark patterns, the rules on subscriptions and hidden fees, why targeting is restricted for some categories, and how to bring it all together in your capstone.',
      estimatedMinutes: 85,
      objectives: [
        'Identify common dark patterns in ads, pages and checkouts',
        'State the main US rules on subscriptions, negative options and hidden fees as of 2026',
        'Explain why special ad categories restrict targeting, and the wider fairness concerns of ad delivery',
        'Apply an ethics and compliance checklist to a full campaign',
      ],
      concepts: [
        'Dark patterns',
        'Fake urgency and fake scarcity',
        'Confirmshaming',
        'Drip pricing and hidden fees',
        'Negative option and ROSCA',
        'Special ad categories and discrimination',
        'Advertising to children and teens',
        'Pre-launch compliance checklist',
      ],
      explanation: `Persuasion is the job: showing real benefits vividly, answering doubts, making buying easy. **Dark patterns** are design choices that trick or pressure people into decisions they would not otherwise make. The FTC's 2022 staff report *Bringing Dark Patterns to Light* catalogues them, and regulators increasingly treat them as deceptive or unfair.

**Common dark patterns in advertising:**

| Pattern | Example |
|---|---|
| Fake urgency | A countdown that restarts for every visitor |
| Fake scarcity | "Only 2 left!" when stock is plentiful |
| Confirmshaming | "No thanks, I like wasting plastic" as the decline button |
| Drip pricing | Mandatory fees revealed only at checkout |
| Sneak into basket | Pre-ticked add-ons |
| Roach motel | Easy to subscribe, very hard to cancel |

**Subscriptions.** Subscription refills ("Subscribe and save") are a natural model for Fernway, and they are regulated. The **Restore Online Shoppers' Confidence Act (ROSCA)** requires clear disclosure of the material terms before billing, the customer's express informed consent, and a simple way to stop recurring charges. The FTC's 2024 "click-to-cancel" amendments to its negative option rule were vacated by a federal appeals court in July 2025, but ROSCA, the FTC Act and many state automatic-renewal laws still apply, so make cancelling as easy as signing up.

**Hidden fees.** The FTC's rule on unfair or deceptive fees, in force since May 2025, requires total-price display for live-event tickets and short-term lodging; for other products, mandatory fees hidden until checkout can still be deceptive under general law. Show the full price early.

**Special ad categories and fairness.** Targeting restrictions for housing, employment and financial products (Module 6) exist because ad targeting and delivery can exclude people by protected characteristics, which anti-discrimination law forbids. Meta's restrictions came from the settlement of civil rights litigation in 2019, and it later introduced systems intended to reduce demographic skew in delivery. The lesson generalises: even without any targeting choice, delivery algorithms can skew who sees an ad, so look at who you actually reach.

**Children and teens.** In the US, COPPA restricts collecting personal information from children under 13 online. As of 2026 Meta limits advertisers' targeting of teens to age and location. Do not aim ads at children for products they cannot judge, and think about what a young viewer might take from an ad.

**A pre-launch checklist for your capstone:** every claim substantiated or cut; endorsements disclosed and typical; reviews real, unfiltered and not bought; tracking consented, minimal and free of sensitive data; prices and fees shown upfront; any urgency or scarcity true; subscriptions easy to cancel; policy and special-category checks done.

Read the FTC dark patterns report's summary, then run the checklist on your campaign.`,
      resources: [
        ftc('reports/bringing-dark-patterns-light', 'Bringing Dark Patterns to Light', 'The FTC staff report cataloguing manipulative design, with examples.', true),
        ftc('business-guidance/resources/advertising-faqs-guide-small-business', 'Advertising FAQs: A Guide for Small Business', 'Free offers, prices and claims in plain language.'),
        openstax('16-4-ethical-issues-in-digital-marketing-and-social-media', 'Ethical issues in digital marketing and social media', 'The wider ethical questions of digital targeting.'),
      ],
      exercises: [
        {
          slug: 'spot-the-pattern',
          title: 'Spot the dark pattern',
          prompt: `Name the dark pattern in each element of a draft Fernway checkout and propose an honest alternative.`,
          kind: 'problem',
          difficulty: 1,
          parts: [
            { prompt: `"Only 3 kits left at this price!" shown to every visitor all month.`, answer: `Fake scarcity (and fake urgency). Remove it, or show real stock levels or a real end date.` },
            { prompt: `The decline button for the subscription upsell reads "No thanks, I prefer plastic waste".`, answer: `Confirmshaming. Use a neutral "No thanks".` },
            { prompt: `A USD 4.95 "packaging fee" added at the last step.`, answer: `Drip pricing: a mandatory fee hidden until checkout. Include it in the displayed price from the start.` },
            { prompt: `The refill subscription can be cancelled only by phone during office hours.`, answer: `A "roach motel" that conflicts with ROSCA's requirement of a simple cancellation method and with many state laws. Offer online cancellation as easy as signing up.` },
          ],
        },
        {
          slug: 'capstone-compliance-check',
          title: 'Run the checklist on your campaign',
          prompt: `Apply the lesson's pre-launch checklist to your capstone campaign.`,
          kind: 'writing',
          difficulty: 2,
          parts: [
            {
              prompt: `Go through each checklist item and record the evidence that it is met, or what you changed.`,
              answer: `A good answer gives evidence for each item (claims file, disclosure text, review process, consent tool, full price shown, cancellation flow), lists the changes made, and notes anything that needs professional legal advice.`,
            },
            {
              prompt: `Describe who your ads actually reached by age and gender in Ads Manager's breakdowns, and whether that skew is a problem for your product.`,
              answer: `A good answer reads the actual delivery breakdown, notes any strong skew, and considers whether it excludes people for whom the product is relevant; for special-category products, skew raises fairness and legal concerns, and for others it may suggest new creatives aimed at the under-reached group.`,
            },
          ],
        },
      ],
      selfAssessment: [
        {
          question: 'What is the difference between persuasion and a dark pattern?',
          answerOutline: 'Persuasion presents true benefits and makes the choice easy; dark patterns trick or pressure people (false urgency, hidden costs, shaming, obstruction) into choices they would not otherwise make.',
        },
        {
          question: 'What does ROSCA require for online subscriptions?',
          answerOutline: 'Clear disclosure of material terms before billing, express informed consent, and a simple way to stop recurring charges.',
        },
        {
          question: 'Why do special ad categories restrict targeting?',
          answerOutline: 'To prevent ads for housing, jobs and financial products from excluding people by protected characteristics, as anti-discrimination law requires.',
        },
      ],
      quiz: [
        {
          question: 'Which of these is legitimate persuasion rather than a dark pattern?',
          options: [
            'A countdown timer that resets for each visitor',
            'A pre-ticked box adding a USD 9 "eco donation" to the cart',
            'A decline button reading "No, I don\'t care about the planet"',
            'A genuine 30-day money-back guarantee stated clearly on the product page',
          ],
          answer: 3,
          explanation: 'A true guarantee clearly stated reduces risk honestly. The others are fake urgency, sneak-into-basket and confirmshaming.',
        },
        {
          question: 'The FTC\'s 2024 click-to-cancel amendments were vacated in July 2025. What does that mean for a subscription business, as of 2026?',
          options: [
            'Subscriptions are now unregulated',
            'ROSCA, the FTC Act and state automatic-renewal laws still require clear terms, consent and a simple way to cancel',
            'Cancellation can be made as hard as the business likes',
            'Only phone cancellation is allowed',
          ],
          answer: 1,
          explanation: 'The court vacated the 2024 amendments on procedural grounds. ROSCA, general deception law and many state laws continue to apply, so easy cancellation remains the safe and honest design.',
        },
        {
          question: 'An employer advertising jobs wants to show ads only to men aged 25 to 35. What happens on Meta, as of 2026?',
          options: [
            'It must declare the employment special ad category, which removes gender targeting and fixes the age range, because such targeting could be discriminatory',
            'It works if the employer pays a higher bid',
            'It is allowed if the ad says "all welcome"',
            'Meta allows it outside the US only',
          ],
          answer: 0,
          explanation: 'Employment ads fall into a special ad category with restricted targeting (no gender, fixed age range, location limits) to prevent discrimination, as required after civil rights litigation.',
        },
      ],
    },
  ],
};

export default defineSubject({
  id: 'marketing-and-advertising',
  title: 'Marketing and Advertising',
  category: 'misc',
  tagline:
    'Make advertisements for your own product and improve them with data: marketing foundations, research, the creative brief, copy, visuals and video, Meta ads in practice, measurement, testing and iteration, other channels, and the law.',
  description: `This course teaches you to advertise a product you own, and to make each round of ads better than the last. It starts with the marketing foundations that decide whether any ad can work: who the customer is, what they are choosing between, what your product is worth to them and what you can afford to pay to win a customer. Then it builds the craft in the order you will use it: research to find the message, a creative brief, copy, images and video made with a phone, and a launch on Meta (Facebook and Instagram), with Google Search, YouTube, TikTok, email and landing pages where they help.

The spine of the course is the loop that turns spend into learning. You will learn what each metric in the chain from impressions to profit means, why the platform's own attribution flatters it, how to run a test that can tell a real winner from noise, why checking a test every day produces false winners, how creative fatigues, and how to run a weekly routine of testing, killing and scaling ads. Interactive tools let you work the funnel arithmetic, plan and read A/B tests, simulate peeking and fatigue, and draft copy against real length limits.

The course follows the structure of university marketing and advertising courses, chiefly UIUC's ADV 150 Introduction to Advertising (account planning, creative, media, research and consumer behaviour in their social and regulatory context) and BADM 320 Principles of Marketing, with MIT's 15.810 Marketing Management, the OpenStax *Principles of Marketing* textbook and UIUC's Digital Marketing specialisation as free references. Platform practice comes from Meta's Business Help Center, Ads Guide and Blueprint, Google Ads Help and Skillshop, and TikTok's help pages. Strategy draws on the Ehrenberg-Bass Institute (*How Brands Grow*) and Binet and Field (*The Long and the Short of It*); testing on Kohavi, Tang and Xu (*Trustworthy Online Controlled Experiments*); law on the US Federal Trade Commission's guidance.

**Platforms change their tools, names, limits and rules often.** Every platform detail is stated as of 2026 with a link to the official page, so you can check it before you rely on it. Legal content describes US federal rules with notes on the EU and UK, and it is education, not legal advice. A fictional shop, Fernway, which sells a refillable cleaning spray, runs through the exercises with realistic numbers. Each exercise then asks you to apply the step to your own product, and the capstone is a full campaign for it. Spending real money on ads is optional and always your choice. No programming is needed.`,
  difficulty: 'beginner',
  estimatedHours: 95,
  prerequisites: [],
  recommendedBackground: [
    'Comfort with percentages and simple ratios',
    'Basic spreadsheet use: formulas, copying a formula down a column, a simple chart',
    'A product or service you want to advertise, real or planned (the startup course, Building and Funding a Startup, pairs well with this one but is not required)',
  ],
  tags: ['marketing', 'advertising', 'meta ads', 'facebook ads', 'instagram ads', 'google ads', 'copywriting', 'creative testing', 'a/b testing', 'analytics', 'business'],
  core: false,
  modules: [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10],
  capstone: {
    slug: 'full-campaign-for-your-product',
    title: 'A full campaign for your own product',
    description: `Plan, make, test and improve a complete advertising campaign for your own product, documented so that someone else could audit every decision. You will start from your fact sheet and research, write a creative brief, produce at least three distinct ad concepts, plan how you will test them, and set up the campaign in Meta Ads Manager. Launching with a small budget is optional and entirely your choice: if you do not want to spend money, run the plan against a realistic simulated results sheet (built from the funnel tool with your own assumptions) and document what you would do. Either way, finish one full iteration round: read the results honestly, decide what to kill, keep and change, and produce the next round of ads.`,
    deliverables: [
      'A one-page creative brief with objective, audience insight, single-minded proposition, proof, mandatories and KPI targets derived from your unit economics',
      'At least three distinct ad concepts (different angles, not just different colours), each with primary text, headline and a finished image or a 15 to 30 second phone-shot video with captions',
      'A test plan: hypothesis per concept, budget, the primary metric, the minimum sample or spend before deciding, and the stopping rule',
      'Campaign setup notes or screenshots from Meta Ads Manager: objective, conversion event, audience, placements, budget and tracking (Pixel or Conversions API, UTM parameters)',
      'A results sheet with the full metric chain per ad (impressions, reach, frequency, CPM, CTR, CPC, conversion rate, CPA, ROAS) and contribution after ad spend, from real or clearly labelled simulated data',
      'One documented iteration round: what you concluded, what you killed or scaled, the new ads you made, and what you would test next',
      'A compliance check: every claim substantiated, endorsements disclosed, policy risks reviewed',
    ],
    estimatedHours: 15,
    stretchGoals: [
      'Run the same concept on a second platform (Google Search or TikTok) and compare cost per purchase honestly',
      'Design a holdout or geo test that would measure whether the ads cause sales rather than just collect credit for them',
      'Build a creative library with tags (angle, hook, format, length) and analyse which tags win across rounds',
    ],
  },
  masteryChecklist: [
    'I can compute break-even CPA and ROAS for a product and explain why ROAS above 1 can lose money',
    'I can find the message for an ad from customer interviews, reviews and competitors\' ads',
    'I can write a creative brief that a designer or creator could work from',
    'I can write ad copy and make an ad image or short video that earn attention in a feed without sound',
    'I can set up a Meta campaign with a sensible objective, conversion event, audience, placements and budget, and say why',
    'I can trace a poor result to the stage of the metric chain that caused it',
    'I can explain why platform-reported conversions are not the same as conversions caused by ads',
    'I can plan an A/B test with a sample size, read its result correctly and avoid stopping early',
    'I can run a weekly loop of testing, killing, refreshing and scaling ads',
    'I can check an ad against US rules on claims, endorsements, reviews and privacy',
  ],
});
