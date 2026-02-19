# Getting Started - GTM Engineering Workspace

Guía rápida para comenzar a usar este workspace de Go-To-Market Engineering.

## Primer Uso

### 1. Entender la Metodología

**Lee primero**: `Claude.md`

Este archivo contiene toda la metodología GTM Engineering, incluyendo:
- Principios fundamentales
- Workflow completo (Discovery → Setup → Execution → Optimization)
- Framework de mensajería
- Arquitectura de datos
- Best practices

**Tiempo de lectura**: 15-20 minutos

### 2. Configurar Información del Cliente

**Comando**: `/analyze-transcript [transcript-file]`

O manualmente completa:
- `client/profile.md` - Información básica del cliente
- `client/assets.md` - CTAs, ofertas, case studies, testimonials
- `client/brand-voice.md` - Tono y estilo de mensajería

**Checkpoint**:
- [ ] Perfil del cliente completo
- [ ] Al menos 2-3 case studies documentados
- [ ] Brand voice definido

### 3. Definir Nichos Objetivo

**Comando**: `/research-niche`

O manualmente:
1. Copia `niches/_template/` a `niches/niche-001-[name]/`
2. Completa:
   - `profile.md` - Overview del nicho
   - `icp.md` - Criterios de targeting
   - `research.md` - Inteligencia de mercado

**Checkpoint**:
- [ ] Al menos 1 nicho definido
- [ ] ICP criteria claros
- [ ] Pain points identificados

### 4. Crear Primera Campaña

**Comando**: `/new-campaign`

Esto te guiará para:
1. Seleccionar nicho target
2. Definir objetivo y hypothesis
3. Configurar canales (Email/LinkedIn)
4. Crear configuración inicial

**Output**: Nueva carpeta en `campaigns/camp-001-[name]/`

## Flujo de Trabajo Típico

```
1. DISCOVERY
   ↓
   /analyze-transcript → Extrae info del cliente y nichos

2. RESEARCH
   ↓
   /research-niche → Investiga mercado y define ICP

3. CAMPAIGN SETUP
   ↓
   /new-campaign → Crea nueva campaña

4. CLAY CONFIGURATION
   ↓
   Seguir: workflows/clay-setup.md

5. MESSAGE CREATION
   ↓
   /generate-messages → Crea secuencias personalizadas

6. LAUNCH
   ↓
   Seguir: workflows/campaign-creation.md

7. OPTIMIZE
   ↓
   /optimize-campaign → Mejora basado en datos
```

## Comandos Disponibles

### `/analyze-transcript`
Analiza transcript de sesión cliente y extrae insights estructurados.

**Cuándo usar**: Después de discovery call con cliente

**Output**: Actualiza `client/` y crea `niches/`

---

### `/research-niche`
Investiga un nuevo nicho/segmento objetivo.

**Cuándo usar**: Al identificar nuevo segmento potencial

**Output**: Carpeta completa en `niches/` con research

---

### `/new-campaign`
Crea nueva campaña GTM completa.

**Cuándo usar**: Al iniciar outreach a un nicho

**Output**: Carpeta en `campaigns/` con config, messages, results

---

### `/generate-messages`
Genera secuencias de mensajes personalizados.

**Cuándo usar**: Al crear o iterar mensajes de campaña

**Output**: `campaigns/[id]/messages.md` completo

---

### `/optimize-campaign`
Analiza resultados y recomienda optimizaciones.

**Cuándo usar**: Review semanal/bi-semanal de campañas activas

**Output**: Recomendaciones + mensaje variants actualizados

---

## Skills Disponibles

Los skills son agentes especializados que puedes invocar para tareas específicas:

- **campaign-strategist**: Diseñar estrategia de campaña
- **message-crafter**: Crear mensajes que convierten
- **research-analyst**: Analizar transcripts y extraer insights
- **performance-optimizer**: Optimizar campañas basado en datos
- **clay-architect**: Diseñar workflows de CLAY

*Los skills se invocan automáticamente por los slash commands o manualmente según necesidad.*

## Estructura de Archivos

