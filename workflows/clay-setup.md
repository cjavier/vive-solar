# CLAY Setup Workflow

Guía paso a paso para configurar un workflow de CLAY para una nueva campaña.

## Pre-requisitos

Antes de empezar en CLAY, asegúrate de tener:
- [ ] ICP definido en `niches/[niche]/icp.md`
- [ ] Estrategia de research en `niches/[niche]/research.md`
- [ ] Configuración de campaña en `campaigns/[id]/config.md`
- [ ] Cuenta CLAY con créditos suficientes
- [ ] Acceso a fuentes de datos (Apollo, Sales Nav, etc.)

## Paso 1: Sourcing de Contactos

### 1.1 Crear Nueva Tabla en CLAY

1. Nombre: `[Campaign-ID] - [Niche Name] - [Date]`
2. Descripción: Link a campaign config file

### 1.2 Configurar Fuente de Datos

**Opción A: LinkedIn Sales Navigator**
```
Filters:
- Geography: [From ICP]
- Industry: [From ICP]
- Company Headcount: [From ICP]
- Job Title: [From ICP]
- Seniority Level: [From ICP]
- Keywords: [From ICP]
```

**Opción B: Apollo.io**
```
Filters:
- Location: [Countries/States]
- Industry & Keywords: [Industries]
- # Employees: [Range]
- Revenue: [Range]
- Job Titles: [Titles]
- Management Level: [Levels]
- Technologies: [Tech stack from ICP]
```

**Target**: [X contacts] initially

### 1.3 Import a CLAY

- Si Sales Nav: Use "Import from Sales Navigator Search"
- Si Apollo: Export CSV → Import to CLAY
- Verificar que se importaron los campos básicos:
  - First Name, Last Name
  - Job Title, Company Name
  - LinkedIn URL

## Paso 2: Enrichment - Email Finding

### 2.1 Setup Email Waterfall

**Proveedor 1: Hunter.io**
- Input: First Name, Last Name, Company Domain
- Timeout: 30s
- Output column: `Email_Hunter`

**Proveedor 2: Snov.io** (si Hunter falla)
- Input: First Name, Last Name, Company Domain
- Timeout: 30s
- Output column: `Email_Snov`

**Proveedor 3: RocketReach** (si ambos fallan)
- Input: First Name, Last Name, LinkedIn URL
- Timeout: 45s
- Output column: `Email_RocketReach`

### 2.2 Consolidar Email en una Columna

Formula:
```
if {{Email_Hunter}} is not empty
  return {{Email_Hunter}}
else if {{Email_Snov}} is not empty
  return {{Email_Snov}}
else if {{Email_RocketReach}} is not empty
  return {{Email_RocketReach}}
else
  return null
```

Output column: `Email`

**Expected success rate**: ~70%

## Paso 3: Email Verification

### 3.1 Verificar con ZeroBounce o NeverBounce

- Input: `Email` column
- Timeout: 20s
- Output: `Email_Status`

### 3.2 Filter Válidos

Keep only:
- Status = "valid" or "catch-all" (decidir según riesgo)
- Remove: "invalid", "disposable", "unknown"

**Expected retention**: ~85% of found emails

## Paso 4: Company Enrichment

### 4.1 Enrich via Clearbit o PeopleDataLabs

Input: Company Domain

Get:
- Employee count (verify ICP fit)
- Revenue estimate
- Funding stage
- Technologies used
- Industry tags
- LinkedIn company URL

Output columns:
- `Company_Size`
- `Company_Revenue`
- `Company_Funding`
- `Company_Tech_Stack`

### 4.2 Validate ICP Fit

Check:
- Company size matches ICP range
- Industry matches target
- Tech stack includes/excludes expected tools

Create column: `ICP_Firmographic_Score` (0-40 points)

## Paso 5: AI Research (Claygent)

### 5.1 Personalized Hook Generation

**Prompt**:
```
Visit {{LinkedIn_URL}} and find ONE recent thing (last 30 days):
- A post they made
- An achievement
- A topic they're discussing

Write a 1-sentence personalized opening line that:
- References this specific detail
- Relates to [problem area]
- Sounds natural

Max 20 words. If no recent activity, return "NONE".
```

**Settings**:
- Timeout: 45s
- Model: GPT-4 (for quality)
- Output column: `Personalized_Hook`

**Expected success**: ~50%

### 5.2 Pain Point Analysis

**Prompt**:
```
Based on {{Job_Title}} at a {{Company_Size}}-person {{Industry}} company:

What is their likely #1 challenge with [problem area]?

Return format:
Pain: [one specific sentence]
Urgency: [High/Medium/Low]
```

**Settings**:
- Timeout: 30s
- Output column: `Pain_Point`

### 5.3 Company Buying Signals

**Prompt**:
```
Search recent news about {{Company_Name}}:

Look for:
- Funding/acquisition
- Rapid hiring
- Product launch
- Market expansion

Return:
Signal: [what you found]
Evidence: [brief proof]

If nothing found, return "NONE".
```

**Settings**:
- Timeout: 45s
- Output column: `Buying_Signal`

