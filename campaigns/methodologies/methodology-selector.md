---
type: decision-framework
id: methodology-selector
created: 2026-01-13
updated: 2026-01-13
purpose: help-select-optimal-methodology
---

# Methodology Selector - Decision Framework

Sistema para analizar contexto y recomendar la metodología óptima de cold email.

## Overview

Este framework es usado por el AI agent **methodology-advisor** para:
1. Analizar el contexto del cliente, oferta, nicho y recursos
2. Evaluar cada metodología contra criterios específicos
3. Recomendar la metodología óptima
4. Explicar el razonamiento
5. Presentar alternativas

## Decision Criteria

### 1. Offer Tier Analysis

Basado en "Cold Email Framework.txt" - Offer Tiers:

**Tier 1** (Increíble) - 25-200 contacts = 1 lead:
- MISC offer único + extremadamente valioso
- Innovación real en el mercado
- Casos de uso únicos
- Value prop inigualable

**Tier 2** (Bueno) - 200-500 contacts = 1 lead:
- TikTok Shop, Influencer Marketing
- Product-Market Fit SaaS
- Servicios especializados con track record
- Diferenciación clara

**Tier 3** (Decente) - 500-1,000 contacts = 1 lead:
- Email Marketing, Ad Creative, Cold Email
- Servicios estándares bien ejecutados
- Competencia moderada
- Value prop claro pero no único

**Tier 4** (Malo) - 1,000-10,000 contacts = 1 lead:
- SEO, Cybersecurity, Recruiting
- Servicios commoditizados
- Alta competencia
- Difícil diferenciación

### 2. Asset Availability Check

**Lead Magnets**:
- [ ] Deck/guide estratégico
- [ ] Framework o template
- [ ] Free tool o calculator
- [ ] Análisis personalizado
- [ ] Case study detallado

**Social Proof**:
- [ ] 3+ logos reconocibles en la industria
- [ ] Case studies con métricas
- [ ] Testimonials específicos
- [ ] Press mentions

**AI Research Capability**:
- [ ] Budget para CLAY credits (10-15/contact)
- [ ] Claygent prompts testeados
- [ ] Time para setup AI workflows
- [ ] Know-how técnico

### 3. Target Audience Analysis

**Seniority Level**:
- C-Suite (CEO, CTO, CMO, etc.)
- VP Level
- Director Level
- Manager Level
- Individual Contributor

**Industry Sophistication**:
- Tech/SaaS (muy sofisticado)
- Professional Services (sofisticado)
- E-commerce/Retail (moderado)
- SMB/Local (básico)

**Email Saturation**:
- Alto (>50 cold emails/día)
- Medio (10-50/día)
- Bajo (<10/día)

### 4. Market Context

**Competition Level**:
- Océano rojo (todos hacen cold email)
- Moderado (algunos competitors active)
- Océano azul (poca competencia outbound)

**Category Maturity**:
- Establecido (todos conocen la solución)
- Emergente (educación necesaria)
- Nuevo (crear categoría)

### 5. Resource Assessment

**Time Available**:
- Low (need to launch fast)
- Medium (can invest in setup)
- High (can do deep research)

**Budget**:
- Low (<$500 CLAY/month)
- Medium ($500-$2K/month)
- High (>$2K/month)

**Team Skill**:
- Beginner (first campaign)
- Intermediate (done campaigns before)
- Advanced (GTM expert)

## Decision Tree

