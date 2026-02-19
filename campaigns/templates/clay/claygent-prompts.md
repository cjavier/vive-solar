# Claygent Prompt Library

Colección de prompts probados para personalización y research en CLAY.

---

## 1. Personalized Opening Line Generator

**Purpose**: Create personalized first line for cold emails

**Prompt**:
```
Visit {{linkedin_url}} and find ONE recent thing from the last 30 days:
- A post they published
- A comment they made
- An achievement or milestone
- A topic they're discussing

Write ONE sentence that:
- References this specific detail naturally
- Relates it to [YOUR PROBLEM AREA]
- Sounds conversational (not salesy)

Keep it under 20 words. If you can't find recent activity, return "NONE".
```

**Settings**:
- Model: GPT-4
- Timeout: 45s
- Expected success: ~50-60%

**Output example**:
```
"Congrats on the Series A announcement last week"
"Saw your post about scaling challenges — definitely resonates"
"Noticed you're hiring 5 SDRs — exciting growth!"
```

---

## 2. Pain Point Identifier

**Purpose**: Identify specific pain point based on role and company

**Prompt**:
```
Based on {{job_title}} at a {{company_size}}-person {{industry}} company:

What is their likely #1 challenge with [PROBLEM AREA]?

Return format:
Pain: [one specific sentence, not generic]
Urgency: [High/Medium/Low]
Confidence: [High/Medium/Low]

Be specific to their exact role and company stage.
```

**Settings**:
- Model: GPT-4
- Timeout: 30s
- Expected success: ~80%

**Output example**:
```
Pain: Difficulty maintaining outbound productivity while scaling from 5 to 20 reps
Urgency: High
Confidence: High
```

---

## 3. Company Buying Signals Detector

**Purpose**: Find signals indicating readiness to buy

**Prompt**:
```
Search recent news and information about {{company_name}}:

Look for buying signals:
1. Recent funding round or acquisition
2. Rapid hiring (especially in {{relevant_department}})
3. New product launch or market expansion
4. Executive hires (C-level, VP)
5. Technology changes or migrations

Return:
Signal: [specific signal found]
Evidence: [brief proof/source]
Relevance: [why this matters for {{our_solution}}]

If no signals found, return "NONE".
```

**Settings**:
- Model: GPT-4
- Timeout: 60s
- Expected success: ~40%

**Output example**:
```
Signal: Raised $15M Series A
Evidence: TechCrunch article from 2 weeks ago
Relevance: Funded companies typically invest in scaling sales infrastructure
```

---

## 4. LinkedIn Content Analyzer

**Purpose**: Understand what topics the prospect cares about

**Prompt**:
```
Analyze {{first_name}}'s recent LinkedIn posts (last 5 posts):

1. What topics do they post about most?
2. Have they mentioned any challenges or frustrations?
3. Any keywords related to [PROBLEM AREA]?
4. Best approach angle: [Direct/Educational/Collaborative]

Be concise. Focus on insights useful for outreach.
```

**Settings**:
- Model: GPT-4
- Timeout: 60s
- Expected success: ~45%

**Output example**:
```
Topics: Sales productivity, team management, hiring challenges
Challenges: Mentioned difficulty onboarding new reps quickly
Keywords: "scaling", "efficiency", "training"
Approach: Educational (shares articles, values learning)
```

---

## 5. Competitive Intelligence Gatherer

**Purpose**: Identify if they use competitor or alternative solutions

**Prompt**:
```
Research {{company_name}} and {{job_title}}'s LinkedIn profile:

1. Are they likely using [COMPETITOR PRODUCT]? (Yes/No/Unknown)
2. What tools do they mention for [PROBLEM AREA]?
3. Any signals of dissatisfaction with current solution?

Evidence required. Don't guess. Say "Unknown" if uncertain.
```

**Settings**:
- Model: GPT-4
- Timeout: 45s
- Expected success: ~35%

**Output example**:
```
1. Yes - Company listed on Competitor's customer page
2. Also using Salesforce, Outreach.io
3. Unknown - no public complaints found
```

---

## 6. Recent Job Change Detector

**Purpose**: Identify new-in-role prospects (higher response rate)

**Prompt**:
```
Check {{linkedin_url}}:

When did {{first_name}} start their current role at {{company_name}}?

Return:
Start Date: [Month Year]
Tenure: [X months]
Previous Role: [Title at Previous Company]
New-in-role: [Yes if <6 months, No if >6 months]

If unclear, return "Unknown".
```

**Settings**:
- Model: GPT-4
- Timeout: 30s
- Expected success: ~70%

