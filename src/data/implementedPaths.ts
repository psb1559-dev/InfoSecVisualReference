import { allTopicConfigs } from './topics/index';

// Custom simulation pages with full interactive implementations
const customPaths = new Set([
  '/security-general/symmetric-key',
  '/security-general/public-key',
  '/security-general/hash-function',
  '/security-general/digital-signature',
  '/security-general/pki',
  '/security-general/tls',
  '/network-security/sniffing',
  '/network-security/syn-flooding',
  '/network-security/arp-spoofing',
  '/network-security/dns-spoofing',
  '/network-security/firewall',
  '/network-security/ids-ips',
  '/network-security/vpn',
  '/application-security/sql-injection',
  '/application-security/xss',
  '/application-security/csrf',
  '/security-management/risk-management',
  '/comparison/sniffing-vs-spoofing',
  '/comparison/dos-vs-ddos',
  '/comparison/xss-vs-csrf',
  '/comparison/authn-vs-authz',
  '/comparison/encrypt-vs-hash',
  '/comparison/sign-vs-mac',
  '/comparison/ids-vs-ips',
  '/comparison/fw-vs-waf',
  '/comparison/risk-threat-vuln',
  '/comparison/bcp-vs-drp',
  '/quiz/multiple-choice',
  '/quiz/short-answer',
  '/quiz/practical',
  '/quiz/explanation',
  '/quiz/wrong-note',
  '/quiz/exam-summary',
]);

/** Returns true if the path has real content (not PlaceholderPage) */
export function isPathImplemented(path: string): boolean {
  if (customPaths.has(path)) return true;
  const topicId = path.split('/').pop() ?? '';
  return topicId in allTopicConfigs;
}