```
/
├── Claude.md                    # ⭐ METODOLOGÍA COMPLETA
├── README.md                    # Overview del proyecto
├── GETTING-STARTED.md          # 👈 Estás aquí
│
├── client/                      # 📁 INFO DEL CLIENTE
│   ├── profile.md              # Perfil de empresa
│   ├── assets.md               # CTAs, cases, testimonials
│   └── brand-voice.md          # Tono y mensajería
│
├── niches/                      # 📁 SEGMENTOS OBJETIVO
│   ├── index.md                # Lista de nichos
│   ├── _template/              # Template para nuevos nichos
│   └── [niche-name]/
│       ├── profile.md          # Overview del nicho
│       ├── icp.md              # Ideal Customer Profile
│       └── research.md         # Market intelligence
│
├── campaigns/                   # 📁 CAMPAÑAS
│   ├── index.md                # Lista de campañas
│   ├── _template/              # Template para nuevas campañas
│   └── [campaign-id]/
│       ├── config.md           # Configuración
│       ├── messages.md         # Mensajes y secuencias
│       └── results.md          # Métricas y learnings
│
├── templates/                   # 📁 TEMPLATES REUTILIZABLES
│   ├── email/                  # Email templates
│   ├── linkedin/               # LinkedIn templates
│   └── clay/                   # CLAY prompts
│
├── research/                    # 📁 RESEARCH
│   └── transcripts/            # Transcripts de sesiones
│
├── workflows/                   # 📁 DOCUMENTACIÓN
│   ├── clay-setup.md           # Setup de CLAY paso a paso
│   ├── campaign-creation.md    # Crear campañas
│   └── optimization.md         # Optimizar campañas
│
└── .claude/                     # 📁 CONFIGURACIÓN CLAUDE
    ├── commands/               # Slash commands
    └── skills/                 # Skills especializados
```

## Ejemplo: Primera Campaña End-to-End

### Paso 1: Input del Cliente (15 min)

Obtén transcript de sesión exploratoria o recopila:
- Qué hace la empresa
- A quién venden
- Problemas que resuelven
- Case studies de éxito
- Cómo hablan de su producto

### Paso 2: Procesar con IA (5 min)

```
/analyze-transcript [pega transcript o archivo]
```

Revisa y valida los archivos generados en `client/` y `niches/`

### Paso 3: Investigar Nicho (30 min)

Para el nicho más prometedor:

```
/research-niche
```

Provee nombre del nicho (ej: "Series A SaaS Companies Scaling Sales")

La IA investigará y creará perfil completo.

### Paso 4: Crear Campaña (10 min)

```
/new-campaign
```

Responde preguntas sobre:
- Nicho objetivo
- Ángulo de mensajería
- Canales (Email/LinkedIn)
- Objetivo (meetings, demos, etc.)

### Paso 5: Setup en CLAY (2-3 horas)

Sigue: `workflows/clay-setup.md`

1. Source contacts (Apollo/Sales Nav)
2. Find & verify emails
3. Enrich company data
4. Run AI research (Claygent)
5. Score & filter
6. Export to campaign tool

### Paso 6: Generar Mensajes (15 min)

```
/generate-messages
```

Revisa y ajusta mensajes generados en `campaigns/[id]/messages.md`

### Paso 7: Lanzar Test (30 min)

Sigue: `workflows/campaign-creation.md` → Fase 6 (Launch)

- Envía a 50-100 contactos
- Monitorea 3-5 días
- Valida métricas

### Paso 8: Escalar u Optimizar (ongoing)

**Si test exitoso** (>3% reply rate):
- Escala a lista completa
- Mantén momentum

**Si test necesita mejora**:
```
/optimize-campaign
```

Sigue recomendaciones y re-testa.

## Métricas de Éxito

### Benchmarks B2B

| Métrica | Bueno | Excelente |
|---------|-------|-----------|
| Open Rate | 40-50% | >60% |
| Reply Rate | 3-5% | >7% |
| Positive Reply Rate | 1.5-3% | >4% |
| Meeting Booked Rate | 0.5-1.5% | >2% |
| Bounce Rate | <5% | <2% |

### Indicadores de Salud

**🟢 Campaña saludable**:
- Reply rate >3%
- Bounce rate <5%
- ROI positivo
- Mejorando semana a semana

**🟡 Necesita atención**:
- Reply rate 1-3%
- Estancada o declinando
- ROI neutral

**🔴 Requiere acción urgente**:
- Reply rate <1%
- Bounce/spam rate alto
- ROI negativo sin mejora

