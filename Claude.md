# Metodología GTM Engineering con CLAY

## Visión General

Esta metodología combina ingeniería de datos, personalización masiva y automatización para crear campañas de outreach altamente efectivas usando CLAY como plataforma central.

## Principios Fundamentales

### 1. Data-Driven Targeting
- Usar datos enriquecidos para segmentación precisa
- Validar hipótesis de ICP con datos reales
- Iterar basado en métricas de respuesta

### 2. Personalización a Escala
- Mensajes hiperpersonalizados usando datos de CLAY
- Variables dinámicas basadas en research automatizado
- Contextualización por industria, rol, y señales de compra

### 3. Testing Continuo
- A/B testing de mensajes y ángulos
- Optimización basada en tasas de respuesta
- Documentación de learnings

## Workflow GTM Engineering

### Fase 1: Discovery & Strategy

**Objetivo**: Entender profundamente al cliente y su mercado

**Proceso**:
1. **Sesión de exploración** con cliente (60-90 min)
   - Producto/servicio y propuesta de valor
   - ICP actual y aspiracional
   - Objeciones comunes y friction points
   - Casos de éxito y testimonials

2. **Análisis de transcript**
   - Extraer información clave del cliente
   - Identificar nichos potenciales
   - Definir ángulos de mensajería
   - Actualizar `client/profile.md`

3. **Definición de nichos**
   - Crear perfiles detallados en `niches/`
   - Definir criterios de targeting en CLAY
   - Documentar pain points específicos
   - Mapear solución a problemas del nicho

### Fase 2: Setup en CLAY

**Objetivo**: Configurar infraestructura de datos y enriquecimiento

**Componentes CLAY**:

1. **Tables & Sourcing**
   - Apollo.io / Sales Navigator para sourcing
   - LinkedIn scraping para contexto
   - Website scraping para señales de compra
   - Filtros específicos por nicho

2. **Enrichment Layers**
   - Verificación de email (ZeroBounce, NeverBounce)
   - Enriquecimiento de empresa (Clearbit, PeopleDataLabs)
   - Señales de intención (LinkedIn posts, job changes)
   - Contextualización (noticias, funding, hiring)

3. **AI Research**
   - Claygent para research personalizado
   - Análisis de LinkedIn profiles
   - Identificación de pain points
   - Generación de líneas personalizadas

### Fase 3: Message Engineering

**Objetivo**: Crear mensajes que convierten basados en research

**Framework de mensajería**:

```
[HOOK personalizado basado en research]
↓
[Problema específico del nicho]
↓
[Credibilidad/prueba social]
↓
[CTA de bajo friction]
```

**Elementos de personalización**:
- Referencia a contenido LinkedIn reciente
- Mención de eventos/cambios de la empresa
- Pain point específico del rol
- Caso similar de éxito

**Variables CLAY a usar**:
- `{{first_name}}` - Nombre
- `{{company_name}}` - Empresa
- `{{personalized_line}}` - Línea generada por AI
- `{{pain_point}}` - Pain point del nicho
- `{{case_study}}` - Caso relevante
- `{{cta}}` - Call to action específico

### Fase 4: Campaign Execution

**Objetivo**: Lanzar y monitorear campañas multicanal

**Canales**:
1. **Email** (vía Smartlead/Instantly)
   - Secuencia 3-5 touchpoints
   - Warmup de dominios
   - Rotación de cuentas

2. **LinkedIn** (vía Expandi/Waalaxy)
   - Connection request + follow-up
   - InMail para profiles premium
   - Engagement previo (comentar posts)

**Configuración de campaña**:
- Límites diarios (30-50 emails, 20-30 connections)
- Delays realistas entre pasos
- Tracking de opens, clicks, replies
- Webhooks para actualizar Airtable/CRM

### Fase 5: Optimization Loop

**Objetivo**: Mejorar continuamente performance

**Métricas clave**:
- Open rate (objetivo: >50%)
- Reply rate (objetivo: >5%)
- Positive reply rate (objetivo: >2%)
- Meeting booked rate (objetivo: >1%)

**Acciones de optimización**:
1. **Análisis semanal**
   - Revisar replies (positivos, negativos, neutros)
   - Identificar patrones en rechazos
   - Documentar objeciones nuevas

