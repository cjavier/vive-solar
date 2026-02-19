# Instantly MCP Integration

Guía de integración con Instantly usando Model Context Protocol (MCP) para automatizar la creación y gestión de campañas de email outreach.

---

## Configuración

### Requisitos

1. Cuenta de Instantly activa
2. API Key de Instantly
3. Claude Code instalado

### Obtener API Key

1. Ingresar a tu cuenta de Instantly
2. Navegar a **Integrations → API Keys**
3. Click en **"Create API Key"**
4. Copiar y guardar de forma segura (tratar como contraseña)

### Setup (Solo una vez)

**Paso 1**: Crear archivo `.env` en el root del proyecto:

```bash
# Copiar el ejemplo
cp .env.example .env

# Editar con tu API key
INSTANTLY_API_KEY=tu_api_key_aqui
```

**Paso 2**: El MCP ya está configurado en `.mcp.json` (versionado en el repo):

```json
{
  "mcpServers": {
    "instantly": {
      "type": "http",
      "url": "https://mcp.instantly.ai/mcp",
      "headers": {
        "Authorization": "${INSTANTLY_API_KEY}"
      }
    }
  }
}
```

**Paso 3**: Al abrir Claude Code, te pedirá aprobar el MCP. Confirma una vez y listo.

### Cómo Funciona

- El archivo `.mcp.json` está versionado en el repo (scope: project)
- La API key se lee de tu archivo `.env` local (no versionado)
- Cualquiera que clone el repo solo necesita crear su `.env` con su propia API key
- Claude Code detecta automáticamente el MCP y pide confirmación

### Verificar Conexión

Una vez configurado, puedes pedirle a Claude:
```
"Lista mis campañas de Instantly"
```

Si funciona, verás tus campañas. Si hay error, verifica tu API key en `.env`.

---

## Tools Documentadas (las más útiles para GTM)

| Categoría | Lectura | Escritura | Uso principal |
|-----------|---------|-----------|---------------|
| Accounts | `list_accounts` | - | Ver cuentas disponibles para envío |
| Campaigns | `list_campaigns`, `get_campaign` | `create_campaign`, `update_campaign`, `activate_campaign`, `pause_campaign` | Gestión completa de campañas |
| Leads | `list_leads`, `get_lead` | `add_leads_to_campaign_or_list_bulk`, `update_lead` | Cargar y auditar leads |
| Emails | `list_emails`, `get_email` | - | Revisar emails enviados/recibidos |
| Analytics | `get_campaign_analytics`, `get_daily_campaign_analytics`, `get_warmup_analytics` | - | Monitoreo de performance |

> **Nota:** El MCP tiene 38 herramientas en total. Aquí documentamos solo las útiles para el flujo CLAY → Instantly → Optimización.

---

## Herramientas de LECTURA (Detalle de Respuestas)

### 📧 Accounts

#### `list_accounts`

Lista cuentas de envío con paginación (100 por página).

**Parámetros opcionales:**
- `limit`: 1-100 (default: 100)
- `starting_after`: cursor de paginación
- `status`: 1=Activa, 2=Pausada, -1/-2/-3=Errores
- `provider_code`: 1=IMAP, 2=Google, 3=Microsoft, 4=AWS
- `search`: búsqueda por dominio
- `tag_ids`: IDs de tags separados por coma

**Respuesta:**
```json
{
  "items": [
    {
      "email": "edu@scaleimprovitz.org",
      "timestamp_created": "2025-11-28T00:58:50.422Z",
      "timestamp_updated": "2025-11-28T15:40:17.092Z",
      "first_name": "Eduardo",
      "last_name": "Aranda",
      "organization": "uuid-workspace",
      "warmup_status": 1,
      "provider_code": 2,
      "setup_pending": false,
      "is_managed_account": true,
      "warmup": {
        "limit": 10,
        "increment": "1",
        "reply_rate": 30
      },
      "tracking_domain_name": "inst.scaleimprovitz.org",
      "tracking_domain_status": "CTD_ACTIVE",
      "status": 1,
      "enable_slow_ramp": false,
      "timestamp_warmup_start": "2025-11-28T15:48:10.168Z",
      "warmup_pool_id": "premium-v1",
      "stat_warmup_score": 100,
      "status_message": {  // Solo si hay error
        "code": "EAUTH",
        "command": "AUTH XOAUTH2",
        "e_message": "error message"
      }
    }
  ],
  "next_starting_after": "cursor-para-siguiente-pagina"  // null si no hay más
}
```

**Códigos de status:**
| Valor | Significado |
|-------|-------------|
| 1 | Activa |
| 2 | Pausada |
| -1, -2, -3 | Error |

