---
type: campaign-example
methodology: hyper-personalized
created: 2026-01-13
status: example-template
---

# Campaign Example: Hyper-Personalized Methodology

**DevOps Platform → Enterprise Tech Companies**

Este es un ejemplo completo de campaña usando la metodología **Hyper-Personalized**.

---

## Campaign Context

**Client**: Cloud Cost Optimization Platform (Enterprise SaaS)
**Niche**: Series B+ Tech Companies with Multi-Cloud Infrastructure
**Target ICP**: VP Engineering, Director of Platform/DevOps at tech companies
**Offer Tier**: Tier 3 (Decent) - Cloud cost optimization is competitive
**Deal Size**: $120K/year ACV (enterprise contracts)
**Goal**: 15 qualified meetings from 150 high-value accounts

---

## Methodology Selection Reasoning

**Why Hyper-Personalized?**

✅ **High ACV**: $120K/year justifies $0.80/contact research investment
✅ **Complex/Technical Offer**: Infrastructure optimization needs deep context
✅ **Tier 3 Offer**: Competitive space, need differentiation through relevance
✅ **Enterprise Targets**: Decision-makers value personalized outreach
✅ **Good Budget**: Can invest 10-15 CLAY credits per contact
✅ **Niche Segment**: Specific tech stack requirements

**Methodology-Advisor Score**: Hyper-Personalized 85/100

**Alternatives Considered**:
- Pattern Disrupt (25/100): No strong lead magnet, offer too complex
- Professional Partnership (50/100): Logos not strong enough, need deeper personalization

---

## Campaign Assets

### Case Studies (Persona-Matched)

**VP Engineering Use Cases**:
1. **Vercel**: 35% cost reduction, maintained 99.99% uptime across AWS/GCP/Azure
2. **Railway**: $28K/month savings, automated rightsizing, zero downtime
3. **Supabase**: 40% infrastructure spend reduction, improved performance 25%

**Platform/DevOps Director Use Cases**:
1. **Linear**: Eliminated over-provisioning, $15K/month savings
2. **Cal.com**: Multi-region optimization, 30% cost reduction
3. **Resend**: Kubernetes cost optimization, 45% savings

### Technical Depth Assets
- Multi-cloud architecture whitepapers
- Kubernetes cost analysis framework
- ROI calculator (personalized per prospect)
- Technical implementation playbooks

---

## Target Account Selection (Quality > Quantity)

### ICP Criteria (Very Specific)

**Firmographics**:
- Funding: Series B+ (raised >$20M total)
- Tech Stack: Kubernetes + Multi-cloud (AWS + GCP or Azure)
- Employee Count: 100-500
- Engineering Team: >20 engineers
- Growth Stage: Scaling infrastructure rapidly

**Behavioral Signals**:
- Recent infrastructure job postings
- Cloud spend >$50K/month (estimated)
- Multi-region deployment
- DevOps/Platform team exists

**Strategic**: Only 150 accounts = TOP tier prospects only

---

## CLAY Setup (Hyper-Personalized = Deep Research)

### Data Sources

1. **LinkedIn Sales Navigator** (Premium Required):
   - Saved search: VP Engineering, Director Platform Engineering, Head of DevOps
   - Company filters: Tech/SaaS, Series B+, 100-500 employees
   - Manual account selection (qualify by tech stack)

2. **Enrichment Stack**:
   - Clearbit/ZoomInfo: Company data, tech stack
   - Apollo: Contact data, email validation
   - BuiltWith: Tech stack confirmation
   - Crunchbase: Funding data

3. **Deep AI Research** (Claygent - Multiple Prompts):
   - Persona pain point discovery (3-5 credits)
   - Company infrastructure context (5-7 credits)
   - Recent technical triggers (2-3 credits)
   - Social proof matching (2-3 credits)

---

### Claygent Prompt 1: Persona Pain Point Discovery

