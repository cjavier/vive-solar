# GTM Engineering Workspace - CLAY Outreach System

Sistema completo de Go-To-Market Engineering usando CLAY para automatización de outreach por email y LinkedIn.

## Documentación Principal

| Archivo | Propósito |
|---------|-----------|
| `Claude.md` | Metodología GTM Engineering completa |
| `GETTING-STARTED.md` | Guía de inicio + troubleshooting + checklists |
| `ARCHITECTURE.md` | Diagramas de flujo y relaciones |
| `MCP-INTEGRATION.md` | Integración técnica (Airtable, n8n, APIs) |

## Estructura del Proyecto

```
/
├── Claude.md                    # Metodología GTM Engineering
├── GETTING-STARTED.md           # Guía de inicio rápido
├── ARCHITECTURE.md              # Diagramas de arquitectura
├── MCP-INTEGRATION.md           # Integración técnica
├── README.md                    # Este archivo
├── .claude/                     # Configuración de Claude
│   ├── commands/               # Slash commands
│   └── skills/                 # Skills especializados
├── client/                      # Información del cliente
│   ├── profile.md             # Perfil completo del cliente
│   ├── assets.md              # CTAs, ofertas, testimonials
│   └── brand-voice.md         # Tono y mensajería
├── niches/                      # Nichos/segmentos objetivo
│   ├── index.md               # Índice de nichos activos
│   └── [nicho-name]/          # Carpeta por nicho
│       ├── profile.md         # Perfil del nicho
│       ├── icp.md             # Ideal Customer Profile
│       └── research.md        # Investigación y datos
├── campaigns/                   # Campañas activas
│   ├── index.md               # Índice de campañas
│   └── [campaign-id]/         # Carpeta por campaña
│       ├── config.md          # Configuración de campaña
│       ├── messages.md        # Mensajes y secuencias
│       └── results.md         # Métricas y resultados
├── templates/                   # Templates reutilizables
│   ├── email/                 # Templates de email
│   ├── linkedin/              # Templates de LinkedIn
│   └── clay/                  # Workflows de CLAY
├── research/                    # Investigación y análisis
│   └── transcripts/           # Transcripts de sesiones
└── workflows/                   # Documentación de workflows
    ├── clay-setup.md          # Setup de CLAY
    ├── campaign-creation.md   # Crear campañas
    └── optimization.md        # Optimización continua
```

## Inicio Rápido

### 1. Configurar variables de entorno

```bash
# Copiar el archivo de ejemplo (solo la primera vez)
cp .env.example .env

# Editar .env y agregar tus API keys
nano .env  # o usa tu editor preferido
```

### 2. Iniciar Claude Code

**Importante**: Usa el script de inicio para cargar automáticamente las variables de entorno:

```bash
./start-claude.sh
```

Este script:
- Carga todas las variables de `.env` automáticamente
- Funciona con cualquier nueva variable que agregues en el futuro
- Inicia Claude Code con las integraciones MCP habilitadas

> **Nota**: Si usas `claude` directamente sin el script, las integraciones MCP (como Instantly) no funcionarán porque las variables de entorno no estarán cargadas.

### 3. Configurar proyecto

1. **Configurar cliente**: Completa `client/profile.md` con información del cliente
2. **Definir nichos**: Crea carpetas en `niches/` para cada segmento
3. **Crear campaña**: Usa `/new-campaign` para iniciar nueva campaña
4. **Analizar resultados**: Actualiza `campaigns/[id]/results.md`

## Comandos Disponibles

- `/new-campaign` - Crear nueva campaña GTM
- `/analyze-transcript` - Analizar transcript de sesión cliente
- `/generate-messages` - Generar mensajes para campaña
- `/optimize-campaign` - Optimizar campaña existente
- `/research-niche` - Investigar nuevo nicho

## Integración con MCP

Este proyecto está configurado para usar:
- **Airtable MCP**: Gestión de contactos y campañas
- **n8n MCP**: Automatización de workflows CLAY
