from django.urls import path
from rest_framework.routers import DefaultRouter
from .views import YocoWebhookView, TransactionViewSet

router = DefaultRouter()
router.register(r'transactions', TransactionViewSet, basename='transaction')

urlpatterns = [
    path('payments/yoco/webhook/', YocoWebhookView.as_view(), name='yoco-webhook'),
]

urlpatterns += router.urls