2. **Iteración mensual**
   - Refinar ICP basado en quién responde
   - Ajustar mensajes por segmento
   - Probar nuevos ángulos/hooks
   - Actualizar research prompts en CLAY

3. **A/B Testing continuo**
   - Subject lines
   - Hooks de apertura
   - CTAs
   - Longitud de mensaje

## Arquitectura de Datos

### Relaciones entre componentes

```
CLIENT
  ├─→ NICHES (1:N)
  │     ├─→ ICP Criteria
  │     ├─→ Pain Points
  │     └─→ Messaging Angles
  │
  ├─→ ASSETS (1:N)
  │     ├─→ CTAs
  │     ├─→ Offers
  │     ├─→ Case Studies
  │     └─→ Testimonials
  │
  └─→ CAMPAIGNS (1:N)
        ├─→ Links to NICHE (N:1)
        ├─→ Uses ASSETS (N:N)
        ├─→ MESSAGES (1:N)
        └─→ RESULTS (1:1)
```

### Metadatos clave

Cada archivo debe incluir frontmatter para fácil parsing:

```yaml
---
type: [client|niche|campaign|asset]
id: unique-identifier
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: [active|paused|archived]
tags: [tag1, tag2]
---
```

## Estructura de Carpetas de Datos

### Carpeta `transcripts/` (Root)

**Ubicación**: `/transcripts/`
**Propósito**: Almacenar transcripciones de llamadas de discovery, sesiones con clientes, y cualquier conversación relevante.

**Archivo INDEX obligatorio**: `transcripts/INDEX.md`
- Contiene un resumen de cada transcript disponible
- Lista: nombre de archivo, fecha, participantes, tipo de sesión, y puntos clave
- Debe actualizarse cada vez que se agregue un nuevo transcript

**Instrucción para agentes**:
> **IMPORTANTE**: Antes de leer cualquier transcript, SIEMPRE lee primero `transcripts/INDEX.md` para identificar qué archivo(s) contienen la información que necesitas. Los transcripts son archivos extensos; el índice te ahorrará tiempo y contexto.

**Estructura de cada transcript**:
```
transcripts/
├── INDEX.md                    # Índice obligatorio
├── _template-transcript.md     # Template para nuevos transcripts
├── [YYYY-MM-DD]-[cliente]-[tipo].md
└── ...
```

### Carpeta `research/` (Root)

**Ubicación**: `/research/`
**Propósito**: Almacenar investigaciones sobre clientes, competencia, nichos, mercado, y cualquier análisis relevante.

**Archivo INDEX obligatorio**: `research/INDEX.md`
- Contiene outlines/resúmenes de cada investigación
- Lista: nombre de archivo, tema, fuentes principales, hallazgos clave, fecha
- Debe actualizarse cada vez que se agregue nueva investigación

**Instrucción para agentes**:
> **IMPORTANTE**: Antes de leer cualquier archivo de research, SIEMPRE lee primero `research/INDEX.md` para entender qué investigaciones están disponibles y su contenido general. Los archivos de research pueden ser extensos; el índice te permite identificar rápidamente la información relevante.

**Contenido típico de research**:
- Análisis de competidores
- Investigación de mercado/nicho
- Perfiles de industria
- Tendencias y benchmarks
- Fuentes y referencias utilizadas

**Estructura recomendada**:
```
research/
├── INDEX.md                    # Índice obligatorio
├── competencia/
│   └── [competidor]-analysis.md
├── nichos/
│   └── [nicho]-research.md
├── mercado/
│   └── [tema]-trends.md
└── cliente/
    └── [cliente]-deep-dive.md
```

### Carpeta `campaigns/` (Root)

**Ubicación**: `/campaigns/`
**Propósito**: Centro de operaciones para todas las campañas GTM, incluyendo templates, metodologías, ejemplos y campañas activas.

