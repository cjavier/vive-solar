# Research New Niche

Investiga y desarrolla un nuevo nicho/segmento objetivo para campañas GTM de forma AUTÓNOMA.

## Modo de Operación

Este comando trabaja de forma autónoma, minimizando preguntas al usuario y maximizando el uso de información existente + research web.

## Proceso Autónomo

### Paso 1: Extraer Contexto de Fuentes Existentes

**Lee y analiza la información disponible:**

```
1. research/transcripts/ → Información de sesiones de discovery
2. client/profile.md → Producto, propuesta de valor, mercado
3. client/assets.md → Case studies, testimonials, ofertas
4. niches/index.md → Nichos existentes (para no duplicar)
```

**Extrae de los transcripts:**
- Producto/servicio y propuesta de valor
- Clientes actuales mencionados y sus características
- Nichos mencionados explícitamente
- Pain points discutidos
- Objeciones comunes
- Casos de éxito mencionados

### Paso 2: Identificar Nichos (Si No Están Especificados)

Si el usuario no especificó un nicho, identificar 3-5 potenciales basándote en:

- Nichos mencionados en transcripts
- Industrias con mejor product-market fit
- Patrones en clientes exitosos
- Tendencias de mercado (usar web search)

### Paso 3: Conducir Research (Por Cada Nicho)

**Market Size:**
- Usar web search para estimar TAM/SAM
- Buscar reportes de industria y datos

**Industry Trends:**
- Buscar noticias recientes y desarrollos
- Identificar macro trends afectando el nicho
- Buscar señales de crecimiento

**Competitive Landscape:**
- Investigar competidores principales
- Identificar gaps y oportunidades

**Pain Points:**
- Buscar en foros, Reddit, LinkedIn posts donde esta audiencia discute desafíos
- Buscar quejas comunes sobre soluciones existentes

**Buying Behavior:**
- Investigar rangos de presupuesto típicos
- Identificar decision makers e influencers
- Entender duración del sales cycle

**Technology Adoption:**
- ¿Qué herramientas usa típicamente este nicho?
- ¿Cuál es su tech stack?

**Influential Voices:**
- Encontrar thought leaders, podcasters, newsletter authors
- Identificar comunidades (Slack, Discord, LinkedIn groups)

### Paso 4: Desarrollar ICP Completo

Para cada nicho, llenar TODAS estas categorías:

#### NICHE DEFINITION
| Element | Required |
|---------|----------|
| Location | Geografía objetivo |
| Industry/Vertical | Industria específica |
| Seniority Level | Nivel de decisor |
| Job Title/Role | Títulos específicos |
| Company Size | Rango de empleados |
| Company Revenue | Rango de ingresos |
| Company Names | 3-5 ejemplos específicos |

#### MARKET ANALYSIS
| Element | Required |
|---------|----------|
| Examples | 2-3 clientes ideales concretos |
| Technologies & Tools | Stack que usan |

#### PAIN POINTS
| Element | Required |
|---------|----------|
| Problems | 5 problemas con severidad y frecuencia |
| Failures | Qué han intentado sin éxito |
| Implications | Consecuencias de no resolver |

#### PSYCHOGRAPHICS
| Element | Required |
|---------|----------|
| Current Activities | Día a día relacionado con el problema |
| Information Sources | Dónde aprenden |

#### PROOF & AUTHORITY
| Element | Required |
|---------|----------|
| Case Study Characteristics | Caso ideal (real o template) |
| Testimonial to Obtain | Tipo de testimonial a buscar |
| Authority Elements | Social proof combinado |

#### GO-TO-MARKET
| Element | Required |
|---------|----------|
| Offer | Descripción + valor + CTA |
| Sales Navigator Filters | Filtros específicos |
| Additional Data Sources | Fuentes de prospección |

### Paso 5: Crear Archivos del Nicho

**Generar automáticamente:**

```
niches/
  └── niche-XXX-[name]/
      ├── profile.md    ← Usar template de niches/_template/
      ├── icp.md        ← Usar template de niches/_template/
      └── research.md   ← Claygent prompts + research notes
```

### Paso 6: Definir Estrategia CLAY

**Recomendar:**
- Data sources (Apollo, Sales Nav, etc.)
- Filtros y criterios de búsqueda
- Estimación de tamaño de lista
- Estrategia de enrichment
- Prompts de Claygent para personalización

### Paso 7: Sugerir Messaging Angles

**Basado en:**
- Pain points descubiertos
- Cómo hablan del problema
- Case studies/assets relevantes

### Paso 8: Mapear a Assets del Cliente

**Identificar:**
- ¿Qué case studies son más relevantes?
- ¿Qué testimonials resuenan?
- ¿Qué CTAs funcionan mejor?

### Paso 9: Actualizar Índice

**Agregar a `niches/index.md`**

---

## Fuentes de Research a Usar

- Web search para datos de industria
- LinkedIn para research de personas
- Reddit/foros para discovery de pain points
- Websites de competidores para positioning
- G2/Capterra para reviews y quejas
- Publicaciones de industria y newsletters
- Job boards para tendencias de hiring
- Crunchbase para funding signals

---

## Manejo de Información Faltante

| Situación | Acción |
|-----------|--------|
| No hay transcript | Usar client/profile.md + web research extensivo |
| Nicho no especificado | Inferir 3-5 del producto/mercado |
| Pain points no claros | Research en Reddit, LinkedIn, foros |
| Company examples faltantes | Buscar en Crunchbase, LinkedIn |
| Tech stack desconocido | Usar BuiltWith o inferir por industria |

---

## Output Final

**Entregar:**

1. **Resumen de research** - Insights clave del mercado
2. **Archivos de nicho completos** - profile.md, icp.md, research.md
3. **Tabla comparativa** - Si hay múltiples nichos
4. **Messaging angles recomendados** - 2-3 por nicho
5. **Instrucciones CLAY** - Setup listo para ejecutar
6. **Ideas de campaña** - Sugerencias iniciales para el nicho

---

## Solo Preguntar Cuando:

- El usuario solicita un nicho muy específico sin información suficiente
- Hay ambigüedad crítica que impide continuar
- Se necesita validación de una decisión estratégica importante
