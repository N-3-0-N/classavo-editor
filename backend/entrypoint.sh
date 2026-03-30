#!/bin/sh
set -e

echo "⏳  Waiting for PostgreSQL..."
# Retry loop — waits until Django can connect
until python -c "
import os, django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'classavo_backend.settings')
django.setup()
from django.db import connection
connection.ensure_connection()
print('✅  PostgreSQL is ready')
" 2>/dev/null; do
  sleep 1
done

echo "📦  Running migrations..."
python manage.py migrate --noinput

echo "📁  Collecting static files..."
python manage.py collectstatic --noinput

echo "🚀  Starting Gunicorn..."
exec gunicorn classavo_backend.wsgi:application \
    --bind 0.0.0.0:8000 \
    --workers 2 \
    --timeout 120 \
    --access-logfile - \
    --error-logfile -