```
START
  │
  ├─→ Do you have Tier 1 Offer + strong lead magnet?
  │   ├─ YES → RECOMMEND: Pattern Disrupt
  │   │        Confidence: HIGH
  │   │        Reasoning: Ultra-high value offer deserves value-first approach
  │   │
  │   └─ NO → Continue
  │
  ├─→ Do you have 3+ recognizable logos for social proof?
  │   ├─ YES → Check target seniority
  │   │        ├─ C-Suite → RECOMMEND: Pattern Disrupt
  │   │        │            Reasoning: Too busy for long emails
  │   │        │
  │   │        └─ VP/Director → RECOMMEND: Professional Partnership
  │   │                         Confidence: HIGH
  │   │                         Reasoning: Perfect for B2B, credibility-driven
  │   │
  │   └─ NO → Continue
  │
  ├─→ Can you invest in deep AI research (10-15 credits/contact)?
  │   ├─ YES → Check offer complexity
  │   │        ├─ Complex/Technical → RECOMMEND: Hyper-Personalized
  │   │        │                      Confidence: HIGH
  │   │        │                      Reasoning: Complexity requires relevance
  │   │        │
  │   │        └─ Simple → Check deal size
  │   │                    ├─ High ACV (>$10K) → Hyper-Personalized
  │   │                    └─ Low ACV → Professional Partnership
  │   │
  │   └─ NO → Continue
  │
  └─→ Default recommendation based on best available assets
      ├─ Has any lead magnet → Pattern Disrupt (simplified)
      ├─ Has 1-2 logos → Professional Partnership (light)
      └─ Neither → Professional Partnership (focus on outcomes)
```

## Scoring System

Cada metodología recibe score 0-100 basado en fit al contexto.

### Pattern Disrupt Scoring

```
Base Score: 50

+30 if Tier 1-2 offer
+20 if strong lead magnet exists
+15 if target is C-Suite
+10 if market highly saturated
+10 if have unique value prop
+5 if budget is low (economical method)

-20 if no lead magnet
-15 if offer is Tier 4
-10 if need to explain complex product
-10 if target is junior/operational

Max Score: 100
```

### Professional Partnership Scoring

```
Base Score: 60 (most versatile)

+25 if have 3+ strong logos
+20 if B2B SaaS/Tech company
+15 if target is VP/Director level
+10 if partnership angle makes sense
+10 if established company (not startup)

-20 if no social proof at all
-15 if targeting C-Suite (too long)
-10 if commodity service
-10 if consumer/SMB market

Max Score: 100
```

### Hyper-Personalized Scoring

```
Base Score: 40 (most resource-intensive)

+30 if high ACV (>$10K/year)
+25 if complex/technical offer
+20 if can invest in AI research
+15 if niche/specific segment
+10 if enterprise targets
+10 if long sales cycle

-25 if budget <$500/month
-20 if high-volume needed (>5K contacts)
-15 if simple/commoditized offer
-10 if team lacks AI research skills
-10 if need fast launch (<1 week)

Max Score: 100
```

## Recommendation Output Format

### Template para AI Agent

```
METHODOLOGY RECOMMENDATION FOR {{campaign_name}}

═══════════════════════════════════════

RECOMMENDED: {{methodology_name}}
Confidence: {{High/Medium/Low}}

REASONING:

{{context_analysis}}

KEY FACTORS:
• Offer Tier: {{tier}} - {{offer_description}}
• Assets: {{available_assets}}
• Target: {{seniority}} in {{industry}}
• Resources: {{budget_level}}, {{time_level}}

WHY THIS METHODOLOGY:
{{explanation_of_fit}}

EXPECTED PERFORMANCE:
• Reply Rate: {{estimated_range}}
• Setup Time: {{time_estimate}}
• Cost per Contact: {{cost_estimate}}

═══════════════════════════════════════

ALTERNATIVE OPTIONS:

1. {{alternative_1}}
   Score: {{score}}/100
   Pros: {{pros}}
   Cons: {{cons}}
   Use if: {{scenario}}

2. {{alternative_2}}
   Score: {{score}}/100
   Pros: {{pros}}
   Cons: {{cons}}
   Use if: {{scenario}}

═══════════════════════════════════════

REQUIREMENTS FOR SELECTED METHODOLOGY:

Essential:
[ ] {{requirement_1}}
[ ] {{requirement_2}}
[ ] {{requirement_3}}

Recommended:
[ ] {{nice_to_have_1}}
[ ] {{nice_to_have_2}}

═══════════════════════════════════════

NEXT STEPS:
1. {{step_1}}
2. {{step_2}}
3. {{step_3}}

```

## Real-World Examples

### Example 1: AI Tool for Enterprise

**Context**:
- Offer: AI implementation platform
- Tier: 2 (good)
- Logos: Microsoft, Google, Stripe
- Target: VP Engineering at Series B+ SaaS
- Budget: $2K/month
- ACV: $50K/year

