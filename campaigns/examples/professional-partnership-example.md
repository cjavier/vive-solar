---
type: campaign-example
methodology: professional-partnership
created: 2026-01-13
status: example-template
---

# Campaign Example: Professional Partnership Methodology

**AI Platform → Enterprise SaaS Companies**

Este es un ejemplo completo de campaña usando la metodología **Professional Partnership**.

---

## Campaign Context

**Client**: AI Implementation Platform (B2B SaaS)
**Niche**: Series B+ SaaS Companies (Product & Engineering Teams)
**Target ICP**: VP Engineering, VP Product at Series B-D SaaS companies
**Offer Tier**: Tier 2 (Good) - AI tooling with PMF
**Deal Size**: $50K/year ACV
**Goal**: 30 qualified meetings from 1,000 contacts

---

## Methodology Selection Reasoning

**Why Professional Partnership?**

✅ **Excellent Logos**: Microsoft, Google, Stripe (strong social proof)
✅ **Perfect Target Seniority**: VP-level loves structured, professional emails
✅ **B2B SaaS Context**: Partnership angle resonates in this ecosystem
✅ **Established Company**: Not startup, has credibility to leverage
✅ **Medium Budget**: Can afford light AI research for triggers

**Methodology-Advisor Score**: Professional Partnership 85/100

**Alternatives Considered**:
- Pattern Disrupt (45/100): No tier 1 offer, no specific lead magnet ready
- Hyper-Personalized (75/100): Could work but Professional Partnership better fit for VP-level + logo strength

---

## Campaign Assets

### Social Proof (Primary Asset)

**Logos**:
1. **Microsoft** - Azure AI integration
2. **Google** - Workspace AI deployment
3. **Stripe** - Payment AI models

**Case Studies Available**:
- Stripe: 40% reduction in support tickets, $2M cost savings
- Notion: 25% faster feature shipping with AI tooling
- Linear: 30% improvement in bug triage accuracy

**Metrics to Highlight**:
- 500+ engineering teams using platform
- $50M+ in enterprise contracts
- 95% customer retention rate
- SOC2 + ISO27001 certified

---

### Recent Trigger Research

Using light Claygent to find:
- Funding announcements (last 6 months)
- AI product launches
- Engineering team expansions
- New AI-related job postings

**Budget**: ~$0.30/contact for trigger research

---

## CLAY Setup (Professional Partnership = Light Research)

### Data Sources

1. **Apollo** or **LinkedIn Sales Nav**:
   - Title: VP Engineering, VP Product, Head of AI/ML
   - Company: Series B+ SaaS (funding data)
   - Employee Count: 100-1000
   - Tech Stack: Using cloud infrastructure (AWS/GCP/Azure)
   - Location: US, Canada, UK

2. **Enrichment**:
   - Basic: first_name, company_name, job_title
   - Company data: funding_stage, funding_amount, employee_count
   - Website, LinkedIn URL

3. **Light AI Research (Claygent)**:
   - Recent triggers (funding, launches, hiring)
   - Tech stack confirmation
   - AI initiatives mention

---

### Claygent Prompt: Recent Trigger Research

```
Research {{company_name}} for recent relevant triggers:

Find (last 6 months):
1. Funding announcements (round, amount, date)
2. AI/ML product launches or features
3. Engineering team expansion (job posts, press)
4. Technical partnerships announced

Output Format:
Type: [Funding/Product/Hiring/Partnership]
Description: [1-sentence summary]
Date: [month/year]
Relevance: [why this matters for AI platform]

If nothing found in 6 months: "No recent trigger"
```

**Cost**: ~5 credits per contact (~$0.25)

---

### CLAY Cost Breakdown

- Basic enrichment: $0.05/contact
- Claygent trigger research: $0.30/contact
- **Total: ~$0.35/contact = $350 for 1,000 contacts**

---

## Email Sequence

### Email 1: Professional Partnership (5-Part Structure)

**Subject**: Question about {{company_name}}?

