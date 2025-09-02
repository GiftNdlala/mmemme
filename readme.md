A **technical README-style description** that outlines how **@MMEMME** (Fashion Boutique / Apparel / Threads) e-commerce platform is supposed to function, using **React (frontend)**, **Django REST Framework (backend)**, and **Yoco (payment gateway)**. This will serve as a reference document for both devs and stakeholders.

---

# 🛍️ @MMEMME E-Commerce Platform

**Tech Stack:** React (Frontend), Django REST Framework (Backend), PostgreSQL (Database), Yoco Payments

---

## 📌 Overview

@MMEMME is a fashion e-commerce platform where customers can **browse handmade clothing**, **shop by category**, add items to their cart, and securely **checkout using Yoco**. The admin has full control of the platform through a back-office dashboard to **manage products, categories, orders, and payments**.

The platform is designed to be **mobile-first, scalable, and easy to manage**.

---

## 👗 Customer Side (Frontend – React)

### **Features**

* **Landing Page**: Highlights featured products, categories, and promotions.
* **Shop by Category**: Customers can filter products (e.g., Dresses, Tops, Custom Orders).
* **Product Catalogue**:

  * Product images, description, sizes, and price
  * Add to Cart functionality
* **Cart & Checkout**:

  * Customers can review items in cart
  * Update quantity / remove items
  * Checkout form: shipping details, contact info
  * Payment via **Yoco (card, online payment)**
* **Order Confirmation**:

  * Email confirmation (via backend mailer)
  * Order summary page after checkout

---

## 🛠️ Admin Side (Backend – Django + React Admin Panel)

### **Features**

* **Authentication**: Secure login for admin staff
* **Dashboard Overview**:

  * Total products listed
  * Total orders
  * Total transactions (with payment status)
* **Product Management**:

  * Add new product (title, description, images, sizes, price, category)
  * Edit/Delete products
  * Assign product to category (shop by category)
* **Order Management**:

  * View all incoming orders
  * Update order status: `Pending → Processing → Shipped → Delivered`
  * Export order data if needed
* **Transaction Management**:

  * View all completed / pending payments from Yoco
  * Transaction box with amount of payments received
  * Reconcile orders with payments
* **Email Notifications**:

  * Admin gets notified when a new order comes in
  * Customer gets notified about order confirmation & status updates

---

## 💳 Payments (Yoco Integration)

* **Yoco API** used for secure online card payments
* Payment flow:

  1. Customer enters card details in checkout
  2. Yoco API securely processes payment
  3. Payment success/failure callback sent to backend
  4. On success → order marked as *Paid*, transaction saved to DB
* Admin can view:

  * Total successful payments
  * Pending/failed transactions

---

## 🗂️ Database Design (Simplified)

### **Entities**

* **User**: Customer & Admin accounts
* **Product**: name, description, price, size, images, category
* **Category**: Dresses, Tops, Skirts, etc.
* **Order**: customer, items, status, total, payment\_ref
* **Transaction**: order\_id, payment\_status, amount, gateway\_ref

---

## 🔄 Workflow

### **Customer Flow**

1. Browse catalogue → Add to cart
2. Checkout → Enter shipping details + payment
3. Pay via Yoco → Confirmation email + order tracking

### **Admin Flow**

1. Login to admin panel
2. Add/Edit products + assign to categories
3. Monitor incoming orders → Update statuses
4. Track payments in transaction box (linked to Yoco API)
5. Receive order/payment notifications via email

---

## 🚀 Possible Future Extensions

* Customer accounts (login/register, order history, wishlists)
* Discount codes & promotions
* Inventory stock management
* Delivery tracking integration
* Analytics dashboard (sales trends, customer activity)

---

✅ This README sets out the **functional + technical blueprint** for the project. From here, we can create:

* A **wireframe/mockup** of both customer and admin views
* API endpoints for backend
* React component breakdown

--------------------------------------------------------------------------------

What we have is an **OOX Furniture Django-only project** (server-side rendered with templates, no React frontend, SQLite DB, `orders` + `users` apps).

