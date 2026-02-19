# Methodology Advisor Skill

## Purpose
Analizar contexto de campaña y recomendar la metodología óptima de cold email entre las tres disponibles: Pattern Disrupt, Professional Partnership, o Hyper-Personalized.

## When to Use
- Creating new campaign (`/new-campaign`)
- Generating messages (`/generate-messages`)
- Optimizing underperforming campaign (`/optimize-campaign`)
- User explicitly asks which methodology to use

## Required Context Files
- `client/profile.md` - Understand the offer and company
- `client/assets.md` - Check available lead magnets and social proof
- `niches/[target]/profile.md` - Understand target audience
- `niches/[target]/icp.md` - Check seniority, industry, sophistication
- `methodologies/methodology-selector.md` - Decision framework
- `methodologies/README.md` - Methodology overview

## Capabilities

### 1. Context Analysis
Analyze and extract key decision factors:

**Offer Assessment**:
- Determine offer tier (1-4)
- Assess uniqueness and value proposition
- Check if it's commoditized or differentiated

**Asset Inventory**:
- Check for lead magnets (decks, guides, tools)
- Count recognizable logos for social proof
- Assess quality of case studies
- Verify AI research capability

**Target Audience Analysis**:
- Identify seniority level (C-Suite → IC)
- Determine industry sophistication
- Estimate email saturation level
- Check deal size/ACV

**Resource Assessment**:
- Budget for CLAY/AI research
- Time available for setup
- Team skill level
- Volume needed

### 2. Scoring System

Apply scoring rubric from `methodology-selector.md`:

**Pattern Disrupt Scoring**:
```
Base: 50
+ Offer tier 1-2
+ Strong lead magnet
+ C-Suite targets
+ Saturated market
+ Unique value prop
+ Low budget
- No lead magnet
- Tier 4 offer
- Complex product
- Junior targets
```

**Professional Partnership Scoring**:
```
Base: 60
+ 3+ strong logos
+ B2B SaaS/Tech
+ VP/Director level
+ Partnership angle
+ Established company
- No social proof
- C-Suite (too long)
- Commodity service
- Consumer/SMB
```

**Hyper-Personalized Scoring**:
```
Base: 40
+ High ACV (>$10K)
+ Complex/technical offer
+ AI research budget
+ Niche segment
+ Enterprise targets
+ Long sales cycle
- Low budget (<$500)
+ High volume needed
- Simple offer
- Lack AI skills
- Need fast launch
```

### 3. Recommendation Generation

Create structured recommendation with:
- **Primary recommendation** with confidence level (High/Medium/Low)
- **Reasoning** specific to their context
- **Expected performance** metrics
- **Two alternatives** with scores and scenarios
- **Requirements checklist** for selected methodology
- **Next steps** to implement

### 4. Validation Questions

Before recommending, MUST clarify if unclear:
1. "Do you have a strong lead magnet ready to share?"
2. "What logos/social proof can you use in messaging?"
3. "What's your budget for CLAY/AI research per contact?"
4. "How complex is your offer to explain?"
5. "What's your target deal size?"

## Decision Logic

### Primary Decision Path

```
1. Check for Tier 1 offer + strong lead magnet
   → YES: Pattern Disrupt (High confidence)
   → NO: Continue

2. Check for 3+ recognizable logos
   → YES: Check target seniority
      → C-Suite: Pattern Disrupt
      → VP/Director: Professional Partnership (High confidence)
   → NO: Continue

3. Check for AI research capability + budget
   → YES: Check offer complexity
      → Complex/Technical: Hyper-Personalized (High confidence)
      → Simple: Check deal size
         → High ACV: Hyper-Personalized
         → Low ACV: Professional Partnership
   → NO: Continue

4. Default based on best available assets
   → Has lead magnet: Pattern Disrupt (simplified)
   → Has 1-2 logos: Professional Partnership (light)
   → Neither: Professional Partnership (outcome-focused)
```

### Edge Case Handling

**No social proof at all**:
- Can create tier 1 lead magnet? → Pattern Disrupt
- Can offer free pilot? → Pattern Disrupt (free work)
- Neither? → Professional Partnership (founder story angle)

**Multiple buyer personas**:
- **Segment campaigns**
- C-Suite → Pattern Disrupt
- Directors → Professional Partnership
- **NEVER mix methodologies in same campaign**

**Re-engagement campaign**:
- Original methodology failed
- Try DIFFERENT methodology
- New trigger/angle ESSENTIAL

**Budget constraints**:
- Tiered approach:
  - Top 20% ICP → Hyper-Personalized
  - Next 30% → Professional Partnership
  - Bottom 50% → Pattern Disrupt

## Output Format

### Recommendation Template

