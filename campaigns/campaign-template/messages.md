---
type: campaign-messages
id: camp-XXX-messages
campaign-id: camp-XXX
niche-id: niche-XXX
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: [draft|testing|live|paused]
---

# Campaign Messages: [Campaign Name]

## Message Strategy

**Core Angle**: [The main angle/hook for this campaign]

**Tone**: [Professional/Casual/Technical] - See `client/brand-voice.md`

**Key Differentiator**: [What we're emphasizing]

**Proof Point**: [Case study/stat we're leveraging]

**Target Persona**: [Specific role] - See `niches/[niche]/icp.md`

## Email Sequence

### Email 1: Initial Outreach (Day 0)

#### Subject Line

**Primary** (Active):
```
{{personalized_line}} — quick question
```

**Variants** (A/B Test):
```
Variant A: {{company_name}} + {{our_value_prop}}?
Variant B: [question format related to pain point]?
Variant C: {{first_name}} — saw you're [recent activity]
```

**Performance**:
- Variant A: [X% open rate]
- Variant B: [Y% open rate]
- Variant C: [Z% open rate]
- **Winner**: [Which one]

---

#### Email Body

**Version 1** (Active):

```
Hi {{first_name}},

{{personalized_line}}

[Pain point statement specific to their role/industry]

[Brief credibility statement + proof]
→ Example: "We helped {{similar_company}} [achieve specific result]"

[Value proposition in 1-2 sentences]

[Soft CTA]

Best,
[Name]

---
[Signature]
```

**Actual Email**:

```
Hi {{first_name}},

I noticed {{company_name}} recently {{recent_trigger}} — congrats on the growth!

Most {{job_title}}s at {{company_size}}-person {{industry}} companies tell us their biggest challenge is {{pain_point}}. Sound familiar?

We helped {{case_study_company}}, a similar {{industry}} company, {{quantified_result}}. Their {{stakeholder_title}} said: "{{testimonial_snippet}}"

Worth a quick 15-min conversation to see if we can do the same for {{company_name}}?

Best,
[Name]

P.S. {{cta_addendum}}

---
[Full signature]
```

**Personalization Variables**:
- `{{first_name}}`: First name
- `{{company_name}}`: Company name
- `{{recent_trigger}}`: From Claygent research
- `{{job_title}}`: Their role
- `{{company_size}}`: Employee count
- `{{industry}}`: Their industry
- `{{pain_point}}`: From niche research
- `{{case_study_company}}`: From assets.md
- `{{quantified_result}}`: From case study
- `{{stakeholder_title}}`: Similar role from case study
- `{{testimonial_snippet}}`: From assets.md
- `{{cta_addendum}}`: Additional CTA context

---

**Alternative Versions**:

**Version 2** (Direct):
```
Hi {{first_name}},

[Problem statement]

[Our solution in one sentence]

[Social proof]

[Strong CTA]

[Name]
```

**Version 3** (Storytelling):
```
Hi {{first_name}},

[Brief story about similar customer]

[Their challenge]

[Our solution]

[Results]

[CTA connecting their situation]

[Name]
```

---

### Email 2: First Follow-up (Day +3)

#### Subject Line

**If no reply to Email 1**:
```
Re: [Original subject]
```

**Standalone subject** (alternative):
```
Following up — {{company_name}}
```

---

#### Email Body

**Active Version**:

```
Hi {{first_name}},

I know you're busy — circling back on this in case it got buried.

[Reinforce value prop with different angle]

[New piece of value: case study, resource, insight]

Still worth a conversation?

Best,
[Name]
```

**Actual Email**:

```
Hi {{first_name}},

Following up on my note from {{send_day}}.

I thought you might find this relevant: [link to case study / resource related to their pain point]

It shows how {{case_study_company}} tackled {{pain_point}} and achieved {{result}}.

Would a 10-minute conversation about {{company_name}}'s approach to {{problem_area}} be helpful?

Best,
[Name]
```

---

### Email 3: Value-Add Follow-up (Day +7)

#### Subject Line

```
{{first_name}} — thought this might help
```

---

#### Email Body

**Active Version**:

```
Hi {{first_name}},

Even if we don't end up working together, I wanted to share something that might be valuable:

[Free resource / insight / tool]

[Why it's relevant to them]

[Soft CTA with no pressure]

Best,
[Name]
```

**Actual Email**:

```
Hi {{first_name}},

Regardless of whether we work together, I wanted to share our [resource name] — it's helped several {{job_title}}s at {{industry}} companies [achieve specific outcome].

[Link to resource]

No strings attached — just thought it might be useful as you [tackle specific challenge].

If you ever want to discuss how we've helped companies like {{similar_company}}, I'm happy to chat.

Best,
[Name]
```

---

### Email 4: Breakup Email (Day +14)

#### Subject Line

```
Last note — {{company_name}}
```

---

#### Email Body

**Active Version**:

```
Hi {{first_name}},

I don't want to keep cluttering your inbox, so this will be my last note.

[Acknowledge they might not be interested]

[Leave door open]

[Final CTA with "permission to close" language]

Best,
[Name]
```

**Actual Email**:

```
Hi {{first_name}},

I'll take the hint that this isn't a priority right now — totally understand!

If {{pain_point}} ever becomes a bigger issue for {{company_name}}, feel free to reach out. Happy to help anytime.

Otherwise, I'll bow out and stop filling your inbox.

Best,
[Name]

P.S. Quick question before I go: Is this just not the right time, or is {{problem_area}} not a focus area for you? Helps me know if I should follow up down the road.
```

---

### Email 5: Re-engagement (Optional - Day +30)

**Only if** they showed engagement (opened multiple times, clicked link, etc.)

#### Subject Line

```
One more thing — {{company_name}}
```

---

#### Email Body

```
Hi {{first_name}},

I know I said last email was my last, but I noticed you opened a few of my messages.

[New angle / offer / update]

[Low-friction CTA]

If not interested, no worries — I promise this is actually the last one!

Best,
[Name]
```

---

## LinkedIn Sequence (If Applicable)

### LinkedIn 1: Connection Request

**Message** (max 300 characters):

```
Hi {{first_name}}, I work with {{industry}} companies like {{company_name}} on {{problem_area}}. Thought we might have some common ground — would love to connect!
```

**Alternative**:

```
{{first_name}}, saw your post about {{topic}} — really resonated. Would love to connect and exchange ideas!
```

---

### LinkedIn 2: Thank You + Intro (Day +2 after acceptance)

```
Thanks for connecting, {{first_name}}!

I noticed {{company_name}} is {{growth_signal}} — exciting times!

We specialize in helping {{industry}} companies {{value_prop}}. We've worked with companies like {{similar_company}} to achieve {{result}}.

Would you be open to a quick conversation about how {{company_name}} approaches {{problem_area}}?

Best,
[Name]
```

---

### LinkedIn 3: Value-Add (Day +5)

```
Hi {{first_name}},

Following up on my last message.

I thought you might find this interesting: [link to resource]

It's about {{relevant_topic}} — something that often comes up for {{job_title}}s.

No pressure to respond, just wanted to share in case it's helpful!

Best,
[Name]
```

---

## Reply Templates

### Positive Reply (Interested)

**Prospect says**: "This sounds interesting. Tell me more."

**Response**:
```
Hi {{first_name}},

Great to hear from you! Happy to share more.

[Brief overview of solution]

Would you be open to a quick 15-minute call this week? I can show you [specific thing relevant to them] and we can discuss if it makes sense for {{company_name}}.

Here's my calendar: [link]

Looking forward to it!

Best,
[Name]
```

---

### Question Reply (Need More Info)

**Prospect says**: "How does this work?" or "What's the pricing?"

**Response**:
```
Hi {{first_name}},

Great question! [Brief answer]

Happy to walk you through it in detail — it's easier to show than tell. Do you have 15 minutes this week for a quick demo?

[Calendar link]

Best,
[Name]
```

---

### Timing Objection

**Prospect says**: "Not right now, maybe in Q2/Q3/next year"

**Response**:
```
Hi {{first_name}},

No problem at all — I completely understand timing.

I'll make a note to reach back out in [their timeframe]. In the meantime, would it be helpful if I sent over [relevant resource] so you have it when you're ready?

Also, if anything changes before then, feel free to reach out anytime.

Best,
[Name]
```

---

### Not Interested

**Prospect says**: "Not interested" or "We're using [competitor]"

**Response**:
```
Hi {{first_name}},

Totally understand — appreciate you letting me know.

Just curious (no pitch, I promise): is it that [our solution area] isn't a priority, or is [competitor/current solution] working well for you?

Always helpful to understand so I know if I should reach out in the future or not.

Either way, best of luck with {{company_name}}!

Best,
[Name]
```

---

### Referral Request

**When they're not the right person**

**Response**:
```
Hi {{first_name}},

Thanks for clarifying! Who would be the best person to speak with about {{problem_area}} at {{company_name}}?

Happy to take it from here — no need for you to make an intro unless you're comfortable doing so.

Appreciate the help!

Best,
[Name]
```

---

## Message Performance Tracking

### Email 1 Performance
| Version | Sent | Opens | Open % | Replies | Reply % | Positive | Positive % |
|---------|------|-------|--------|---------|---------|----------|------------|
| V1 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |
| V2 | [X] | [Y] | [Z%] | [A] | [B%] | [C] | [D%] |

### Subject Line Performance
| Subject | Sent | Opens | Open % | Winner? |
|---------|------|-------|--------|---------|
| A | [X] | [Y] | [Z%] | ✅ |
| B | [X] | [Y] | [Z%] | |
| C | [X] | [Y] | [Z%] | |

### Overall Sequence Performance
- **Email 1 → Email 2**: [X%] progression rate
- **Email 2 → Email 3**: [Y%] progression rate
- **Email 3 → Email 4**: [Z%] progression rate
- **Email 1 → Meeting**: [A%] conversion rate

---

## Iteration Log

### Changes Made

**2026-01-XX**:
- Changed subject line from "[old]" to "[new]"
- Reason: [Low open rate]
- Result: [Improved from X% to Y%]

**2026-01-XX**:
- Shortened Email 1 from [X words] to [Y words]
- Reason: [Feedback that it was too long]
- Result: [Reply rate improved from A% to B%]

**2026-01-XX**:
- Added new CTA in Email 3
- Reason: [Previous CTA too high-friction]
- Result: [Pending]

---

## Assets Used

**From `client/assets.md`**:
- CTA: [CTA-ID] - [Description]
- Case Study: [CS-ID] - [Company name]
- Testimonial: [Test-ID] - [Quote snippet]

**Custom Assets**:
- [Resource name]: [Link]
- [Video/Demo]: [Link]

---

## Update Log
- **YYYY-MM-DD**: Initial messages drafted
- **YYYY-MM-DD**: Updated Email 1 based on test results
