import { lazy, Suspense, useCallback, useEffect, useState } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cursor, Loader, ScrollProgress, SectionIndex } from "./components/common/fx";
import BackToTop from "./components/common/BackToTop";
import SmoothScroll from "./components/layout/SmoothScroll";
import Footer from "./components/layout/Footer";
import PageTransition from "./components/common/PageTransition";
import BookingDialog from "./components/svc/BookingDialog";

// Every page is its own download. The rest follow quietly once the first page is ready.
const pages = {
  home: () => import("./pages/Home"),
  services: () => import("./pages/ServicesPage"),
  service: () => import("./pages/services/ServicePage"),
  work: () => import("./pages/WorkPage"),
  cases: () => import("./pages/cases/CasesPage"),
  caseStudy: () => import("./pages/cases/CasePage"),
  about: () => import("./pages/AboutPage"),
  team: () => import("./pages/TeamPage"),
  careers: () => import("./pages/CareersPage"),
  blog: () => import("./pages/blog/BlogPage"),
  post: () => import("./pages/blog/PostPage"),
  refund: () => import("./pages/legal/RefundPolicyPage"),
  terms: () => import("./pages/legal/TermsPage"),
  privacy: () => import("./pages/legal/PrivacyPage"),
  insights: () => import("./pages/InsightsPage"),
  whiteLabel: () => import("./pages/WhiteLabelPage"),
  notFound: () => import("./pages/NotFound"),
};
const Home = lazy(pages.home);
const ServicesPage = lazy(pages.services);
const ServicePage = lazy(pages.service);
const WorkPage = lazy(pages.work);
const CasesPage = lazy(pages.cases);
const CasePage = lazy(pages.caseStudy);
const AboutPage = lazy(pages.about);
const TeamPage = lazy(pages.team);
const CareersPage = lazy(pages.careers);
const BlogPage = lazy(pages.blog);
const PostPage = lazy(pages.post);
const RefundPolicyPage = lazy(pages.refund);
const TermsPage = lazy(pages.terms);
const PrivacyPage = lazy(pages.privacy);
const InsightsPage = lazy(pages.insights);
const WhiteLabelPage = lazy(pages.whiteLabel);
const NotFound = lazy(pages.notFound);

// The writing screen exists only while working on this computer; it is not part of the published site
const WriterPage = import.meta.env.DEV ? lazy(() => import("./pages/blog/WriterPage")) : null;

// Once a page has arrived, re-measure the scroll animations
function Settle() {
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
  }, []);
  return null;
}

export default function App() {
  const { pathname } = useLocation();

  // The loader belongs to Home: it only shows when the very first page opened is "/"
  const [showLoader, setShowLoader] = useState(() => window.location.pathname === "/");
  // Home's intro starts when the curtain begins to lift (or at once if there was no loader)
  const [revealed, setRevealed] = useState(() => window.location.pathname !== "/");

  const reveal = useCallback(() => setRevealed(true), []);
  const done = useCallback(() => setShowLoader(false), []);

  // published site: once everything is quiet, fetch the other pages so moving around stays instant
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    let t = 0;
    const later = () => {
      t = window.setTimeout(() => Object.values(pages).forEach((load) => void load().catch(() => {})), 3500);
    };
    if (document.readyState === "complete") later();
    else window.addEventListener("load", later, { once: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("load", later);
    };
  }, []);

  return (
    <>
      <SmoothScroll />
      {showLoader && <Loader onReveal={reveal} onDone={done} />}
      <Cursor />
      <ScrollProgress />
      <BackToTop />
      <PageTransition />
      <BookingDialog />

      <Suspense fallback={<div className="min-h-screen bg-off" />}>
        <Routes>
          <Route path="/" element={<><Home play={revealed} /><SectionIndex /></>} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/b2b-prospecting-outreach" element={<Navigate to="/services/lead-acquisition-system" replace />} />
          <Route path="/services/:slug" element={<ServicePage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/work/:slug" element={<Navigate to="/case-studies" replace />} />
          <Route path="/case-studies" element={<CasesPage />} />
          <Route path="/case-studies/:slug" element={<CasePage />} />

          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/career" element={<Navigate to="/careers" replace />} />

          {/* Blog */}
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<PostPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/white-label" element={<WhiteLabelPage />} />
          {WriterPage && <Route path="/blog-writer" element={<WriterPage />} />}

          {/* Legal pages */}
          <Route path="/refund-policy" element={<RefundPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />

          {/* design sample, not linked from the menu */}
          <Route path="/sample/social-media" element={<Navigate to="/services/social-media-marketing" replace />} />
          <Route path="/sample/web-development" element={<Navigate to="/services/web-development" replace />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
        <Settle key={pathname} />
      </Suspense>

      <Footer key={pathname} />
    </>
  );
}
