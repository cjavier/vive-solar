# Campaign Creation Workflow

Workflow completo para crear y lanzar una campaña GTM desde cero.

## Fase 1: Strategy & Planning

### 1.1 Define Campaign Objective

**Pregunta clave**: ¿Qué queremos lograr?

Ejemplos:
- Generate 20 qualified meetings in Q1
- Build pipeline of $500K in 60 days
- Test new market segment viability
- Nurture existing leads to conversion

**Documenta en**: `campaigns/[id]/config.md` → Objective section

### 1.2 Select Target Niche

**Review**: `niches/index.md`

**Criteria**:
- Alignment with client ICP
- Sufficient market size (>500 reachable contacts)
- Clear pain points
- Available proof points (case studies)
- No overlap with active campaigns

**Selected niche**: [Niche-ID]

### 1.3 Review Niche Intelligence

**Read thoroughly**:
- `niches/[niche]/profile.md` - Niche overview
- `niches/[niche]/icp.md` - Targeting criteria
- `niches/[niche]/research.md` - Market intelligence

**Extract**:
- Target company criteria
- Target persona(s)
- Primary pain points (top 3)
- Messaging angles
- Objections to expect

### 1.4 Define Campaign Hypothesis

**Format**:
> "We believe that [target audience] will respond to [messaging angle] because [research-backed reason], and this will result in [expected outcome]."

**Example**:
> "We believe that Series A SaaS companies scaling their sales teams will respond to efficiency/automation messaging because they're hiring rapidly and need to maintain productivity, and this will result in >5% reply rate and 10+ qualified meetings."

**Document**: `campaigns/[id]/config.md` → Hypothesis

### 1.5 Select Channels & Sequence

**Email**:
- Pro: Scalable, measurable, automated
- Con: Crowded inbox, requires warmup
- Best for: High-volume outreach

**LinkedIn**:
- Pro: Professional context, higher trust
- Con: Limited daily volume, requires manual work
- Best for: High-value targets, relationship building

**Recommended approach**: Multi-channel (Email + LinkedIn)

**Sequence design**:
```
Day 0:  Email 1 (Cold outreach)
Day 2:  LinkedIn connection request
Day 3:  Email 2 (Follow-up)
Day 5:  LinkedIn message (if accepted)
Day 7:  Email 3 (Value-add)
Day 14: Email 4 (Breakup)
```

### 1.6 Set Success Metrics

**Primary KPIs**:
- Reply Rate: [Target %] (Benchmark: 3-5%)
- Positive Reply Rate: [Target %] (Benchmark: 1.5-3%)
- Meeting Booked Rate: [Target %] (Benchmark: 0.5-2%)

**Secondary KPIs**:
- Open Rate: [Target %] (Benchmark: 40-60%)
- Click Rate: [Target %] (Benchmark: 2-5%)

**Business Outcomes**:
- Meetings: [Number]
- Opportunities: [Number]
- Pipeline: [$Amount]

**Document**: `campaigns/[id]/config.md` → Success Metrics

## Fase 2: CLAY Setup

**Follow**: `workflows/clay-setup.md`

**Key outputs**:
- CLAY table with enriched, scored contacts
- Personalization variables populated
- Contacts exported to campaign tool

**Checkpoint**:
- [ ] List size meets target
- [ ] Email deliverability >90%
- [ ] Personalization coverage >50%
- [ ] ICP score average >65

## Fase 3: Message Creation

### 3.1 Review Brand Voice

**Read**: `client/brand-voice.md`

**Note**:
- Tone (professional, casual, technical?)
- Do's and Don'ts
- Example messages
- Power words to use/avoid

### 3.2 Select Assets

**From**: `client/assets.md`

**Choose**:
- **Primary CTA**: [CTA-ID] - [Description]
- **Case Study**: [CS-ID] - [Best fit for this niche]
- **Testimonial**: [Test-ID] - [Most relevant quote]
- **Offer** (optional): [Offer-ID] - [If applicable]

**Document**: `campaigns/[id]/config.md` → Creative Assets

### 3.3 Draft Email Sequence

**Use command**: `/generate-messages`

Or manually create in: `campaigns/[id]/messages.md`

