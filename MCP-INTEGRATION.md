# MCP Integration Guide

Este workspace está diseñado para integrarse con MCP (Model Context Protocol) servers que potencian la automatización GTM.

## MCP Servers Recomendados

### 1. Airtable MCP Server

**Propósito**: Gestionar contactos, campañas, y resultados en Airtable como CRM.

**Instalación**: Ya configurado en este proyecto

**Uso**:

**Bases sugeridas**:

**Base 1: GTM Contacts**
- Table: Contacts
  - Fields: First Name, Last Name, Email, Company, Title, Niche, ICP Score, Status
- Table: Companies
  - Fields: Name, Domain, Size, Industry, Funding Stage

**Base 2: GTM Campaigns**
- Table: Campaigns
  - Fields: Name, Niche, Status, Sent, Open Rate, Reply Rate, Meetings
- Table: Messages
  - Fields: Campaign, Type (Email/LinkedIn), Subject, Body, Performance

**Base 3: GTM Results**
- Table: Replies
  - Fields: Contact, Campaign, Reply Text, Sentiment, Date
- Table: Meetings
  - Fields: Contact, Campaign, Scheduled Date, Status, Outcome

**Comandos disponibles**:
```
# Listar bases
mcp__Airtable_MCP_Server__list_bases

# Buscar contactos
mcp__Airtable_MCP_Server__search_records

# Crear registro
mcp__Airtable_MCP_Server__create_record

# Actualizar registros
mcp__Airtable_MCP_Server__update_records
```

**Ejemplo de uso**:

Cuando creas una campaña, puedes:
1. Crear registro en tabla "Campaigns"
2. Import contacts from CLAY to "Contacts" table
3. Track replies in "Replies" table
4. Update campaign metrics daily

---

### 2. n8n MCP Server

**Propósito**: Automatizar workflows entre CLAY, campaign tools, y este workspace.

**Instalación**: Ya configurado en este proyecto

**Casos de uso**:

**Workflow 1: CLAY → Campaign Tool Sync**
```
Trigger: New row in CLAY table
  ↓
Action: Enrich data
  ↓
Action: Score lead (ICP fit)
  ↓
Filter: Score > 60
  ↓
Action: Add to Smartlead campaign
  ↓
Action: Create record in Airtable
```

**Workflow 2: Reply Detection → Airtable Update**
```
Trigger: New reply detected (webhook from Smartlead)
  ↓
Action: Sentiment analysis (positive/negative/neutral)
  ↓
Action: Update Airtable contact record
  ↓
Action: If positive → Create meeting record
  ↓
Action: Notify team in Slack
```

**Workflow 3: Weekly Campaign Report**
```
Trigger: Every Monday 9am
  ↓
Action: Fetch campaign stats from Smartlead API
  ↓
Action: Update campaign records in Airtable
  ↓
Action: Generate summary report
  ↓
Action: Update campaigns/[id]/results.md file
  ↓
Action: Send report email to team
```

**Comandos disponibles**:
```
# Buscar nodes
mcp__n8n-mcp__search_nodes

# Obtener node info
mcp__n8n-mcp__get_node

# Validar workflow
mcp__n8n-mcp__validate_workflow

# Crear workflow
mcp__n8n-mcp__n8n_create_workflow

# Ejecutar workflow
mcp__n8n-mcp__n8n_test_workflow
```

---

## Flujos de Integración

### Setup Completo: CLAY → Email Tool → Airtable

#### Fase 1: CLAY Export

**En CLAY**:
1. Enriquece y score leads
2. Export to CSV con todos los campos personalizados
3. O usa CLAY webhook para enviar a n8n

#### Fase 2: Import a Campaign Tool

**Opción A: Manual**
- Upload CSV a Smartlead/Instantly
- Map fields correctamente

**Opción B: Automated via n8n**
```javascript
// n8n workflow node
{
  "nodes": [
    {
      "name": "CLAY Webhook",
      "type": "n8n-nodes-base.webhook",
      "parameters": {
        "path": "clay-to-campaign"
      }
    },
    {
      "name": "Transform Data",
      "type": "n8n-nodes-base.function",
      "parameters": {
        "functionCode": "// Map CLAY fields to Smartlead format"
      }
    },
    {
      "name": "Add to Smartlead",
      "type": "n8n-nodes-base.httpRequest",
      "parameters": {
        "url": "https://api.smartlead.ai/api/v1/campaigns/{{campaignId}}/leads",
        "method": "POST"
      }
    },
    {
      "name": "Create Airtable Record",
      "type": "n8n-nodes-base.airtable",
      "parameters": {
        "operation": "create"
      }
    }
  ]
}
```

