import React, { createContext, useContext, useState, ReactNode } from 'react';

export type OrderStatus = 'In Transit' | 'Delivered' | 'Pending' | 'Delayed' | 'Cancelled';

export interface Order {
  id: string;
  customer: string;
  avatar: string;
  destination: string;
  status: OrderStatus;
  value: string;
  date: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  type: 'alert' | 'info' | 'success';
  read: boolean;
}

interface AppContextType {
  orders: Order[];
  addOrder: (order: Omit<Order, 'id'>) => void;
  updateOrderStatus: (id: string, status: OrderStatus) => void;
  deleteOrders: (ids: string[]) => void;
  
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'time'>) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  
  settings: any;
  updateSettings: (newSettings: any) => void;
}

const initialOrders: Order[] = [
  { id: 'ORD-8921', customer: 'Sarah Jenkins', avatar: '1', destination: 'New York, USA', status: 'In Transit', value: '$1,240.00', date: 'Oct 12, 2023' },
  { id: 'ORD-8922', customer: 'Michael Chen', avatar: '2', destination: 'San Francisco, USA', status: 'Delivered', value: '$850.50', date: 'Oct 08, 2023' },
  { id: 'ORD-8923', customer: 'Alena Volkov', avatar: '3', destination: 'Berlin, Germany', status: 'Pending', value: '$2,100.00', date: 'Sep 28, 2023' },
  { id: 'ORD-8924', customer: 'David Miller', avatar: '4', destination: 'London, UK', status: 'Delayed', value: '$430.20', date: 'Sep 15, 2023' },
  { id: 'ORD-8925', customer: 'Emma Wilson', avatar: '5', destination: 'Toronto, Canada', status: 'In Transit', value: '$3,400.00', date: 'Aug 22, 2023' },
  { id: 'ORD-8926', customer: 'James Bond', avatar: '6', destination: 'Paris, France', status: 'Cancelled', value: '$120.00', date: 'Aug 20, 2023' },
];

const initialNotifications: Notification[] = [
  { id: '1', title: 'Shipment Delayed', message: 'Order #LT-88421 is delayed due to weather conditions.', time: '10 mins ago', type: 'alert', read: false },
  { id: '2', title: 'New Order Received', message: 'Order #LT-88422 has been placed by Sarah Jenkins.', time: '1 hour ago', type: 'info', read: false },
  { id: '3', title: 'Delivery Successful', message: 'Order #LT-88420 has been delivered to Michael Chen.', time: '2 hours ago', type: 'success', read: true },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    smsAlerts: false,
    marketingEmails: true,
    darkMode: false,
  });

  const addOrder = (orderData: Omit<Order, 'id'>) => {
    const newId = `ORD-${Math.floor(Math.random() * 10000) + 9000}`;
    setOrders(prev => [{ ...orderData, id: newId }, ...prev]);
    addNotification({
      title: 'New Order Created',
      message: `Order ${newId} has been manually created.`,
      type: 'success'
    });
  };

  const updateOrderStatus = (id: string, status: OrderStatus) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    addNotification({
      title: 'Order Status Updated',
      message: `Order ${id} status changed to ${status}.`,
      type: 'info'
    });
  };

  const deleteOrders = (ids: string[]) => {
    setOrders(prev => prev.filter(o => !ids.includes(o.id)));
    addNotification({
      title: 'Orders Deleted',
      message: `${ids.length} order(s) have been deleted.`,
      type: 'alert'
    });
  };

  const addNotification = (notif: Omit<Notification, 'id' | 'read' | 'time'>) => {
    const newNotif: Notification = {
      ...notif,
      id: Date.now().toString(),
      read: false,
      time: 'Just now'
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const updateSettings = (newSettings: any) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
    addNotification({
      title: 'Settings Updated',
      message: 'Your preferences have been saved successfully.',
      type: 'success'
    });
  };

  return (
    <AppContext.Provider value={{
      orders, addOrder, updateOrderStatus, deleteOrders,
      notifications, addNotification, markNotificationAsRead, markAllNotificationsAsRead,
      settings, updateSettings
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
