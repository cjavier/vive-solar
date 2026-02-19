# Message Crafter Skill

## Purpose
Generate high-converting, personalized outreach messages for email and LinkedIn campaigns following the selected methodology framework.

## When to Use
- Writing new campaign message sequences
- Creating A/B test variants
- Developing reply templates
- Optimizing underperforming messages

## Required Context
- `campaigns/[id]/config.md` - **Campaign strategy + SELECTED METHODOLOGY**
- `methodologies/[selected-methodology].md` - **Methodology framework to follow**
- `client/brand-voice.md` - Tone and style
- `niches/[niche]/profile.md` - Target audience
- `niches/[niche]/research.md` - Pain points and language
- `client/assets.md` - CTAs and proof points

## Capabilities

### 1. Methodology-Specific Email Sequences
Generate sequences following the exact framework of selected methodology:

**Pattern Disrupt Methodology**:
- Ultra-short emails (<50 words)
- Lead magnet-first approach
- Value-before-pitch sequences
- Reciprocity-driven follow-ups
- Framework: `{{first_name}} – created {{Lead Magnet}} for {{company_name}}...`

**Professional Partnership Methodology**:
- Structured 5-part emails (5-7 lines)
- Social proof-led sequences
- Professional, credibility-driven
- Partnership-angle follow-ups
- Framework: Intro → Context → USP → Ask → CTA

**Hyper-Personalized Methodology**:
- AI research-driven (65-75 words)
- Personalized relevance sequences
- Persona-specific pain point focus
- Deep research follow-ups
- Framework: Pain Question → Solution → Proof → Implementation CTA

### 2. LinkedIn Messages
- Connection request notes (methodology-adapted)
- Post-acceptance messages
- InMail templates following selected methodology
- Engagement-based approaches

### 3. Reply Handling
- Positive reply responses
- Objection handling (methodology-specific)
- Timing objection templates
- Referral request templates

### 4. Methodology-Appropriate Personalization
- CLAY variable mapping per methodology
- AI-generated line integration (depth varies by methodology)
- Dynamic content blocks
- Fallback strategies

### 5. A/B Testing Within Methodology
- Hook variations (within methodology constraints)
- Angle testing appropriate to methodology
- CTA variations matching methodology style
- Asset emphasis (lead magnets vs logos vs AI research)

## Message Framework by Methodology

### Pattern Disrupt Framework

```
[FIRST_NAME] – created a [LEAD MAGNET] for [COMPANY_NAME]
covering the [MECHANISM/STRATEGY] we implemented to help
[CLIENT FROM SAME INDUSTRY], [CLIENT_NAME], generate [RESULT]
within the last [TIMEFRAME].

May I share?

---
Word Count: <50 words
Focus: Value-first, no pitch
Asset: Lead magnet required
```

### Professional Partnership Framework

```
1. [INTRO WITH SOCIAL PROOF]
   "I'm [NAME] at [COMPANY]. We've helped [LOGO1], [LOGO2], [LOGO3]..."

2. [CONTEXT/PERSONALIZATION]
   "Saw your [RECENT_TRIGGER]—congrats..."

3. [USP/RESULTS]
   "We've delivered [OUTCOME_METRIC] in [TIMEFRAME]..."

4. [THE ASK]
   "We have an idea for a collaboration..."

5. [CTA]
   "Open to a quick 10-minute call?"

---
Word Count: 5-7 lines (~100 words)
Focus: Credibility + structure
Asset: Strong logos required
```

### Hyper-Personalized Framework

```
[FIRST_NAME] – [RELEVANT & PERSONALIZED PAIN POINT QUESTION?]

[RELEVANT & PERSONALIZED PAIN POINT SOLUTION]

[SOCIAL PROOF FOR PROOF OF CONCEPT]

[IMPLEMENTATION CTA]

---
Word Count: 65-75 words
Focus: AI research + persona relevance
Asset: Deep AI research required
```

## Personalization Levels by Methodology

### Pattern Disrupt Personalization
**Basic Variables**:
- `{{first_name}}`, `{{company_name}}`
- `{{lead_magnet_name}}`, `{{case_study_company}}`
- `{{result}}`, `{{timeframe}}`

**NO AI research needed** - Keep costs low, focus on value offer

---

