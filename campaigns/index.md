---
type: campaign-index
created: 2026-01-13
updated: 2026-01-13
---

# Campaigns Index

Registro central de todas las campañas GTM activas, pausadas y archivadas.

## Active Campaigns

### [CAMP-001] - [Campaign Name]
- **Status**: ✅ Active
- **Niche**: [Niche-001 - Niche Name] → `niches/niche-001/`
- **Channel**: Email + LinkedIn
- **Launched**: 2026-01-13
- **Contacts**: [Total] sent, [X] replied ([Y%])
- **Meetings**: [Z] booked
- **Folder**: `campaigns/camp-001-name/`

**Quick Summary**: [One-line description of campaign angle]

---

### [CAMP-002] - [Campaign Name]
- **Status**: ✅ Active
- **Niche**: [Niche-002 - Niche Name] → `niches/niche-002/`
- **Channel**: Email only
- **Launched**: 2026-01-13
- **Contacts**: [Total] sent, [X] replied ([Y%])
- **Meetings**: [Z] booked
- **Folder**: `campaigns/camp-002-name/`

**Quick Summary**: [Description]

---

## Testing Campaigns

### [CAMP-003] - [Campaign Name]
- **Status**: 🧪 Testing (50 contacts)
- **Niche**: [Niche-001 - Niche Name]
- **Channel**: LinkedIn only
- **Launched**: 2026-01-13
- **Contacts**: [50] sent, [X] replied ([Y%])
- **Decision Point**: [Date to review results]
- **Folder**: `campaigns/camp-003-name/`

**Testing**: [What's being tested - e.g., "New hook angle focusing on cost savings vs. efficiency"]

---

## Paused Campaigns

### [CAMP-004] - [Campaign Name]
- **Status**: ⏸️ Paused
- **Niche**: [Niche-002]
- **Channel**: Email
- **Paused Date**: 2026-01-13
- **Reason**: [Low open rate (<30%) - refining messaging]
- **Contacts Reached**: [X]
- **Folder**: `campaigns/camp-004-name/`

---

## Archived Campaigns

### [CAMP-005] - [Campaign Name]
- **Status**: 📦 Archived
- **Niche**: [Niche-003]
- **Channel**: Email + LinkedIn
- **Archived Date**: 2026-01-13
- **Reason**: [Niche not responsive - pivoted strategy]
- **Final Stats**: [X sent, Y% reply, Z meetings]
- **Folder**: `campaigns/camp-005-name/`
- **Key Learnings**: [Important takeaways documented in results.md]

---

## Campaign Performance Overview

| Campaign | Niche | Status | Sent | Open % | Reply % | Positive % | Meetings | ROI |
|----------|-------|--------|------|--------|---------|------------|----------|-----|
| CAMP-001 | Niche-001 | Active | 500 | 52% | 4.2% | 2.1% | 8 | ✅ |
| CAMP-002 | Niche-002 | Active | 350 | 48% | 3.8% | 1.8% | 5 | ✅ |
| CAMP-003 | Niche-001 | Testing | 50 | 45% | 3.0% | 2.0% | 1 | ⏳ |
| CAMP-004 | Niche-002 | Paused | 200 | 28% | 1.2% | 0.5% | 0 | ❌ |

## Campaigns by Niche

### Niche-001: [Niche Name]
- **Active**: CAMP-001, CAMP-003
- **Total Reach**: [X contacts]
- **Avg Reply Rate**: [Y%]
- **Total Meetings**: [Z]

### Niche-002: [Niche Name]
- **Active**: CAMP-002
- **Paused**: CAMP-004
- **Total Reach**: [X contacts]
- **Avg Reply Rate**: [Y%]
- **Total Meetings**: [Z]

## Upcoming Campaigns

### Planned Campaigns (Not Yet Launched)
- [ ] **[Campaign Idea 1]** - Target: [Niche] - Angle: [Approach]
- [ ] **[Campaign Idea 2]** - Target: [Niche] - Angle: [Approach]
- [ ] **[Campaign Idea 3]** - Target: [Niche] - Angle: [Approach]

## Testing Queue

Current A/B tests in progress:
1. [Test description] - Campaign: CAMP-003 - End date: [Date]
2. [Test description] - Campaign: CAMP-001 - End date: [Date]

## Aggregate Metrics

### Overall Performance (All Active Campaigns)
- **Total Contacts Reached**: [X]
- **Average Open Rate**: [Y%]
- **Average Reply Rate**: [Z%]
- **Average Positive Reply Rate**: [A%]
- **Total Meetings Booked**: [B]
- **Conversion Rate** (Contact → Meeting): [C%]

### Benchmarks
- ✅ Target Open Rate: >50%
- ✅ Target Reply Rate: >5%
- ✅ Target Positive Rate: >2%
- ✅ Target Meeting Rate: >1%

### Best Performing Campaign
**[CAMP-001]** - [Y%] reply rate
- What's working: [Key success factor]

### Worst Performing Campaign
**[CAMP-004]** - [Y%] reply rate (Paused)
- Issue: [What went wrong]
- Learning: [What we learned]

---

## Quick Actions

- **Launch new campaign**: Copy template from `campaign-template/`
- **Review campaign performance**: Check individual `results.md` files
- **Update messages**: Edit `messages.md` in campaign folder
- **Cross-reference with niches**: See `niches/index.md`
- **Select methodology**: See `methodologies/methodology-selector.md`
- **Get message templates**: See `templates/email/`
- **View campaign examples**: See `examples/`

---

## Folder Structure

```
campaigns/
├── index.md                 # Este archivo
├── campaign-template/       # Template para nuevas campañas
│   ├── config.md
│   ├── messages.md
│   └── results.md
├── templates/               # Templates de mensajes
│   ├── email/
│   ├── linkedin/
│   └── clay/
├── methodologies/           # Documentación de metodologías
├── examples/                # Campañas ejemplo completas
└── CAMP-XXX-nombre/         # Carpetas de campañas activas
```