**Output example**:
```
Start Date: January 2026
Tenure: 1 month
Previous Role: Director of Sales at Acme Corp
New-in-role: Yes
```

---

## 7. Company Culture & Values Analyzer

**Purpose**: Understand company values for better alignment messaging

**Prompt**:
```
Visit {{company_website}} and {{linkedin_company_url}}:

Identify:
1. Company's stated mission/values
2. Culture keywords (data-driven, innovative, customer-first, etc.)
3. How they describe their customers
4. Language style (formal/casual, technical/simple)

Return concise summary.
```

**Settings**:
- Model: GPT-4
- Timeout: 60s
- Expected success: ~60%

**Output example**:
```
Mission: "Empower small businesses with enterprise-grade tools"
Culture: Customer-obsessed, data-driven, fast-moving
Customers: "ambitious SMBs looking to scale"
Style: Casual, benefit-focused, uses "we" language
```

---

## 8. LinkedIn Post Engagement Finder

**Purpose**: Find posts to genuinely engage with before outreach

**Prompt**:
```
Find {{first_name}}'s most recent post on LinkedIn (within 7 days):

Return:
Post Date: [Date]
Topic: [What it's about]
Engagement: [Likes/comments count]
Our Comment Idea: [Thoughtful comment we could leave]

If no recent posts, return "NONE".
```

**Settings**:
- Model: GPT-4
- Timeout: 45s
- Expected success: ~30%

**Output example**:
```
Post Date: Jan 10, 2026
Topic: Challenges of hybrid sales teams
Engagement: 47 likes, 12 comments
Our Comment Idea: "Great point about async communication tools — we've seen similar patterns"
```

---

## 9. Tech Stack Identifier

**Purpose**: Identify what tools they currently use

**Prompt**:
```
Research {{company_name}}:

What technologies do they use for [CATEGORY]?

Sources to check:
- Company website
- Job postings
- LinkedIn posts
- BuiltWith/SimilarTech data

Return list of tools found with confidence level.
```

**Settings**:
- Model: GPT-4
- Timeout: 60s
- Expected success: ~40%

**Output example**:
```
Sales Tools:
- Salesforce (High confidence - mentioned in job posts)
- Outreach.io (Medium confidence - employee LinkedIn profiles)
- ZoomInfo (Low confidence - inferred from similar companies)
```

---

## 10. Icebreaker Generator (Personal Touch)

**Purpose**: Find non-work topics for relationship building

**Prompt**:
```
Check {{linkedin_url}} for personal interests:

Look for:
- Hobbies mentioned
- Volunteer work
- Shared alma mater
- Mutual connections
- Geographic connection

Return ONE natural icebreaker line (not forced).
If nothing found, return "NONE".
```

**Settings**:
- Model: GPT-4
- Timeout: 30s
- Expected success: ~25%

**Output example**:
```
"Fellow University of Michigan alum — Go Blue!"
"Saw you volunteer with TechStars — I mentor there too"
```

---

## Best Practices for Claygent

### Do's ✅
- Be very specific in instructions
- Provide clear output format
- Set realistic timeouts (45-60s for complex)
- Include fallback logic ("if not found, return NONE")
- Test with 10-20 rows first
- Use GPT-4 for quality (GPT-3.5 for simple tasks)

### Don'ts ❌
- Don't ask for multiple complex tasks in one prompt
- Don't use vague instructions
- Don't set <30s timeout for research tasks
- Don't assume data exists (always handle "not found")
- Don't run expensive prompts on entire list without testing

---

## Cost Optimization

**Prompt complexity** = Credits used

**Low cost** (1-2 credits):
- Simple data extraction
- Format conversion
- Basic classification

**Medium cost** (3-5 credits):
- Single webpage research
- LinkedIn profile scan
- Simple analysis

**High cost** (5-15 credits):
- Multi-source research
- Complex analysis
- Long-form content generation

**Strategy**: Use tiered personalization
- Level 1: No AI (basic variables only)
- Level 2: Simple AI (1-2 cheap prompts)
- Level 3: Advanced AI (multiple complex prompts)

Apply Level 3 only to highest ICP fit scores (>80).

---

## Troubleshooting

**Low success rate (<30%)**:
- Simplify prompt
- Break into multiple simpler prompts
- Increase timeout
- Check if data source exists

**Irrelevant results**:
- Add more context to prompt
- Provide examples of good output
- Add constraints/rules
- Use "If uncertain, say Unknown"

**Timeouts**:
- Increase timeout limit
- Simplify research scope
- Use faster model for simple tasks
- Run during off-peak hours
