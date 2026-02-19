# Campaign Optimization Workflow

Proceso sistemático para optimizar campañas basándose en datos y resultados.

## Overview

**Frequency**:
- Daily monitoring (first 2 weeks)
- Weekly analysis (ongoing)
- Bi-weekly optimization (active campaigns)
- Monthly strategic review (all campaigns)

**Goal**: Continuously improve performance through data-driven iteration.

## Daily Monitoring (First 2 Weeks)

### What to Check

**Deliverability Health**:
- [ ] Bounce rate <5%
- [ ] Spam complaint rate <0.1%
- [ ] Unsubscribe rate <1%
- [ ] Domain reputation score

**Early Engagement**:
- [ ] Open rate trend
- [ ] Reply volume
- [ ] Link clicks

**Issues to Watch For**:
- Sudden drop in opens → Deliverability issue
- High bounce rate → Bad data quality
- Spam complaints → Message too aggressive
- No replies → Messaging not resonating

### Quick Fixes

**If bounce rate >5%**:
1. Pause campaign
2. Review email verification process
3. Remove bounced emails
4. Re-verify remaining list
5. Resume at lower volume

**If spam rate >0.1%**:
1. Pause campaign immediately
2. Review message content
3. Soften language
4. Make value clearer
5. Ensure compliance (unsubscribe, address)

**If open rate <25%**:
1. Test new subject lines
2. Check send times
3. Verify domain health
4. Review sender name

## Weekly Analysis

### 1. Funnel Metrics Review

**Calculate**:
```
Sent: [X]
  ↓
Delivered: [Y] (X - bounces)
  ↓ [Open %]
Opened: [Z]
  ↓ [Click %]
Clicked: [A]
  ↓ [Reply %]
Replied: [B]
  ↓ [Positive %]
Positive: [C]
  ↓ [Meeting %]
Meetings: [D]
```

**Identify bottleneck**:
- Low opens → Subject line or deliverability
- Low clicks → Message not engaging
- Low replies → CTA weak or message too long
- Low positive % → Wrong ICP or bad timing

### 2. Sequence Performance

**Email-by-Email Breakdown**:

| Email | Sent | Opened | Open % | Clicked | Click % | Replied | Reply % |
|-------|------|--------|--------|---------|---------|---------|---------|
| Email 1 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |
| Email 2 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |
| Email 3 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |
| Email 4 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |

**Questions**:
- Which email gets best reply rate?
- Where do people drop off?
- Are follow-ups adding value?

### 3. Reply Analysis

**Categorize all replies**:

**Positive** (Interested):
- Count: [X]
- Common themes: [What they say]
- What triggered interest: [Pattern recognition]

**Neutral** (Questions/Timing):
- Count: [Y]
- Common questions: [What they ask]
- Objections: [What concerns they have]

**Negative** (Not interested):
- Count: [Z]
- Reasons given: [Why they declined]
- Patterns: [Any common thread]

**Referrals** (Wrong person):
- Count: [A]
- Did they provide intro: [How many]

### 4. Segment Performance

**By Company Size**:
| Size | Sent | Reply % | Positive % | Winner? |
|------|------|---------|------------|---------|
| <50 | [X] | [Y%] | [Z%] | |
| 50-200 | [X] | [Y%] | [Z%] | ✅ |
| 200-1000 | [X] | [Y%] | [Z%] | |

**By Industry**:
| Industry | Sent | Reply % | Positive % | Winner? |
|----------|------|---------|------------|---------|
| SaaS | [X] | [Y%] | [Z%] | ✅ |
| FinTech | [X] | [Y%] | [Z%] | |

**By Job Title**:
| Title | Sent | Reply % | Positive % | Winner? |
|-------|------|---------|------------|---------|
| VP Sales | [X] | [Y%] | [Z%] | |
| Head of Growth | [X] | [Y%] | [Z%] | ✅ |

**Action**: Focus future outreach on winning segments

### 5. Update Results File

**Update**: `campaigns/[id]/results.md`

**Include**:
- Weekly metrics table
- New reply examples
- Learnings and patterns
- Changes made

## Bi-Weekly Optimization

### 1. Subject Line Testing

