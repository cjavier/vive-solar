#!/bin/bash
# ============================================
# GTM Engineering - Claude Code Launcher
# ============================================
# This script loads all environment variables from .env
# and starts Claude Code with MCP integrations enabled.
# ============================================

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ENV_FILE="$SCRIPT_DIR/.env"

# Check if .env file exists
if [ ! -f "$ENV_FILE" ]; then
    echo "Error: .env file not found at $ENV_FILE"
    echo "Please copy .env.example to .env and add your credentials."
    exit 1
fi

# Load all non-commented, non-empty variables from .env
echo "Loading environment variables from .env..."
loaded_vars=()

while IFS= read -r line || [ -n "$line" ]; do
    # Skip empty lines and comments
    if [[ -z "$line" ]] || [[ "$line" =~ ^[[:space:]]*# ]]; then
        continue
    fi

    # Extract variable name and value
    if [[ "$line" =~ ^[[:space:]]*([A-Za-z_][A-Za-z0-9_]*)=(.*)$ ]]; then
        var_name="${BASH_REMATCH[1]}"
        var_value="${BASH_REMATCH[2]}"

        # Remove surrounding quotes if present
        var_value="${var_value#\"}"
        var_value="${var_value%\"}"
        var_value="${var_value#\'}"
        var_value="${var_value%\'}"

        # Export the variable
        export "$var_name=$var_value"
        loaded_vars+=("$var_name")
    fi
done < "$ENV_FILE"

# Show loaded variables (names only, not values for security)
if [ ${#loaded_vars[@]} -gt 0 ]; then
    echo "Loaded variables: ${loaded_vars[*]}"
else
    echo "Warning: No variables loaded from .env"
fi

echo "Starting Claude Code..."
echo ""

# Change to project directory and start claude
cd "$SCRIPT_DIR"
claude "$@"
