"""
WSGI config for classavo_backend project.

Exposes the WSGI callable as a module-level variable named `application`.
Used by:
  - Django's development server (`manage.py runserver`)
  - Gunicorn in Docker / production (`gunicorn classavo_backend.wsgi:application`)

https://docs.djangoproject.com/en/5.0/howto/deployment/wsgi/
"""
import os
from django.core.wsgi import get_wsgi_application

os.environ.setdefault("DJANGO_SETTINGS_MODULE", "classavo_backend.settings")

application = get_wsgi_application()