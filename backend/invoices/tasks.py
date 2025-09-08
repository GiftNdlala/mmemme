import io
from celery import shared_task
from django.core.files.base import ContentFile
from weasyprint import HTML
from django.template.loader import render_to_string

from .models import Invoice


@shared_task
def generate_invoice_pdf(invoice_id: int):
    invoice = Invoice.objects.select_related('order').get(id=invoice_id)
    html = render_to_string('emails/invoice.html', {'invoice': invoice})
    pdf_io = io.BytesIO()
    HTML(string=html).write_pdf(pdf_io)
    pdf_io.seek(0)
    invoice.pdf_file.save(f"invoice-{invoice.number}.pdf", ContentFile(pdf_io.read()))
    return True