**Body**:
```
{{first_name}},

I'm Alex at ContextAI. We've helped teams like Microsoft, Google,
and Stripe build AI-powered features for their products.

Saw the {{company_name}} {{recent_trigger}}—congrats. We also
partner with {{adjacent_tech_company}}, so this caught my eye.

We've shipped integrations that added {{outcome_metric_1}} and
{{outcome_metric_2}}; happy to show what could translate to your
product roadmap.

We have an idea for a collaboration that could benefit both your
team and ours. Open to a quick 10-minute chat Tuesday or Wednesday?

Best,
Alex
We help product teams ship AI features 3x faster • contextai.io/{{first_name}}
```

---

### Example 1: Funding Trigger (Series C)

**To**: VP Product at Amplitude
**Trigger**: Series C funding ($50M)

**Subject**: Question about Amplitude?

**Body**:
```
Sarah,

I'm Alex at ContextAI. We've helped teams like Microsoft, Google,
and Stripe build AI-powered analytics features.

Saw the Amplitude Series C announcement ($50M)—congrats. We also
work with Mixpanel and Heap, so this caught my eye.

We've shipped AI models that added 25% feature adoption and 15%
expansion revenue; happy to show what could translate to your
analytics platform.

We have an idea for a collaboration that could benefit both your
product team and ours. Open to a quick 10-minute chat this week?

Best,
Alex
We help product teams ship AI features 3x faster • contextai.io/sarah
```

**Word Count**: 95 words (5-7 lines ✓)

---

### Example 2: Product Launch Trigger

**To**: VP Engineering at Notion
**Trigger**: Notion AI launch

**Subject**: Notion AI launch

**Body**:
```
David,

I'm Alex at ContextAI. We've helped engineering teams at Linear,
Figma, and Miro scale AI infrastructure.

Loved the Notion AI announcement last week. We also partner with
Anthropic and OpenAI, which is why this resonated.

We've deployed systems that reduced AI inference costs by 40%
while improving response times 3x; happy to share what could
apply to your AI features.

We have an approach that could help you scale Notion AI to
millions of users. Open to a 10-minute technical walkthrough?

Best,
Alex
We help engineering teams scale AI infrastructure • contextai.io/david
```

**Word Count**: 97 words

---

### Example 3: Hiring/Expansion Trigger

**To**: VP Engineering at Vercel
**Trigger**: AI team expansion (job postings)

**Subject**: Question about Vercel?

**Body**:
```
Emily,

I'm Alex at ContextAI. We've supported engineering teams at
Stripe, Railway, and Supabase with AI implementation.

Noticed you're expanding the AI team based on recent postings—
great timing. We work with edge infrastructure providers, so
this caught my attention.

We've helped similar teams reduce AI feature ship time from 6
months to 6 weeks; happy to show the framework we used for
Cloudflare.

We have a deployment playbook that could accelerate your AI
roadmap. Open to a quick call Thursday or Friday?

Best,
Alex
We help eng teams ship AI features faster • contextai.io/emily
```

**Word Count**: 99 words

---

### Email 2: Follow-Up #1 (Day 2-3)

**Subject**: RE: [original subject]

**Body**:
```
Hey {{first_name}}, any thoughts on my previous email?

Regards,
Alex
```

**Word Count**: 10 words

---

### Email 3: Follow-Up #2 - Schedule Ask (Day 5-6)

**Subject**: RE: [original subject]

**Body**:
```
Hey {{first_name}}, when would be a good time to discuss this
on a quick 10-minute call?

How about Tuesday or Wednesday at 10 a.m. Pacific?

Cheers,
Alex
```

**Word Count**: 30 words

---

### Email 4: Follow-Up #3 - Social Proof Drop (Day 7-9)

**Subject**: RE: [original subject]

**Body**:
```
Hi {{first_name}},

Sharing a few milestones we've hit:
• 500+ engineering teams using our platform
• Deployed at Microsoft, Google, Stripe
• $50M+ in enterprise contracts
• SOC2 + ISO27001 certified

Happy to show how we could support {{company_name}}'s AI roadmap.

Best,
Alex
```