## Paso 6: Scoring & Filtering

### 6.1 Create ICP Fit Score

**Firmographic Score (0-40)**:
```
score = 0

// Company size
if Company_Size in [ideal range]: score += 15
else if Company_Size in [acceptable range]: score += 8

// Industry
if Industry matches [primary]: score += 10
else if Industry matches [secondary]: score += 5

// Funding stage
if Funding_Stage in [target]: score += 10
else if Funding_Stage in [acceptable]: score += 5

// Location
if Location in [primary]: score += 5
else if Location in [secondary]: score += 2

return score
```

**Behavioral Score (0-30)**:
```
score = 0

// Tech stack
if uses [complementary tool]: score += 10
if NOT using [competitor]: score += 5

// Buying signals
if Buying_Signal != "NONE": score += 15

return score
```

**Data Quality Score (0-30)**:
```
score = 0

if Email_Status = "valid": score += 15
if Personalized_Hook != "NONE": score += 10
if Pain_Point exists: score += 5

return score
```

**Total ICP Score** = Firmographic + Behavioral + Data Quality

### 6.2 Filter por Score

Keep only leads where:
- `Total_ICP_Score >= 60`
- `Email_Status = "valid"`
- Opcional: `Personalized_Hook != "NONE"` (si quieres solo highly personalized)

## Paso 7: Personalization Assembly

### 7.1 Map Case Studies

Based on `Industry` and `Company_Size`, assign:
- `Relevant_Case_Study` → from `client/assets.md`
- `Testimonial` → from `client/assets.md`

### 7.2 Assign CTA

Based on `Seniority` and `Buying_Signal`:
- High seniority + strong signal → Demo CTA
- Lower seniority or weak signal → Resource CTA

Output: `CTA_Link`

### 7.3 Create Fallbacks

For each personalization field, create fallback:

```
Personalized_Hook_Final =
  if Personalized_Hook != "NONE"
    use Personalized_Hook
  else
    use "[Generic hook based on job title]"

Pain_Point_Final =
  if Pain_Point exists
    use Pain_Point
  else
    use "[Generic pain point for niche]"
```

## Paso 8: Export to Campaign Tool

### 8.1 Field Mapping

Map CLAY columns to campaign tool fields:

| CLAY Column | Campaign Tool Field |
|-------------|-------------------|
| First_Name | first_name |
| Last_Name | last_name |
| Email | email |
| Company_Name | company |
| Job_Title | title |
| Personalized_Hook_Final | custom_field_1 |
| Pain_Point_Final | custom_field_2 |
| Relevant_Case_Study | custom_field_3 |
| CTA_Link | custom_field_4 |

### 8.2 Export Settings

**Smartlead / Instantly**:
- Format: CSV
- Include all mapped fields
- Add to campaign: [Campaign Name]
- Add to sequence: [Sequence ID]

### 8.3 Monitor Sync

- Verify contact count matches
- Check sample contacts for data quality
- Confirm personalization variables populated

## Paso 9: Quality Assurance

### 9.1 Sample Check

Review 10-20 random contacts:
- [ ] Email looks valid
- [ ] Personalization makes sense
- [ ] ICP criteria met
- [ ] All variables populated

### 9.2 Send Test Emails

Send to yourself with sample data:
- [ ] Variables render correctly
- [ ] Links work
- [ ] Formatting looks good
- [ ] Mobile-friendly

## Paso 10: Launch

### 10.1 Start with Test Batch

- Send to 50-100 contacts first
- Monitor for 3-5 days
- Check:
  - Deliverability (bounce rate <5%)
  - Open rate (target >40%)
  - Reply rate (target >3%)

### 10.2 Analyze & Adjust

If test batch performs well:
- Scale to full list
- Maintain daily sending limits

If test batch underperforms:
- Pause and diagnose
- Adjust messaging or targeting
- Re-test before scaling

## Troubleshooting

### Low Email Find Rate (<60%)
- Add more email providers
- Check if LinkedIn profiles are complete
- Try company domain patterns
- Use phone as alternative channel

### High Bounce Rate (>5%)
- Strengthen email verification
- Remove catch-all emails
- Check data freshness
- Verify syntax validation

### Poor Personalization (<40%)
- Simplify Claygent prompts
- Increase timeouts
- Accept lower bar for personalization
- Improve fallback messaging

### Slow Processing
- Review parallelization settings
- Reduce timeout limits
- Remove non-essential enrichment
- Process in smaller batches

## Cost Estimation

Typical CLAY credit usage per contact:
- Email finding: 1-3 credits
- Email verification: 1 credit
- Company enrichment: 1-2 credits
- Claygent research: 5-15 credits (3 prompts)

**Total**: ~10-25 credits per fully enriched contact

**Budget**: For 1000 contacts = 10,000-25,000 credits

## Documentation

Document in `campaigns/[id]/config.md`:
- CLAY table link
- Exact filters used
- Prompts used (copy-paste)
- Success rates at each step
- Final list size
- Issues encountered
- Optimizations made

---

**Next**: `workflows/campaign-creation.md`