```
Role: DevOps & Infrastructure Research Analyst

Task: Research {{first_name}} {{last_name}}, {{job_title}} at {{company_name}}.

Deep Analysis Required:

1. PERSONA PAIN POINTS
   - What are the top 3 infrastructure challenges for someone in
     this role at a {{company_stage}} {{company_type}} company?
   - Check their LinkedIn posts, articles, conference talks for
     mentions of challenges
   - Look for GitHub issues, blog posts, or technical discussions
     they've engaged with

2. TECHNICAL CONTEXT
   - What cloud providers does {{company_name}} use? (evidence-based)
   - Kubernetes deployment model (self-managed, EKS, GKE, AKS)?
   - Multi-region? Multi-cloud?
   - Recent infrastructure migrations or scaling initiatives?

3. LANGUAGE & TONE
   - How technical do they communicate? (very technical, business-focused, mix)
   - Do they use specific terminology? (e.g., "observability", "FinOps", etc.)
   - What metrics do they care about? (uptime, cost, performance, etc.)

Output Format:
Primary Pain Point: [specific, actionable, persona-relevant pain point]
Technical Context: [their infrastructure reality]
Language Match: [exact phrases they use]
Evidence: [where you found this information]

Be extremely specific. Generic = useless.
```

**Cost**: ~5 credits (~$0.25)

---

### Claygent Prompt 2: Company Infrastructure Deep-Dive

```
Role: Cloud Infrastructure Intelligence Analyst

Task: Research {{company_name}}'s infrastructure and recent activity.

Find Evidence For:

1. CURRENT INFRASTRUCTURE
   - Cloud providers in use (check job postings, tech stack data, eng blog)
   - Kubernetes usage (job descriptions, tech talks, blog posts)
   - Regions deployed (performance testing, status pages)
   - Estimated scale (requests/sec, data volume, user count)

2. GROWTH/SCALING TRIGGERS
   - Recent funding (last 12 months)
   - Team expansion (infra/platform hires in last 90 days)
   - Product launches requiring infrastructure changes
   - Technical blog posts about scaling challenges

3. COST INDICATORS
   - Job postings mentioning "cost optimization", "FinOps", "efficiency"
   - Engineering blog posts discussing infrastructure costs
   - Any public statements about profitability/efficiency initiatives

4. COMPETITIVE INTELLIGENCE
   - Similar companies' infrastructure approaches
   - Industry benchmarks for their scale

Output Format:
Infrastructure: [provider, orchestration, scale evidence]
Recent Trigger: [specific event with date and source]
Cost Signals: [evidence they care about optimization]
Comparable: [similar company for benchmarking]

Cite sources. No guessing.
```

**Cost**: ~7 credits (~$0.35)

---

### Claygent Prompt 3: Social Proof Matching

```
Role: Case Study Matcher

Task: Match the best-fit case study to {{company_name}}.

Prospect Context:
- Company: {{company_name}}
- Stage: {{funding_stage}}
- Tech Stack: {{tech_stack}}
- Pain Point: {{personalized_pain_point}}
- Scale: {{estimated_scale}}

Our Case Studies:
1. Vercel - Reduced AWS+GCP costs 35%, maintained 99.99% uptime, edge deployment
2. Railway - $28K/month savings, Kubernetes rightsizing, zero downtime migration
3. Supabase - 40% cost reduction, Postgres + edge functions, multi-region
4. Linear - Eliminated over-provisioning, $15K/month, GCP optimization
5. Cal.com - Multi-region optimization, 30% reduction, AWS focus
6. Resend - Kubernetes cost optimization, 45% savings, email infrastructure

Analysis Required:
- Which case study is most similar to prospect's situation?
- What specific aspect would resonate most?
- Which metric should we highlight?
- Any potential concerns/differences to address?

Output:
Best Match: [case study name]
Similarity Reason: [why this one fits]
Key Metric: [which number to emphasize]
Relevance Context: [how to position it]
Alternative: [backup option]
```

**Cost**: ~3 credits (~$0.15)

