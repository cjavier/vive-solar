---
methodology: pattern-disrupt
type: email-templates
created: 2026-01-13
updated: 2026-01-16
---

# Pattern Disrupt Email Templates

> **Referencia rápida** de templates para metodología Pattern Disrupt.
> Para filosofía y cuándo usar: `methodologies/pattern-disrupt-methodology.md`
> Para ejemplo completo de campaña: `examples/pattern-disrupt-example.md`

**Característica clave**: Ultra-short, value-first emails (<50 words)

---

## Template 1: Lead Magnet Offer

### Estructura Base

```
{{first_name}} – created a {{lead_magnet_type}} for {{company_name}}
covering the {{mechanism_strategy}} we implemented to help
{{client_from_same_industry}}, {{client_name}}, generate {{result}}
within the last {{timeframe}}.

May I share?
```

**Word Count**: 35-45 words
**Best For**: Strong lead magnet + relevant case study

### Ejemplo: TikTok Agency → Fashion Brands

**Subject**: Quick resource for {{company_name}}

```
{{first_name}} – created a deck for {{company_name}} covering
the TikTok organic strategy we used to help Nike generate
10,000,000 views in 30 days.

May I share?
```

---

## Template 2: Free Work/Frontend Offer

### Estructura Base

```
{{first_name}} – interested in {{free_work_offer}}
for {{company_name}}?

%signature%

P.S. {{social_proof}}
```

**Word Count**: 15-25 words (body) + P.S.
**Best For**: Offering free pilot/trial/audit

### Ejemplo: Ad Creative Agency → E-commerce

**Subject**: {{first_name}}?

```
{{first_name}} – interested in a free ad creative audit
for {{company_name}}?

Best,
Alex

P.S. We've run this for ASOS, Gymshark, and AllBirds
```

---

## Template 3: Dream Result + Guarantee

### Estructura Base

```
{{first_name}} – interested in generating {{dream_result}}
with {{mechanism}} for {{company_name}} in the next {{timeframe}}?

Our {{mechanism}} guarantees {{dream_result}} in {{timeframe}}
or {{risk_reversal}}.

Interested?
```

**Word Count**: 35-45 words
**Best For**: Strong guarantee/risk reversal

### Ejemplo: Lead Gen → B2B SaaS

**Subject**: {{dream_result}} for {{company_name}}?

```
{{first_name}} – interested in generating 50+ qualified demos
with LinkedIn outbound for {{company_name}} in the next 60 days?

Our system guarantees 50+ demos in 60 days or you don't pay.

Worth a look?
```

---

## Follow-Up Sequence

### Follow-Up #1 (Day 2-3): Simple Bump

```
{{first_name}}, did you get a chance to see my previous email?
```

### Follow-Up #2 (Day 5-6): Additional Value

```
{{first_name}} – also created a {{additional_resource}} showing
how we achieved {{specific_metric}} for {{another_client}}.

Want me to send both over?
```

### Follow-Up #3 (Day 9-10): Breakup + Value

```
{{first_name}} – totally understand if this isn't a priority.

If you'd like the {{lead_magnet}}, just reply "yes" and I'll
send it over. No strings attached.
```

---

## Subject Lines

**Value-Focused**:
- "Quick resource for {{company_name}}"
- "Created this for {{company_name}}"
- "{{first_name}}, thought of you"

**Curiosity (Pattern Disrupt)**:
- "{{company_name}} x {{your_company}}"
- "{{first_name}}?"

---

## Variables CLAY

| Variable | Descripción | Fuente |
|----------|-------------|--------|
| `{{first_name}}` | Nombre | Enrichment |
| `{{company_name}}` | Empresa | Enrichment |
| `{{lead_magnet_name}}` | Nombre del lead magnet | Static/Conditional |
| `{{case_study_company}}` | Cliente de referencia | Static |
| `{{result_metric}}` | Resultado con número | Static |
| `{{timeframe}}` | Tiempo del resultado | Static |

**Costo por contacto**: ~$0.10-0.20 (sin AI research necesario)

---

## Checklist Pre-Send

- [ ] Email <50 palabras (ESTRICTO)
- [ ] Lidera con valor (lead magnet, free work, o garantía)
- [ ] Sin pitch/features en Email 1
- [ ] Un solo CTA simple
- [ ] Zero filler words
- [ ] Lead magnet listo para enviar
- [ ] Métricas del case study son precisas

---

**Ver también**:
- `methodologies/pattern-disrupt-methodology.md` - Filosofía, psicología, cuándo usar
- `examples/pattern-disrupt-example.md` - Campaña completa de ejemplo
- `clay/claygent-prompts.md` - Prompts de AI research