**Estructura de la carpeta**:
```
campaigns/
├── index.md                    # Índice de campañas activas
├── campaign-template/          # Template para crear nuevas campañas
│   ├── config.md               # Configuración de la campaña
│   ├── messages.md             # Mensajes y secuencias
│   └── results.md              # Resultados y métricas
├── templates/                  # Templates de mensajes y prompts
│   ├── email/                  # Templates de email por metodología
│   │   ├── pattern-disrupt-templates.md
│   │   ├── professional-partnership-templates.md
│   │   └── hyper-personalized-templates.md
│   ├── linkedin/               # Templates de LinkedIn
│   └── clay/                   # Prompts de Claygent
│       └── claygent-prompts.md
├── methodologies/              # Documentación de metodologías
│   ├── methodology-selector.md # Guía para elegir metodología
│   ├── pattern-disrupt-methodology.md
│   ├── professional-partnership-methodology.md
│   └── hyper-personalized-methodology.md
├── examples/                   # Campañas ejemplo completas
│   ├── pattern-disrupt-example.md
│   ├── professional-partnership-example.md
│   └── hyper-personalized-example.md
└── [PREFIX]XXX-nombre-qX-YYYY/ # Carpetas de campañas activas (ver convención de nombres)
    ├── config.md
    ├── messages.md
    └── results.md
```

**Flujo de trabajo**:
1. **Seleccionar metodología**: Ver `methodologies/methodology-selector.md`
2. **Revisar templates**: Ver `templates/email/[metodología]-templates.md`
3. **Ver ejemplo completo**: Ver `examples/[metodología]-example.md`
4. **Crear campaña**: Copiar `campaign-template/` a `[PREFIX]XXX-nombre-qX-YYYY/` (ver convención de nombres)

### Mantenimiento de Índices

**Al agregar un transcript**:
1. Crear el archivo en `transcripts/`
2. Actualizar `transcripts/INDEX.md` con:
   - Nombre del archivo
   - Fecha de la sesión
   - Participantes
   - Tipo (discovery, follow-up, demo, etc.)
   - Resumen de puntos clave (3-5 bullets)

**Al agregar research**:
1. Crear el archivo en `research/`
2. Actualizar `research/INDEX.md` con:
   - Nombre del archivo
   - Tema/objetivo de la investigación
   - Fuentes principales consultadas
   - Hallazgos clave (3-5 bullets)
   - Fecha de creación/actualización

---

## Prompts y AI Agents

### Agent: Campaign Strategist
**Propósito**: Diseñar estrategia de campaña basada en cliente y nicho

**Contexto necesario**:
- `client/profile.md`
- `client/assets.md`
- `niches/[target]/profile.md`
- `niches/[target]/icp.md`

**Output**: `campaigns/[id]/config.md`

### Agent: Message Crafter
**Propósito**: Generar mensajes personalizados

**Contexto necesario**:
- `campaigns/[id]/config.md`
- `client/brand-voice.md`
- `campaigns/templates/[channel]/`
- `campaigns/methodologies/methodology-selector.md`

**Output**: `campaigns/[id]/messages.md`

### Agent: Research Analyst
**Propósito**: Analizar transcripts y extraer insights

**Contexto necesario**:
- `transcripts/INDEX.md` (LEER PRIMERO)
- `transcripts/[session].md`
- `client/profile.md` (existente)

**Output**: Actualizaciones a `client/`, `niches/`, y `transcripts/INDEX.md`

### Agent: Performance Optimizer
**Propósito**: Analizar resultados y recomendar mejoras

**Contexto necesario**:
- `campaigns/[id]/results.md`
- `campaigns/[id]/messages.md`

**Output**: Recomendaciones documentadas

### Agent: Campaign Deployer
**Propósito**: Desplegar campañas a Instantly usando MCP

**Contexto necesario**:
- `campaigns/[id]/config.md`
- `campaigns/[id]/messages.md`
- `campaigns/instantly/README.md`
- CSV de leads exportado de CLAY

**Flujo**:
1. Verificar que campaña está completa (config + messages)
2. Preguntar al usuario si desea subir a Instantly
3. Si acepta: crear campaña → cargar leads → mostrar resumen → confirmar activación
4. Actualizar `campaigns/[id]/results.md` con ID de campaña en Instantly

**Output**: Campaña activa en Instantly + link de tracking

## Integration con CLAY

### Workflow típico en CLAY

