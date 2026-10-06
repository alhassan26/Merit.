# API Documentation

## Base URL
`http://localhost:3000/api` (development)

## Available Endpoints

### 1. Users API (`/api/users`)

#### GET /api/users
Get all users with their stores, addresses, and order counts.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "user-123",
      "name": "John Doe",
      "email": "john@example.com",
      "image": "https://...",
      "cart": {},
      "store": { ... },
      "Address": [ ... ],
      "_count": {
        "buyerOrders": 5,
        "ratings": 3
      }
    }
  ],
  "count": 1
}
```

#### POST /api/users
Create a new user.

**Request Body:**
```json
{
  "id": "user-unique-id",
  "name": "John Doe",
  "email": "john@example.com",
  "image": "https://...",
  "cart": {}
}
```

**Required Fields:** `id`, `name`, `email`

**Response (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": { ... }
}
```

---

### 2. Stores API (`/api/stores`)

#### GET /api/stores
Get all stores with user info and product/order counts.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "store-123",
      "userId": "user-123",
      "name": "John's Store",
      "username": "johns-store",
      "email": "store@example.com",
      "contact": "+1234567890",
      "logo": "https://...",
      "description": "Best store",
      "address": "123 Main St",
      "status": "pending",
      "isActive": false,
      "user": { ... },
      "_count": {
        "Product": 10,
        "Order": 25
      }
    }
  ],
  "count": 1
}
```

#### POST /api/stores
Create a new store (seller account).

**Request Body:**
```json
{
  "userId": "user-123",
  "name": "John's Store",
  "username": "johns-store",
  "email": "store@example.com",
  "contact": "+1234567890",
  "logo": "https://...",
  "description": "Best store in town",
  "address": "123 Main St, City, State"
}
```

**Required Fields:** All fields above

**Validation:**
- User must exist
- User can only have one store
- Username must be unique

**Response (201):**
```json
{
  "success": true,
  "message": "Store created successfully",
  "data": { ... }
}
```

---

### 3. Products API (`/api/products`)

#### GET /api/products
Get all products with optional filters.

**Query Parameters:**
- `storeId` - Filter by store ID
- `category` - Filter by category
- `inStock` - Filter by stock status (true/false)

**Example:** `/api/products?storeId=store-123&inStock=true`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "product-123",
      "name": "Wireless Mouse",
      "description": "Ergonomic mouse",
      "mrp": 29.99,
      "price": 24.99,
      "images": ["https://..."],
      "category": "Electronics",
      "inStock": true,
      "storeId": "store-123",
      "store": { ... },
      "_count": {
        "orderItems": 15,
        "rating": 8
      }
    }
  ],
  "count": 1
}
```

#### POST /api/products
Create a new product.

**Request Body:**
```json
{
  "name": "Wireless Mouse",
  "description": "Ergonomic wireless mouse",
  "mrp": 29.99,
  "price": 24.99,
  "images": ["https://image1.jpg", "https://image2.jpg"],
  "category": "Electronics",
  "storeId": "store-123",
  "inStock": true
}
```

**Required Fields:** `name`, `description`, `mrp`, `price`, `images`, `category`, `storeId`

**Validation:**
- Store must exist
- Price must be positive
- MRP must be positive
- Price cannot exceed MRP
- Images must be a non-empty array

**Response (201):**
```json
{
  "success": true,
  "message": "Product created successfully",
  "data": { ... }
}
```

---

### 4. Orders API (`/api/orders`)

#### GET /api/orders
Get all orders with optional filters.

**Query Parameters:**
- `userId` - Filter by user ID
- `storeId` - Filter by store ID
- `status` - Filter by order status (ORDER_PLACED, PROCESSING, SHIPPED, DELIVERED)

**Example:** `/api/orders?userId=user-123&status=PROCESSING`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "order-123",
      "total": 49.99,
      "status": "ORDER_PLACED",
      "userId": "user-123",
      "storeId": "store-123",
      "addressId": "address-123",
      "isPaid": false,
      "paymentMethod": "COD",
      "isCouponUsed": false,
      "coupon": {},
      "user": { ... },
      "store": { ... },
      "address": { ... },
      "orderItems": [
        {
          "productId": "product-123",
          "quantity": 2,
          "price": 24.99,
          "product": { ... }
        }
      ]
    }
  ],
  "count": 1
}
```

#### POST /api/orders
Create a new order.

**Request Body:**
```json
{
  "total": 49.99,
  "userId": "user-123",
  "storeId": "store-123",
  "addressId": "address-123",
  "isPaid": false,
  "paymentMethod": "COD",
  "isCouponUsed": false,
  "coupon": {},
  "orderItems": [
    {
      "productId": "product-123",
      "quantity": 2,
      "price": 24.99
    }
  ]
}
```

**Required Fields:** `total`, `userId`, `storeId`, `addressId`, `paymentMethod`, `orderItems`

**Validation:**
- User must exist
- Store must exist
- Address must exist
- Total must be positive
- Order items must be a non-empty array
- Each order item must have productId, quantity, and price

**Response (201):**
```json
{
  "success": true,
  "message": "Order created successfully",
  "data": { ... }
}
```

---

### 5. Test API (`/api/test`)

#### GET /api/test
Test database connection and get basic stats.

**Response:**
```json
{
  "success": true,
  "message": "Database connected successfully",
  "connectionTest": [{ "connected": 1 }],
  "stats": {
    "users": 10,
    "products": 50
  }
}
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message",
  "details": "Detailed error information"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `409` - Conflict (duplicate entry)
- `500` - Internal Server Error

---

## Usage Examples

### Using fetch API

```javascript
// Create a new user
const response = await fetch('http://localhost:3000/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    id: 'user-' + Date.now(),
    name: 'John Doe',
    email: 'john@example.com',
    image: 'https://via.placeholder.com/150',
    cart: {}
  })
})

const data = await response.json()
console.log(data)

// Get all products
const products = await fetch('http://localhost:3000/api/products')
const productsData = await products.json()
console.log(productsData)

// Get products by store
const storeProducts = await fetch('http://localhost:3000/api/products?storeId=store-123')
const storeProductsData = await storeProducts.json()
console.log(storeProductsData)
```

---

## Database Schema

For reference, here are the main models:

- **User**: id, name, email, image, cart
- **Store**: userId, name, username, email, contact, logo, description, address, status, isActive
- **Product**: name, description, mrp, price, images, category, storeId, inStock
- **Order**: total, status, userId, storeId, addressId, isPaid, paymentMethod, isCouponUsed, coupon
- **OrderItem**: orderId, productId, quantity, price
- **Address**: userId, name, email, street, city, state, zip, country, phone

See `prisma/schema.prisma` for the complete schema definition.