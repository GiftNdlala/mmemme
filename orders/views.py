from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.db.models import Q
from django.core.paginator import Paginator
from django.http import JsonResponse
from .models import Category, Product, Order, OrderItem, Review


def home(request):
    """Homepage view with featured products and categories."""
    featured_products = Product.objects.filter(is_featured=True, is_active=True)[:8]
    categories = Category.objects.filter(is_active=True)[:6]
    latest_products = Product.objects.filter(is_active=True).order_by('-created_at')[:6]
    sale_products = Product.objects.filter(
        is_active=True, 
        sale_price__isnull=False
    ).exclude(sale_price=0)[:6]
    
    context = {
        'featured_products': featured_products,
        'categories': categories,
        'latest_products': latest_products,
        'sale_products': sale_products,
    }
    return render(request, 'orders/home.html', context)


def product_list(request):
    """Product listing page with filtering and pagination."""
    products = Product.objects.filter(is_active=True)
    
    # Category filter
    category_slug = request.GET.get('category')
    if category_slug:
        category = get_object_or_404(Category, slug=category_slug, is_active=True)
        products = products.filter(category=category)
    
    # Search filter
    search_query = request.GET.get('search')
    if search_query:
        products = products.filter(
            Q(name__icontains=search_query) |
            Q(description__icontains=search_query) |
            Q(category__name__icontains=search_query) |
            Q(brand__icontains=search_query)
        )
    
    # Price filter
    min_price = request.GET.get('min_price')
    max_price = request.GET.get('max_price')
    if min_price:
        products = products.filter(price__gte=min_price)
    if max_price:
        products = products.filter(price__lte=max_price)
    
    # Material filter
    material = request.GET.get('material')
    if material:
        products = products.filter(material=material)
    
    # Condition filter
    condition = request.GET.get('condition')
    if condition:
        products = products.filter(condition=condition)
    
    # Sort options
    sort_by = request.GET.get('sort', 'newest')
    if sort_by == 'price_low':
        products = products.order_by('price')
    elif sort_by == 'price_high':
        products = products.order_by('-price')
    elif sort_by == 'name':
        products = products.order_by('name')
    elif sort_by == 'oldest':
        products = products.order_by('created_at')
    else:  # newest
        products = products.order_by('-created_at')
    
    # Pagination
    paginator = Paginator(products, 12)  # 12 products per page
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    # Get all categories for filter sidebar
    categories = Category.objects.filter(is_active=True)
    
    context = {
        'page_obj': page_obj,
        'categories': categories,
        'current_category': category_slug,
        'search_query': search_query,
        'min_price': min_price,
        'max_price': max_price,
        'material': material,
        'condition': condition,
        'sort_by': sort_by,
        'material_choices': Product.MATERIAL_CHOICES,
        'condition_choices': Product.CONDITION_CHOICES,
    }
    return render(request, 'orders/product_list.html', context)


def product_detail(request, slug):
    """Product detail page with reviews and related products."""
    product = get_object_or_404(Product, slug=slug, is_active=True)
    reviews = product.reviews.filter(is_approved=True).order_by('-created_at')
    
    # Related products (same category, excluding current product)
    related_products = Product.objects.filter(
        category=product.category,
        is_active=True
    ).exclude(id=product.id)[:4]
    
    # Calculate average rating
    if reviews:
        avg_rating = sum(review.rating for review in reviews) / len(reviews)
    else:
        avg_rating = 0
    
    context = {
        'product': product,
        'reviews': reviews,
        'related_products': related_products,
        'avg_rating': avg_rating,
    }
    return render(request, 'orders/product_detail.html', context)


def category_detail(request, slug):
    """Category detail page showing all products in a category."""
    category = get_object_or_404(Category, slug=slug, is_active=True)
    products = Product.objects.filter(category=category, is_active=True)
    
    # Pagination
    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context = {
        'category': category,
        'page_obj': page_obj,
    }
    return render(request, 'orders/category_detail.html', context)


@login_required
def add_review(request, product_id):
    """Add a review for a product."""
    if request.method == 'POST':
        product = get_object_or_404(Product, id=product_id)
        rating = request.POST.get('rating')
        title = request.POST.get('title')
        comment = request.POST.get('comment')
        
        if rating and title and comment:
            # Check if user already reviewed this product
            existing_review = Review.objects.filter(user=request.user, product=product).first()
            if existing_review:
                messages.error(request, 'You have already reviewed this product.')
            else:
                Review.objects.create(
                    user=request.user,
                    product=product,
                    rating=rating,
                    title=title,
                    comment=comment
                )
                messages.success(request, 'Your review has been submitted successfully!')
        else:
            messages.error(request, 'Please fill in all fields.')
    
    return redirect('product_detail', slug=product.slug)


def search_results(request):
    """Search results page."""
    query = request.GET.get('q', '')
    if query:
        products = Product.objects.filter(
            Q(name__icontains=query) |
            Q(description__icontains=query) |
            Q(category__name__icontains=query) |
            Q(brand__icontains=query),
            is_active=True
        )
    else:
        products = Product.objects.none()
    
    # Pagination
    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)
    
    context = {
        'query': query,
        'page_obj': page_obj,
        'results_count': products.count(),
    }
    return render(request, 'orders/search_results.html', context)


def about(request):
    """About page."""
    return render(request, 'orders/about.html')


def contact(request):
    """Contact page."""
    return render(request, 'orders/contact.html')


def privacy_policy(request):
    """Privacy policy page."""
    return render(request, 'orders/privacy_policy.html')


def terms_of_service(request):
    """Terms of service page."""
    return render(request, 'orders/terms_of_service.html')