---

### CLAY Workflow Visualization

```
LinkedIn → Apollo → Clearbit → BuiltWith
   ↓          ↓         ↓          ↓
[Contact] [Email] [Company] [Tech Stack]
                    ↓
            Claygent Research (3 prompts)
                    ↓
    ┌───────────────┼───────────────┐
    ↓               ↓               ↓
[Pain Point]  [Infrastructure] [Case Study]
    ↓               ↓               ↓
        Email Personalization Variables
```

---

### CLAY Cost Breakdown

- Contact enrichment: $0.10/contact
- Company enrichment: $0.05/contact
- Claygent Prompt 1: $0.25/contact (5 credits)
- Claygent Prompt 2: $0.35/contact (7 credits)
- Claygent Prompt 3: $0.15/contact (3 credits)

**Total: ~$0.90/contact = $135 for 150 contacts**

---

## Email Sequence

### Email 1: Personalized Pain Point Question

**Subject**: {{specific_pain_point_keyword}}

**Example Subject**: "Kubernetes cost optimization"

**Body Template**:
```
{{first_name}} – {{personalized_pain_point_question}}?

{{relevant_solution_aligned_to_their_context}}

{{most_relevant_case_study_with_specific_metric}}

{{implementation_cta_specific_to_their_situation}}
```

---

### Example 1A: VP Eng at Series B Multi-Cloud Company

**To**: Michael Chen, VP Engineering at Replicate
**Pain Point** (from AI research): Multi-cloud Kubernetes cost optimization
**Trigger**: Recent $40M Series B, hiring 10 platform engineers
**Tech Stack**: AWS + GCP, Kubernetes (EKS + GKE), multi-region
**Best Case Study**: Vercel (similar multi-cloud setup)

**Subject**: Multi-cloud K8s costs

**Body**:
```
Michael – finding it difficult to optimize Kubernetes costs
across AWS and GCP while scaling to support AI model inference
at your current growth pace?

Our platform helped Vercel reduce infrastructure spend by 35%
while maintaining 99.99% uptime across AWS, GCP, and Azure as
they scaled to millions of requests/day.

We've deployed similar solutions for Railway and Supabase to
automate resource allocation and eliminate over-provisioning
in multi-cloud K8s environments.

Want to see a cost analysis for Replicate's current setup?
```

**Word Count**: 75 words
**Research Quality**: High (referenced AI model inference, growth pace, multi-cloud)

---

### Example 1B: Director Platform Eng at Recently Funded Startup

**To**: Sarah Kim, Director of Platform at Modal
**Pain Point** (from AI research): GPU cost optimization for ML workloads
**Trigger**: Recently raised Series A, scaling ML infrastructure
**Tech Stack**: AWS, custom orchestration for GPU workloads
**Best Case Study**: Supabase (serverless + optimization)

**Subject**: GPU infrastructure costs

**Body**:
```
Sarah – as you scale Modal's serverless GPU infrastructure
post-Series A, are you struggling to balance cost efficiency
with the performance SLAs your ML customers expect?

Our system helped Supabase optimize their serverless Postgres
infrastructure, reducing costs 40% while improving p95 latency
by 25% during their hyper-growth phase.

We work with infrastructure teams at Railway and Replicate to
optimize specialized workloads (GPU, edge compute) without
sacrificing performance.

Interested in a GPU cost + performance analysis for Modal?
```

**Word Count**: 73 words
**Research Quality**: High (GPU-specific, serverless context, post-funding)

---

### Example 1C: VP Eng at Scaling SaaS Company

**To**: David Rodriguez, VP Engineering at Cursor
**Pain Point** (from AI research): Infrastructure costs eating into margins
**Trigger**: Rapid user growth, pressure to improve unit economics
**Tech Stack**: AWS, Kubernetes, high compute requirements (AI features)
**Best Case Study**: Linear (cost efficiency focus)

**Subject**: Infrastructure unit economics