**Códigos de provider:**
| Valor | Proveedor |
|-------|-----------|
| 1 | IMAP genérico |
| 2 | Google Workspace |
| 3 | Microsoft 365 |
| 4 | AWS SES |

---

### 📊 Campaigns

#### `list_campaigns`

Lista campañas con paginación.

**Parámetros opcionales:**
- `limit`: 1-100
- `starting_after`: cursor
- `search`: búsqueda por NOMBRE (no status)
- `tag_ids`: IDs de tags

**Respuesta:**
```json
{
  "items": [
    {
      "id": "uuid-campaña",
      "name": "IMP001 - B2B Tecnologia MX",
      "status": 1,
      "campaign_schedule": {},
      "timestamp_created": "2026-01-09T00:57:52.592Z",
      "timestamp_updated": "2026-01-15T18:03:55.523Z",
      "sequences": [
        {
          "steps": [
            {
              "type": "email",
              "delay": 1,  // días
              "variants": [
                {
                  "subject": "{{firstName}} - pregunta rápida",
                  "body": "<div>HTML content...</div>"
                }
              ]
            }
          ]
        }
      ],
      "text_only": false,
      "first_email_text_only": false,
      "email_list": ["cuenta1@domain.com", "cuenta2@domain.com"],
      "daily_limit": 450,
      "stop_on_reply": true,
      "email_tag_list": [],
      "link_tracking": false,
      "open_tracking": false,
      "stop_on_auto_reply": false,
      "prioritize_new_leads": false,
      "match_lead_esp": false,
      "stop_for_company": false,
      "core_variables": {
        "phone": true,
        "website": true,
        "lastName": true,
        "firstName": true,
        "companyName": true,
        "personalization": true
      },
      "custom_variables": {
        "job title": true,
        "pause_until": true
      },
      "insert_unsubscribe_header": false,
      "allow_risky_contacts": false,
      "disable_bounce_protect": false,
      "cc_list": [],
      "bcc_list": [],
      "organization": "uuid-workspace",
      "owned_by": "uuid-user"
    }
  ],
  "next_starting_after": "cursor"
}
```

**Códigos de status de campaña:**
| Valor | Estado |
|-------|--------|
| 0 | Draft |
| 1 | Activa |
| 2 | Pausada |
| 3 | Completada |
| 4 | Programada |
| -1 | Error |
| -2 | Eliminada |
| -99 | Todos (filtro) |

#### `get_campaign`

Detalles completos de una campaña.

**Parámetros:**
- `campaign_id` (requerido): UUID de la campaña

**Respuesta:** Mismo objeto que en `list_campaigns.items[]`

---

### 👥 Leads

#### `list_leads`

Lista leads con filtros y paginación.

**Parámetros opcionales:**
- `campaign`: UUID de campaña
- `list_id`: UUID de lista
- `list_ids`: array de UUIDs
- `search`: búsqueda por nombre/email
- `filter`: `FILTER_VAL_CONTACTED`, `FILTER_VAL_NOT_CONTACTED`, `FILTER_VAL_COMPLETED`, `FILTER_VAL_ACTIVE`
- `distinct_contacts`: deduplica por email
- `created_after`, `created_before`: YYYY-MM-DD
- `limit`, `starting_after`: paginación

**Respuesta:**
```json
{
  "items": [
    {
      "id": "uuid-lead",
      "timestamp_created": "2026-01-14T22:42:58.361Z",
      "timestamp_updated": "2026-01-14T22:42:58.361Z",
      "organization": "uuid-workspace",
      "status": 1,
      "email_open_count": 0,
      "email_reply_count": 0,
      "email_click_count": 0,
      "company_domain": "matteria.co",
      "status_summary": {
        "lastStep": {
          "from": "edu@scaleimprovitz.org",
          "stepID": "0_1_0",
          "timestamp_executed": "2026-01-15T14:11:57.144Z"
        }
      },
      "campaign": "uuid-campaña",
      "email": "rafa@matteria.co",
      "personalization": "",
      "website": "matteria.co",
      "last_name": "Achondo",
      "first_name": "Rafa",
      "company_name": "matteria",
      "payload": {
        "firstName": "Rafa",
        "lastName": "Achondo",
        "companyName": "matteria",
        "website": "matteria.co",
        "email": "rafa@matteria.co",
        "job title": "Co-Founder/CEO"
      },
      "timestamp_last_contact": "2026-01-15T14:11:57.154Z",
      "upload_method": "api",
      "assigned_to": "uuid-user",
      "timestamp_last_touch": "2026-01-15T14:11:57.154Z",
      "esp_code": 1
    }
  ],
  "next_starting_after": "cursor"
}
```

