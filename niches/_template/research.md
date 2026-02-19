---
type: niche-research
id: niche-XXX-research
niche-name: [niche-identifier]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---

# Research & Intelligence: [Niche Name]

## Market Research

### Market Size & Opportunity

**Total Addressable Market (TAM)**:
- [X companies] match core criteria
- Estimated value: [$Y]

**Serviceable Addressable Market (SAM)**:
- [X companies] we can realistically reach
- Estimated value: [$Y]

**Serviceable Obtainable Market (SOM)**:
- [X companies] initial target
- Estimated value: [$Y]

**Sources**: [Where this data comes from]

### Market Trends

**Macro Trends**:
1. [Trend 1 affecting this niche]
   - Impact: [How this affects buying behavior]
   - Opportunity: [How we can leverage this]

2. [Trend 2]
   - Impact: [Impact]
   - Opportunity: [Opportunity]

3. [Trend 3]
   - Impact: [Impact]
   - Opportunity: [Opportunity]

**Industry-Specific Trends**:
- [Trend specific to this industry]
- [Trend]
- [Trend]

### Competitive Landscape

**Main Players**:
1. **[Competitor 1]**
   - Market position: [Leader/Challenger/Niche]
   - Strengths: [What they do well]
   - Weaknesses: [Gaps we can exploit]
   - Our differentiation: [How we're different]

2. **[Competitor 2]**
   - Market position: [Position]
   - Strengths: [Strengths]
   - Weaknesses: [Weaknesses]
   - Our differentiation: [Differentiation]

**Competitive Gaps**:
- [Gap 1 we can fill]
- [Gap 2]
- [Gap 3]

## CLAY Research Strategy

### Claygent Prompts

#### Prompt 1: Personalized Hook Generator
```
Visit {{linkedin_url}} and:
1. Find their most recent post or activity from the last 30 days
2. Identify one specific achievement or topic they're focused on
3. Write a 1-sentence personalized opening line that:
   - References this specific detail
   - Relates it to [our solution area]
   - Sounds natural and conversational

Keep it under 20 words.
```

**Expected Output**: Personalized first line for email

---

#### Prompt 2: Pain Point Identifier
```
Based on {{job_title}} at a {{company_size}}-person {{industry}} company:
1. What are the top 2 challenges this person likely faces regarding [problem area]?
2. Which of these is most urgent based on current market conditions?
3. Rate confidence (High/Medium/Low)

Return: Pain point + confidence level
```

**Expected Output**: Specific pain point to address

---

#### Prompt 3: Company Context Research
```
Visit {{company_website}} and recent news:
1. Is the company currently hiring? (Yes/No + evidence)
2. Any recent funding/expansion/product launches? (Details)
3. What tech stack do they use? (List 3-5 tools)
4. Any signals they need [our solution]? (Yes/No + reason)

Be concise.
```

**Expected Output**: Buying signals and context

---

#### Prompt 4: LinkedIn Content Analysis
```
Analyze {{first_name}}'s recent LinkedIn posts:
1. What topics do they post about?
2. What challenges/frustrations have they mentioned?
3. Any mention of [relevant keywords]?
4. Best angle to approach them: [Direct/Educational/Collaborative]

Limit to last 5 posts.
```

**Expected Output**: Engagement strategy

---

### Data Enrichment Workflow

```
STEP 1: Source Contacts
↓
LinkedIn Sales Nav / Apollo → CLAY Table
Filters: [ICP criteria]
Expected: [X contacts]

STEP 2: Find Email
↓
Waterfall:
1. Hunter.io
2. Snov.io
3. RocketReach
Success rate: ~70%

STEP 3: Verify Email
↓
ZeroBounce / NeverBounce
Remove: Invalid, catch-all, disposable
Success rate: ~85% deliverable

STEP 4: Enrich Company Data
↓
Clearbit / PeopleDataLabs
Get: Funding, tech stack, employee count, revenue

STEP 5: AI Research
↓
Claygent Prompts 1-4 (parallel)
Timeout: 45s per prompt
Fallback: Generic message if fails

STEP 6: Scoring & Filtering
↓
Score leads based on:
- ICP fit (40 pts)
- Email quality (30 pts)
- Buying signals (30 pts)
Keep only: Score > 60

STEP 7: Export to Campaign Tool
↓
Map fields → Smartlead/Instantly
Add to sequence
```

### Expected Data Points

**Basic Info** (100% coverage):
- ✅ First name, Last name
- ✅ Job title
- ✅ Company name

**Contact Info** (70% coverage):
- ⚠️ Email (verified)
- ⚠️ LinkedIn URL
- ⚠️ Phone (optional)

**Enrichment Data** (60% coverage):
- ⚠️ Company size
- ⚠️ Company revenue
- ⚠️ Funding stage
- ⚠️ Tech stack

**AI Research** (50% coverage):
- ⚠️ Personalized line
- ⚠️ Pain point
- ⚠️ Buying signal
- ⚠️ Engagement angle

## Messaging Intelligence

### What Resonates (A/B Test Learnings)

**Subject Lines**:
- ✅ Winner: "[Subject that worked]" - [Open rate X%]
- ❌ Loser: "[Subject that didn't work]" - [Open rate Y%]
- **Learning**: [Why we think this worked/didn't]

**Hooks**:
- ✅ Winner: "[Hook that worked]" - [Reply rate X%]
- ❌ Loser: "[Hook that didn't]" - [Reply rate Y%]
- **Learning**: [Insight]

**CTAs**:
- ✅ Winner: "[CTA that worked]" - [Click rate X%]
- ❌ Loser: "[CTA that didn't]" - [Click rate Y%]
- **Learning**: [Insight]

### Common Responses

**Positive Responses**:
> "[Example positive reply]"

- **What triggered this**: [What we did right]
- **How to replicate**: [Tactics to repeat]

**Objections**:
> "[Example objection]"

- **Root cause**: [Why they said this]
- **Best response**: [How to handle]

**Not Interested**:
> "[Example rejection]"

- **Reason**: [Why they're not interested]
- **Lesson**: [How to avoid this objection]

## Prospect Intelligence

### LinkedIn Activity Patterns

**Posting Frequency**:
- [X%] post weekly or more
- [Y%] post monthly
- [Z%] rarely post

**Content Themes**:
- [Theme 1]: [% of prospects discussing this]
- [Theme 2]: [%]
- [Theme 3]: [%]

**Best Engagement Windows**:
- Days: [Best days to reach out]
- Times: [Best times to send]
- Seasonality: [Avoid/target specific periods]

### Job Change Intelligence

**Recent Job Changes** (<90 days):
- [X%] of targets changed jobs recently
- Average tenure: [Months at current role]
- **Opportunity**: [How to leverage new job energy]

**Hiring Signals**:
- [Y%] of companies actively hiring for [relevant role]
- **Implication**: [What this means for our pitch]

### Technology Adoption

**Current Tech Stack**:
- [% using Tool A]
- [% using Tool B]
- [% using DIY solution]

**Integration Opportunities**:
- [Tool] + [Our Product] = [Value created]

## Voice of Customer (VoC)

### Direct Feedback from Similar Customers

**What They Love**:
> "[Quote from customer in this niche]"

**What They Wish Was Different**:
> "[Quote]"

**Advice for Selling to This Niche**:
> "[Quote from sales team / customer]"

### Patterns in Successful Deals

**Common Characteristics**:
- [Pattern 1]
- [Pattern 2]
- [Pattern 3]

**Average Sales Cycle**: [X days]

**Average Deal Size**: [$Y]

**Win Rate**: [Z%]

## Content & Thought Leadership

### Influential Voices in This Niche

1. **[Name] - [Title] at [Company]**
   - LinkedIn: [URL]
   - Focus: [What they talk about]
   - Followers: [X]
   - **Why relevant**: [How we can engage/learn]

2. **[Name]**
   - [Similar details]

### Key Publications & Resources

**Blogs/Newsletters**:
- [Publication 1]: [URL] - [Why relevant]
- [Publication 2]: [URL] - [Why relevant]

**Podcasts**:
- [Podcast 1]: [Why relevant]
- [Podcast 2]: [Why relevant]

**Communities**:
- [Slack/Discord]: [Community name] - [Member count]
- [LinkedIn Group]: [Group name]

### Content Opportunities

**Topics to Create Content About**:
- [ ] [Topic 1 that resonates with this niche]
- [ ] [Topic 2]
- [ ] [Topic 3]

**Guest Post Opportunities**:
- [ ] [Publication to pitch]
- [ ] [Publication to pitch]

## Real-World Examples

### Successful Outreach Example

**To**: [Name, Title] at [Company]
**Result**: [Positive reply / Meeting booked]

**Email Sent**:
```
[Full email text]
```

**Why It Worked**:
- [Reason 1]
- [Reason 2]

---

### Unsuccessful Outreach Example

**To**: [Name, Title] at [Company]
**Result**: [No response / Rejection]

**Email Sent**:
```
[Full email text]
```

**Why It Failed**:
- [Reason 1]
- [Reason 2]

**Improvement**:
[What we'd do differently]

## Ongoing Research Tasks

- [ ] Monitor [relevant subreddit/forum] for pain point discussions
- [ ] Track [competitor] mentions to find unhappy users
- [ ] Set up Google Alert for [industry news]
- [ ] Monthly review of top LinkedIn posts in niche
- [ ] Quarterly survey of closed deals for patterns

---

## Update Log
- **YYYY-MM-DD**: Initial research compiled