**Word Count**: 55 words

---

### Email 5: Follow-Up #4 - Breakup + Intro Request (Day 10-12)

**Subject**: RE: [original subject]

**Body**:
```
{{first_name}}, I don't want to keep hounding you if this isn't
of interest.

Is there someone else responsible for AI infrastructure you'd
prefer I reach out to? Would you mind pointing me in their
direction?

Thanks,
Alex
```

**Word Count**: 42 words

---

## A/B Testing Strategy

### Test 1: Logo Combination
- **Variant A**: Microsoft, Google, Stripe (aspirational mix)
- **Variant B**: Linear, Figma, Miro (peer companies)
- **Variant C**: Mix of both (1 aspirational + 2 peers)

**Hypothesis**: Variant C balances aspiration + relevance

---

### Test 2: Trigger Type Emphasis
- **Variant A**: Funding trigger (growth context)
- **Variant B**: Product launch trigger (product context)
- **Variant C**: Hiring trigger (team expansion context)

**Hypothesis**: Product launch triggers = highest relevance

---

### Test 3: CTA Style
- **Variant A**: "Open to a 10-minute chat?" (direct)
- **Variant B**: "Tuesday or Wednesday at 10am?" (specific times)
- **Variant C**: "Reply 'yes' for 3-bullet overview" (low friction)

**Hypothesis**: Specific times (Variant B) = highest booking rate

---

## Reply Handling

### Positive Reply: "Sure, let's talk"

**Response**:
```
Fantastic, {{first_name}}!

Here's my calendar link: [CALENDLY]

Or if you prefer, I can send over a quick 3-bullet summary of
what we'd discuss so you know it's worth your time. Just let me
know!

Looking forward to it.

Best,
Alex
```

---

### Objection: "Not the right time"

**Response**:
```
Totally understand, {{first_name}}. Timing is everything.

Would Q2 or Q3 make more sense? Happy to circle back then.

In the meantime, here's a case study of how we helped Stripe
deploy their AI features 3x faster: [LINK]

No pressure, just thought it might be useful context for when
the timing is right.

Best,
Alex
```

---

### Question: "Can you send more info first?"

**Response**:
```
Absolutely, {{first_name}}!

Here's a quick 3-bullet overview:

1. **What we do**: AI infrastructure platform that helps eng
   teams ship AI features 3x faster without ML expertise

2. **Who we work with**: Microsoft, Stripe, Linear use us to
   deploy production AI with 40% less dev time

3. **Why now**: Given {{company_name}}'s {{recent_trigger}},
   our deployment framework could accelerate your AI roadmap

Happy to discuss how this would specifically work for
{{company_name}} on a quick call.

Here's my calendar: [LINK]

Best,
Alex
```

---

### Referral Request Reply

**If they refer to someone else**:
```
Thanks so much for the introduction, {{first_name}}!

I'll reach out to {{referred_person}} and mention you pointed
me in their direction.

Really appreciate it!

Best,
Alex
```

---

## Performance Targets

### Expected Metrics (Professional Partnership)

**Based on Tier 2 Offer + Strong Logos + VP-Level Targets**:
- **Open Rate**: 50-60% (professional subject lines)
- **Reply Rate**: 3-5% (credibility-driven)
- **Meeting Booked**: 1.5-2.5% (from total sent)

**For 1,000 Contacts**:
- Opens: ~550
- Replies: 30-50
- Meetings: 15-25
- **Conservatively: 20-25 meetings from 1,000 contacts**

**Goal**: 30 meetings
**Strategy**: Send to 1,200 contacts to hit goal with buffer

---

## Campaign Timeline

**Week 1-2: CLAY Setup**
- Source 1,000 VP-level contacts (Apollo/SalesNav)
- Enrich basic data
- Run Claygent trigger research
- Segment by trigger type
- QA data (remove bad emails)

