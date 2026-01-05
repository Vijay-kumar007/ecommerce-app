# ShopHub E-Commerce Application

A full-stack e-commerce application built with React (frontend) and Spring Boot (backend).

## Features

- Product catalog with filtering and search
- Shopping cart with localStorage persistence
- Checkout process with order confirmation
- Order history tracking
- Responsive design for all devices
- Professional UI with Tailwind CSS

## Project Structure

```
project/
├── src/                    # React frontend source
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components
│   ├── context/          # React context for state management
│   ├── types/            # TypeScript type definitions
│   ├── data/             # Product data
│   └── App.tsx           # Main app component
├── backend/              # Spring Boot backend
│   └── src/main/java/com/shophub/
│       ├── model/        # Data models (Product, Order)
│       ├── controller/   # REST API controllers
│       ├── service/      # Business logic
│       ├── repository/   # Database access layer
│       └── config/       # Configuration and initialization
└── package.json          # Frontend dependencies
```

## Frontend Setup

### Prerequisites
- Node.js 16+ and npm

### Installation & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The frontend will be available at `http://localhost:5173`

### Frontend Technologies
- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React (icons)

## Backend Setup

### Prerequisites
- Java 17+
- Maven 3.6+

### Installation & Running

```bash
cd backend

# Build the project
mvn clean install

# Run the application
mvn spring-boot:run
```

The backend API will be available at `http://localhost:8080`

### Backend Technologies
- Spring Boot 3.1.5
- Spring Data JPA
- H2 Database (in-memory)
- Maven

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `GET /api/products/category/{category}` - Get products by category
- `GET /api/products/search?keyword=keyword` - Search products
- `POST /api/products` - Create new product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/{id}` - Get order by ID
- `GET /api/orders/customer/{email}` - Get orders by customer email
- `POST /api/orders` - Create new order
- `DELETE /api/orders/{id}` - Delete order

## Frontend Features

### Pages
1. **Product Listing** - Browse all products with filtering options
2. **Product Details** - View full product information and add to cart
3. **Shopping Cart** - View and manage cart items
4. **Checkout** - Enter shipping information and place order
5. **Order Confirmation** - View order details after successful purchase
6. **Orders History** - View all past orders

### Filters & Search
- Search by product name or description
- Filter by category
- Filter by price range
- Filter by minimum rating

## Data Storage

### Frontend
- Cart data persists in localStorage
- Orders are stored in localStorage
- Data persists across page refreshes

### Backend
- Uses H2 in-memory database
- Automatically initializes with 8 sample products on startup
- Data resets when application restarts

## CORS Configuration

The backend is configured to accept requests from:
- `http://localhost:5173` (Vite dev server)
- `http://localhost:3000` (Alternative dev port)

## Development Workflow

1. Start the backend server first
2. Start the frontend development server
3. The frontend will automatically connect to the backend API
4. Make changes to either frontend or backend and they will hot-reload

## Building for Production

### Frontend
```bash
npm run build
# Generates optimized build in dist/ folder
```

### Backend
```bash
cd backend
mvn clean package
# Creates executable JAR file
java -jar target/ecommerce-backend-1.0.0.jar
```

## Sample Products

The application comes preloaded with 8 sample products:
- Wireless Headphones ($199.99)
- Smartwatch ($299.99)
- Portable Speaker ($79.99)
- USB-C Cable ($14.99)
- Phone Case ($29.99)
- 4K Webcam ($149.99)
- Mechanical Keyboard ($129.99)
- Wireless Mouse ($49.99)

## Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)

## License

This project is open source and available for educational purposes.
