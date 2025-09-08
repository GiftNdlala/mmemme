from rest_framework import serializers
from .models import Category, Product


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        source='category', queryset=Category.objects.all(), write_only=True
    )

    class Meta:
        model = Product
        fields = (
            'id', 'name', 'description', 'category', 'category_id', 'images',
            'available_colors', 'available_sizes', 'regular_price', 'sale_price',
            'is_active', 'is_featured', 'stock_quantity', 'created_at'
        )