**Body**:
```
David – with Cursor's rapid growth, are infrastructure costs
becoming a larger percentage of revenue than you'd like,
especially given the compute requirements of your AI features?

We helped Linear reduce their per-user infrastructure cost by
45% while scaling from 10K to 100K users, improving their
unit economics significantly.

Similar AI-heavy products like Vercel and Railway use our
platform to optimize compute-intensive workloads without
impacting user experience.

Want to model what this would look like for Cursor's margins?
```

**Word Count**: 74 words
**Research Quality**: High (unit economics angle, AI compute context, growth stage)

---

### Email 2: Follow-Up with Additional Research (Day 3-4)

**Subject**: RE: [original subject]

**Body Template**:
```
{{first_name}} – did some more research and saw that
{{additional_insight_from_deeper_research}}.

{{how_this_makes_solution_even_more_relevant}}

{{updated_or_new_case_study_data}}

Still interested in {{original_cta}}?
```

**Example** (Michael at Replicate):
```
Michael – did some more research and saw that Replicate is
expanding to EU regions based on your recent job postings
for a Europe-based SRE.

This actually makes our multi-region cost optimization even
more relevant—we helped Vercel reduce their multi-region
overhead by 40% when they expanded to EU and APAC.

Still interested in the cost analysis for your AWS + GCP setup?
```

**Word Count**: 62 words

---

### Email 3: Custom Resource Share (Day 6-7)

**Subject**: RE: [original subject]

**Body Template**:
```
{{first_name}} – created a custom {{resource_type}} for
{{company_name}} based on {{their_specific_context}}.

{{what_resource_contains_specifically_for_them}}

No strings attached, thought it might be useful. Want me to
send it over?
```

**Example** (Sarah at Modal):
```
Sarah – created a custom GPU cost benchmark analysis for Modal
based on your AWS GPU instance usage patterns (inferred from
your job descriptions and blog posts).

It compares your likely current setup against spot instances,
reserved capacity, and our optimization layer with projected
monthly savings.

No strings attached, thought it might be useful. Want me to
send it over?
```

**Word Count**: 65 words

---

### Email 4: Breakup with Value (Day 10-12)

**Subject**: RE: [original subject]

**Body**:
```
{{first_name}} – totally understand if infrastructure cost
optimization isn't a priority right now.

If you'd like the {{custom_resource}}, I'll send it over with
no follow-up. Or if there's someone else on the platform team
I should connect with, happy to reach out to them instead.

Either way, best of luck with {{their_specific_initiative}}.
```

**Example** (David at Cursor):
```
David – totally understand if infrastructure cost optimization
isn't a priority right now given your focus on product velocity.

If you'd like the margin impact model, I'll send it over with
no follow-up. Or if there's someone else on the infrastructure
team I should connect with, happy to reach out to them instead.

Either way, best of luck scaling Cursor's AI features!
```

**Word Count**: 68 words

---

## A/B Testing Strategy

### Test 1: Pain Point Specificity Level
- **Variant A**: Broad pain ("optimize Kubernetes costs?")
- **Variant B**: Specific pain ("optimize Kubernetes costs across AWS and GCP?")
- **Variant C**: Ultra-specific pain ("optimize Kubernetes costs for AI model inference across AWS and GCP?")

**Hypothesis**: Variant C = highest relevance, but might be TOO narrow (test balance)

---

### Test 2: Case Study Selection
- **Variant A**: Aspirational (Vercel - biggest name)
- **Variant B**: Peer company (same stage/size)
- **Variant C**: Same persona ("other VP Engs use us")

**Hypothesis**: Variant B (peer) = highest conversion for enterprise

---

### Test 3: CTA Type
- **Variant A**: Analysis/Assessment ("cost analysis for your setup")
- **Variant B**: Demo/Walkthrough ("demo of how it works")
- **Variant C**: Custom Resource ("personalized savings estimate")

**Hypothesis**: Variant A (analysis) = most valuable, lowest friction

