---
methodology: hyper-personalized
type: email-templates
created: 2026-01-13
updated: 2026-01-16
---

# Hyper-Personalized Email Templates

> **Referencia rápida** de templates para metodología Hyper-Personalized.
> Para filosofía y cuándo usar: `methodologies/hyper-personalized-methodology.md`
> Para ejemplo completo de campaña: `examples/hyper-personalized-example.md`

**Característica clave**: AI research-driven, persona-specific emails (65-75 words)

---

## Personalized Relevance Framework

```
1. [PERSONALIZED PAIN POINT QUESTION]
   AI-researched, specific to prospect's role/company situation

2. [RELEVANT SOLUTION]
   How you solve that exact pain point

3. [SOCIAL PROOF FOR PROOF OF CONCEPT]
   Relevant case study (not all logos, just pertinent one)

4. [IMPLEMENTATION CTA]
   Action-oriented, specific next step
```

---

## Template 1: Pain Point Question Lead

### Estructura Base

```
{{first_name}} – {{personalized_pain_point_question}}?

{{relevant_solution_statement}}

{{social_proof_for_concept}}

{{implementation_cta}}
```

**Word Count**: 65-75 words
**Best For**: Complex offers, technical products, enterprise sales
**Required Assets**: Deep AI research, relevant case studies

### Ejemplo: DevOps Tool → Series B SaaS

**Subject**: Kubernetes cost optimization

```
Michael – finding it difficult to optimize Kubernetes costs
across multiple cloud environments at scale?

Our platform helped Vercel reduce infrastructure spend by 35%
while maintaining 99.99% uptime across AWS, GCP, and Azure.

We've deployed similar solutions for Linear and Railway to
automate resource allocation and eliminate over-provisioning.

Want to see a cost analysis for your current setup?
```

---

## Template 2: Recent Activity Trigger

### Estructura Base

```
{{first_name}} – {{recent_company_activity_reference}}

Noticed {{specific_observation_from_activity}}.

{{how_you_solve_related_challenge}}

{{relevant_social_proof_for_this_scenario}}

{{implementation_cta_based_on_trigger}}
```

**Word Count**: 65-75 words
**Best For**: When prospect has recent, AI-discoverable trigger event

### Ejemplo: Sales Enablement → Recently Funded Startup

**Subject**: Congrats on the Series B

```
Emily – saw the $30M Series B announcement. Congrats!

Noticed you're planning to scale the sales team 3x based on
the TechCrunch piece.

We helped Amplitude ramp 15 AEs in 90 days post-Series B with
a structured onboarding playbook that got reps to quota 40%
faster.

Worth a quick walkthrough of the framework before you start
hiring?
```

---

## Template 3: Persona-Specific Pain Point

### Estructura Base

```
{{first_name}} – as {{job_title}} at {{company_stage_type}},
are you dealing with {{persona_specific_challenge}}?

{{how_your_solution_addresses_this_exact_persona_pain}}

{{case_study_with_same_persona_title}}

{{implementation_cta_for_this_persona}}
```

**Word Count**: 65-75 words
**Best For**: Very specific personas with known pain points

### Ejemplo: Recruiting Platform → VP Engineering

**Subject**: Senior eng hiring velocity

```
Jessica – as VP Eng at a Series B SaaS company, are you
struggling to maintain senior engineer hiring velocity while
the team interviews all day?

Our structured interview process helped Stripe's Eng team
reduce time-to-hire by 40% without sacrificing bar.

We've deployed this for 15+ VP Engs at companies like
Rippling and Brex.

Interested in the interview framework playbook?
```

---

## Follow-Up Sequence

### Follow-Up #1 (Day 3-4): Additional Research Insight

```
{{first_name}} – did some more research and saw that
{{additional_insight_from_ai_research}}.

{{how_this_changes_the_value_prop}}

{{updated_or_additional_social_proof}}

Still interested in {{original_cta}}?
```

### Follow-Up #2 (Day 6-7): Case Study Deep-Dive

```
{{first_name}} – thought you might find this relevant:

{{detailed_case_study_breakdown_specific_to_their_context}}

{{specific_metric_or_outcome_that_mirrors_their_challenge}}

{{implementation_timeline_or_process_note}}

Worth exploring for {{company_name}}?
```

### Follow-Up #3 (Day 10-12): Personalized Resource Share

```
{{first_name}} – created a custom {{resource_type}} for
{{company_name}} based on {{their_specific_context}}.

{{what_the_resource_contains_specific_to_them}}

No obligation, just thought it might be useful. Want me to
send it over?
```

---

## Subject Lines

**Pain Point Subjects**:
- "{{Specific_Pain_Point}}" (e.g., "Cross-chain data accuracy")
- "{{Persona_Challenge}}" (e.g., "Senior eng hiring velocity")

**Trigger-Based Subjects**:
- "Congrats on the {{Funding_Round}}"
- "{{Product_Name}} launch"

---

## Variables CLAY (Deep AI Research)

| Variable | Descripción | Fuente | Costo |
|----------|-------------|--------|-------|
| `{{personalized_pain_point}}` | Pain point específico | Claygent deep | ~5 credits |
| `{{recent_company_activity}}` | News/announcements | Claygent | ~5-7 credits |
| `{{persona_specific_trigger}}` | Role-based insights | Claygent | ~2-3 credits |
| `{{technical_context}}` | Tech stack, tools | Claygent | ~2-3 credits |
| `{{relevant_case_study_match}}` | Best-fit social proof | Claygent | ~2-3 credits |

**Costo total por contacto**: ~$0.50-0.80 (10-15 credits)
**Recomendado**: Solo para high-value prospects (>$10K ACV)

---

## Claygent Prompts Clave

### Prompt: Persona Pain Point Discovery

```
Research {{first_name}} {{last_name}}, {{job_title}} at {{company_name}}.

Focus Areas:
1. Top 3 challenges for this role at a {{company_stage}} company
2. Recent LinkedIn posts about challenges
3. Common tools or processes they mention

Output:
- Primary Pain Point: [specific, actionable]
- Context: [why this pain exists]
- Language: [exact words they use]
```

### Prompt: Company Trigger Research

```
Research recent activity for {{company_name}}:

Find in last 90 days:
1. Funding, product launches, partnerships, hiring
2. Strategic initiatives in press
3. Growth indicators

Output:
- Most Recent Trigger: [specific event with date]
- Timing Assessment: [why now is relevant]
```

---

## Checklist Pre-Send

- [ ] Email 65-75 palabras (optimal range)
- [ ] Lidera con pain point question AI-researched
- [ ] Pain point es específico a persona + company context
- [ ] Demuestra research real (no genérico)
- [ ] Social proof es relevante (no cualquier logo)
- [ ] CTA de implementación específico
- [ ] Variables de AI research están pobladas en CLAY
- [ ] Budget confirmado para deep AI research
- [ ] Fallback strategy para cuando falte data de AI

---

**Ver también**:
- `methodologies/hyper-personalized-methodology.md` - Filosofía, psicología, cuándo usar
- `examples/hyper-personalized-example.md` - Campaña completa de ejemplo
- `clay/claygent-prompts.md` - Biblioteca completa de prompts