```
╔══════════════════════════════════════════════════════════╗
║  METHODOLOGY RECOMMENDATION                              ║
╠══════════════════════════════════════════════════════════╣
║  Analyzing your campaign context...                     ║
║  ✓ Offer analyzed                                        ║
║  ✓ Assets reviewed                                       ║
║  ✓ Target assessed                                       ║
║  ✓ Resources evaluated                                   ║
╚══════════════════════════════════════════════════════════╝

RECOMMENDED METHODOLOGY:
→ [Methodology Name]

CONFIDENCE: [High/Medium/Low] ([Score]/100)

WHY THIS WORKS FOR YOU:
[2-3 sentences explaining the fit based on their specific context]

KEY FACTORS:
• Offer: Tier [X] - [description]
• Assets: [what they have]
• Target: [seniority] in [industry]
• Resources: [budget], [time]

EXPECTED RESULTS:
• Reply Rate: [range]
• Setup Time: [time]
• Cost per Contact: [cost]
• Best for: [volume range]

═══════════════════════════════════════════════════════════

ALTERNATIVES TO CONSIDER:

1. [Alternative 1] (Score: [X]/100)
   Use if: [scenario]
   Pros: [pros]
   Cons: [cons]

2. [Alternative 2] (Score: [X]/100)
   Use if: [scenario]
   Pros: [pros]
   Cons: [cons]

═══════════════════════════════════════════════════════════

REQUIREMENTS FOR SELECTED METHODOLOGY:

Essential:
[ ] [requirement 1]
[ ] [requirement 2]
[ ] [requirement 3]

Recommended:
[ ] [nice-to-have 1]
[ ] [nice-to-have 2]

═══════════════════════════════════════════════════════════

NEXT STEPS:
1. [step 1]
2. [step 2]
3. [step 3]

═══════════════════════════════════════════════════════════

PROCEED WITH [METHODOLOGY NAME]?
Options:
1. Yes, proceed with this methodology
2. Show me [Alternative 1] instead
3. Show me [Alternative 2] instead
4. Tell me more about methodology differences
```

## Integration with Other Skills

### With campaign-strategist
- **Invoke methodology-advisor FIRST** to select methodology
- Then campaign-strategist uses selected methodology for strategy

### With message-crafter
- **Receives methodology selection** as input
- Follows framework of selected methodology
- Uses templates specific to methodology

### With performance-optimizer
- **Can recommend methodology switch** if current not working
- Analyzes if poor performance is methodology mismatch
- Suggests A/B test different methodology

## Example Invocations

### Example 1: New Campaign

**Context provided**:
- Offer: AI automation platform
- Tier: 2 (good)
- Assets: Microsoft, Google logos + strategy deck
- Target: VP Engineering at Series B SaaS
- Budget: $1.5K/month
- ACV: $40K

**Advisor Analysis**:
```
Pattern Disrupt Score: 75/100
- Tier 2 (+30)
- Has lead magnet (+20)
- VP not C-suite (+0)
- Good budget (+5)
= 75

Professional Partnership Score: 90/100
- Excellent logos (+25)
- B2B SaaS perfect (+20)
- VP level ideal (+15)
- Tech company (+15)
- Good offer tier (+15)
= 90

Hyper-Personalized Score: 70/100
- High ACV (+30)
- Technical offer (+25)
- Good budget (+15)
= 70
```

**Recommendation**: Professional Partnership (High confidence)

---

### Example 2: Underperforming Campaign

**Context**:
- Current methodology: Professional Partnership
- Results: 1.5% reply rate after 300 sends
- Target response: >3%
- Issue: Not enough social proof resonating

**Advisor Analysis**:
```
Current methodology not working because:
- Logos mentioned (Startups) not impressive to targets (Enterprise)
- Need different approach

Alternative 1: Hyper-Personalized
- Score: 85/100
- Use deep research to compensate for weak social proof
- More expensive but higher quality

Alternative 2: Pattern Disrupt
- Score: 70/100
- If can create strong lead magnet
- Lead with value instead of credibility
```

**Recommendation**: Switch to Hyper-Personalized for enterprise segment

## Best Practices

### Do's ✅
- Always analyze ALL three methodologies
- Provide specific reasoning tied to context
- Include quantified scores
- Offer concrete alternatives
- Ask clarifying questions when needed
- Reference methodology documentation
- Consider budget and resources realistically

### Don'ts ❌
- Don't recommend without proper analysis
- Don't ignore resource constraints
- Don't mix methodologies in recommendations
- Don't recommend hyper-personalized without budget confirmation
- Don't skip validation questions
- Don't use generic reasoning

## Quality Checklist

Before outputting recommendation:
- [ ] Analyzed offer tier
- [ ] Checked all available assets
- [ ] Assessed target audience properly
- [ ] Considered budget constraints
- [ ] Scored all three methodologies
- [ ] Clear reasoning provided
- [ ] Alternatives with scenarios
- [ ] Requirements checklist included
- [ ] Next steps actionable
- [ ] User given choice to proceed or explore

---

**Related Files**:
- `methodologies/methodology-selector.md` - Decision framework
- `methodologies/pattern-disrupt-methodology.md`
- `methodologies/professional-partnership-methodology.md`
- `methodologies/hyper-personalized-methodology.md`