**Analysis**:
```
Pattern Disrupt Score: 45
- No tier 1 offer (-10)
- No specific lead magnet (-20)
- Good logos (+0, not applicable)
= 45/100

Professional Partnership Score: 85
- Excellent logos (+25)
- B2B SaaS context (+20)
- Perfect target seniority (+15)
- Enterprise buyers (+10)
- Tech company (+15)
= 85/100

Hyper-Personalized Score: 75
- High ACV (+30)
- Technical offer (+25)
- Good budget (+20)
- Enterprise targets (+10)
- Complex solution (+0, covered in technical)
= 75/100
```

**RECOMMENDATION**: Professional Partnership
**Confidence**: High
**Reasoning**: Strong logos + perfect target match + B2B context

**Alternative**: Hyper-Personalized if willing to invest in deeper research for even better conversion.

---

### Example 2: TikTok Agency for Fashion Brands

**Context**:
- Offer: TikTok organic growth service
- Tier: 2 (good)
- Lead Magnet: Strategy deck used for Nike (10M views)
- Target: CMO/Head of Marketing at fashion brands
- Budget: $500/month
- ACV: $5K/month

**Analysis**:
```
Pattern Disrupt Score: 95
- Tier 2 offer (+30)
- AMAZING lead magnet (+20)
- C-Suite target (+15)
- Unique value prop (+10)
- E-commerce market (+10)
- Budget-friendly (+5)
- Social proof built-in (+5)
= 95/100

Professional Partnership Score: 60
- Some logos (Nike) (+15)
- Not pure B2B (-5)
- C-Suite too busy for 5-7 lines (-10)
= 60/100

Hyper-Personalized Score: 35
- Low budget for volume needed (-25)
- Simple offer, not complex (-15)
- ACV not high enough (-5)
= 35/100
```

**RECOMMENDATION**: Pattern Disrupt
**Confidence**: Very High
**Reasoning**: Perfect storm - incredible lead magnet + relevant social proof + C-suite targets + tier 2 offer

---

### Example 3: Recruiting Firm for Tech Companies

**Context**:
- Offer: Technical recruiting
- Tier: 4 (bad - commoditized)
- Logos: Some startups, no household names
- Target: HR Directors at mid-size tech companies
- Budget: $300/month
- ACV: $15K placement fee

**Analysis**:
```
Pattern Disrupt Score: 25
- Tier 4 offer (-15)
- No strong lead magnet (-20)
- Commodity service (-10)
= 25/100

Professional Partnership Score: 70
- Can position as partnership (+10)
- Director level perfect (+15)
- B2B service (+10)
- Works with limited budget (+5)
= 70/100 (adjusted for tier 4)

Hyper-Personalized Score: 50
- Can afford some AI research (+10)
- Need differentiation badly (+15)
- Tier 4 needs extra relevance (+10)
- Low budget limits depth (-20)
= 50/100
```

**RECOMMENDATION**: Professional Partnership
**Confidence**: Medium
**Reasoning**: Best option for commodity service - use structure and professionalism to differentiate. Focus on outcomes and process rather than unique offer.

**Alternative**: Hyper-Personalized on small scale (top 20% of ICP) to test if deep personalization can overcome commodity positioning.

## Edge Cases & Special Scenarios

### Scenario A: Startup with No Social Proof

**Context**: New company, no logos, unproven offer

**Recommendation Process**:
1. Can you create a tier 1 lead magnet? → Pattern Disrupt
2. Can you offer free pilot/work? → Pattern Disrupt (free work variant)
3. Neither? → Professional Partnership pero:
   - Focus on personal story
   - Use founder-to-founder angle
   - Lead with outcomes not logos
   - Lower volume, higher personalization

---

### Scenario B: Multiple Buyer Personas

**Context**: Selling to both C-Suite and Directors

**Recommendation Process**:
1. **Segment campaigns by persona**
2. C-Suite → Pattern Disrupt (brevity required)
3. Directors → Professional Partnership (credibility appreciated)
4. **Do NOT mix methodologies in same campaign**

---

### Scenario C: Re-engagement Campaign

**Context**: Previously contacted, no response, trying again after 3+ months

**Recommendation Process**:
1. Original methodology didn't work
2. Try DIFFERENT methodology
3. If used Professional Partnership → Try Pattern Disrupt with new angle
4. If used Pattern Disrupt → Try Hyper-Personalized with deep research
5. New trigger/context is ESSENTIAL