**Códigos esp_code (Email Service Provider):**
| Valor | Proveedor |
|-------|-----------|
| 1 | Google |
| 2 | Microsoft |
| 0 | Otros |

#### `get_lead`

Detalles de un lead específico.

**Parámetros:**
- `lead_id` (requerido): UUID del lead

**Respuesta:** Mismo objeto que en `list_leads.items[]`

---

### 📬 Emails

#### `list_emails`

Lista emails con filtros.

**Parámetros opcionales:**
- `campaign_id`: UUID de campaña
- `lead`: email del lead
- `email_type`: `received`, `sent`, `manual`
- `mode`: `emode_focused`, `emode_others`, `emode_all`
- `search`: usar `thread:UUID` para buscar por thread
- `is_unread`, `marked_as_done`, `has_reminder`: filtros booleanos
- `eaccount`: cuentas remitentes (separadas por coma)
- `i_status`: interest status
- `sort_order`: `asc`, `desc`
- `limit`, `starting_after`: paginación

**Respuesta:**
```json
{
  "items": [
    {
      "id": "uuid-email",
      "timestamp_created": "2026-01-16T16:21:58.000Z",
      "timestamp_email": "2026-01-16T16:21:58.000Z",
      "message_id": "<uuid@domain.org>",
      "subject": "Re: Nombre - pregunta rápida",
      "to_address_email_list": "destinatario@empresa.com",
      "body": {
        "html": "<div>Contenido HTML...</div>"
      },
      "organization_id": "uuid-workspace",
      "eaccount": "remitente@domain.org",
      "from_address_email": "remitente@domain.org",
      "cc_address_email_list": "",
      "campaign_id": "uuid-campaña",
      "lead": "destinatario@empresa.com",
      "ue_type": 1,
      "step": "0_1_0",
      "is_unread": 0,
      "is_focused": 1,
      "thread_id": "eb-uniquethreadid"
    }
  ],
  "next_starting_after": "cursor"
}
```

**ue_type (User Email Type):**
| Valor | Tipo |
|-------|------|
| 1 | Enviado |
| 2 | Recibido |

#### `get_email`

Detalles de un email específico.

**Parámetros:**
- `email_id` (requerido): UUID del email

**Respuesta:** Mismo objeto que en `list_emails.items[]`

---

### 📈 Analytics

#### `get_campaign_analytics`

Métricas agregadas de campaña(s).

**Parámetros opcionales:**
- `campaign_id`: UUID de una campaña
- `campaign_ids`: array de UUIDs
- `start_date`, `end_date`: YYYY-MM-DD
- `exclude_total_leads_count`: para respuesta más rápida

**Respuesta:**
```json
[
  {
    "campaign_name": "IMP001 - B2B Tecnologia MX",
    "campaign_id": "uuid",
    "campaign_status": 1,
    "campaign_is_evergreen": false,
    "leads_count": 3161,
    "contacted_count": 313,
    "emails_sent_count": 442,
    "new_leads_contacted_count": 313,
    "open_count": 0,
    "reply_count": 9,
    "link_click_count": 0,
    "bounced_count": 6,
    "unsubscribed_count": 0,
    "completed_count": 7,
    "total_opportunities": 5,
    "total_opportunity_value": 6000,
    "open_count_unique": 0,
    "open_count_unique_by_step": 0,
    "reply_count_unique": 8,
    "reply_count_unique_by_step": 8,
    "reply_count_automatic": 5,
    "reply_count_automatic_unique": 5,
    "reply_count_automatic_unique_by_step": 5,
    "link_click_count_unique": 0,
    "link_click_count_unique_by_step": 0
  }
]
```

#### `get_daily_campaign_analytics`

Métricas diarias de campaña.

**Parámetros opcionales:**
- `campaign_id`: UUID
- `campaign_status`: 0=Draft, 1=Active, 2=Paused, 3=Completed, -99=All
- `start_date`, `end_date`: YYYY-MM-DD

**Respuesta:**
```json
[
  {
    "date": "2026-01-15",
    "sent": 304,
    "contacted": 304,
    "new_leads_contacted": 299,
    "opened": 0,
    "unique_opened": 0,
    "replies": 7,
    "unique_replies": 7,
    "replies_automatic": 5,
    "unique_replies_automatic": 5,
    "clicks": 0,
    "unique_clicks": 0,
    "opportunities": 5,
    "unique_opportunities": 5
  }
]
```

#### `get_warmup_analytics`

Métricas de warmup por cuenta.

