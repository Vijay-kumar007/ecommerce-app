import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { ProductList } from './components/ProductList';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { OrdersPage } from './pages/OrdersPage';
import { PRODUCTS } from './data/products';
import { Product, Order } from './types';

const AppContent = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const { cart, orders } = useApp();

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setSearchQuery('');
    window.scrollTo(0, 0);
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  const handleCheckout = () => {
    setCurrentPage('checkout');
  };

  const handleOrderComplete = (order: Order) => {
    setLastOrder(order);
    setCurrentPage('confirmation');
  };

  const handleBackToProducts = () => {
    setCurrentPage('home');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNavigate={handleNavigate} currentPage={currentPage} onSearch={setSearchQuery} />

      <main>
        {currentPage === 'home' && (
          <ProductList products={PRODUCTS} onViewDetails={handleViewDetails} searchQuery={searchQuery} />
        )}

        {currentPage === 'detail' && selectedProduct && (
          <ProductDetailPage product={selectedProduct} onBack={handleBackToProducts} />
        )}

        {currentPage === 'cart' && (
          <CartPage
            cart={cart}
            onCheckout={handleCheckout}
            onBackToProducts={handleBackToProducts}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onOrderComplete={handleOrderComplete}
            onBackToCart={() => setCurrentPage('cart')}
          />
        )}

        {currentPage === 'confirmation' && lastOrder && (
          <OrderConfirmationPage order={lastOrder} onBackToProducts={handleBackToProducts} />
        )}

        {currentPage === 'orders' && (
          <OrdersPage orders={orders} onBackToProducts={handleBackToProducts} />
        )}
      </main>
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
