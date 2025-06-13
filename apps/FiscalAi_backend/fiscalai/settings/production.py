"""
fiscalai/settings/production.py
- Production settings
"""
from .base import *  # Import everything from base

DEBUG = False

# For production, set your domain or IP
ALLOWED_HOSTS = env.list('PROD_ALLOWED_HOSTS', default=['yourdomain.com'])

DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': env('DB_NAME', default='fiscalai_prod'),
        'USER': env('DB_USER', default='fiscalai_user'),
        'PASSWORD': env('DB_PASSWORD', default='super-secure-pass'),
        'HOST': env('DB_HOST', default='127.0.0.1'),
        'PORT': env('DB_PORT', default='5432'),
    }
}

# Extra production security settings
CSRF_COOKIE_SECURE = True
SESSION_COOKIE_SECURE = True

SECURE_SSL_REDIRECT = env.bool('SECURE_SSL_REDIRECT', default=True)
SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')

X_FRAME_OPTIONS = 'DENY'
