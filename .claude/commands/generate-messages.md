# Generate Campaign Messages

You are generating personalized outreach messages for a GTM campaign following the selected methodology framework.

## Your Task

### PHASE 1: Context Gathering

1. **Identify the campaign**:
   - Ask user which campaign (or show list from `campaigns/index.md`)
   - Or ask for campaign parameters if creating new messages

2. **Gather context** by reading:
   - `campaigns/[campaign-id]/config.md` - **CRITICAL: Read selected methodology**
   - `niches/[niche-id]/profile.md` - Target niche
   - `niches/[niche-id]/icp.md` - Ideal customer profile
   - `niches/[niche-id]/research.md` - Research and insights
   - `client/assets.md` - Available CTAs and proof points
   - `client/brand-voice.md` - Tone and style guidelines

### PHASE 2: Methodology Framework (CRITICAL)

3. **Identify selected methodology** from campaign config:
   - **Pattern Disrupt** → Follow Pattern Disrupt framework
   - **Professional Partnership** → Follow Professional Partnership framework
   - **Hyper-Personalized** → Follow Hyper-Personalized framework

4. **Invoke message-crafter skill**:
   - Pass campaign context
   - Pass selected methodology
   - Let skill handle methodology-specific message generation
   - Skill will follow the exact framework for chosen methodology

### PHASE 3: Message Generation

5. **Generate message sequences** following methodology constraints:

   **If Pattern Disrupt**:
   - Email 1: <50 words, lead with value/lead magnet
   - Email 2: Follow-up on lead magnet offer
   - Email 3: Additional value or case study
   - Email 4: Breakup with final value offer
   - Structure: `{{first_name}} – created {{Lead Magnet}} for {{company_name}}...`

   **If Professional Partnership**:
   - Email 1: 5-7 lines following 5-part structure
     1. Intro with social proof
     2. Context/Personalization
     3. USP/Results
     4. The Ask
     5. CTA
   - Email 2-4: Structured follow-ups maintaining professionalism
   - Include signature with 1-line USP + links

   **If Hyper-Personalized**:
   - Email 1: 65-75 words, personalized relevance framework
     1. Personalized pain point question
     2. Relevant solution
     3. Social proof
     4. Implementation CTA
   - Email 2-4: AI research-driven follow-ups
   - Heavy CLAY integration for persona-specific triggers

6. **Create personalization variables** appropriate to methodology:

   **Pattern Disrupt**:
   - `{{first_name}}`, `{{company_name}}`
   - `{{lead_magnet_name}}`, `{{lead_magnet_outcome}}`
   - `{{case_study_company}}`, `{{case_study_result}}`
   - `{{timeframe}}`

   **Professional Partnership**:
   - `{{first_name}}`, `{{company_name}}`
   - `{{logo_1}}`, `{{logo_2}}`, `{{logo_3}}`
   - `{{recent_trigger}}` (funding, launch, hiring)
   - `{{outcome_metric}}`, `{{timeframe}}`
   - `{{partnership_angle}}`

   **Hyper-Personalized**:
   - `{{first_name}}`, `{{company_name}}`, `{{job_title}}`
   - `{{personalized_pain_point}}` (from AI research)
   - `{{recent_company_activity}}` (from AI research)
   - `{{persona_specific_trigger}}` (from AI research)
   - `{{relevant_social_proof}}`, `{{implementation_cta}}`

7. **Create A/B test variants** within methodology constraints:
   - Pattern Disrupt: 2-3 lead magnet angles, different value props
   - Professional Partnership: 2-3 social proof combinations, different triggers
   - Hyper-Personalized: 2-3 pain point angles, different research insights

8. **Follow brand voice** guidelines strictly

9. **Update or create** `campaigns/[campaign-id]/messages.md`

## Methodology-Specific Principles

### Pattern Disrupt Principles:
- Email MUST be <50 words
- Lead with value, NOT pitch
- Focus on lead magnet or free offer
- Zero filler words
- Pattern disrupt in preview text
- Reciprocity-based psychology

### Professional Partnership Principles:
- 5-7 lines (5-part structure)
- ~100 words max
- Lead with social proof (logos)
- Professional, structured tone
- Clear credibility anchors
- Partnership/collaboration angle

### Hyper-Personalized Principles:
- 65-75 words
- Personalized relevance (not generic personalization)
- AI research-driven pain points
- Persona-specific triggers
- Demonstrate deep research
- Question format to engage

## Critical Rules

**MANDATORY**:
1. ✅ **MUST read selected methodology from campaign config**
2. ✅ **MUST invoke message-crafter skill with methodology parameter**
3. ✅ **MUST follow exact framework of selected methodology**
4. ✅ **MUST stay within word count constraints**
5. ✅ **MUST use methodology-appropriate personalization**

**NEVER**:
- ❌ Mix frameworks from different methodologies
- ❌ Exceed word count limits for methodology
- ❌ Use generic templates without methodology context
- ❌ Ignore selected methodology in favor of "best practices"

## Output

Complete message sequences following the selected methodology framework, ready to implement in email tool and LinkedIn automation.

Sequences must include:
- Methodology name clearly stated
- Framework structure followed
- All required personalization variables
- A/B test variants within methodology
- CLAY integration notes specific to methodology
