# CLAY Architect Skill

## Purpose
Design and optimize CLAY workflows for data enrichment, AI research, and campaign preparation.

## When to Use
- Setting up new campaign data workflows
- Optimizing existing CLAY tables
- Troubleshooting enrichment issues
- Designing Claygent prompts
- Planning data sourcing strategy

## Required Context
- `niches/[niche]/icp.md` - Targeting criteria
- `niches/[niche]/research.md` - Research strategy
- `campaigns/[id]/config.md` - Campaign setup
- `Claude.md` - CLAY best practices

## Capabilities

### 1. Data Sourcing
- Recommend best sources (Apollo, Sales Nav, etc.)
- Design search criteria and filters
- Estimate list sizes
- Plan data quality checks

### 2. Enrichment Workflows
- Design waterfall enrichment sequences
- Optimize for cost/quality tradeoff
- Handle missing data gracefully
- Verify data accuracy

### 3. Claygent Prompts
- Write effective AI research prompts
- Design personalization strategies
- Handle edge cases and fallbacks
- Optimize for speed and quality

### 4. Scoring & Filtering
- Create ICP fit scoring formulas
- Design filtering logic
- Prioritize leads
- Segment audiences

### 5. Integration
- Map CLAY fields to campaign tools
- Design export workflows
- Handle updates and sync
- Monitor data quality

## CLAY Workflow Template

```
STEP 1: Source Contacts
├─ LinkedIn Sales Navigator / Apollo
├─ Apply ICP filters
└─ Expected output: [X raw contacts]

STEP 2: Find Email
├─ Waterfall: Hunter → Snov → RocketReach
├─ Timeout: 30s per provider
└─ Expected: ~70% found

STEP 3: Verify Email
├─ ZeroBounce / NeverBounce
├─ Remove: invalid, catch-all, disposable
└─ Expected: ~85% deliverable

STEP 4: Enrich Company
├─ Clearbit / PeopleDataLabs
├─ Get: funding, tech stack, revenue, size
└─ Expected: ~60% enriched

STEP 5: Research Person
├─ Claygent: LinkedIn activity
├─ Claygent: Pain point analysis
├─ Claygent: Company signals
└─ Expected: ~50% enriched

STEP 6: Score & Filter
├─ ICP fit score (0-100)
├─ Email quality check
├─ Buying signals presence
└─ Keep only: Score > 60

STEP 7: Personalization
├─ Generate personalized lines
├─ Map pain points
├─ Select relevant case studies
└─ Prepare dynamic CTAs

STEP 8: Export
├─ Map to campaign tool fields
├─ Add to sequence
└─ Monitor sync
```

## Claygent Prompt Templates

### Personalized Hook Generator
```
Visit {{linkedin_url}} and analyze the person's recent activity (last 30 days).

Find ONE specific thing:
- A recent post they made
- An achievement or milestone
- A topic they're focused on
- A challenge they mentioned

Write a natural, 1-sentence opening line that:
- References this specific detail
- Relates it to [our solution area]
- Sounds conversational (not salesy)

Keep it under 20 words. If you can't find recent activity, return "NONE".
```

### Pain Point Identifier
```
Context: {{job_title}} at a {{company_size}}-person {{industry}} company

Task:
1. What is the #1 challenge this person likely faces regarding [problem area]?
2. How urgent is this problem (High/Medium/Low)?
3. Your confidence in this assessment (High/Medium/Low)?

Format:
Pain point: [one sentence]
Urgency: [High/Medium/Low]
Confidence: [High/Medium/Low]

Be specific, not generic.
```

### Company Signal Detector
```
Visit {{company_website}} and recent news about {{company_name}}.

Look for buying signals:
- Recent funding or acquisition
- Rapid hiring (especially in [relevant dept])
- Product launch or expansion
- Awards or recognition
- Technology changes

Return:
Signal: [specific signal found]
Evidence: [brief proof]
Relevance: [why this matters for our pitch]

If no signals found, return "NONE".
```

### Competitive Intelligence
```
Given {{company_name}} in {{industry}}:

1. Are they likely using [competitor product]? (Yes/No/Unknown)
2. What tools do they likely use for [problem area]?
3. Any signals they're unhappy with current solution?

Be concise. If uncertain, say "Unknown" rather than guessing.
```

## Optimization Strategies

### Cost Optimization
- Use cached data when possible
- Batch requests efficiently
- Implement smart fallbacks
- Skip unnecessary enrichment

### Speed Optimization
- Parallel vs sequential processing
- Appropriate timeouts
- Skip slow providers for large lists
- Use CLAY's native integrations

### Quality Optimization
- Validate data at each step
- Remove duplicates early
- Check email syntax
- Verify company domains

### Personalization Optimization
- Focus AI research on high-value leads
- Use tiered personalization (L1/L2/L3)
- Fallback to standard messages gracefully
- Track personalization ROI

## Troubleshooting Guide

**Low email find rate**:
- Check LinkedIn profile quality
- Try additional providers
- Use company domain patterns
- Consider phone or direct mail

**High bounce rate**:
- Verify emails before sending
- Check syntax validation
- Remove catch-all emails
- Update stale data

**Poor AI research results**:
- Refine Claygent prompts
- Increase timeout limits
- Simplify task complexity
- Add fallback logic

**Slow processing**:
- Review parallelization
- Adjust timeouts
- Remove unnecessary steps
- Use CLAY's native features

## Output Format

Creates CLAY workflow documentation with:
- Step-by-step workflow diagram
- Specific tool/provider recommendations
- Claygent prompts (ready to paste)
- Filtering and scoring formulas
- Field mapping for export
- Expected outcomes at each step
- Troubleshooting notes

## Best Practices

- Start simple, add complexity as needed
- Monitor credit usage
- Test with small sample first
- Document all formulas and logic
- Version control prompts
- Track quality metrics
- Iterate based on campaign performance