#### Fase 3: Sync Results to Airtable

**Daily sync workflow**:
1. Fetch campaign stats from Smartlead API
2. Update Airtable campaign record
3. Fetch new replies
4. Create reply records in Airtable
5. Update contact statuses

#### Fase 4: Generate Reports

**Weekly report workflow**:
1. Query Airtable for campaign metrics
2. Calculate week-over-week changes
3. Update `campaigns/[id]/results.md`
4. Generate summary for team

---

## Ejemplo: Automated Campaign Workflow

### Trigger: New Campaign Created

**File**: `campaigns/camp-XXX/config.md` created

**Workflow**:

```
1. Detection
   ↓
   n8n monitors /campaigns folder

2. Parse Config
   ↓
   Extract: campaign name, niche, target size, messages

3. Create Airtable Records
   ↓
   - Create campaign record
   - Set status: "Setup"

4. Notify CLAY Setup Needed
   ↓
   Slack message: "New campaign created - start CLAY setup"

5. Wait for CLAY Export
   ↓
   Webhook: CLAY sends completed list

6. Import to Email Tool
   ↓
   POST to Smartlead API with contacts + messages

7. Update Airtable
   ↓
   - Add contacts to Airtable
   - Link to campaign
   - Set campaign status: "Active"

8. Start Monitoring
   ↓
   Daily sync workflow activated
```

### Trigger: Reply Received

**Webhook**: From Smartlead when prospect replies

**Workflow**:

```
1. Receive Reply
   ↓
   Webhook payload: contact_id, reply_text, timestamp

2. Sentiment Analysis
   ↓
   AI classification: Positive/Neutral/Negative/Referral

3. Update Airtable
   ↓
   - Create reply record
   - Update contact status
   - Increment campaign reply count

4. Route Based on Sentiment
   ↓

   IF Positive:
     - Create meeting record (status: to-book)
     - Notify sales team in Slack
     - Add to high-priority follow-up queue

   IF Neutral (Question/Timing):
     - Assign to "nurture" sequence
     - Schedule follow-up task

   IF Negative:
     - Update contact status: not-interested
     - Remove from active sequences
     - Log objection reason

   IF Referral:
     - Create new contact record for referral
     - Link to original contact
     - Add to priority outreach queue

5. Update Campaign Metrics
   ↓
   Recalculate reply rate, positive rate in Airtable
```

---

## Data Flow Architecture

```
CLIENT DISCOVERY
    ↓
[THIS WORKSPACE]
    ↓
NICHE RESEARCH → /niches/[niche]/
    ↓
CAMPAIGN PLANNING → /campaigns/[id]/config.md
    ↓
CLAY SETUP
    ↓
[Enrichment, AI Research, Scoring]
    ↓
EXPORT VIA WEBHOOK
    ↓
[n8n WORKFLOW]
    ↓
├─→ Smartlead/Instantly (Email sending)
├─→ Expandi/Waalaxy (LinkedIn)
└─→ Airtable (Contact & campaign tracking)
    ↓
RESULTS COLLECTION
    ↓
[n8n DAILY SYNC]
    ↓
├─→ Airtable (Updated metrics)
└─→ This Workspace (campaigns/[id]/results.md)
    ↓
OPTIMIZATION
    ↓
[AI ANALYSIS] → /optimize-campaign
    ↓
ITERATION → Update messages.md
    ↓
[REPEAT]
```

---

## Setup Instructions

### 1. Configure Airtable

**Create bases** following schemas above

**Get API key**:
1. Go to airtable.com/account
2. Generate API key
3. Store securely

**Note Base IDs**:
- Each base has an ID (starts with "app")
- Each table has an ID (starts with "tbl")

### 2. Configure n8n

**Install n8n**:
```bash
npm install -g n8n
n8n start
```

**Import workflows** (placeholder - create your own):
- `clay-to-campaign-sync.json`
- `reply-detection-handler.json`
- `weekly-report-generator.json`

