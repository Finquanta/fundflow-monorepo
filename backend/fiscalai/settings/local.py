"""
fiscalai/settings/local.py
- Local development settings
"""
from .base import *  # Import everything from base

DEBUG = True
ALLOWED_HOSTS = ['127.0.0.1', 'localhost']

# Example local DB (PostgreSQL); read from .env if you like
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': env('LOCAL_DB_NAME', default='fiscalai_local'),
        'USER': env('LOCAL_DB_USER', default='postgres'),
        'PASSWORD': env('LOCAL_DB_PASSWORD', default='localpassword'),
        'HOST': env('LOCAL_DB_HOST', default='127.0.0.1'),
        'PORT': env('LOCAL_DB_PORT', default='5432'),
    }
}