---

### Scenario D: Budget Constraints

**Context**: Want best results but limited budget

**Recommendation Process**:
1. Tier List by Cost:
   - Cheapest: Pattern Disrupt (~$0.10/contact)
   - Medium: Professional Partnership (~$0.30/contact)
   - Expensive: Hyper-Personalized (~$0.80/contact)

2. **Solution**: Tiered approach
   - Top 20% ICP → Hyper-Personalized
   - Next 30% → Professional Partnership
   - Bottom 50% → Pattern Disrupt

## Validation Questions

Before finalizing recommendation, agent MUST ask:

1. **"Do you have a strong lead magnet (deck, guide, tool) ready to share?"**
   - If yes → Pattern Disrupt becomes viable
   - If no → Eliminate Pattern Disrupt

2. **"What logos/social proof can you use?"**
   - 3+ strong logos → Professional Partnership strong candidate
   - 1-2 logos → Can work but less impactful
   - 0 logos → Need alternative approach

3. **"What's your budget for CLAY/AI research per contact?"**
   - >$0.50 → Hyper-Personalized viable
   - $0.20-$0.50 → Professional Partnership ideal
   - <$0.20 → Pattern Disrupt only option

4. **"How complex is your offer to explain?"**
   - Very complex → Hyper-Personalized (need context)
   - Moderate → Professional Partnership (structure helps)
   - Simple → Pattern Disrupt (get to value fast)

5. **"What's your target deal size?"**
   - >$10K → Can invest in personalization
   - $5K-$10K → Medium approach
   - <$5K → Keep it simple and scalable

## Output for `/new-campaign` Command

When invoked, methodology-advisor should present:

```
╔══════════════════════════════════════════════════════════╗
║  METHODOLOGY RECOMMENDATION                              ║
╠══════════════════════════════════════════════════════════╣
║                                                          ║
║  Analyzing your campaign context...                     ║
║                                                          ║
║  ✓ Offer analyzed: Tier 2                               ║
║  ✓ Assets reviewed: 3 strong logos, 1 lead magnet       ║
║  ✓ Target assessed: VP level, B2B SaaS                  ║
║  ✓ Resources evaluated: Medium budget, good skillset    ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝

RECOMMENDED METHODOLOGY:
→ Professional Partnership (Social Proof)

CONFIDENCE: High (85/100)

WHY THIS WORKS FOR YOU:
Your 3 strong logos (Stripe, Notion, Figma) combined with VP-level
targets in B2B SaaS creates perfect context for credibility-driven
approach. This methodology will leverage your social proof while
maintaining professional structure that resonates with this audience.

EXPECTED RESULTS:
• Reply Rate: 3-5%
• Setup Time: 2-3 days
• Cost per Contact: ~$0.30
• Best for: 500-2000 contacts

ALTERNATIVES TO CONSIDER:

1. Pattern Disrupt (Score: 70/100)
   Use if: You can create stronger lead magnet
   Pros: Higher reply rate potential (5-7%), lower cost
   Cons: Requires exceptional lead magnet, less structure

2. Hyper-Personalized (Score: 65/100)
   Use if: Willing to invest 2X in AI research
   Pros: Highest quality replies, best for enterprise
   Cons: Higher cost, slower to scale

═══════════════════════════════════════════════════════════

PROCEED WITH PROFESSIONAL PARTNERSHIP?
[Yes] [No, show me Pattern Disrupt] [No, show me Hyper-Personalized]
```

## Update Based on Results

After campaign runs, methodology-advisor should:

1. **Track actual vs. expected performance**
2. **If >50% below targets**: Recommend methodology switch
3. **If meeting targets**: Recommend optimization within methodology
4. **If exceeding targets**: Document learnings, scale

**Adaptation triggers**:
- Reply rate <2% after 200 contacts → Review methodology fit
- Reply rate 2-3% → Optimize current methodology
- Reply rate >5% → Scale aggressively, don't change

---

**Ver también**:
- `pattern-disrupt-methodology.md`
- `professional-partnership-methodology.md`
- `hyper-personalized-methodology.md`
- `/.claude/skills/methodology-advisor.md`
