import { createBrowserRouter } from 'react-router-dom';
import { AppLayout } from '../components/layout/AppLayout';
import { DashboardPage } from '../pages/DashboardPage';
import { PlaceholderPage } from '../pages/PlaceholderPage';

// Existing simulation pages (do not modify)
import { SymmetricKeyPage } from '../pages/simulations/SymmetricKeyPage';
import { PublicKeyPage } from '../pages/simulations/PublicKeyPage';
import { HashFunctionPage } from '../pages/simulations/HashFunctionPage';
import { DigitalSignaturePage } from '../pages/simulations/DigitalSignaturePage';
import { SniffingPage } from '../pages/simulations/SniffingPage';
import { SynFloodingPage } from '../pages/simulations/SynFloodingPage';
import { RiskManagementPage } from '../pages/simulations/RiskManagementPage';

// New custom simulation pages
import { ARPSpoofingPage } from '../pages/simulations/ARPSpoofingPage';
import { DNSSpoofingPage } from '../pages/simulations/DNSSpoofingPage';
import { FirewallPage } from '../pages/simulations/FirewallPage';
import { IDSIPSPage } from '../pages/simulations/IDSIPSPage';
import { VPNPage } from '../pages/simulations/VPNPage';
import { SQLInjectionPage } from '../pages/simulations/SQLInjectionPage';
import { XSSPage } from '../pages/simulations/XSSPage';
import { CSRFPage } from '../pages/simulations/CSRFPage';
import { PKIPage } from '../pages/simulations/PKIPage';
import { TLSHandshakePage } from '../pages/simulations/TLSHandshakePage';

// Topic page router (generic TopicPage wrapper)
import { TopicPageRouter } from '../pages/topics/TopicPageRouter';

// Comparison pages
import {
  SniffingVsSpoofingPage,
  DoSVsDDoSPage,
  XSSVsCSRFPage,
  AuthVsAuthzPage,
  CryptoVsHashPage,
  SignatureVsMacPage,
  IDSVsIPSPage,
  FWVsWAFPage,
  RiskVsThreatPage,
  BCPVsDRPPage,
} from '../pages/topics/ComparisonPages';

// Quiz pages
import {
  MultipleChoicePage,
  ShortAnswerPage,
  PracticalQuizPage,
  WrongNotePage,
  ExamSummaryPage,
  QuizExplanationPage,
} from '../pages/topics/QuizPages';

import { SummaryNotePage } from '../pages/SummaryNotePage';
import { menuStructure } from '../data/menuStructure';

// Pages that have fully custom implementations
const implemented: Record<string, React.ReactElement> = {
  // ── 정보보안일반 ─────────────────────────────────────────────
  '/security-general/symmetric-key':    <SymmetricKeyPage />,
  '/security-general/public-key':       <PublicKeyPage />,
  '/security-general/hash-function':    <HashFunctionPage />,
  '/security-general/digital-signature':<DigitalSignaturePage />,
  '/security-general/pki':              <PKIPage />,
  '/security-general/tls':              <TLSHandshakePage />,

  // ── 네트워크보안 ─────────────────────────────────────────────
  '/network-security/sniffing':         <SniffingPage />,
  '/network-security/syn-flooding':     <SynFloodingPage />,
  '/network-security/arp-spoofing':     <ARPSpoofingPage />,
  '/network-security/dns-spoofing':     <DNSSpoofingPage />,
  '/network-security/firewall':         <FirewallPage />,
  '/network-security/ids-ips':          <IDSIPSPage />,
  '/network-security/vpn':              <VPNPage />,

  // ── 어플리케이션보안 ──────────────────────────────────────────
  '/application-security/sql-injection':<SQLInjectionPage />,
  '/application-security/xss':          <XSSPage />,
  '/application-security/csrf':         <CSRFPage />,

  // ── 정보보안관리 ──────────────────────────────────────────────
  '/security-management/risk-management':<RiskManagementPage />,

  // ── 비교 학습 ─────────────────────────────────────────────────
  '/comparison/sniffing-vs-spoofing':   <SniffingVsSpoofingPage />,
  '/comparison/dos-vs-ddos':            <DoSVsDDoSPage />,
  '/comparison/xss-vs-csrf':            <XSSVsCSRFPage />,
  '/comparison/authn-vs-authz':         <AuthVsAuthzPage />,
  '/comparison/encrypt-vs-hash':        <CryptoVsHashPage />,
  '/comparison/sign-vs-mac':            <SignatureVsMacPage />,
  '/comparison/ids-vs-ips':             <IDSVsIPSPage />,
  '/comparison/fw-vs-waf':              <FWVsWAFPage />,
  '/comparison/risk-threat-vuln':       <RiskVsThreatPage />,
  '/comparison/bcp-vs-drp':            <BCPVsDRPPage />,

  // ── 문제 풀이 ─────────────────────────────────────────────────
  '/quiz/multiple-choice':              <MultipleChoicePage />,
  '/quiz/short-answer':                 <ShortAnswerPage />,
  '/quiz/practical':                    <PracticalQuizPage />,
  '/quiz/explanation':                  <QuizExplanationPage />,
  '/quiz/wrong-note':                   <WrongNotePage />,
  '/quiz/exam-summary':                 <ExamSummaryPage />,
};

// Build routes from menu structure, falling back to TopicPageRouter then PlaceholderPage
const placeholderRoutes = menuStructure
  .filter((m) => m.id !== 'dashboard')
  .flatMap((menu) => {
    const routes: { path: string; element: React.ReactElement }[] = [
      { path: menu.path, element: <PlaceholderPage /> },
    ];
    if (menu.items) {
      menu.items.forEach((item) => {
        routes.push({
          path: item.path,
          element: implemented[item.path] ?? <TopicPageRouter />,
        });
      });
    }
    return routes;
  });

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <DashboardPage /> },
      { path: '/summary', element: <SummaryNotePage /> },
      ...placeholderRoutes,
    ],
  },
]);