**Email 1 - Cold Outreach**:
```
Subject: {{personalized_hook}}

Hi {{first_name}},

[Personalized hook based on research]

[Pain point statement]

[Brief value prop + proof]

[Soft CTA]

Best,
[Name]
```

**Email 2 - Follow-up**:
```
Subject: Re: [Original subject]

Hi {{first_name}},

[Acknowledge they're busy]

[Add new value: case study, insight, resource]

[Restate CTA]

Best,
[Name]
```

**Email 3 - Value-add**:
```
Subject: {{first_name}} — thought this might help

Hi {{first_name}},

[Offer free resource with no strings attached]

[Why it's relevant]

[Soft CTA: open door for future conversation]

Best,
[Name]
```

**Email 4 - Breakup**:
```
Subject: Last note — {{company_name}}

Hi {{first_name}},

[Acknowledge lack of interest, bow out gracefully]

[Leave door open]

[Final question to gauge future timing]

Best,
[Name]
```

### 3.4 Create Subject Line Variants

**Minimum 3 variants for A/B testing**:

**Variant A** (Personalized):
```
{{personalized_hook}} — quick question
```

**Variant B** (Value-focused):
```
{{company_name}} + [specific benefit]?
```

**Variant C** (Question format):
```
[Relevant question about their pain point]?
```

### 3.5 Draft LinkedIn Sequence

**Connection Request**:
```
Hi {{first_name}}, I work with {{industry}} companies on [problem area].
Thought we might have some common ground!
```

**Post-acceptance Message**:
```
Thanks for connecting, {{first_name}}!

[Reference something about their company/activity]

[Brief value prop]

[CTA]
```

### 3.6 Create Reply Templates

**For positive replies** → Book meeting
**For objections** → Handle gracefully
**For "wrong person"** → Request referral
**For "timing"** → Schedule follow-up

**Document**: `campaigns/[id]/messages.md` → Reply Templates

## Fase 4: Campaign Setup in Tools

### 4.1 Email Tool Setup (Smartlead/Instantly)