---

## Reply Handling (Enterprise Sales Approach)

### Positive Reply: "Yes, let's talk" or "Send the analysis"

**Response**:
```
Fantastic, {{first_name}}!

I'll prepare a custom analysis for {{company_name}}. To make
it as relevant as possible, quick question:

Are you primarily focused on reducing total cloud spend, or
improving cost-per-user unit economics? (Or both?)

I'll tailor the analysis accordingly and have it to you by
tomorrow. Then we can jump on a call to discuss if it makes
sense.

Sound good?

Best,
[Your Name]
```

---

### Technical Question: "How does this work with our setup?"

**Response**:
```
Great question, {{first_name}}.

For {{company_name}}'s setup (AWS + GCP + Kubernetes), here's
the high-level:

1. We connect read-only to your cloud accounts (no deploy permissions)
2. Analyze 30 days of usage patterns, spot waste
3. Recommend optimizations (rightsizing, spot instances, reserved capacity)
4. Optionally: Auto-apply approved optimizations

The {{case_study_company}} implementation took 2 weeks from
connection to first savings. Zero downtime, no code changes.

Worth a deeper technical dive? I can bring our solutions
engineer on a call to walk through the architecture.

Best,
[Your Name]
```

---

### Objection: "We already use [Competitor]"

**Response**:
```
Makes total sense, {{first_name}}. Most of our customers were
using {{competitor}} before switching.

The key difference: We optimize across multiple clouds AND
Kubernetes orchestration layer, whereas {{competitor}} focuses
on {{their_limitation}}.

For {{company_name}}'s multi-cloud K8s setup, our customers
typically see 15-20% additional savings beyond what
{{competitor}} delivers.

{{Case_study_company}} was using {{competitor}} and still
found $28K/month in additional savings with us.

Worth exploring if there's incremental value? No pressure if
you're happy with current setup.

Best,
[Your Name]
```

---

## Performance Targets

### Expected Metrics (Hyper-Personalized + Enterprise)

**Based on Tier 3 Offer + Deep Personalization + High ACV**:
- **Open Rate**: 60-70% (subject line = specific pain point)
- **Reply Rate**: 8-12% (ultra-high relevance)
- **Meeting Booked**: 5-8% (from total sent)

**For 150 Contacts** (high-value accounts only):
- Opens: ~100
- Replies: 12-18
- Meetings: 8-12
- **Conservatively: 10-12 meetings from 150 contacts**

**Goal**: 15 meetings
**Strategy**: Send to 200 accounts to hit goal with buffer

**Key Metric**: Meeting quality >> quantity (these are $120K ACV deals)

---

## Campaign Timeline

**Week 1-2: Deep Research & Account Selection**
- Manually select 150 top-tier accounts
- Full enrichment + tech stack validation
- Run all 3 Claygent prompts
- QA research quality (manual review of AI output)
- Discard accounts with poor research quality

**Week 3: Personalization & Message Crafting**
- Write personalized email variants (not templates)
- Create custom resources (cost analyses, benchmarks)
- Prepare technical collateral
- Set up reply handling process

**Week 4: Sequence Launch (Slow & Careful)**
- Day 0: Email 1 (25/day max - manual QA each batch)
- Day 3-4: Email 2 (additional research follow-up)
- Day 6-7: Email 3 (custom resource share)
- Day 10-12: Email 4 (breakup)

**Week 5-6: High-Touch Reply Handling**
- Respond to ALL replies within 1 hour
- Create custom analyses as promised
- Conduct deep discovery calls (45-60 min)
- Multi-threading (connect with other stakeholders)

**Week 7: Pipeline & Close**
- Technical deep-dives with solutions engineering
- Custom ROI modeling
- Proof of concept discussions

---

## Success Criteria

✅ **Must Achieve**:
- Reply rate >8% (if lower, research quality issue)
- Meeting booking rate >5%
- Average deal size >$100K
- Sales cycle <90 days
- Positive, engaged replies (not just "not interested")