1. **Import List**
   - Upload CSV o connect a Apollo/LinkedIn
   - Aplicar filtros iniciales

2. **Enrich Data**
   ```
   Find Email → Verify Email → Enrich Company → Research Person
   ```

3. **AI Personalization**
   ```
   Claygent: "Analyze {{linkedin_url}} and write a personalized first line
   mentioning a recent post or achievement. Focus on {{pain_point}}."
   ```

4. **Export to Campaign Tool**
   - Map fields a Smartlead/Instantly
   - Create sequences
   - Launch campaign

### Variables CLAY recomendadas

**Basic Fields**:
- first_name, last_name, email, phone
- company_name, company_domain, company_size
- job_title, seniority, department

**Enrichment Fields**:
- linkedin_url, twitter_url
- company_funding, company_tech_stack
- recent_news, recent_hiring

**AI-Generated Fields**:
- personalized_hook
- pain_point_mention
- relevant_case_study
- custom_cta

## Integration con Instantly MCP

### Configuración

El MCP está configurado a nivel de proyecto en `.mcp.json` (versionado en el repo).

**Setup para nuevos usuarios**:
1. Copiar `.env.example` a `.env`
2. Agregar tu `INSTANTLY_API_KEY` en `.env`
3. Claude Code detectará el MCP y pedirá confirmación

```bash
# .env (no versionado)
INSTANTLY_API_KEY=your_api_key_here
```

Documentación completa: `campaigns/instantly/README.md`

### Tools MCP Disponibles (31 total)

| Categoría | Tools | Descripción |
|-----------|-------|-------------|
| Campaigns | 6 | Crear, pausar, actualizar campañas |
| Leads | 11 | Agregar, mover, gestionar leads |
| Email | 5 | Ver, responder, verificar emails |
| Analytics | 3 | Métricas y reportes |
| Accounts | 6 | Gestión de cuentas de envío |

### Flujo de Despliegue de Campaña

```
1. CAMPAÑA APROBADA LOCALMENTE
   └── config.md + messages.md finalizados
       ↓
2. CONFIRMAR CON USUARIO
   └── "¿Deseas subir esta campaña a Instantly?"
       ↓
3. SI ACEPTA → CREAR EN INSTANTLY
   └── Usar MCP: create_campaign
       ↓
4. CARGAR LEADS
   └── Usar MCP: add_leads (desde CSV de CLAY)
       ↓
5. MOSTRAR RESUMEN
   └── Total leads, settings, preview
       ↓
6. CONFIRMAR ACTIVACIÓN
   └── "¿Activar campaña?"
```

### Convenciones y Reglas de Campañas

#### Configuración del Prefijo de Campaña

Cada proyecto debe definir su **prefijo de campaña** basado en el nombre de la empresa/cliente. Este prefijo se usa para identificar y trackear todas las campañas.

**Cómo definir el prefijo**:
- Elegir 2-4 letras representativas del nombre de la empresa
- Ejemplos:
  - **Improvitz** → `IMP`
  - **Acme Corp** → `ACM`
  - **Tech Solutions** → `TCS`
  - **Digital Marketing Pro** → `DMP`

**Configurar en el proyecto**:
Agregar al inicio del archivo `campaigns/index.md`:
```yaml
---
campaign_prefix: "IMP"  # Cambiar según la empresa
company_name: "Improvitz"
next_number: 001
---
```

#### Formato de Nombres de Campaña

**Estructura**: `[PREFIX][NNN]-[nombre-descriptivo]-[quarter]-[year]`

| Componente | Descripción | Ejemplo |
|------------|-------------|---------|
| `PREFIX` | Letras de la empresa (configurables) | `IMP` |
| `NNN` | Número secuencial (001, 002, etc.) | `001` |
| `nombre-descriptivo` | Slug del nicho/objetivo | `saas-b2b-launch` |
| `quarter` | Trimestre de lanzamiento | `q1` |
| `year` | Año | `2026` |

