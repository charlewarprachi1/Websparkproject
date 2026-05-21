import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './routes/ProtectedRoute';

// Pages
import Dashboard from './pages/Dashboard';
import Invoices from './pages/Invoices';
import Clients from './pages/Clients';
import Payments from './pages/Payments';
import Recurring from './pages/Recurring';
import Estimates from './pages/Estimates';
import Expenses from './pages/Expenses';
import Reports from './pages/Reports';
import Taxes from './pages/Taxes';
import Settings from './pages/Settings';
import UpgradePlan from './pages/UpgradePlan';
import CreateInvoice from './pages/CreateInvoice';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Dashboard Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<DashboardLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/invoices" element={<Invoices />} />
              <Route path="/clients" element={<Clients />} />
              <Route path="/payments" element={<Payments />} />
              <Route path="/recurring" element={<Recurring />} />
              <Route path="/estimates" element={<Estimates />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/taxes" element={<Taxes />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/upgrade" element={<UpgradePlan />} />
              <Route path="/invoices/new" element={<CreateInvoice />} />
            </Route>
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
