# FiscalAi

**FiscalAi** is a backend API service built with Django REST Framework (DRF) and PostgreSQL. It provides robust APIs for powering a finance agent system, with built-in support for Swagger UI documentation.

## Features

- Django REST Framework for building RESTful APIs
- PostgreSQL as the database backend
- Swagger UI for API documentation
- Environment variable support
- Scalable Django project structure

## Tech Stack

- Python 3.10+
- Django 4.x
- Django REST Framework
- PostgreSQL
- drf-yasg (for Swagger documentation)

## Installation

```bash
git clone https://github.com/your-username/FiscalAi.git
cd FiscalAi

python -m venv venv
source venv/bin/activate   # On Windows: venv\\Scripts\\activate

pip install -r requirements.txt

make .env file 

python manage.py migrate

python manage.py runserver