What we want for **@MMEMME** (Fashion Boutique / Threads / Apparel) is to **evolve this base project** into a proper **e-commerce store with categories, cart/checkout, admin dashboard, and Yoco payments**.

Here’s a README-style **migration + adaptation guide** that explains how to take my current OOX project and refactor/extend it into what we scoped for MMEMME.

---

# 🛍️ MMEMME Fashion E-Commerce (from OOX Furniture base)

## 📌 Overview

This project is forked from **OOX Furniture** (Django-based orders/users app). It is adapted into **@MMEMME Fashion Boutique**, a full-featured e-commerce platform.

The goal is to allow **customers to browse products, add them to a cart, checkout, and pay via Yoco**, while **admins can manage products, categories, orders, and view transactions** from a central dashboard.

---

## 🔄 Migration Path (From OOX → MMEMME)

### 1. Rename / Rebrand

* Update Django project naming from `oox_furniture` to `mmemme_store` (or keep original for simplicity, but update templates/branding).
* Replace `orders/home.html` branding + logo with MMEMME logo and styles.

---

### 2. Data Models

#### Current

* `orders.models` likely only handles raw order details.
* `users.models` manages users.

#### Required Additions

* **Product model**

  ```python
  class Product(models.Model):
      name = models.CharField(max_length=255)
      description = models.TextField()
      price = models.DecimalField(max_digits=10, decimal_places=2)
      category = models.ForeignKey("Category", on_delete=models.CASCADE)
      image = models.ImageField(upload_to="products/")
      stock = models.IntegerField(default=0)
      created_at = models.DateTimeField(auto_now_add=True)
  ```

* **Category model**

  ```python
  class Category(models.Model):
      name = models.CharField(max_length=100)
      slug = models.SlugField(unique=True)
  ```

* **Order model (extend existing)**
  Add link to `Product`, `User`, `status`, `payment_status`.

* **Transaction model**
  Save Yoco transaction ref, amount, status.

---

### 3. Customer Features

* **Shop by Category**: `/shop/<category>/` page showing products.
* **Product Page**: Shows details, image, price, sizes.
* **Cart**: Add/update/remove items (session-based or DB for logged-in users).
* **Checkout**: Collect shipping + payment info.
* **Payment via Yoco**:

  * Integrate **Yoco Inline Checkout** or **API SDK**.
  * On success → save transaction + update order as *Paid*.

---

### 4. Admin Features

* Extend Django Admin **and/or** build a React admin panel.
* **Manage Products**: add/edit/delete, assign to categories.
* **View Orders**: filter by status, update (Pending → Shipped → Delivered).
* **View Transactions**: list all Yoco payments, status, and order links.
* **Dashboard Stats**: total products, orders, revenue.

---

### 5. Notifications

* **Email to customer** when order is placed.
* **Email to admin** when new order/payment is received.
* Both via Django’s `send_mail()` or external provider (SendGrid, AWS SES).

---

### 6. Templates / Frontend

* Replace `orders/home.html` with **Home + Shop layout**.
* Add `templates/shop/product_list.html`, `templates/shop/product_detail.html`, `templates/shop/cart.html`, `templates/shop/checkout.html`.
* Use Bootstrap/Tailwind for styling.

---

## ⚙️ Tech Stack

* **Backend**: Django + Django REST Framework (for future API/React separation).
* **Frontend**: Django Templates (initial) → React (future migration).
* **Database**: SQLite (dev), PostgreSQL (production).
* **Payments**: Yoco API integration.

---

## 🔄 Workflow

### Customer

1. Browse → Shop by Category.
2. Add products to cart.
3. Checkout → Pay via Yoco.
4. Receive email confirmation.

### Admin

1. Login to admin panel.
2. Add/Edit products & categories.
3. Monitor orders & transactions.
4. Update order statuses.

---

## 🚀 Next Steps

1. Extend `orders.models` with **Product, Category, Transaction**.
2. Add new templates for catalogue, cart, checkout.
3. Integrate Yoco API into checkout view.
4. Expand admin panel for order/transaction management.
5. Add email notifications.

---

✅ This README provides the **bridge between your current OOX project** and the **planned MMEMME Fashion E-commerce** system.

---
