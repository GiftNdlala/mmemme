from rest_framework import permissions, viewsets
from .models import Invoice
from rest_framework.response import Response


class InvoiceViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Invoice.objects.all().order_by('-created_at')
    permission_classes = [permissions.IsAdminUser]

    def retrieve(self, request, *args, **kwargs):
        invoice = self.get_object()
        return Response({
            'id': invoice.id,
            'number': invoice.number,
            'order_id': invoice.order_id,
            'pdf': invoice.pdf_file.url if invoice.pdf_file else None,
            'total_amount': str(invoice.total_amount),
        })