## Recursos Adicionales

### Dentro del Workspace

- `Claude.md` - Metodología completa
- `workflows/` - Guías paso a paso
- `templates/` - Templates listos para usar
- `.claude/skills/` - Documentación de skills

### Herramientas Externas

**CLAY**: Enriquecimiento y AI research
- clay.com

**Email Outreach**:
- Smartlead.ai
- Instantly.ai

**LinkedIn Automation**:
- Expandi.io
- Waalaxy.com

**Email Verification**:
- ZeroBounce.net
- NeverBounce.com

**Data Sources**:
- Apollo.io
- LinkedIn Sales Navigator

### Learning Resources

- CLAY University: clay.com/university
- GTM Best Practices: [Links a recursos]
- Cold Email Guides: [Links a guías]

## Soporte

### ¿Tienes una pregunta?

1. **Revisa primero**:
   - `Claude.md` para metodología
   - `workflows/` para procesos específicos
   - `README.md` para overview

2. **Usa comandos**:
   - Los slash commands están diseñados para guiarte

3. **Consulta skills**:
   - `.claude/skills/` documentan capacidades especializadas

## Próximos Pasos

- [ ] Completa `client/profile.md` con info del cliente
- [ ] Define al menos 1 nicho en `niches/`
- [ ] Crea tu primera campaña con `/new-campaign`
- [ ] Configura CLAY siguiendo `workflows/clay-setup.md`
- [ ] Lanza test de 50-100 contactos
- [ ] Monitorea y optimiza semanalmente

---

## Troubleshooting Rápido

### Low Open Rate (<30%)

**Posibles causas**:
- Subject lines débiles
- Deliverability issues
- Bad sending times

**Fix**:
1. A/B test nuevos subjects
2. Check domain health
3. Verify email quality
4. Adjust send times

### Low Reply Rate (<2%)

**Posibles causas**:
- Mensaje no resuena
- Poor personalization
- Wrong ICP

**Fix**:
1. `/optimize-campaign`
2. Review niche/icp.md
3. Improve personalization
4. Test shorter emails

### High Bounce Rate (>5%)

**Posibles causas**:
- Poor email verification
- Stale data
- Bad sourcing

**Fix**:
1. Pause campaign
2. Re-verify emails
3. Check CLAY workflow
4. Remove bounced emails

### Spam Complaints (>0.1%)

**Posibles causas**:
- Too aggressive messaging
- No clear value
- Poor unsubscribe process

**Fix**:
1. PAUSE IMMEDIATELY
2. Soften messaging
3. Add more value upfront
4. Check compliance

---

## Tips Rápidos

### Para Mejor Reply Rate
- Personaliza primer línea con AI
- Menciona pain point específico
- Usa case study relevante al nicho
- Keep emails <100 words
- CTA de bajo friction ("15-min call")

### Para Mejor Deliverability
- Warm up dominios nuevos
- Verificar emails antes de enviar
- No más de 50 emails/día por cuenta
- Evitar spam trigger words
- Monitor bounce rate diariamente

### Para Escalar
- Start small (50-100 test batch)
- Optimize hasta hit targets
- Luego duplicar volumen cada semana
- Mantener quality sobre quantity

---

## Checklists

### Pre-Launch Campaign
- [ ] `client/profile.md` completo
- [ ] `niches/[niche]/icp.md` definido
- [ ] CLAY table configurada y enriquecida
- [ ] Emails verificados (>85%)
- [ ] Mensajes escritos y revisados
- [ ] Test email enviado a ti mismo
- [ ] Domain warmup completo (si nuevo)
- [ ] Campaign tool configurado
- [ ] Tracking habilitado

### Weekly Campaign Review
- [ ] Check bounce/spam rates
- [ ] Review reply sentiment
- [ ] Update results.md
- [ ] Respond to all replies
- [ ] Identify patterns
- [ ] Plan optimizations

### Monthly Strategic Review
- [ ] Review all active campaigns
- [ ] Calculate ROI
- [ ] Validate/update ICP
- [ ] Document learnings
- [ ] Plan next month
- [ ] Archive old campaigns

---

**¡Listo para comenzar!**

Usa `/new-campaign` cuando estés listo para crear tu primera campaña GTM.