**Parámetros:**
- `email` o `emails`: cuenta(s) a analizar
- `start_date`, `end_date`: YYYY-MM-DD

**Respuesta:**
```json
{
  "email_date_data": {
    "edu@scaleimprovitz.org": {
      "2026-01-15": {
        "sent": 10,
        "landed_inbox": 10,
        "received": 6
      }
    }
  },
  "aggregate_data": {
    "edu@scaleimprovitz.org": {
      "sent": 80,
      "received": 89,
      "landed_inbox": 80,
      "health_score_label": "100%",
      "health_score": 100
    }
  }
}
```

---

## Herramientas de ESCRITURA (Resumen)

### Campaigns

| Tool | Descripción | Uso típico |
|------|-------------|------------|
| `create_campaign` | Crear nueva campaña | Después de finalizar config y mensajes |
| `update_campaign` | Modificar configuración | Cambios en secuencia o settings |
| `activate_campaign` | Activar campaña | Iniciar envíos |
| `pause_campaign` | Pausar campaña activa | Cuando hay problemas de performance |

### Leads

| Tool | Descripción | Uso típico |
|------|-------------|------------|
| `add_leads_to_campaign_or_list_bulk` | Bulk add (hasta 1000) | Cargar lista desde CLAY |
| `update_lead` | Actualizar datos | Correcciones |

---

## Flujo de Trabajo: Crear Campaña

### Paso 1: Preparar Campaña Localmente

Antes de usar el MCP, asegúrate de tener:

1. **Configuración completa** en `campaigns/CAMP-XXX/config.md`
   - Niche definido
   - ICP claro
   - Metodología seleccionada
   - Límites diarios configurados

2. **Mensajes finalizados** en `campaigns/CAMP-XXX/messages.md`
   - Secuencia de emails (3-5 touchpoints)
   - Subject lines
   - Variables CLAY mapeadas
   - A/B variants (si aplica)

3. **Lista de leads exportada de CLAY**
   - CSV con campos requeridos
   - Emails verificados
   - Personalización completada

### Paso 2: Crear Campaña en Instantly

Una vez aprobada la campaña por el usuario, usar el MCP:

```
Crear campaña en Instantly con:
- Nombre: [CAMP-XXX] - [Nombre de Campaña]
- Secuencia: [emails del messages.md]
- Settings: [configuración del config.md]
```

### Paso 3: Cargar Leads

```
Agregar leads a la campaña [CAMP-XXX]:
- Archivo: [ruta al CSV exportado de CLAY]
- Mapeo de campos: [first_name, email, company, etc.]
```

### Paso 4: Revisión y Activación

```
Antes de activar, mostrar resumen:
- Total de leads cargados
- Configuración de envío (límites diarios)
- Preview de primer email
- Cuentas de envío asignadas
```

---

## Comandos Comunes

### Crear campaña básica
```
Crear una campaña de 3 emails para [niche] con:
- Metodología: [pattern-disrupt/professional-partnership/hyper-personalized]
- Límite diario: 50 emails
- Delay entre emails: 2 días
```

### Revisar performance
```
Mostrar campañas con:
- Reply rate > 3%
- Esta semana
- Ordenadas por performance
```

### Pausar campañas de bajo rendimiento
```
Pausar campañas con:
- Reply rate < 2%
- Open rate < 30%
- Más de 100 emails enviados
```

### Agregar leads
```
Agregar [X] leads a campaña [CAMP-XXX] desde:
- Archivo: [path/to/leads.csv]
```

---

## Seguridad

- **NUNCA** commitear el archivo `.env` con API keys
- Las conexiones usan HTTPS encriptado
- La API key controla los permisos de acceso
- Acciones destructivas requieren confirmación
- La mayoría de acciones son reversibles

---

## Troubleshooting

### Error de autenticación
- Verificar que la API key esté correcta en `.env`
- Regenerar API key si es necesario
- Verificar que la cuenta de Instantly esté activa

### Campaña no se crea
- Verificar que todos los campos requeridos estén presentes
- Revisar formato de la secuencia de emails
- Confirmar que hay cuentas de envío disponibles

### Leads no se cargan
- Verificar formato del CSV (campos requeridos: email, first_name)
- Confirmar que los emails estén verificados
- Revisar límites de la cuenta

---

## Referencias

- [Documentación oficial Instantly MCP](https://help.instantly.ai/en/articles/12980002-instantly-mcp-model-context-protocol)
- `campaigns/campaign-template/` - Template para nuevas campañas
- `campaigns/templates/` - Templates de mensajes
- `campaigns/methodologies/` - Guías de metodologías
