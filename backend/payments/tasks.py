from celery import shared_task
from django.core.mail import send_mail


@shared_task
def send_payment_receipt_email(order_id: int):
    # placeholder; in production render template and attach invoice pdf
    send_mail(
        subject='Payment received',
        message='Thank you for your order.',
        from_email=None,
        recipient_list=['customer@example.com'],
        fail_silently=True,
    )