**Week 3: Sequence Launch**
- Day 0: Email 1 (250/day to test deliverability)
- Day 2-3: Email 2 (follow-up #1)
- Day 5-6: Email 3 (schedule ask)
- Day 7-9: Email 4 (social proof drop)
- Day 10-12: Email 5 (breakup)

**Week 4: Reply Handling & Meetings**
- Respond to all replies within 2 hours
- Book meetings
- Send pre-meeting context
- Run discovery calls

**Week 5: Analysis & Iteration**
- Which variant performed best?
- Which trigger type got most replies?
- Optimize for next batch

---

## Success Criteria

✅ **Must Achieve**:
- Reply rate >3%
- Meeting booking rate >1.5%
- Positive sentiment (professional responses)
- <2% unsubscribe rate

📊 **Track by Segment**:
- VP Engineering vs. VP Product reply rates
- Series B vs. Series C+ performance
- Funding trigger vs. Product launch trigger
- Logo combination performance

---

## Optimization Notes

**If Reply Rate <2%**:
- Logos might not be relevant enough to ICP
- Subject line too generic
- Trigger research not timely
- 5-part structure not being followed
- Test: Try founder-to-founder tone variant

**If Reply Rate >5%**:
- Methodology working excellently
- Scale aggressively
- Don't change anything major
- Test minor optimizations only

**If Replies Don't Convert to Meetings**:
- Reply handling needs work
- Qualification issue (wrong ICP)
- Value prop not clear in follow-up
- Calendar link friction

---

## Key Learnings from This Methodology

✅ **What Works**:
- Strong logos = instant credibility at VP-level
- 5-part structure = professional, easy to skim
- Recent triggers = relevance + timing
- Partnership angle = less salesy than "buy our product"
- Specific times in CTA = higher conversion
- Structured follow-ups = professionalism maintained

⚠️ **Watch Out For**:
- MUST have 3+ strong, recognizable logos
- Logos must be relevant to target's industry
- Don't skip any of the 5 parts
- VP-level = no tolerance for informal language
- Trigger research must be recent (<6 months)
- Can feel generic if not personalized with trigger

---

## Budget Summary

**CLAY/Data Costs**:
- 1,000 contacts × $0.35 = $350

**Email Tool** (Smartlead/Instantly):
- ~$150/month (warmup + sending + domains)

**Case Study Creation**:
- Design: $500 (one-time, multiple case studies)

**Total Campaign Cost**: ~$1,000 for 1,000 contacts
**Cost per Meeting** (20 meetings): ~$50

**ROI**: If $50K ACV, 1 closed deal = $50K revenue
Needs 2% close rate from meetings to break even
At 20% close rate (4 deals) = $200K revenue from $1K spend = 200X ROI

---

## Scaling Strategy

**After successful first 1,000**:

1. **Identify Top Performing Segment**:
   - Which trigger type converted best?
   - Which company stage replied most?
   - Which logo combination won?

2. **Double Down**:
   - Scale winning variant to 5K contacts
   - Create more case studies in top-performing vertical
   - Expand trigger research to find more similar prospects

3. **Expand Personas**:
   - If VP Engineering performed best, target CTOs
   - If VP Product performed best, target CPOs
   - Keep methodology same, adjust social proof

4. **Geographic Expansion**:
   - Replicate to UK/EU market
   - Adjust logos to regional relevance
   - Keep 5-part structure (universally professional)

---

**Next Steps After This Campaign**:
1. Document exact winning variant
2. Create more industry-specific case studies
3. Build trigger monitoring system (auto-update CLAY weekly)
4. Consider Account-Based approach for top 100 dream accounts (Hyper-Personalized)

---

**See Also**:
- `../methodologies/professional-partnership-methodology.md` - Filosofía y cuándo usar
- `../templates/email/professional-partnership-templates.md` - Templates de mensajes
- `hyper-personalized-example.md` - Para upgrading top accounts
