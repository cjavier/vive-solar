# Metodologías de Cold Email

Este workspace incluye **tres metodologías fundamentalmente diferentes** para crear campañas de cold email, cada una optimizada para diferentes contextos y objetivos.

## Las Tres Metodologías

### 1. Pattern Disrupt (Value-First)
**Archivo**: `pattern-disrupt-methodology.md`

**Filosofía**: Romper el patrón de spam con valor inmediato y ultra-brevedad.

**Mejor para**:
- Ofertas innovadoras o únicas
- Mercados saturados de spam
- Cuando tienes assets de valor (lead magnets, estudios)
- Audiencias senior/C-level

**Características**:
- <50 palabras por email
- Liderar con valor, no con pitch
- Sin pedir nada a cambio inicialmente
- Usar reciprocidad psicológica

---

### 2. Professional Partnership (Social Proof)
**Archivo**: `professional-partnership-methodology.md`

**Filosofía**: Estructura profesional con credibilidad y colaboración.

**Mejor para**:
- B2B SaaS y tech companies
- Partnerships y co-marketing
- Cuando tienes logos de clientes fuertes
- Audiencias mid-to-senior level

**Características**:
- 5-7 líneas estructuradas
- Social proof prominente
- Enfoque en colaboración
- CTAs específicas y de baja fricción

---

### 3. Hyper-Personalized Relevance (AI-Powered)
**Archivo**: `hyper-personalized-methodology.md`

**Filosofía**: Relevancia personalizada a escala usando AI research.

**Mejor para**:
- Ofertas complejas o técnicas
- Segmentos específicos de nicho
- Cuando puedes invertir en AI research
- Enterprise targets

**Características**:
- Pain points personalizados por AI
- Research específico del prospecto
- Frameworks de 6 variantes
- Personalization tiers (básico → avanzado)

---

## Cómo Elegir Metodología

### Proceso de Selección

Cuando uses `/new-campaign` o `/generate-messages`, el AI agent:

1. **Analiza el contexto**:
   - Tipo de oferta y tier value
   - Nicho objetivo y saturación
   - Assets disponibles (case studies, lead magnets)
   - Recursos (capacidad AI, tiempo)

2. **Recomienda metodología**:
   - Explica el razonamiento
   - Muestra pros/cons para tu caso
   - Sugiere alternativas

3. **Requiere confirmación**:
   - Debes elegir explícitamente una metodología
   - No hay "default" automático
   - Puedes cambiar después

### Decision Framework

```
¿Tienes oferta única/increíble + lead magnet valioso?
└─ SÍ → Pattern Disrupt
   └─ NO → ¿Tienes logos fuertes de clientes?
           └─ SÍ → Professional Partnership
              └─ NO → ¿Puedes hacer AI research profundo?
                      └─ SÍ → Hyper-Personalized
                         └─ NO → Professional Partnership (simplificado)
```

---

## Comparación Rápida

| Aspecto | Pattern Disrupt | Professional Partnership | Hyper-Personalized |
|---------|----------------|-------------------------|-------------------|
| **Longitud** | <50 palabras | 5-7 líneas (~100 palabras) | 65-75 palabras |
| **Setup Time** | Bajo | Medio | Alto |
| **AI Research Needed** | Mínimo | Bajo | Alto |
| **Social Proof** | Opcional | Esencial | Medio |
| **Personalization** | Bajo | Medio | Muy Alto |
| **Best Reply Rate** | 5-10% (con gran oferta) | 3-5% | 4-7% |
| **Resource Intensity** | 💰 | 💰💰 | 💰💰💰 |

---

## Ejemplos Lado a Lado

**Mismo cliente, mismo nicho, tres approaches:**

### Pattern Disrupt
```
John – created a TikTok strategy deck for Eclipse showing
how we helped Nike generate 10M views in 30 days.

May I share?
```

### Professional Partnership
```
Hi John,

I'm Sarah at GrowthCo. We've helped teams like Nike,
Adidas, and Puma grow their TikTok presence.

Saw Eclipse just launched your new product line—congrats.
We also partner with Shopify brands, so this caught my eye.

We've shipped campaigns that added 300% engagement and
2M new followers; happy to show what could work for Eclipse.

Open to a quick 10-minute chat?

Best,
Sarah
```

### Hyper-Personalized
```
John – ever run into issues with TikTok content strategy
for product launches in competitive markets?

Asking since our playbook enables 5X engagement rates
for fashion brands like Eclipse during launch phases.

We helped companies such as Nike, Adidas, and Puma
generate 30% more qualified traffic without increased ad spend.

Open to a 14-day pilot to see results for Eclipse?
```

---

## Implementación

### En `/new-campaign`

Al crear campaña, se preguntará:
```
¿Qué metodología quieres usar para esta campaña?

Basado en tu oferta y nicho, recomiendo:
→ [METODOLOGÍA RECOMENDADA]

Razón: [Explicación específica]

Opciones:
1. Pattern Disrupt (Value-First)
2. Professional Partnership (Social Proof)
3. Hyper-Personalized (AI-Powered)

Escoge: [1/2/3]
```

### En `/generate-messages`

El skill message-crafter:
1. Lee metodología seleccionada
2. Sigue framework específico
3. Usa templates correspondientes
4. Genera variantes A/B dentro de esa metodología

---

## Testing y Optimización

### Puedes cambiar metodología si:
- Reply rate <2% después de 200 contactos
- Feedback negativo consistente
- Cambio en assets disponibles
- Nueva información del nicho

### No mezcles metodologías en misma campaña
- Confunde el testing
- Dificulta atribución de resultados
- Cada metodología necesita su propio loop de optimización

---

## Archivos Relacionados

- `/methodologies/pattern-disrupt-methodology.md`
- `/methodologies/professional-partnership-methodology.md`
- `/methodologies/hyper-personalized-methodology.md`
- `/methodologies/methodology-selector.md` (AI decision engine)
- `/.claude/skills/methodology-advisor.md` (Agent skill)

---

**Versión**: 1.0
**Última actualización**: 2026-01-13
