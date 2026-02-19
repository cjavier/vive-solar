# Create New GTM Campaign

You are helping create a new Go-To-Market campaign using CLAY for outreach.

## Your Task

### PHASE 1: Information Gathering

1. **Ask clarifying questions** about:
   - Which niche is this campaign targeting? (show available niches from `niches/index.md`)
   - What's the campaign objective? (meetings, demos, downloads, etc.)
   - Which channels? (Email, LinkedIn, or both)
   - What's the target deal size/ACV?
   - What's your budget for CLAY/AI research per contact?

### PHASE 2: Methodology Selection (CRITICAL)

2. **Invoke methodology-advisor skill**:
   - Read all context files (client, niche, assets)
   - Analyze offer tier, assets, target audience, resources
   - Score all three methodologies
   - Present recommendation with reasoning
   - **REQUIRE USER TO SELECT METHODOLOGY** - do NOT proceed without selection

3. **Get user confirmation**:
   - User MUST explicitly choose one of:
     1. Recommended methodology
     2. Alternative methodology 1
     3. Alternative methodology 2
   - Do NOT default or auto-select

### PHASE 3: Campaign Setup

4. **Create campaign folder** in `campaigns/`:
   - Use naming convention: `camp-XXX-[descriptive-name]/`
   - Increment campaign ID based on existing campaigns

5. **Copy and customize templates**:
   - `config.md` - Fill in based on user answers + **selected methodology**
   - `messages.md` - Will be generated in next step
   - `results.md` - Set up with targets

6. **Link to niche**:
   - Reference the correct niche folder
   - Pull ICP criteria from niche profile
   - Use pain points and messaging angles from niche research

7. **Suggest CLAY setup** (based on methodology):
   - **Pattern Disrupt**: Minimal personalization, low CLAY cost
   - **Professional Partnership**: Light AI research for triggers
   - **Hyper-Personalized**: Full AI research workflow
   - Recommend data sources based on ICP
   - Suggest Claygent prompts specific to methodology
   - Outline enrichment workflow

8. **Update indexes**:
   - Add campaign to `campaigns/index.md`
   - Link campaign in relevant niche profile
   - **Document selected methodology in campaign index**

9. **Recommend assets** (based on methodology):
   - **Pattern Disrupt**: Focus on lead magnets
   - **Professional Partnership**: Focus on logos/social proof
   - **Hyper-Personalized**: Focus on case studies with details
   - Suggest which CTAs, case studies, and testimonials to use from `client/assets.md`

### PHASE 4: Next Steps

10. **Guide user to message generation**:
    - Explain that messages will be created using `/generate-messages`
    - Messages will follow the selected methodology framework
    - Provide preview of what to expect

## Context Files to Read

### Required (Always Read)
- `client/profile.md` - Client information and offer
- `client/assets.md` - Available CTAs, proof points, lead magnets
- `client/brand-voice.md` - Tone and messaging guidelines
- `niches/index.md` - Available niches
- `niches/[target-niche]/profile.md` - Niche details
- `niches/[target-niche]/icp.md` - ICP criteria
- `campaigns/index.md` - Existing campaigns

### Methodology Files (For Selection)
- `methodologies/README.md` - Methodology overview
- `methodologies/methodology-selector.md` - Decision framework
- `methodologies/pattern-disrupt-methodology.md` - Pattern Disrupt details
- `methodologies/professional-partnership-methodology.md` - Professional Partnership details
- `methodologies/hyper-personalized-methodology.md` - Hyper-Personalized details

## Critical Rules

**MANDATORY**:
1. ✅ **MUST invoke methodology-advisor skill before proceeding**
2. ✅ **MUST get explicit user selection of methodology**
3. ✅ **MUST document selected methodology in campaign config**
4. ✅ **MUST tailor CLAY setup to selected methodology**
5. ✅ **MUST NOT auto-select or default to any methodology**

**NEVER**:
- ❌ Skip methodology selection
- ❌ Auto-select methodology without user confirmation
- ❌ Mix frameworks from different methodologies
- ❌ Generate messages in this command (use `/generate-messages` for that)

## Output

Create a complete campaign setup with:
- Selected methodology documented
- Config file customized for methodology
- CLAY setup tailored to methodology requirements
- Assets recommended based on methodology
- Clear next steps for message generation
