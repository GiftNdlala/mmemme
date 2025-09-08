from rest_framework import serializers
from .models import Order, OrderItem


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = (
            'id', 'product', 'product_name', 'quantity', 'unit_price', 'total_price',
            'selected_color', 'selected_size'
        )


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = (
            'id', 'order_number', 'customer_name', 'customer_email', 'customer_phone',
            'shipping_address', 'status', 'total_amount', 'currency', 'payment_status',
            'payment_method', 'created_at', 'updated_at', 'items'
        )

    def create(self, validated_data):
        items_data = validated_data.pop('items', [])
        order = Order.objects.create(**validated_data)
        OrderItem.objects.bulk_create([
            OrderItem(order=order, **item) for item in items_data
        ])
        return order
