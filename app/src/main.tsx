import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './index.css'
import { AuthProvider } from './context/AuthContext'
import AppLayout from './pages/AppLayout'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import Clients from './pages/Clients'
import ClientDetail from './pages/ClientDetail'
import Bookings from './pages/Bookings'
import Invoices from './pages/Invoices'
import InvoiceDetail from './pages/InvoiceDetail'
import PageStub from './pages/PageStub'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<Navigate to="/app" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/app" element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="agents" element={<Agents />} />
            <Route path="clients" element={<Clients />} />
            <Route path="clients/:clientId" element={<ClientDetail />} />
            <Route path="bookings" element={<Bookings />} />
            <Route path="invoices" element={<Invoices />} />
            <Route path="invoices/:invoiceId" element={<InvoiceDetail />} />
            <Route
              path="estimates"
              element={
                <PageStub
                  title="Estimates"
                  description="Send quotes to prospective clients and convert accepted ones straight into an invoice."
                />
              }
            />
            <Route
              path="expenses"
              element={
                <PageStub
                  title="Expenses"
                  description="Track business costs against jobs and clients for a real profit picture."
                />
              }
            />
            <Route
              path="documents"
              element={
                <PageStub
                  title="Documents"
                  description="Store contracts, e-sign paperwork, and per-client files."
                />
              }
            />
            <Route
              path="messages"
              element={
                <PageStub
                  title="Messages"
                  description="Automated SMS/email reminders and two-way client communication."
                />
              }
            />
            <Route
              path="reports"
              element={
                <PageStub
                  title="Reports"
                  description="Revenue, booking volume, and client retention at a glance."
                />
              }
            />
            <Route
              path="team"
              element={
                <PageStub
                  title="Team"
                  description="Invite staff, assign roles, and manage permissions."
                />
              }
            />
            <Route
              path="settings"
              element={
                <PageStub
                  title="Settings"
                  description="Business profile, booking page, and billing."
                />
              }
            />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
