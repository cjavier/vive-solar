# Cold Email Template - Standard

## Subject Lines

**Variant A** - Personalized Hook:
```
{{personalized_line}} — quick question
```

**Variant B** - Company + Value:
```
{{company_name}} + [specific outcome]?
```

**Variant C** - Direct Question:
```
[Pain point question relevant to their role]?
```

---

## Email Body - Standard (Level 2 Personalization)

```
Hi {{first_name}},

{{personalized_hook}}

Most {{job_title}}s at {{industry}} companies tell us their biggest challenge
is {{pain_point}}. Sound familiar?

We helped {{case_study_company}} {{quantified_result}}. Their {{stakeholder}}
said: "{{testimonial_snippet}}"

Worth a quick 15-min call to see if we can help {{company_name}} do the same?

Best,
[Your Name]

P.S. {{cta_addendum}}
```

**Word count**: ~75-90 words

**Personalization variables**:
- `{{first_name}}` - First name
- `{{personalized_hook}}` - AI-generated opening line
- `{{job_title}}` - Their role
- `{{industry}}` - Their industry
- `{{pain_point}}` - Specific pain point for niche
- `{{case_study_company}}` - Similar company from case studies
- `{{quantified_result}}` - Specific outcome achieved
- `{{stakeholder}}` - Similar role from case study
- `{{testimonial_snippet}}` - Brief quote
- `{{company_name}}` - Company name
- `{{cta_addendum}}` - Additional context for CTA

---

## Email Body - Short (Level 1 Personalization)

```
Hi {{first_name}},

I noticed {{company_name}} is {{recent_trigger}}.

Companies in {{industry}} often struggle with {{pain_point}} during this phase.

We've helped {{case_study_company}} navigate this by {{solution}}, resulting
in {{result}}.

Quick call this week to discuss?

Best,
[Your Name]
```

**Word count**: ~50-60 words

---

## Email Body - Detailed (Level 3 Personalization)

```
Hi {{first_name}},

{{personalized_hook}}

I spend a lot of time talking to {{job_title}}s at {{company_size}}-person
{{industry}} companies, and the #1 challenge I hear about is {{pain_point}}.

This usually manifests as [specific symptom], which costs companies like
{{company_name}} [specific cost/impact].

We recently worked with {{case_study_company}}, who faced a similar situation.
They were able to {{quantified_result}} in {{timeframe}}.

Their {{stakeholder}} told us: "{{testimonial}}"

I'm curious: Is {{pain_point}} something you're actively working on at
{{company_name}}?

If so, I'd love to share how we approached it with {{case_study_company}}.
15 minutes on your calendar?

Best,
[Your Name]

P.S. Here's a quick case study if you want to read first: {{case_study_link}}
```

**Word count**: ~130-150 words

---

## Usage Guidelines

**Use Standard when**:
- Medium ICP fit score (60-75)
- Good data quality
- Standard campaign volume

**Use Short when**:
- Testing new niche
- Lower personalization data available
- High-volume campaign
- Mobile-first audience

**Use Detailed when**:
- High ICP fit score (>75)
- Strong buying signals present
- Enterprise targets
- Long sales cycle expected

---

## Fallback Strategy

**If personalized_hook missing**:
```
I came across {{company_name}} while researching {{industry}} companies...
```

**If pain_point missing**:
```
Use generic niche pain point from niches/[niche]/profile.md
```

**If case_study missing**:
```
Remove case study mention, use statistic instead:
"Companies we work with typically see [X% improvement] in [metric]"
```

---

## A/B Testing Ideas

**Hook variations**:
- Personal accomplishment reference
- Company news/funding
- Recent hire/team growth
- Industry trend

**Value prop angles**:
- Cost savings
- Time savings
- Revenue increase
- Risk reduction

**Social proof types**:
- Case study with numbers
- Testimonial quote
- Customer logo drop
- Industry stat

**CTA variations**:
- "Worth a quick call?"
- "15-min demo this week?"
- "Can I send you a case study?"
- "Mind if I share how [Company] did this?"