📊 **Track by Segment**:
- VP Engineering vs. Director Platform reply rates
- Multi-cloud vs. Single-cloud prospects
- Recently funded vs. profitable companies
- Specific pain point categories (cost, performance, scale)

🎯 **Quality Over Quantity**:
- Better to have 8 excellent meetings than 15 mediocre ones
- Focus on accounts that match ICP perfectly
- Don't sacrifice research quality for volume

---

## Optimization Notes

**If Reply Rate <5%**:
- Research quality is poor (generic, not specific enough)
- Pain points not resonating (wrong ICP selection)
- Case study matching is off
- Email tone too salesy despite personalization
- **Fix**: Improve Claygent prompts, manual QA research

**If Reply Rate >12%**:
- Excellent research quality, scale carefully
- Document what made research effective
- Don't increase volume too much (lose quality)
- **Action**: Maintain standards, expand slowly to 300 accounts

**If Meetings Don't Close**:
- Qualification issue (wrong ICP)
- Pricing too high for account size
- Technical fit problem
- **Fix**: Tighten ICP, improve discovery process

---

## Key Learnings from This Methodology

✅ **What Works**:
- Deep AI research = undeniable relevance
- Ultra-specific pain points get attention
- Peer case studies outperform aspirational ones
- Custom resources (analyses, benchmarks) build trust
- 65-75 words = perfect for technical audience
- Question format engages immediately
- Enterprise buyers appreciate thoroughness

⚠️ **Watch Out For**:
- Research MUST be specific (generic = worse than no personalization)
- Can't scale to thousands (budget + quality constraints)
- Requires high ACV to justify cost
- Claygent can hallucinate - ALWAYS manual QA
- Over-personalization can feel creepy (balance needed)
- Time-intensive (not set-and-forget)
- Only works for Tier 2-3 offers in competitive spaces

---

## Budget Summary

**CLAY/AI Research**:
- 150 contacts × $0.90 = $135

**Additional Research Tools**:
- BuiltWith subscription: $50/month
- Crunchbase Pro: $30/month

**Manual Research Time** (analyst):
- 150 accounts × 15 min = 37.5 hours
- At $50/hour = $1,875

**Email Tool** (Smartlead):
- $150/month (premium deliverability)

**Total Campaign Cost**: ~$2,240 for 150 contacts
**Cost per Meeting** (10 meetings): ~$224

**ROI**: If $120K ACV, 1 closed deal = $120K revenue
At 20% close rate (2 deals) = $240K revenue from $2.2K spend = 109X ROI

**Enterprise Context**: 1 deal pays for entire campaign 53X over

---

## Scaling Strategy (Different from Other Methodologies)

**DO NOT scale like other methodologies**

This is NOT a volume play. This is account-based.

**Instead of scaling to 1000s**:
1. Perfect the research process on 150
2. Expand to 300 top-tier accounts only
3. Go deeper (multi-threading, account-based approach)
4. Add more touches (LinkedIn, direct mail, events)
5. Focus on close rate, not top-of-funnel volume

**If You Need Volume**:
- Use Professional Partnership for tier 2 accounts
- Reserve Hyper-Personalized for top 20% dream accounts
- Tiered approach: 20% Hyper, 80% Professional Partnership

---

**Next Steps After This Campaign**:
1. Analyze which pain points got highest reply rate
2. Refine Claygent prompts based on learnings
3. Create more case studies matching top pain points
4. Build account-based playbook (multi-channel, multi-threading)
5. Don't scale to volume - go deeper with quality accounts

---

**See Also**:
- `../methodologies/hyper-personalized-methodology.md` - Filosofía y cuándo usar
- `../templates/email/hyper-personalized-templates.md` - Templates de mensajes
- `../templates/clay/claygent-prompts.md` - Biblioteca de prompts
- `professional-partnership-example.md` - Para tier 2 accounts en misma campaña