**Set credentials**:
- Airtable API key
- Smartlead API key
- CLAY API key
- Slack webhook (optional)

### 3. Test Integration

**Test 1: CLAY → Airtable**
- Export small list from CLAY
- Trigger n8n workflow
- Verify contacts appear in Airtable

**Test 2: Campaign Tool → Airtable**
- Send test email
- Trigger reply webhook
- Verify reply logged in Airtable

**Test 3: Report Generation**
- Manually trigger weekly report workflow
- Verify `results.md` updated
- Check Slack notification sent

---

## Custom Workflows to Build

### High Priority

1. **CLAY Export Handler**
   - Receives CLAY webhook
   - Validates data quality
   - Routes to campaign tool
   - Creates Airtable records

2. **Reply Processor**
   - Sentiment analysis
   - Auto-categorization
   - Updates CRM
   - Triggers notifications

3. **Daily Metrics Sync**
   - Fetch stats from all tools
   - Update Airtable
   - Generate alerts for issues
   - Update workspace files

### Medium Priority

4. **Lead Scoring Updater**
   - Re-score leads based on engagement
   - Update priorities
   - Route hot leads to sales

5. **Bounce Handler**
   - Detect bounces
   - Remove from active lists
   - Update verification status

6. **Unsubscribe Processor**
   - Log unsubscribes
   - Remove from all campaigns
   - Update global suppression list

### Nice to Have

7. **Competitive Intelligence Tracker**
   - Monitor competitor mentions in replies
   - Log to Airtable
   - Alert team to patterns

8. **Testimonial Collector**
   - Detect positive replies with praise
   - Flag for testimonial request
   - Add to testimonial pipeline

---

## Troubleshooting

### Issue: CLAY Webhook Not Triggering

**Check**:
- CLAY webhook URL correct
- n8n workflow active
- Firewall not blocking

**Fix**:
- Test webhook with manual POST
- Check n8n execution logs

### Issue: Airtable Rate Limits

**Symptom**: 429 errors

**Fix**:
- Add delay nodes in n8n
- Batch operations (max 10 records/request)
- Implement retry logic

### Issue: Data Sync Delays

**Symptom**: Airtable not updating immediately

**Fix**:
- Check n8n workflow execution time
- Optimize API calls
- Consider using webhooks instead of polling

---

## Best Practices

1. **Version Control Workflows**
   - Export n8n workflows regularly
   - Store in this repo (optional `automation/` folder)
   - Document changes

2. **Monitor Costs**
   - Airtable API usage
   - n8n execution time
   - CLAY credits

3. **Error Handling**
   - All n8n workflows should have error branches
   - Log errors to Airtable or file
   - Set up alerts for critical failures

4. **Data Quality**
   - Validate data at each step
   - Handle missing fields gracefully
   - Regular audits of Airtable data

5. **Security**
   - Never commit API keys
   - Use environment variables
   - Rotate keys regularly
   - Limit API key scopes

---

## Airtable Schema Detallado

### Base: GTM Contacts

**Table: `Contacts`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| First Name | Text | Contact first name |
| Last Name | Text | Contact last name |
| Email | Email | Verified email address |
| Company | Link | Link to Companies table |
| Title | Text | Job title |
| LinkedIn | URL | LinkedIn profile URL |
| Niche | Link | Link to Niches (if using) |
| ICP Score | Number | 0-100 fit score |
| Status | Select | active/replied/meeting/closed/not-interested |
| Created Date | Date | When added |

**Table: `Companies`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| Name | Text | Company name |
| Domain | URL | Company website |
| Size | Select | 1-10/11-50/51-200/201-500/500+ |
| Industry | Select | Industry category |
| Funding Stage | Select | Seed/Series A/B/C/Public |
| Tech Stack | Multi-select | Technologies used |
| Contacts | Link | Linked contact records |

### Base: GTM Campaigns

**Table: `Campaigns`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| Name | Text | Campaign name |
| Niche | Link | Target niche |
| Status | Select | active/paused/archived |
| Sent | Number | Total emails sent |
| Opened | Number | Total opens |
| Replied | Number | Total replies |
| Meetings | Number | Meetings booked |
| Open Rate | Formula | Opened/Sent |
| Reply Rate | Formula | Replied/Sent |
| Positive Rate | Formula | Positive replies/Sent |
| Created Date | Date | Campaign creation |
| Launch Date | Date | When launched |

