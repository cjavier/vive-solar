# GTM Engineering - Architecture Overview

Diagrama de arquitectura del sistema GTM Engineering.

## Data Flow

```
1. CLIENT DISCOVERY
   └─→ Transcript analyzed by AI
       └─→ client/*.md populated
       └─→ niches/*.md created

2. NICHE RESEARCH
   └─→ Web search + AI analysis
       └─→ niches/[niche]/*.md enriched
       └─→ ICP criteria defined

3. CAMPAIGN SETUP
   └─→ Strategy designed by AI
       └─→ campaigns/[id]/config.md
       └─→ CLAY table configured

4. CLAY PROCESSING
   └─→ Contacts sourced
       └─→ Enriched (email, company, AI research)
       └─→ Scored & filtered
       └─→ Exported to campaign tools

5. OUTREACH EXECUTION
   └─→ Emails/LinkedIn messages sent
       └─→ Engagement tracked
       └─→ Replies processed

6. RESULTS COLLECTION
   └─→ Metrics aggregated
       └─→ campaigns/[id]/results.md
       └─→ Airtable updated

7. OPTIMIZATION
   └─→ AI analyzes performance
       └─→ Recommendations generated
       └─→ Messages iterated
       └─→ [LOOP BACK TO STEP 4]
```

## Data Relationships

```
CLIENT (1)
  │
  ├─→ NICHES (N)
  │     ├─→ ICP Criteria
  │     ├─→ Pain Points
  │     └─→ Messaging Angles
  │
  ├─→ ASSETS (N)
  │     ├─→ CTAs
  │     ├─→ Offers
  │     ├─→ Case Studies
  │     └─→ Testimonials
  │
  └─→ CAMPAIGNS (N)
        ├─→ References NICHE (1)
        ├─→ Uses ASSETS (N)
        ├─→ MESSAGES (N)
        │     ├─→ Email Sequence
        │     └─→ LinkedIn Sequence
        └─→ RESULTS (1)
              ├─→ Metrics
              ├─→ Replies Analysis
              └─→ Learnings
```

## AI Agent Hierarchy

```
USER
  │
  ├─→ SLASH COMMANDS (User-facing)
  │     ├─→ /analyze-transcript
  │     ├─→ /research-niche
  │     ├─→ /new-campaign
  │     ├─→ /generate-messages
  │     └─→ /optimize-campaign
  │
  └─→ SKILLS (Specialized agents invoked by commands)
        ├─→ campaign-strategist
        │     ├─ Context: client/, niches/[target]/
        │     └─ Output: campaigns/[id]/config.md
        │
        ├─→ methodology-advisor
        │     ├─ Context: client/, niches/, methodologies/
        │     └─ Output: Methodology recommendation
        │
        ├─→ message-crafter
        │     ├─ Context: config.md, brand-voice.md, assets.md
        │     └─ Output: campaigns/[id]/messages.md
        │
        ├─→ research-analyst
        │     ├─ Context: transcripts/, client/
        │     └─ Output: Updated client/ and niches/
        │
        ├─→ performance-optimizer
        │     ├─ Context: campaigns/[id]/results.md
        │     └─ Output: Recommendations + updated messages
        │
        └─→ clay-architect
              ├─ Context: niches/[niche]/icp.md, Claude.md
              └─ Output: CLAY workflow documentation
```

## Command → Skill Flow

```
/new-campaign
    │
    ├─→ Reads: client/, niches/, campaigns/index.md
    │
    ├─→ Invokes: methodology-advisor skill
    │     └─→ Reads: methodologies/*.md
    │     └─→ Returns: Recommended methodology
    │
    ├─→ User selects methodology
    │
    └─→ Creates: campaigns/[id]/ with config.md

/generate-messages
    │
    ├─→ Reads: campaigns/[id]/config.md (includes methodology)
    │
    ├─→ Invokes: message-crafter skill
    │     └─→ Reads: methodologies/[selected].md
    │     └─→ Reads: templates/email/[methodology]-templates.md
    │
    └─→ Creates: campaigns/[id]/messages.md
```

---

**Detailed Integration**: See `MCP-INTEGRATION.md`

**Methodology**: See `Claude.md`

**Getting Started**: See `GETTING-STARTED.md`
