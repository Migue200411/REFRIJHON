import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { Layout } from './components/Layout';
import { RefrijhonProvider } from './context/RefrijhonContext';
import { AboutPage } from './pages/AboutPage';
import { AssistantPage } from './pages/AssistantPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { RequestServicePage } from './pages/RequestServicePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RefrijhonProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/servicios" element={<ServicesPage />} />
              <Route path="/servicios/:slug" element={<ServiceDetailPage />} />
              <Route path="/asistente" element={<AssistantPage />} />
              <Route path="/calculadora" element={<CalculatorPage />} />
              <Route path="/solicitar-servicio" element={<RequestServicePage />} />
              <Route path="/nosotros" element={<AboutPage />} />
              <Route path="/contacto" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </RefrijhonProvider>
    </MotionConfig>
  );
}