**Ejemplos por empresa**:
```
# Improvitz (PREFIX: IMP)
IMP001-saas-b2b-launch-q1-2026
IMP002-industriales-tradicionales-q1-2026
IMP003-fintech-startups-q2-2026

# Acme Corp (PREFIX: ACM)
ACM001-retail-expansion-q1-2026
ACM002-enterprise-accounts-q1-2026

# Tech Solutions (PREFIX: TCS)
TCS001-healthcare-vertical-q2-2026
```

**Regla crítica**: El nombre de la carpeta DEBE coincidir exactamente con el nombre de la campaña en Instantly:
```
Carpeta local:     campaigns/IMP001-saas-b2b-launch-q1-2026/
Nombre en Instantly: IMP001-saas-b2b-launch-q1-2026
```

#### Registro de Campañas

Mantener un registro actualizado en `campaigns/index.md`:

```markdown
## Registro de Campañas

| Código | Nombre Completo | Nicho | Status | Fecha Inicio |
|--------|-----------------|-------|--------|--------------|
| IMP001 | IMP001-saas-b2b-launch-q1-2026 | SaaS B2B | Active | 2026-01-15 |
| IMP002 | IMP002-industriales-tradicionales-q1-2026 | Industriales | Draft | - |
```

#### Reglas de Contenido de Emails

**NO incluir firmas en los mensajes**:
- Las firmas se configuran directamente en cada cuenta de correo en Instantly
- El cuerpo del email debe terminar ANTES de cualquier firma
- Ejemplos:
  ```
  ✅ Correcto: "...¿Te late?"
  ✅ Correcto: "...Saludos,"
  ❌ Incorrecto: "...Saludos,\nEduardo Aranda"
  ❌ Incorrecto: "...Best,\nJohn Smith\nCEO at Company"
  ```

### Instrucciones para Agentes

**Al completar una campaña**:

1. Después de finalizar `config.md` y `messages.md`
2. Preguntar al usuario: **"La campaña está lista. ¿Quieres que la suba a Instantly usando el MCP?"**
3. Si acepta:
   - Crear campaña con la secuencia de emails
   - Solicitar archivo CSV de leads (exportado de CLAY)
   - Cargar leads a la campaña
   - Mostrar resumen antes de activar
4. Si rechaza:
   - La campaña queda documentada para subir manualmente

**Comandos MCP comunes**:
```
# Crear campaña (usar nombre exacto de la carpeta)
create_campaign(name="IMP001-saas-b2b-launch-q1-2026", sequence=[...])

# Agregar leads
add_leads(campaign_id="xxx", leads=[...])

# Verificar status
get_campaign_analytics(campaign_id="xxx")

# Pausar si bajo rendimiento
pause_campaign(campaign_id="xxx")
```

## Best Practices

### Do's
✅ Testear mensajes con muestras pequeñas primero
✅ Usar research real para personalización
✅ Documentar todo para iteración futura
✅ Monitorear métricas diariamente al inicio
✅ Responder a replies rápidamente (<24h)
✅ Pausar campañas con bajo performance
✅ Celebrar wins y documentar qué funcionó

### Don'ts
❌ Lanzar a toda la lista sin testing
❌ Usar templates genéricos sin personalización
❌ Ignorar negative replies (learn from them)
❌ Sobrecargar con demasiados touchpoints
❌ Mentir o exagerar en mensajes
❌ Enviar mismo mensaje por email y LinkedIn
❌ Olvidar actualizar documentación

## Ciclo de vida de una campaña

```
PLANNING (1-2 días)
  ↓
SETUP CLAY (2-3 días)
  ↓
MESSAGE TESTING (2-3 días, 50-100 contacts)
  ↓
FULL LAUNCH (ongoing)
  ↓
OPTIMIZATION (semanal)
  ↓
ITERATION (mensual)
```

## Recursos y Referencias

### Herramientas clave
- **CLAY**: Enriquecimiento y research
- **Smartlead/Instantly**: Email outreach
- **Expandi/Waalaxy**: LinkedIn automation
- **Airtable**: CRM y tracking
- **n8n**: Automatización de workflows

### Métricas industry benchmark
- B2B SaaS cold email: 1-3% reply rate
- LinkedIn outreach: 5-15% acceptance rate
- Email open rate: 40-60%
- Click rate: 2-5%

---

**Versión**: 1.5
**Última actualización**: 2026-01-16
