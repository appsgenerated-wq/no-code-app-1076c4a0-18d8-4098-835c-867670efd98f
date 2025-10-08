import React, { useState, useEffect } from 'react';
import config from '../constants.js';
import { UserCircleIcon, ArrowRightOnRectangleIcon, BellIcon, Cog6ToothIcon } from '@heroicons/react/24/outline';

const OrderStatusBadge = ({ status }) => {
  const statusStyles = {
    placed: 'bg-blue-800 text-blue-200',
    preparing: 'bg-yellow-800 text-yellow-200',
    out_for_delivery: 'bg-purple-800 text-purple-200',
    delivered: 'bg-green-800 text-green-200',
    cancelled: 'bg-red-800 text-red-200',
  };
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status] || 'bg-gray-700 text-gray-200'}`}>
      {status.replace('_', ' ').toUpperCase()}
    </span>
  );
};

const RestaurantCard = ({ restaurant }) => (
  <div className="bg-gray-800 rounded-lg overflow-hidden border border-gray-700 transform hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-red-500/20">
    <img src={restaurant.coverImage.thumbnail.url} alt={restaurant.name} className="w-full h-40 object-cover" />
    <div className="p-4">
      <h3 className="text-xl font-bold text-white">{restaurant.name}</h3>
      <p className="text-gray-400 text-sm mt-1">{restaurant.cuisine}</p>
      <p className="text-gray-300 mt-2 text-sm">{restaurant.description}</p>
    </div>
  </div>
);

const OrderCard = ({ order, role, onAction }) => (
  <div className="bg-gray-800 p-4 rounded-lg border border-gray-700 flex justify-between items-center">
    <div>
      <p className="text-white font-semibold">Order #{order.id.slice(0, 8)}</p>
      <p className="text-gray-400 text-sm">Restaurant: {order.restaurant?.name || 'N/A'}</p>
      {role === 'rover' && <p className="text-gray-400 text-sm">Customer: {order.customer?.name || 'N/A'}</p>}
      <p className="text-gray-300 font-bold mt-1">Total: MCR {order.totalPrice}</p>
    </div>
    <div className="text-right">
        <OrderStatusBadge status={order.status} />
        {role === 'rover' && order.status === 'preparing' && (
            <button onClick={() => onAction(order.id)} className="mt-2 text-sm bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700 transition-colors">
                Accept Delivery
            </button>
        )}
        {role === 'rover' && order.status === 'out_for_delivery' && (
            <button onClick={() => onAction(order.id, 'delivered')} className="mt-2 text-sm bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition-colors">
                Mark as Delivered
            </button>
        )}
    </div>
  </div>
);

const DashboardPage = ({ user, onLogout, manifest, backendStatus }) => {
  const [restaurants, setRestaurants] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      if (user.role === 'customer') {
        const restaurantResponse = await manifest.from('restaurant').find();
        setRestaurants(restaurantResponse.data || []);
        const orderResponse = await manifest.from('order').with(['restaurant']).find({ filter: { customerId: user.id } });
        setOrders(orderResponse.data || []);
      } else if (user.role === 'rover') {
        const orderResponse = await manifest.from('order').with(['customer', 'restaurant']).find({ 
            filter: { status: ['preparing', 'out_for_delivery'], courierId: [user.id, null] }
        });
        setOrders(orderResponse.data || []);
      }
      setLoading(false);
    };

    fetchData();
  }, [user, manifest]);

  const handleRoverAction = async (orderId, newStatus = 'out_for_delivery') => {
      const updatedData = newStatus === 'out_for_delivery' ? { courierId: user.id, status: newStatus } : { status: newStatus };
      const updatedOrder = await manifest.from('order').update(orderId, updatedData);
      setOrders(orders.map(o => o.id === orderId ? { ...o, ...updatedOrder } : o).filter(o => o.status !== 'delivered'));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <RocketLaunchIcon className="h-8 w-8 text-red-500" />
              <span className="ml-3 text-2xl font-bold">MarsDash</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-400 capitalize">{user.role}</p>
              </div>
              <UserCircleIcon className="h-8 w-8 text-gray-400" />
              <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white"><Cog6ToothIcon className="h-6 w-6"/></a>
              <button onClick={onLogout} className="text-gray-400 hover:text-white">
                <ArrowRightOnRectangleIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6">Welcome, {user.name}</h1>
        {loading ? (
            <p className="text-gray-400">Loading data from Martian Orbital Relay...</p>
        ) : (
            <div>
            {user.role === 'customer' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Restaurants</h2>
                {restaurants.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {restaurants.map(r => <RestaurantCard key={r.id} restaurant={r} />)}
                    </div>
                ) : <p>No restaurants found. The colony must be hungry.</p>}

                <h2 className="text-2xl font-semibold mt-10 mb-4">Your Orders</h2>
                 {orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.map(o => <OrderCard key={o.id} order={o} role={user.role} />)}
                    </div>
                 ) : <p>You haven't placed any orders yet.</p>}
              </div>
            )}

            {user.role === 'rover' && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Delivery Missions</h2>
                 {orders.length > 0 ? (
                    <div className="space-y-4">
                        {orders.map(o => <OrderCard key={o.id} order={o} role={user.role} onAction={handleRoverAction} />)}
                    </div>
                ) : <p>No available deliveries. All colonists are fed!</p>}
              </div>
            )}
            </div>
        )}
      </main>
        <footer className="fixed bottom-4 right-4 flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${backendStatus ? 'bg-green-500' : 'bg-red-500'}`}></div>
          <span className="text-sm text-gray-400">{backendStatus ? 'System Online' : 'System Offline'}</span>
        </footer>
    </div>
  );
};

export default DashboardPage;
