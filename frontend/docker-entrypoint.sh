#!/bin/sh

# Replace environment variables in nginx config at runtime
# This allows VITE_API_URL to be set when container starts

# Create env-config.js with runtime environment variables
cat <<EOF > /usr/share/nginx/html/env-config.js
window.ENV = {
  VITE_API_URL: "${VITE_API_URL}"
};
EOF

# Start nginx
nginx -g "daemon off;"
