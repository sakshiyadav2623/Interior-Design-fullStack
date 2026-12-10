/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '@/src/contexts/AuthContext';
import {
  AdminRoute,
  ProtectedRoute,
  PublicOnlyRoute,
} from '@/src/components/RouteGuards';
import { Layout } from '@/src/components/Layout';
import { LoginPage } from '@/src/pages/auth/LoginPage';
import { RegisterPage } from '@/src/pages/auth/RegisterPage';
import { ForgotPasswordPage } from '@/src/pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from '@/src/pages/auth/ResetPasswordPage';
import { AuthCallbackPage } from '@/src/pages/auth/AuthCallbackPage';
import { HomePage } from '@/src/pages/HomePage';
import { ServicesPage } from '@/src/pages/ServicesPage';
import { GalleryPage } from '@/src/pages/GalleryPage';
import { ProjectDetailPage } from '@/src/pages/ProjectDetailPage';
import { PricingCalculatorPage } from '@/src/pages/PricingCalculatorPage';
import { ProductPricingPage } from '@/src/pages/ProductPricingPage';
import { AboutPage } from '@/src/pages/AboutPage';
import { CommunityPage } from '@/src/pages/CommunityPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { InstallPage } from '@/src/pages/InstallPage';
import { LegalPolicyPage } from '@/src/pages/LegalPolicyPage';
import { CustomerDashboard } from '@/src/pages/CustomerDashboard';
import { AdminDashboard } from '@/src/pages/AdminDashboard';

const ProtectedPage: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <ProtectedRoute>
    <Layout>{children}</Layout>
  </ProtectedRoute>
);

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public Authentication Routes Only */}
          <Route
            path="/login"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/auth"
            element={
              <PublicOnlyRoute>
                <LoginPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicOnlyRoute>
                <RegisterPage />
              </PublicOnlyRoute>
            }
          />
          <Route
            path="/forgot-password"
            element={
              <PublicOnlyRoute>
                <ForgotPasswordPage />
              </PublicOnlyRoute>
            }
          />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />

          {/* Strictly Protected Internal Pages */}
          <Route
            path="/"
            element={
              <ProtectedPage>
                <HomePage />
              </ProtectedPage>
            }
          />
          <Route
            path="/services"
            element={
              <ProtectedPage>
                <ServicesPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/gallery"
            element={
              <ProtectedPage>
                <GalleryPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/gallery/:projectId"
            element={
              <ProtectedPage>
                <ProjectDetailPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/pricing"
            element={
              <ProtectedPage>
                <PricingCalculatorPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/product-pricing"
            element={
              <ProtectedPage>
                <ProductPricingPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedPage>
                <AboutPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/community"
            element={
              <ProtectedPage>
                <CommunityPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedPage>
                <ContactPage />
              </ProtectedPage>
            }
          />
          <Route
            path="/install"
            element={
              <ProtectedPage>
                <InstallPage />
              </ProtectedPage>
            }
          />

          {/* Legal & Policy Pages (Protected) */}
          <Route
            path="/terms-and-conditions"
            element={
              <ProtectedPage>
                <LegalPolicyPage policy="terms" />
              </ProtectedPage>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <ProtectedPage>
                <LegalPolicyPage policy="privacy" />
              </ProtectedPage>
            }
          />
          <Route
            path="/refund-policy"
            element={
              <ProtectedPage>
                <LegalPolicyPage policy="refund" />
              </ProtectedPage>
            }
          />
          <Route
            path="/cancellation-policy"
            element={
              <ProtectedPage>
                <LegalPolicyPage policy="cancellation" />
              </ProtectedPage>
            }
          />
          <Route
            path="/shipping-and-delivery"
            element={
              <ProtectedPage>
                <LegalPolicyPage policy="shipping" />
              </ProtectedPage>
            }
          />

          {/* Customer Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedPage>
                <CustomerDashboard />
              </ProtectedPage>
            }
          />

          {/* Admin Dashboard (Protected + Server-Verified Role Check) */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <Layout>
                  <AdminDashboard />
                </Layout>
              </AdminRoute>
            }
          />

          {/* Catch-all redirects to Home (which enforces Login if unauthenticated) */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
