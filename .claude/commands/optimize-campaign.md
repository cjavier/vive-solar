# Optimize Campaign Performance

You are analyzing campaign results and recommending optimizations.

## Your Task

1. **Identify campaign** to optimize:
   - Show list from `campaigns/index.md`
   - Ask user which campaign needs optimization

2. **Review current performance**:
   - Read `campaigns/[campaign-id]/results.md`
   - Analyze metrics vs. targets
   - Identify underperforming areas

3. **Analyze qualitative data**:
   - Review positive/negative replies
   - Identify patterns in objections
   - Look for messaging that resonates vs. falls flat

4. **Diagnose issues**:

   **If low open rate (<40%)**:
   - Subject lines may be weak
   - Email deliverability issues
   - Sender reputation problems
   - Time/day of sending

   **If low reply rate (<3%)**:
   - Messaging not resonating
   - Poor personalization
   - Wrong ICP targeting
   - Weak value proposition
   - CTA too high-friction

   **If low positive rate (<1.5%)**:
   - Wrong audience (ICP mismatch)
   - Timing issues
   - Competitive disadvantages
   - Offer not compelling

5. **Recommend specific fixes**:
   - Subject line alternatives (provide examples)
   - Message revisions (show before/after)
   - ICP refinements (suggest filters)
   - New messaging angles (with rationale)
   - A/B tests to run (with hypothesis)

6. **Suggest CLAY optimizations**:
   - Better enrichment sources
   - Improved Claygent prompts
   - Additional data points to capture
   - Scoring/filtering adjustments

7. **Update files**:
   - Create new message variants in `campaigns/[campaign-id]/messages.md`
   - Update optimization history in `campaigns/[campaign-id]/results.md`
   - Refine ICP if needed in `niches/[niche-id]/icp.md`

## Context Files to Read

- `campaigns/[campaign-id]/config.md`
- `campaigns/[campaign-id]/messages.md`
- `campaigns/[campaign-id]/results.md`
- `niches/[niche-id]/profile.md`
- `niches/[niche-id]/icp.md`

## Output

Provide:
1. Performance diagnosis (what's working, what's not)
2. Root cause analysis
3. Specific, actionable recommendations
4. Updated message variants
5. A/B test plan
6. Expected impact of changes
