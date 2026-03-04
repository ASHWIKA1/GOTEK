/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Orders from "./pages/Orders";
import ShipmentDetails from "./pages/ShipmentDetails";
import CustomerProfile from "./pages/CustomerProfile";
import Notifications from "./pages/Notifications";
import Reports from "./pages/Reports";
import PublicTracking from "./pages/PublicTracking";
import Settings from "./pages/Settings";
import Support from "./pages/Support";
import { AppProvider } from "./context/AppContext";

export default function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/track" element={<PublicTracking />} />
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/:id" element={<ShipmentDetails />} />
            <Route path="customers" element={<CustomerProfile />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
            <Route path="support" element={<Support />} />
          </Route>
        </Routes>
      </Router>
    </AppProvider>
  );
}
