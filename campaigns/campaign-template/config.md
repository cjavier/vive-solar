---
type: campaign-config
id: camp-XXX
campaign-name: [campaign-identifier]
niche-id: niche-XXX
niche-link: "../../niches/[niche-folder]/"
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: [planning|testing|active|paused|archived]
priority: [high|medium|low]
tags: [channel, angle]
---

# Campaign Configuration: [Campaign Name]

## Campaign Overview

**Campaign ID**: CAMP-XXX

**Campaign Name**: [Descriptive name]

**Objective**: [Primary goal - e.g., "Generate 20 qualified meetings from Series A SaaS companies"]

**Target Niche**: [Niche-XXX] - [Niche Name]
- Link: `../../niches/[niche-folder]/`

**Messaging Angle**: [What angle are we using - e.g., "Cost reduction through automation"]

**Hypothesis**: [What we believe will work]
> "We believe that [target audience] will respond to [messaging angle] because [reason based on research]"

## Timeline

**Planning Started**: [Date]
**CLAY Setup Completed**: [Date]
**Test Launch**: [Date] ([X contacts])
**Full Launch**: [Date]
**Review Date**: [Date]
**End Date**: [Date or "Ongoing"]

**Status**: [Current status]

## Target Audience

### ICP Criteria (from niche profile)
- **Company Size**: [Range]
- **Industry**: [Industries]
- **Geography**: [Locations]
- **Job Titles**: [Titles]
- **Tech Stack**: [Must-have tools]
- **Buying Signals**: [Signals we're looking for]

### List Size
- **Target Size**: [X contacts]
- **Current Size**: [Y contacts in CLAY]
- **After Enrichment**: [Z contacts ready]

### Sourcing Strategy
- **Source 1**: [e.g., "LinkedIn Sales Navigator"] - [X contacts]
- **Source 2**: [e.g., "Apollo.io"] - [Y contacts]
- **Source 3**: [Other sources]

## Channels & Tools

### Primary Channel: [Email / LinkedIn / Both]

#### Email Configuration
- **Tool**: [Smartlead / Instantly / Other]
- **Sending Account**: [Which email domain/account]
- **Daily Limit**: [X emails/day]
- **Warmup Status**: [Active/Complete]
- **Sequence**: [Number of touchpoints]

#### LinkedIn Configuration (if applicable)
- **Tool**: [Expandi / Waalaxy / Other]
- **Account**: [Which LinkedIn account]
- **Daily Limit**: [X connection requests/day, Y messages/day]
- **Sequence**: [Connection → Message 1 → Message 2, etc.]

### CLAY Table
- **Table Name**: [Name in CLAY]
- **Table Link**: [CLAY URL]
- **Enrichment Status**: [Complete / In Progress]

## Campaign Sequence

### Email Sequence

**Touchpoint 1**: Initial Email (Day 0)
- Subject: [Subject line or link to messages.md]
- Body: [Brief or link to messages.md]
- CTA: [Call to action]

**Touchpoint 2**: Follow-up (Day +3)
- Subject: [Subject]
- Angle: [Approach]
- CTA: [CTA]

**Touchpoint 3**: Value-add (Day +7)
- Subject: [Subject]
- Angle: [e.g., "Share case study"]
- CTA: [CTA]

**Touchpoint 4**: Breakup (Day +14)
- Subject: [Subject]
- Angle: [e.g., "Last attempt"]
- CTA: [CTA]

**Touchpoint 5**: [Optional]
- Subject: [Subject]
- Angle: [Approach]
- CTA: [CTA]

### LinkedIn Sequence (if applicable)

**Step 1**: Connection Request
- Message: [Personalized note or link to messages.md]

**Step 2**: Thank you + Value (Day +2 after acceptance)
- Message: [Message]

**Step 3**: Follow-up (Day +5)
- Message: [Message]

## Personalization Strategy

### Variables Used
- `{{first_name}}` - Recipient first name
- `{{company_name}}` - Company name
- `{{personalized_line}}` - AI-generated hook (from Claygent)
- `{{pain_point}}` - Specific pain point (from research)
- `{{recent_activity}}` - LinkedIn post/company news (from Claygent)
- `{{case_study_company}}` - Similar company from case studies
- `{{cta_link}}` - Dynamic CTA link

### Personalization Levels
- **Level 1** (Basic): Name + Company only
- **Level 2** (Standard): Level 1 + Pain point + CTA
- **Level 3** (Advanced): Level 2 + AI-generated line + Recent activity

**This Campaign Uses**: Level [X]

## Creative Assets

### From Client Assets (`client/assets.md`)
- **Primary CTA**: [CTA-ID] - [Description]
- **Case Study**: [CS-ID] - [Which case study]
- **Testimonial**: [Test-ID] - [Which testimonial]
- **Offer/Lead Magnet**: [Offer-ID] - [If applicable]

### Campaign-Specific Assets
- **Custom Landing Page**: [URL if created]
- **Custom Resource**: [Description + link]
- **Video/Demo**: [Link]

## A/B Testing Plan

### What We're Testing
**Variant A** (Control):
- [Description of control version]

**Variant B** (Test):
- [What's different in test version]

### Success Criteria
- **Sample Size**: [X contacts per variant]
- **Duration**: [X days]
- **Metric**: [Open rate / Reply rate / Click rate]
- **Decision Rule**: [Winner must beat control by >X%]

### Test Results
- **Variant A**: [Metric: X%]
- **Variant B**: [Metric: Y%]
- **Winner**: [A/B]
- **Insight**: [What we learned]
- **Action**: [What we'll do based on result]

## Budget & Resources

### Costs
- **CLAY Credits**: [Estimated credits needed]
- **Email Sending**: [$X/month for Y emails]
- **LinkedIn Tool**: [$X/month]
- **Other Tools**: [Any additional costs]

**Total Estimated Cost**: [$X]

### Time Investment
- **CLAY Setup**: [X hours]
- **Message Writing**: [Y hours]
- **Campaign Monitoring**: [Z hours/week]
- **Reply Handling**: [A hours/week]

## Success Metrics & KPIs

### Primary Metrics
- **Open Rate**: Target [X%] | Current: [Y%]
- **Reply Rate**: Target [X%] | Current: [Y%]
- **Positive Reply Rate**: Target [X%] | Current: [Y%]
- **Meeting Booked Rate**: Target [X%] | Current: [Y%]

### Secondary Metrics
- **Click Rate**: [X%]
- **Unsubscribe Rate**: [Should be <1%]
- **Bounce Rate**: [Should be <5%]
- **Spam Complaint**: [Should be <0.1%]

### Business Outcomes
- **Target Meetings**: [X meetings]
- **Target Opportunities**: [Y qualified opps]
- **Target Revenue**: [$Z pipeline]

### Current Performance
[Updated weekly/bi-weekly]
- **Contacts Sent**: [X]
- **Meetings Booked**: [Y]
- **Opportunities Created**: [Z]
- **Closed Deals**: [A]

## Risk Mitigation

### Potential Risks
1. **[Risk 1]**: [e.g., "Low email deliverability"]
   - Mitigation: [e.g., "Warmup domains, use verified emails only"]

2. **[Risk 2]**: [e.g., "ICP too narrow - small list"]
   - Mitigation: [e.g., "Expand criteria if needed"]

3. **[Risk 3]**: [e.g., "Messaging doesn't resonate"]
   - Mitigation: [e.g., "A/B test multiple angles"]

### Monitoring Plan
- [ ] Daily: Check bounce/spam rates
- [ ] Daily: Respond to replies within 24h
- [ ] Weekly: Review key metrics
- [ ] Bi-weekly: Analyze reply sentiment
- [ ] Monthly: Strategic review & iteration

## Optimization Strategy

### Review Cadence
- **Daily**: Reply monitoring & response
- **Weekly**: Metrics review
- **Bi-weekly**: Message iteration
- **Monthly**: Strategic pivot if needed

### Iteration Plan
**If Open Rate <40%**:
- [ ] Test new subject lines
- [ ] Check deliverability/spam score
- [ ] Verify email quality

**If Reply Rate <3%**:
- [ ] Refine messaging angle
- [ ] Improve personalization
- [ ] Test different CTA

**If Positive Rate <1.5%**:
- [ ] Re-evaluate ICP fit
- [ ] Adjust value proposition
- [ ] Consider pausing campaign

## Team & Responsibilities

**Campaign Owner**: [Name]
**CLAY Setup**: [Name]
**Copywriting**: [Name]
**Reply Handling**: [Name]
**Reporting**: [Name]

## Notes & Context

### Strategic Context
[Why we're running this campaign, how it fits into broader strategy]

### Assumptions
- [Assumption 1]
- [Assumption 2]
- [Assumption 3]

### Open Questions
- [ ] [Question 1]
- [ ] [Question 2]
- [ ] [Question 3]

---

## Update Log
- **YYYY-MM-DD**: Campaign configured and ready for launch