**Current Performance**:
| Subject | Sent | Opens | Open % | Winner? |
|---------|------|-------|--------|---------|
| Variant A | [X] | [Y] | [Z%] | ✅ |
| Variant B | [X] | [Y] | [Z%] | |

**If Variant A wins**:
- Roll out to 100%
- Create new variant to test against winner

**New Test Ideas**:
- Shorter vs longer
- Question vs statement
- Personalization vs value-focused
- Specific vs vague

**Test next**:
```
Variant C: [New subject line]
Hypothesis: [Why we think this will work]
```

### 2. Message Iteration

**Review Email 1** (most important):

**Current version**:
```
[Paste current Email 1]
```

**Performance**:
- Open rate: [X%]
- Reply rate: [Y%]
- Avg. word count: [Z]

**Feedback from replies**:
- [What prospects are saying]
- [Common questions]
- [What seems to resonate]

**Proposed changes**:
1. [Change 1]: [Rationale]
2. [Change 2]: [Rationale]

**New version**:
```
[Paste new Email 1 variant]
```

**Test setup**:
- 50% get current version
- 50% get new version
- Run for [X contacts] or [Y days]
- Measure: Reply rate
- Decision: Winner becomes new control

### 3. Personalization Optimization

**Review current personalization**:
- `{{personalized_hook}}` success rate: [X%]
- `{{pain_point}}` relevance: [High/Med/Low]
- `{{case_study}}` mention impact: [+X% reply rate]

**Improve**:

**Claygent prompts** (if success rate <50%):
- Simplify prompt
- Reduce complexity
- Increase timeout
- Add fallback logic

**Example improvement**:

**Old prompt** (40% success rate):
```
Analyze {{linkedin_url}} and {{company_website}} to write a personalized
opening paragraph mentioning their recent achievements and relating them
to [solution]. Be creative and engaging.
```

**New prompt** (65% success rate):
```
Visit {{linkedin_url}}. Find ONE recent post or achievement (last 30 days).
Write 1 sentence referencing it. Max 15 words. If nothing found, return "NONE".
```

**Simpler = Better for AI tasks**

### 4. CTA Optimization

**Current CTA performance**:

| CTA | Used In | Clicked | Click % | Booked | Book % |
|-----|---------|---------|---------|--------|--------|
| "15-min demo" | Email 1 | [X] | [Y%] | [Z] | [A%] |
| "Send case study" | Email 3 | [X] | [Y%] | [Z] | [A%] |

**Test new CTAs**:
- Lower friction: "5-min call" vs "30-min demo"
- Specific value: "See how [Company] saved $X" vs "Book demo"
- Question format: "Worth a quick call?" vs "Let's schedule time"

### 5. Timing Optimization

**Send time analysis**:

| Send Time | Sent | Open % | Reply % | Winner? |
|-----------|------|--------|---------|---------|
| 8-10am | [X] | [Y%] | [Z%] | ✅ |
| 10am-12pm | [X] | [Y%] | [Z%] | |
| 12-2pm | [X] | [Y%] | [Z%] | |
| 2-4pm | [X] | [Y%] | [Z%] | |

**Day of week**:

| Day | Sent | Open % | Reply % | Winner? |
|-----|------|--------|---------|---------|
| Mon | [X] | [Y%] | [Z%] | |
| Tue | [X] | [Y%] | [Z%] | ✅ |
| Wed | [X] | [Y%] | [Z%] | ✅ |
| Thu | [X] | [Y%] | [Z%] | |
| Fri | [X] | [Y%] | [Z%] | |

**Optimize**: Send during winning windows

## Monthly Strategic Review

### 1. Campaign Health Check

**Overall Status**:
- [ ] Hitting targets (✅ continue)
- [ ] Below targets but improving (⚠️ optimize)
- [ ] Consistently underperforming (🛑 pause/pivot)

**Metrics vs Targets**:
| Metric | Target | Actual | Status |
|--------|--------|--------|--------|
| Reply Rate | [X%] | [Y%] | [✅/⚠️/❌] |
| Positive Rate | [X%] | [Y%] | [✅/⚠️/❌] |
| Meetings | [X] | [Y] | [✅/⚠️/❌] |

### 2. ICP Validation

**Who actually responds**:

**Best fits** (high reply + conversion):
- Company size: [Size range]
- Industries: [Industries]
- Titles: [Job titles]
- Geographies: [Locations]

**Poor fits** (low reply or negative):
- [Characteristics of non-responders]

**Action**:
- Update `niches/[niche]/icp.md` with findings
- Refine CLAY filters for future campaigns
- Exclude poor-fit segments

### 3. Messaging Insights

**What resonates**:
- [Hook/angle that gets most positive replies]
- [Value prop that prospects mention]
- [Case study that gets referenced]

**What falls flat**:
- [Messaging that gets ignored]
- [Value prop prospects don't care about]

**Action**:
- Update `niches/[niche]/profile.md` → Messaging Angles
- Update `client/brand-voice.md` if needed
- Share learnings with team

### 4. Asset Performance

**CTAs**:
- Best performing: [CTA-ID] with [X%] conversion
- Worst performing: [CTA-ID] with [Y%] conversion

**Case Studies**:
- Most referenced: [CS-ID]
- Most impactful: [CS-ID] (led to [X] meetings)

**Update**: `client/assets.md` with performance notes

### 5. Competitive Intelligence

**From replies and conversations**:
- Competitors mentioned: [List]
- Why they chose competitor: [Reasons]
- Gaps we can exploit: [Opportunities]

**Action**: Update competitive positioning

### 6. Financial Review

**Costs**:
- CLAY credits: [$X]
- Email tool: [$Y]
- LinkedIn tool: [$Z]
- Time invested: [$A]
- **Total**: [$B]

**Returns**:
- Meetings booked: [X]
- Opportunities: [Y] ([$Z pipeline])
- Deals closed: [A] ([$B revenue])

**ROI**: [X:1] or [Y%]

**Decision**:
- ✅ Positive ROI → Scale
- ⏳ Too early → Continue
- ❌ Negative ROI → Optimize or pause

## Optimization Decision Tree

```
Is reply rate >5%?
├─ YES: Great! Focus on conversion (replies → meetings)
│   └─ Optimize: Reply handling speed, meeting booking process
│
└─ NO: Is reply rate >3%?
    ├─ YES: Good, but can improve
    │   └─ Test: New CTAs, message length, offers
    │
    └─ NO: Is reply rate >1%?
        ├─ YES: Needs significant optimization
        │   └─ Revisit: Messaging angle, value prop, ICP fit
        │
        └─ NO: Campaign in trouble
            └─ Consider: Pause, major pivot, or archive
```

## Scaling Playbook

### When to Scale

**Green lights** (all must be true):
- [ ] Reply rate >4% consistently
- [ ] Positive reply rate >2%
- [ ] Meeting booking rate >1%
- [ ] Deliverability healthy (<3% bounce)
- [ ] Positive ROI trajectory

### How to Scale

**Option 1: Increase Volume**
- Expand list within same ICP
- Increase daily sending limits gradually
- Maintain personalization quality

**Option 2: Expand to Similar Niches**
- Find adjacent segments
- Replicate winning formula
- Test with small batch first

**Option 3: Add Channels**
- Add LinkedIn if email-only
- Add cold calling for high-value targets
- Consider direct mail for enterprise

**Option 4: Improve Conversion**
- Optimize reply → meeting conversion
- Improve meeting → opportunity rate
- Better sales handoff process

## Red Flags to Pause

**Immediate pause triggers**:
- 🚨 Spam complaint rate >0.5%
- 🚨 Bounce rate >10%
- 🚨 Unsubscribe rate >2%
- 🚨 Domain blacklisted

**Strategic pause triggers**:
- 📉 Reply rate <1% after 2 weeks
- 📉 No positive replies after 200+ sends
- 📉 Negative ROI with no improvement trend

## Documentation

**After each optimization cycle**:

Update `campaigns/[id]/results.md`:
- Changes made
- Hypothesis tested
- Results observed
- Next steps planned

Update `campaigns/[id]/messages.md`:
- New message variants
- Performance of each variant
- Winning versions

Share learnings:
- Team meeting
- Slack/email update
- Update playbooks

---

**Remember**: Optimization is ongoing. The best campaigns are constantly evolving based on data and feedback.