**Create Campaign**:
- Name: [Campaign-ID] - [Niche] - [Date]
- Sending accounts: [Which domains]
- Daily limit: [30-50 per account]
- Time zone: [Recipient's timezone if possible]

**Create Sequence**:
1. Import messages from `messages.md`
2. Map CLAY variables to custom fields
3. Set delays between steps
4. Configure tracking (opens, clicks)

**Settings**:
- [ ] Tracking links enabled
- [ ] Unsubscribe link added
- [ ] Spintax disabled (use natural language)
- [ ] Reply detection on
- [ ] Auto-stop on reply enabled

### 4.2 LinkedIn Tool Setup (Expandi/Waalaxy)

**Create Campaign**:
- Type: Connection + Message sequence
- Daily limits: 20-30 connection requests, 30-50 messages

**Sequence**:
1. Visit profile (optional)
2. Connection request with note
3. Message 1 (day +2 after acceptance)
4. Message 2 (day +5)

**Safety settings**:
- [ ] Randomize timing
- [ ] Weekend pause
- [ ] LinkedIn premium account (recommended)

### 4.3 Import Contacts

**From CLAY**:
- Export → CSV
- Import to campaign tool
- Verify mapping correct
- Check sample contacts

**Segmentation** (optional):
- Segment A: High ICP score (>80) → Priority
- Segment B: Medium score (60-80) → Standard
- Segment C: Test segment (new angle)

## Fase 5: Pre-Launch Checklist

### 5.1 Quality Assurance

**Test emails**:
- [ ] Send test to yourself with real variables
- [ ] Check all variables render correctly
- [ ] Verify links work
- [ ] Check mobile rendering
- [ ] Test reply detection

**Deliverability check**:
- [ ] Run through Mail-Tester.com (aim for >8/10)
- [ ] Check spam trigger words
- [ ] Verify SPF, DKIM, DMARC records
- [ ] Domain warm-up complete (if new domain)

**Content review**:
- [ ] No spelling/grammar errors
- [ ] Follows brand voice guidelines
- [ ] Personalization makes sense
- [ ] CTA is clear
- [ ] Unsubscribe link present

### 5.2 Compliance Check

- [ ] CAN-SPAM compliant (if US)
- [ ] GDPR compliant (if EU)
- [ ] Physical address included
- [ ] Unsubscribe mechanism works
- [ ] No false/misleading claims

### 5.3 Documentation Complete

- [ ] `campaigns/[id]/config.md` filled out
- [ ] `campaigns/[id]/messages.md` complete
- [ ] `campaigns/[id]/results.md` set up with targets
- [ ] Campaign added to `campaigns/index.md`
- [ ] Niche profile updated with campaign link

## Fase 6: Launch Strategy

### 6.1 Soft Launch (Test Batch)

**Send to**: 50-100 contacts (best ICP fit)

**Timeline**: 3-5 days

**Monitor**:
- Bounce rate (should be <5%)
- Open rate (target >40%)
- Reply rate (target >3%)
- Spam complaints (should be <0.1%)

**Decision criteria**:
- ✅ Green light: Metrics hit targets → Scale to full list
- ⚠️ Yellow flag: Metrics slightly below → Make minor tweaks, continue
- 🛑 Red flag: Metrics way below → Pause, diagnose, fix before scaling

### 6.2 Full Launch

**If test batch successful**:
- Increase volume gradually (double every 3-5 days)
- Maintain daily sending limits
- Monitor deliverability closely
- Respond to replies within 24h

**Sending schedule**:
- Week 1: 50-100/day
- Week 2: 100-200/day
- Week 3+: 200-500/day (depending on list size)

### 6.3 Multi-Channel Coordination

**Email + LinkedIn timing**:
- Don't send LinkedIn connection same day as email
- Stagger by 1-2 days
- Mention if they don't respond: "I sent an email a few days ago..."

## Fase 7: Monitoring & Response

### 7.1 Daily Monitoring (First 2 Weeks)

**Check daily**:
- Bounce rate
- Spam complaint rate
- Open rate trend
- Reply volume

**Respond to**:
- All replies within 24h
- Positive replies immediately
- Objections thoughtfully
- Out-of-office notices (schedule follow-up)

### 7.2 Weekly Review

**Metrics to analyze**:
- Email performance (opens, clicks, replies)
- Sequence drop-off (where do people stop engaging?)
- Reply sentiment (positive vs negative)
- Meeting conversion (replies → meetings booked)

**Update**: `campaigns/[id]/results.md`

### 7.3 Bi-Weekly Optimization

**Use command**: `/optimize-campaign`

**Review**:
- What's working? (double down)
- What's not working? (fix or stop)
- New patterns in replies?
- ICP assumptions validated?

**Test**:
- New subject lines
- Message length variations
- Different CTAs
- New angles/hooks

## Fase 8: Scaling & Iteration

### 8.1 Scale What Works

**If campaign performs well** (>3% positive reply rate):
- Expand list (find more contacts in same ICP)
- Increase daily volume (maintain quality)
- Consider additional niches with similar profile
- Document winning formula for replication

### 8.2 Pause What Doesn't

**If campaign underperforms** (<1% positive reply rate after 2 weeks):
- Pause outreach
- Analyze what went wrong
- Update `campaigns/[id]/results.md` with learnings
- Consider pivoting niche or messaging
- Move to "Paused" status in `campaigns/index.md`

### 8.3 Document Learnings

**Update**:
- `campaigns/[id]/results.md` → Learnings section
- `niches/[niche]/research.md` → What resonated section
- `niches/[niche]/profile.md` → Messaging angles
- `client/assets.md` → Note which assets worked best

## Success Criteria

Campaign is successful when:
- ✅ Meeting target KPIs consistently
- ✅ Generating qualified meetings/opportunities
- ✅ Positive ROI (revenue > costs)
- ✅ Learnings documented for future campaigns

## Common Pitfalls to Avoid

- ❌ Launching to full list without testing
- ❌ Using generic, non-personalized messages
- ❌ Ignoring negative feedback
- ❌ Sending too much too fast (deliverability issues)
- ❌ Not responding to replies quickly
- ❌ Failing to track and analyze results
- ❌ Giving up too early (need 2-3 weeks of data)

---

**Next**: `workflows/optimization.md`
