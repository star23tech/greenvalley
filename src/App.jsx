import { Routes, Route } from 'react-router-dom';
import PageLayout from './components/layout/PageLayout';
import ScrollToTop from './components/ui/ScrollToTop';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import AboutPage from './pages/AboutPage';
import ServiceAreaPage from './pages/ServiceAreaPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';
export default function App(){return <><ScrollToTop/><Routes><Route element={<PageLayout/>}><Route path="/" element={<HomePage/>}/><Route path="/services" element={<ServicesPage/>}/><Route path="/services/:slug" element={<ServiceDetailPage/>}/><Route path="/about" element={<AboutPage/>}/><Route path="/service-area" element={<ServiceAreaPage/>}/><Route path="/contact" element={<ContactPage/>}/><Route path="/privacy-policy" element={<PrivacyPage/>}/><Route path="*" element={<NotFoundPage/>}/></Route></Routes></>}
