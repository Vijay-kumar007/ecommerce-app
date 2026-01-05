import React from 'react';
import { Order } from '../types';
import { Package, ArrowLeft } from 'lucide-react';

interface OrdersPageProps {
  orders: Order[];
  onBackToProducts: () => void;
}

export const OrdersPage: React.FC<OrdersPageProps> = ({ orders, onBackToProducts }) => {
  const sortedOrders = [...orders].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={onBackToProducts}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Shopping
      </button>

      <h1 className="text-3xl font-bold text-gray-800 mb-6">Your Orders</h1>

      {sortedOrders.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <Package size={48} className="mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 text-lg mb-6">You haven't placed any orders yet.</p>
          <button
            onClick={onBackToProducts}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {sortedOrders.map((order) => {
            const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });

            return (
              <div key={order.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="bg-gray-50 border-b border-gray-200 p-4 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Order ID</p>
                    <p className="font-bold text-gray-800">{order.id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Order Date</p>
                    <p className="font-semibold text-gray-800">{orderDate}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total</p>
                    <p className="text-2xl font-bold text-blue-600">${order.total.toFixed(2)}</p>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-3">Items</h3>
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item.id} className="flex justify-between items-center pb-3 border-b border-gray-100 last:border-b-0">
                        <div className="flex gap-3">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-12 h-12 object-cover rounded"
                          />
                          <div>
                            <p className="font-medium text-gray-800">{item.product.name}</p>
                            <p className="text-sm text-gray-600">
                              ${item.product.price.toFixed(2)} x {item.quantity}
                            </p>
                          </div>
                        </div>
                        <p className="font-semibold text-gray-800">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 border-t border-gray-200 p-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-600">Shipping to:</span>
                    <span className="font-medium text-gray-800">{order.customerName}</span>
                  </div>
                  <p className="text-sm text-gray-600">{order.customerAddress}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
