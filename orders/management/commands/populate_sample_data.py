from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.utils.text import slugify
from orders.models import Category, Product, Review
from decimal import Decimal
import random

User = get_user_model()


class Command(BaseCommand):
    help = 'Populate the database with sample furniture data'

    def handle(self, *args, **options):
        self.stdout.write('Creating sample data...')
        
        # Create categories
        categories_data = [
            {
                'name': 'Living Room',
                'description': 'Comfortable and stylish furniture for your living space'
            },
            {
                'name': 'Bedroom',
                'description': 'Peaceful and elegant bedroom furniture'
            },
            {
                'name': 'Dining Room',
                'description': 'Beautiful dining tables and chairs for family gatherings'
            },
            {
                'name': 'Office',
                'description': 'Professional and functional office furniture'
            },
            {
                'name': 'Outdoor',
                'description': 'Durable and weather-resistant outdoor furniture'
            },
            {
                'name': 'Storage',
                'description': 'Smart storage solutions for every room'
            }
        ]
        
        categories = []
        for cat_data in categories_data:
            category, created = Category.objects.get_or_create(
                name=cat_data['name'],
                defaults={
                    'slug': slugify(cat_data['name']),
                    'description': cat_data['description'],
                    'is_active': True
                }
            )
            categories.append(category)
            if created:
                self.stdout.write(f'Created category: {category.name}')
        
        # Create products
        products_data = [
            # Living Room
            {
                'name': 'Modern Leather Sofa',
                'category': 'Living Room',
                'description': 'Elegant leather sofa with modern design, perfect for any living room. Features premium leather upholstery and comfortable seating.',
                'short_description': 'Premium leather sofa with modern design',
                'price': Decimal('899.99'),
                'sale_price': Decimal('749.99'),
                'material': 'leather',
                'condition': 'new',
                'brand': 'Luxury Living',
                'stock_quantity': 15,
                'is_featured': True
            },
            {
                'name': 'Accent Armchair',
                'category': 'Living Room',
                'description': 'Stylish accent chair with plush fabric upholstery. Perfect for adding a pop of color and comfort to your living space.',
                'short_description': 'Stylish accent chair with plush fabric',
                'price': Decimal('299.99'),
                'material': 'fabric',
                'condition': 'new',
                'brand': 'Comfort Plus',
                'stock_quantity': 25,
                'is_featured': True
            },
            {
                'name': 'Coffee Table Set',
                'category': 'Living Room',
                'description': 'Beautiful coffee table with matching side tables. Made from solid wood with a natural finish.',
                'short_description': 'Solid wood coffee table set',
                'price': Decimal('399.99'),
                'sale_price': Decimal('349.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Woodcraft',
                'stock_quantity': 10
            },
            
            # Bedroom
            {
                'name': 'Queen Size Bed Frame',
                'category': 'Bedroom',
                'description': 'Elegant queen size bed frame with upholstered headboard. Available in multiple colors to match your bedroom decor.',
                'short_description': 'Elegant queen bed with upholstered headboard',
                'price': Decimal('599.99'),
                'material': 'mixed',
                'condition': 'new',
                'brand': 'Dream Bed',
                'stock_quantity': 20,
                'is_featured': True
            },
            {
                'name': 'Dresser with Mirror',
                'category': 'Bedroom',
                'description': 'Spacious 6-drawer dresser with attached mirror. Perfect for organizing your clothes and accessories.',
                'short_description': '6-drawer dresser with mirror',
                'price': Decimal('449.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Storage Solutions',
                'stock_quantity': 12
            },
            {
                'name': 'Nightstand Set',
                'category': 'Bedroom',
                'description': 'Pair of matching nightstands with drawers and shelves. Perfect bedside companions.',
                'short_description': 'Matching nightstand pair',
                'price': Decimal('199.99'),
                'sale_price': Decimal('169.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Bedroom Basics',
                'stock_quantity': 30
            },
            
            # Dining Room
            {
                'name': 'Extendable Dining Table',
                'category': 'Dining Room',
                'description': 'Beautiful extendable dining table that seats 6-8 people. Perfect for family dinners and entertaining.',
                'short_description': 'Extendable table for 6-8 people',
                'price': Decimal('799.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Family Dining',
                'stock_quantity': 8,
                'is_featured': True
            },
            {
                'name': 'Dining Chair Set',
                'category': 'Dining Room',
                'description': 'Set of 4 comfortable dining chairs with padded seats. Available in multiple fabric options.',
                'short_description': 'Set of 4 padded dining chairs',
                'price': Decimal('299.99'),
                'material': 'mixed',
                'condition': 'new',
                'brand': 'Seat Comfort',
                'stock_quantity': 15
            },
            
            # Office
            {
                'name': 'Ergonomic Office Chair',
                'category': 'Office',
                'description': 'High-quality ergonomic office chair with adjustable features. Perfect for long work hours.',
                'short_description': 'Ergonomic chair with adjustable features',
                'price': Decimal('399.99'),
                'sale_price': Decimal('349.99'),
                'material': 'mixed',
                'condition': 'new',
                'brand': 'Work Comfort',
                'stock_quantity': 18
            },
            {
                'name': 'L-Shaped Desk',
                'category': 'Office',
                'description': 'Spacious L-shaped desk with multiple drawers and cable management. Ideal for home office setup.',
                'short_description': 'L-shaped desk with storage',
                'price': Decimal('549.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Office Pro',
                'stock_quantity': 10,
                'is_featured': True
            },
            
            # Outdoor
            {
                'name': 'Patio Dining Set',
                'category': 'Outdoor',
                'description': 'Weather-resistant patio dining set with table and 4 chairs. Perfect for outdoor entertaining.',
                'short_description': 'Weather-resistant patio set',
                'price': Decimal('699.99'),
                'material': 'metal',
                'condition': 'new',
                'brand': 'Outdoor Living',
                'stock_quantity': 12
            },
            {
                'name': 'Adirondack Chair',
                'category': 'Outdoor',
                'description': 'Classic Adirondack chair made from weather-resistant materials. Comfortable and durable.',
                'short_description': 'Classic weather-resistant chair',
                'price': Decimal('149.99'),
                'material': 'plastic',
                'condition': 'new',
                'brand': 'Garden Comfort',
                'stock_quantity': 25
            },
            
            # Storage
            {
                'name': 'Bookshelf Unit',
                'category': 'Storage',
                'description': 'Versatile bookshelf unit with adjustable shelves. Perfect for books, decor, and storage.',
                'short_description': 'Adjustable bookshelf unit',
                'price': Decimal('249.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Storage Plus',
                'stock_quantity': 20
            },
            {
                'name': 'Wardrobe Cabinet',
                'category': 'Storage',
                'description': 'Large wardrobe cabinet with hanging rod and shelves. Perfect for bedroom or entryway storage.',
                'short_description': 'Large wardrobe with hanging space',
                'price': Decimal('399.99'),
                'sale_price': Decimal('349.99'),
                'material': 'wood',
                'condition': 'new',
                'brand': 'Closet Solutions',
                'stock_quantity': 8
            }
        ]
        
        for prod_data in products_data:
            category = next(cat for cat in categories if cat.name == prod_data['category'])
            
            # Create a placeholder image name (in real scenario, you'd have actual images)
            image_name = f"products/{slugify(prod_data['name'])}.jpg"
            
            product, created = Product.objects.get_or_create(
                name=prod_data['name'],
                defaults={
                    'slug': slugify(prod_data['name']),
                    'category': category,
                    'description': prod_data['description'],
                    'short_description': prod_data['short_description'],
                    'price': prod_data['price'],
                    'sale_price': prod_data.get('sale_price'),
                    'material': prod_data['material'],
                    'condition': prod_data['condition'],
                    'brand': prod_data['brand'],
                    'stock_quantity': prod_data['stock_quantity'],
                    'is_featured': prod_data.get('is_featured', False),
                    'is_active': True,
                    'main_image': image_name,
                    'sku': f"SKU-{random.randint(1000, 9999)}"
                }
            )
            if created:
                self.stdout.write(f'Created product: {product.name}')
        
        # Create a test user if none exists
        if not User.objects.filter(username='testuser').exists():
            user = User.objects.create_user(
                username='testuser',
                email='test@example.com',
                password='testpass123',
                first_name='Test',
                last_name='User'
            )
            self.stdout.write('Created test user: testuser (password: testpass123)')
        
        # Create some sample reviews
        products = Product.objects.all()
        test_user = User.objects.get(username='testuser')
        
        review_data = [
            {'rating': 5, 'title': 'Excellent Quality', 'comment': 'This furniture exceeded my expectations. Great quality and fast delivery!'},
            {'rating': 4, 'title': 'Very Good Product', 'comment': 'Good value for money. The furniture looks exactly as shown in the pictures.'},
            {'rating': 5, 'title': 'Perfect Fit', 'comment': 'Fits perfectly in my space. The quality is outstanding and the price was reasonable.'},
            {'rating': 4, 'title': 'Great Purchase', 'comment': 'I\'m very happy with this purchase. The furniture is well-made and beautiful.'},
            {'rating': 5, 'title': 'Highly Recommended', 'comment': 'Amazing quality and customer service. Will definitely buy from here again!'},
        ]
        
        for product in products[:10]:  # Add reviews to first 10 products
            for review_info in random.sample(review_data, random.randint(1, 3)):
                Review.objects.get_or_create(
                    user=test_user,
                    product=product,
                    defaults={
                        'rating': review_info['rating'],
                        'title': review_info['title'],
                        'comment': review_info['comment'],
                        'is_approved': True,
                        'is_verified_purchase': True
                    }
                )
        
        self.stdout.write(
            self.style.SUCCESS('Successfully created sample data!')
        )
        self.stdout.write('You can now visit http://127.0.0.1:8000/ to see your furniture store.')
        self.stdout.write('Admin login: http://127.0.0.1:8000/admin/')
        self.stdout.write('Username: oox, Password: (your password)') 