**Table: `Messages`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| Campaign | Link | Parent campaign |
| Type | Select | email/linkedin |
| Step | Number | Sequence step (1, 2, 3...) |
| Subject | Text | Email subject line |
| Body | Long text | Message body |
| Open Rate | Number | This message's open rate |
| Reply Rate | Number | This message's reply rate |

### Base: GTM Results

**Table: `Replies`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| Contact | Link | Who replied |
| Campaign | Link | Which campaign |
| Reply Text | Long text | Full reply content |
| Sentiment | Select | positive/neutral/negative/referral |
| Reply Date | Date | When received |

**Table: `Meetings`**
| Field | Type | Description |
|-------|------|-------------|
| ID | Auto | Primary key |
| Contact | Link | Meeting with |
| Campaign | Link | Source campaign |
| Scheduled Date | Date/Time | When scheduled |
| Status | Select | scheduled/completed/no-show/cancelled |
| Outcome | Select | opportunity/not-a-fit/nurture |
| Notes | Long text | Meeting notes |

---

## Monitoring & Observability

### Key Metrics to Track

**Campaign Level**:
| Metric | Target | Alert Threshold |
|--------|--------|-----------------|
| Open Rate | >50% | <30% |
| Reply Rate | >5% | <2% |
| Positive Rate | >2% | <1% |
| Meeting Rate | >1% | <0.5% |
| Bounce Rate | <3% | >5% |
| Spam Rate | <0.1% | >0.3% |

**System Level**:
| Metric | Monitor | Action |
|--------|---------|--------|
| CLAY Credits | Daily usage | Alert at 80% consumed |
| n8n Executions | Failures | Alert on any failure |
| Airtable API | Rate limits | Throttle if approaching |
| Email Deliverability | Domain reputation | Pause if declining |

### Alerting Rules

**Critical (Immediate Action)**:
- Spam complaint rate >0.5%
- Bounce rate >10%
- Domain blacklisted
- n8n workflow failures
- API authentication errors

**Warning (Review Within 24h)**:
- Reply rate trending down week-over-week
- Open rate <30%
- No positive replies in 200+ sends
- Approaching rate limits

### Logging

**What to Log**:
- All n8n workflow executions (success/failure)
- Campaign status changes
- Reply sentiment classifications
- API errors and retries
- Manual overrides and changes

---

## Security & Privacy

### Data Storage
- Sensitive data in `.md` files should NOT be committed to public repos
- API keys in environment variables only
- MCP credentials secured via provider
- Airtable bases set to private

### Access Control
- Workspace local to user's machine
- MCP servers require authentication
- API keys scoped to minimum permissions
- Regular credential rotation

### Compliance
- **GDPR**: Include unsubscribe links, honor data deletion requests
- **CAN-SPAM**: Physical address in emails, clear sender identification
- **CCPA**: Disclose data collection, allow opt-out
- Document all data processing activities

---

## Scalability

### Multi-Client Setup

```
gtm-workspace/
├── client-001-acme/
│   ├── client/
│   ├── niches/
│   └── campaigns/
├── client-002-techco/
│   ├── client/
│   ├── niches/
│   └── campaigns/
└── shared/
    ├── templates/
    ├── workflows/
    └── .claude/
```

### Large Campaigns (>10,000 contacts)
- Segment into batches of 2,000-5,000
- Separate CLAY tables per batch
- Multiple Airtable bases if needed
- Distributed sending accounts (rotate)
- Stagger sends across days/weeks

### Performance Tips
- Archive completed campaigns quarterly
- Index Airtable views for common queries
- Use webhooks instead of polling where possible
- Cache frequently accessed data
- Regular cleanup of old/bounced contacts

---

## Future Enhancements

**Potential MCPs to Add**:
- **Slack MCP**: Team notifications and collaboration
- **Google Sheets MCP**: For clients who prefer sheets
- **HubSpot/Salesforce MCP**: Enterprise CRM integration
- **OpenAI MCP**: Advanced AI analysis beyond Claygent
- **Notion MCP**: Alternative documentation platform
