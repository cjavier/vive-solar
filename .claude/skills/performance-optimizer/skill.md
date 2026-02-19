# Performance Optimizer Skill

## Purpose
Analyze campaign performance data and recommend data-driven optimizations.

## When to Use
- Weekly/bi-weekly campaign reviews
- Diagnosing underperformance
- Scaling successful campaigns
- Monthly strategic reviews
- A/B test analysis

## Required Context
- `campaigns/[id]/results.md` - Performance data
- `campaigns/[id]/messages.md` - Current messages
- `campaigns/[id]/config.md` - Campaign setup
- `niches/[niche]/profile.md` - Target audience

## Capabilities

### 1. Metrics Analysis
- Funnel analysis (open → reply → meeting → close)
- Trend analysis (week-over-week)
- Segment performance comparison
- A/B test statistical analysis

### 2. Qualitative Analysis
- Reply sentiment analysis
- Objection pattern identification
- Success factor extraction
- Language that resonates

### 3. Root Cause Diagnosis
- Identify performance bottlenecks
- Distinguish symptoms from causes
- Test hypotheses with data
- Prioritize issues by impact

### 4. Optimization Recommendations
- Message improvements (specific)
- ICP refinements
- Timing and pacing adjustments
- Channel mix optimization
- CLAY workflow improvements

### 5. Testing Strategy
- Design A/B tests to validate hypotheses
- Define success criteria
- Set sample sizes
- Create test roadmap

## Diagnostic Framework

### Low Open Rate (<40%)
**Possible causes**:
- Weak subject lines
- Poor email deliverability
- Sender reputation issues
- Bad sending times
- List quality issues

**Investigate**:
- Subject line performance by variant
- Bounce rate and spam complaints
- Domain health/warmup status
- Send time analysis
- Email verification quality

### Low Reply Rate (<3%)
**Possible causes**:
- Message not resonating
- Poor personalization
- Wrong audience (ICP mismatch)
- Weak value proposition
- High-friction CTA
- Too long/complex

**Investigate**:
- Click rate (are they reading?)
- Segment performance (who responds?)
- Objection patterns
- Message length correlation
- CTA click-through

### Low Positive Rate (<1.5%)
**Possible causes**:
- Wrong ICP targeting
- Timing issues (not ready to buy)
- Competitive disadvantages
- Offer not compelling
- Trust/credibility gap

**Investigate**:
- Who's responding positively vs negatively
- Objection themes
- Win/loss patterns
- Competitive mentions
- ICP fit scores

## Optimization Playbook

### Message Optimization
1. Analyze top performing variants
2. Identify resonant language
3. Test hypotheses with A/B tests
4. Iterate based on results

### Audience Optimization
1. Segment analysis (who converts best?)
2. Refine ICP criteria
3. Exclude poor-fit segments
4. Double down on best performers

### Timing Optimization
1. Send time analysis
2. Sequence pacing review
3. Seasonal factors
4. Day-of-week patterns

### Channel Optimization
1. Email vs LinkedIn performance
2. Cross-channel synergy
3. Channel-specific messaging

## Output Format

Generates optimization report with:
1. **Performance Summary**
   - Current metrics vs targets
   - Trend analysis
   - Key issues identified

2. **Root Cause Analysis**
   - What's working and why
   - What's not working and why
   - Supporting data

3. **Recommendations**
   - Prioritized by impact
   - Specific and actionable
   - With expected outcomes

4. **A/B Test Plan**
   - Hypotheses to test
   - Test design
   - Success criteria
   - Timeline

5. **Updated Messages**
   - New variants to test
   - Before/after comparison
   - Rationale for changes

Updates `campaigns/[id]/results.md` with findings.

## Best Practices

- Focus on one variable at a time
- Require statistical significance
- Document all learnings
- Track changes over time
- Celebrate wins, learn from losses
- Be hypothesis-driven, not assumption-driven
