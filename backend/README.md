# MMEMME Backend (Django + DRF)

## Quick start

```bash
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver 0.0.0.0:8000
```

- API docs: /api/docs/
- Auth: dj-rest-auth + SimpleJWT (refresh cookie)
- Social login: django-allauth (set providers in admin)
- Webhook: Yoco stub at /api/payments/yoco/webhook/
- Celery worker: `celery -A mmemme_backend worker -l info`

## Apps
- users: custom `User`, auth endpoints
- catalog: `Category`, `Product`
- orders: `Order`, `OrderItem`, cart/checkout
- payments: transactions + Yoco webhook
- invoices: invoice model, PDF generation, email tasks

## Env
See `.env.example` for all variables. Default uses SQLite and console email.