### Professional Partnership Personalization
**Standard Variables**:
- `{{first_name}}`, `{{company_name}}`
- `{{logo_1}}`, `{{logo_2}}`, `{{logo_3}}`
- `{{recent_trigger}}` (funding, launch, hiring)
- `{{outcome_metric}}`, `{{partnership_angle}}`

**Light AI research** - Only for triggers/context, not deep personalization

---

### Hyper-Personalized Personalization
**Advanced Variables (AI Research Required)**:
- `{{first_name}}`, `{{company_name}}`, `{{job_title}}`
- `{{personalized_pain_point}}` ← From Claygent research
- `{{recent_company_activity}}` ← From Claygent research
- `{{persona_specific_trigger}}` ← From Claygent research
- `{{relevant_social_proof}}`, `{{technical_context}}`

**Heavy AI research** - 10-15 CLAY credits/contact for deep context

---

## Best Practices by Methodology

### Pattern Disrupt Best Practices
- ✅ Keep Email 1 under 50 words (STRICT)
- ✅ Lead with lead magnet, NOT pitch
- ✅ One simple CTA: "May I share?"
- ✅ Zero filler words
- ✅ Pattern disrupt in preview text
- ✅ Focus on value/reciprocity
- ❌ NO long explanations
- ❌ NO feature dumping
- ❌ NO asking for meetings in Email 1

### Professional Partnership Best Practices
- ✅ Follow 5-part structure exactly
- ✅ Lead with social proof (logos first)
- ✅ 5-7 lines, ~100 words max
- ✅ Professional, structured tone
- ✅ Partnership/collaboration angle
- ✅ Include minimalist signature
- ❌ NO informal language
- ❌ NO skipping structure parts
- ❌ NO generic "we're different" claims

### Hyper-Personalized Best Practices
- ✅ Keep 65-75 words (sweet spot)
- ✅ Lead with personalized pain question
- ✅ Demonstrate deep research
- ✅ Persona-specific language
- ✅ Relevant social proof (not all logos)
- ✅ Implementation-focused CTA
- ❌ NO generic personalization ("I saw your LinkedIn")
- ❌ NO surface-level triggers
- ❌ NO wasting AI research on obvious info

## Output Format

Generates `campaigns/[id]/messages.md` with:
- **Selected methodology clearly stated**
- Complete email sequence following methodology framework
- LinkedIn sequence (methodology-adapted)
- Reply templates
- Subject line variants (methodology-appropriate)
- Personalization strategy (methodology-specific)
- A/B test variants (within methodology constraints)
- CLAY setup notes for methodology
- Performance tracking section

## Quality Checks by Methodology

### Pattern Disrupt Quality Checks:
- [ ] Email 1 is <50 words (STRICT)
- [ ] Leads with lead magnet/value offer
- [ ] Zero filler words
- [ ] No pitch in Email 1
- [ ] Pattern disrupt in preview
- [ ] Simple CTA ("May I share?")
- [ ] Follows brand voice
- [ ] Lead magnet asset confirmed available

### Professional Partnership Quality Checks:
- [ ] Follows 5-part structure exactly
- [ ] Email is 5-7 lines (~100 words)
- [ ] Leads with social proof (logos)
- [ ] Professional, structured tone
- [ ] Partnership angle present
- [ ] Signature includes 1-line USP + links
- [ ] Recent trigger/context included
- [ ] 3+ strong logos confirmed available

### Hyper-Personalized Quality Checks:
- [ ] Email is 65-75 words
- [ ] Leads with personalized pain question
- [ ] Demonstrates AI research depth
- [ ] Uses persona-specific language
- [ ] Relevant (not all) social proof
- [ ] Implementation-focused CTA
- [ ] All AI research variables mapped in CLAY
- [ ] Claygent prompts documented
- [ ] Budget confirmed for AI research (10-15 credits/contact)

## Critical Rules

**MANDATORY**:
1. ✅ **MUST read selected methodology from campaign config**
2. ✅ **MUST follow exact framework of selected methodology**
3. ✅ **MUST stay within word count constraints**
4. ✅ **MUST use methodology-appropriate personalization**
5. ✅ **MUST validate required assets exist (lead magnet, logos, AI budget)**

**NEVER**:
- ❌ Mix frameworks from different methodologies
- ❌ Exceed word count limits
- ❌ Use methodology without required assets
- ❌ Generate generic templates ignoring methodology
- ❌ Skip methodology-specific quality checks
