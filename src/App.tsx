import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ModuleType,
  BankAccount,
  CustomerKYC,
  LoanAccount,
  PaymentTransaction,
  TradeFinanceItem,
  PendingAuthorization,
  AuditLogEntry,
  BankExecutiveMetrics,
  AccountStatus,
  BiometricVerificationPayload,
} from './types';
import {
  INITIAL_METRICS,
  INITIAL_ACCOUNTS,
  INITIAL_CUSTOMERS,
  INITIAL_LOANS,
  INITIAL_PAYMENTS,
  INITIAL_TRADE_FINANCE,
  INITIAL_AUTHORIZATIONS,
  INITIAL_AUDIT_LOGS,
  BANK_META,
  formatINR,
} from './data/mockIndianBankingData';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { SystemStatusBar } from './components/layout/SystemStatusBar';
import { Skeleton, SkeletonCard } from './components/common/Skeleton';
import { CopilotProvider, useCopilot } from './context/CopilotContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { LoginPage } from './components/auth/LoginPage';
import { AccessRestrictedNotice } from './components/common/AccessRestrictedNotice';
import { ToastProvider } from './components/common/Toast';
import { MotionProvider } from './lib/motion';
import { ShieldCheck, Sparkles, Bot } from 'lucide-react';

// Lazy-loaded Enterprise Core Banking Modules (Code-split for sub-second Initial Load)
const DashboardModule = React.lazy(() => import('./components/modules/DashboardModule').then((m) => ({ default: m.DashboardModule })));
const AccountsModule = React.lazy(() => import('./components/modules/AccountsModule').then((m) => ({ default: m.AccountsModule })));
const CustomerKYCModule = React.lazy(() => import('./components/modules/CustomerKYCModule').then((m) => ({ default: m.CustomerKYCModule })));
const ProductsModule = React.lazy(() => import('./components/modules/ProductsModule').then((m) => ({ default: m.ProductsModule })));
const CasesModule = React.lazy(() => import('./components/modules/CasesModule').then((m) => ({ default: m.CasesModule })));
const OpportunitiesModule = React.lazy(() => import('./components/modules/OpportunitiesModule').then((m) => ({ default: m.OpportunitiesModule })));
const TasksModule = React.lazy(() => import('./components/modules/TasksModule').then((m) => ({ default: m.TasksModule })));
const LendingModule = React.lazy(() => import('./components/modules/LendingModule').then((m) => ({ default: m.LendingModule })));
const PaymentsSwitchModule = React.lazy(() => import('./components/modules/PaymentsSwitchModule').then((m) => ({ default: m.PaymentsSwitchModule })));
const TradeFinanceModule = React.lazy(() => import('./components/modules/TradeFinanceModule').then((m) => ({ default: m.TradeFinanceModule })));
const MakerCheckerModule = React.lazy(() => import('./components/modules/MakerCheckerModule').then((m) => ({ default: m.MakerCheckerModule })));
const AuditRegulatoryModule = React.lazy(() => import('./components/modules/AuditRegulatoryModule').then((m) => ({ default: m.AuditRegulatoryModule })));
const RelationshipIntelligenceModule = React.lazy(() => import('./components/modules/RelationshipIntelligenceModule').then((m) => ({ default: m.RelationshipIntelligenceModule })));
const NextBestActionModule = React.lazy(() => import('./components/modules/NextBestActionModule').then((m) => ({ default: m.NextBestActionModule })));
const OpportunityRadarModule = React.lazy(() => import('./components/modules/OpportunityRadarModule').then((m) => ({ default: m.OpportunityRadarModule })));
const AnalyticsModule = React.lazy(() => import('./components/modules/AnalyticsModule').then((m) => ({ default: m.AnalyticsModule })));
const CopilotModule = React.lazy(() => import('./components/modules/CopilotModule').then((m) => ({ default: m.CopilotModule })));
const OnboardingModule = React.lazy(() => import('./components/onboarding/OnboardingModule').then((m) => ({ default: m.OnboardingModule })));
const InteractionsModule = React.lazy(() => import('./components/interactions/InteractionsModule').then((m) => ({ default: m.InteractionsModule })));
const DocumentIntelligenceModule = React.lazy(() => import('./components/documents/DocumentIntelligenceModule').then((m) => ({ default: m.DocumentIntelligenceModule })));
const RelationshipTwinModule = React.lazy(() => import('./components/modules/RelationshipTwinModule').then((m) => ({ default: m.RelationshipTwinModule })));
const RelationshipGraphModule = React.lazy(() => import('./components/modules/RelationshipGraphModule').then((m) => ({ default: m.RelationshipGraphModule })));
const StrategySimulatorModule = React.lazy(() => import('./components/modules/StrategySimulatorModule').then((m) => ({ default: m.StrategySimulatorModule })));
const AgentWorkspaceModule = React.lazy(() => import('./components/modules/AgentWorkspaceModule').then((m) => ({ default: m.AgentWorkspaceModule })));
const JourneysModule = React.lazy(() => import('./components/modules/JourneysModule').then((m) => ({ default: m.JourneysModule })));
const GroupsModule = React.lazy(() => import('./components/modules/GroupsModule').then((m) => ({ default: m.GroupsModule })));
const GovernanceModule = React.lazy(() => import('./components/modules/GovernanceModule').then((m) => ({ default: m.GovernanceModule })));
const OperationsModule = React.lazy(() => import('./components/modules/OperationsModule').then((m) => ({ default: m.OperationsModule })));
const PortfolioIntelligenceModule = React.lazy(() => import('./components/modules/PortfolioIntelligenceModule').then((m) => ({ default: m.PortfolioIntelligenceModule })));
const IntegrationsModule = React.lazy(() => import('./components/modules/IntegrationsModule').then((m) => ({ default: m.IntegrationsModule })));
const AdminModule = React.lazy(() => import('./components/modules/AdminModule').then((m) => ({ default: m.AdminModule })));
const ShowcaseModule = React.lazy(() => import('./components/modules/ShowcaseModule').then((m) => ({ default: m.ShowcaseModule })));

// Lazy-loaded Modals and Drawers (deferred until triggered by user interaction)
const CopilotDrawer = React.lazy(() => import('./components/copilot/CopilotDrawer').then((m) => ({ default: m.CopilotDrawer })));
const NewTransactionModal = React.lazy(() => import('./components/modals/NewTransactionModal').then((m) => ({ default: m.NewTransactionModal })));
const AccountDetailModal = React.lazy(() => import('./components/modals/AccountDetailModal').then((m) => ({ default: m.AccountDetailModal })));
const LienMarkModal = React.lazy(() => import('./components/modals/LienMarkModal').then((m) => ({ default: m.LienMarkModal })));
const AiBankingAssistantModal = React.lazy(() => import('./components/ai/AiBankingAssistantModal').then((m) => ({ default: m.AiBankingAssistantModal })));

// Accessible Skeleton Fallback for Module Transitions
const ModuleLoadingFallback: React.FC = () => (
  <div className="space-y-4 p-2 sm:p-4 animate-fade-in" aria-busy="true" aria-label="Loading module">
    <div className="flex items-center justify-between pb-3 border-b border-[#DCE3EA] dark:border-[#26394C]">
      <div className="space-y-1.5">
        <Skeleton width="180px" height="20px" rounded="sm" />
        <Skeleton width="260px" height="12px" rounded="xs" />
      </div>
      <Skeleton width="96px" height="32px" rounded="sm" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
    <div className="p-4 bg-white dark:bg-[#162638] border border-[#DCE3EA] dark:border-[#33485D] rounded-sm space-y-3">
      <Skeleton height="36px" rounded="xs" />
      <Skeleton height="36px" rounded="xs" />
      <Skeleton height="36px" rounded="xs" />
    </div>
  </div>
);

const pathToModule: Record<string, ModuleType> = {
  '/': 'dashboard',
  '/dashboard': 'dashboard',
  '/customers': 'customers',
  '/accounts': 'accounts',
  '/loans': 'lending',
  '/opportunities': 'opportunities',
  '/service-desk': 'cases',
  '/tasks': 'tasks',
  '/analytics': 'analytics',
  '/intelligence': 'intelligence',
  '/next-best-actions': 'next-best-actions',
  '/nba': 'next-best-actions',
  '/copilot': 'copilot',
  '/audit-logs': 'audit-regulatory',
  '/maker-checker': 'maker-checker',
  '/products': 'products',
  '/payments': 'payments',
  '/trade-finance': 'trade-finance',
  '/opportunity-radar': 'opportunity-radar',
  '/radar': 'opportunity-radar',
  '/onboarding': 'onboarding',
  '/interactions': 'interactions',
  '/documents': 'documents',
  '/relationship-twin': 'relationship-twin',
  '/twin': 'relationship-twin',
  '/relationship-graph': 'relationship-graph',
  '/graph': 'relationship-graph',
  '/strategy-simulator': 'strategy-simulator',
  '/simulator': 'strategy-simulator',
  '/agent': 'agent',
  '/banking-agent': 'agent',
  '/journeys': 'journeys',
  '/lifecycle': 'journeys',
  '/groups': 'groups',
  '/group': 'groups',
  '/households': 'groups',
  '/business-groups': 'groups',
  '/governance': 'governance',
  '/operations': 'operations',
  '/portfolio-intelligence': 'portfolio-intelligence',
  '/integrations': 'integrations',
  '/admin': 'admin',
  '/settings': 'admin',
  '/preferences': 'admin',
  '/showcase': 'showcase',
};

const moduleToPath: Record<ModuleType, string> = {
  dashboard: '/dashboard',
  customers: '/customers',
  accounts: '/accounts',
  lending: '/loans',
  opportunities: '/opportunities',
  cases: '/service-desk',
  tasks: '/tasks',
  intelligence: '/intelligence',
  'next-best-actions': '/next-best-actions',
  'opportunity-radar': '/opportunity-radar',
  analytics: '/analytics',
  copilot: '/copilot',
  'audit-regulatory': '/audit-logs',
  'maker-checker': '/maker-checker',
  products: '/products',
  payments: '/payments',
  'trade-finance': '/trade-finance',
  onboarding: '/onboarding',
  interactions: '/interactions',
  documents: '/documents',
  'relationship-twin': '/relationship-twin',
  'relationship-graph': '/relationship-graph',
  'strategy-simulator': '/strategy-simulator',
  agent: '/agent',
  journeys: '/journeys',
  groups: '/groups',
  governance: '/governance',
  operations: '/operations',
  'portfolio-intelligence': '/portfolio-intelligence',
  integrations: '/integrations',
  admin: '/admin',
  showcase: '/showcase',
};

function BankingWorkplace() {
  const { isAuthenticated, isLoading, user, hasPermission, hasRole } = useAuth();
  const { openDrawer, toggleDrawer } = useCopilot();

  // RBAC Permission checks for modules
  const canAccessAccounts = hasPermission('accounts:read');
  const canAccessCustomers = hasPermission('customers:read');
  const canAccessOnboarding = hasPermission('customers:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'KYC_ANALYST', 'OPERATIONS', 'SERVICE_AGENT', 'ANALYST', 'COMPLIANCE');
  const canAccessCases = hasPermission('cases:manage') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'SERVICE_AGENT', 'RELATIONSHIP_MANAGER');
  const canAccessOpportunities = hasPermission('opportunities:manage') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER');
  const canAccessLending = hasPermission('loans:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST');
  const canAccessPayments = hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'OPERATIONS', 'SERVICE_AGENT');
  const canAccessTradeFinance = hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'OPERATIONS', 'RELATIONSHIP_MANAGER');
  const canAccessAudit = hasPermission('audit:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'OPERATIONS', 'ANALYST');
  const canAccessIntelligence = hasPermission('intelligence:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessNBA = hasPermission('nba:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessRadar = hasPermission('radar:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessAnalytics = hasPermission('analytics:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST');
  const canAccessInteractions = canAccessCustomers || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'SERVICE_AGENT', 'ANALYST');
  const canAccessDocuments = canAccessCustomers || hasPermission('customers:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'KYC_ANALYST', 'OPERATIONS', 'SERVICE_AGENT', 'ANALYST', 'COMPLIANCE');
  const canAccessTwin = canAccessIntelligence || hasPermission('intelligence:read') || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessGraph = canAccessCustomers || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessSimulator = canAccessCustomers || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessAgent = canAccessCustomers || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessJourneys = canAccessCustomers || hasRole('ADMINISTRATOR', 'BRANCH_MANAGER', 'RELATIONSHIP_MANAGER', 'ANALYST', 'SERVICE_AGENT');
  const canAccessGovernance = hasRole('ADMINISTRATOR', 'COMPLIANCE_OFFICER', 'BRANCH_OPS_HEAD', 'RELATIONSHIP_MANAGER', 'AUDITOR', 'BRANCH_MANAGER') || hasPermission('admin:all') || hasPermission('governance:view');
  const canAccessOperations = hasRole('ADMINISTRATOR', 'COMPLIANCE_OFFICER', 'BRANCH_OPS_HEAD', 'MAKER_L2', 'RELATIONSHIP_MANAGER', 'AUDITOR', 'BRANCH_MANAGER', 'OPERATIONS') || hasPermission('admin:all') || hasPermission('operations:view');
  const canAccessPortfolio = hasRole('ADMINISTRATOR', 'COMPLIANCE_OFFICER', 'BRANCH_OPS_HEAD', 'RELATIONSHIP_MANAGER', 'AUDITOR', 'BRANCH_MANAGER', 'OPERATIONS') || hasPermission('admin:all') || hasPermission('portfolio:view') || hasPermission('analytics:view');
  const canAccessIntegrations = hasRole('ADMINISTRATOR', 'COMPLIANCE_OFFICER', 'BRANCH_OPS_HEAD', 'RELATIONSHIP_MANAGER', 'AUDITOR', 'BRANCH_MANAGER', 'OPERATIONS') || hasPermission('admin:all') || hasPermission('integrations:view');
  const canAccessAdmin = true; // Internal RBAC in AdminWorkspace governs privileged admin tabs vs personal preferences

  // Navigation State initialized from URL path
  const [activeModule, setActiveModule] = useState<ModuleType>(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      return pathToModule[path] || 'dashboard';
    }
    return 'dashboard';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Handle URL changes & popstate
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (pathToModule[path]) {
        setActiveModule(pathToModule[path]);
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync module state to URL path when authenticated
  const handleSelectModule = (mod: ModuleType) => {
    setActiveModule(mod);
    setIsMobileMenuOpen(false);
    const path = moduleToPath[mod] || '/dashboard';
    if (window.location.pathname !== path) {
      try {
        window.history.pushState({}, '', path);
      } catch (e) {
        console.warn('history.pushState blocked by sandbox environment');
      }
    }
  };

  const handleNavigatePath = (path: string) => {
    const mod = pathToModule[path];
    if (mod) {
      handleSelectModule(mod);
    }
  };

  // Ensure unauthenticated users are on /login, and authenticated users leave /login
  useEffect(() => {
    // Critical: Do NOT perform any route redirection while authentication check is in progress
    if (isLoading) {
      return;
    }

    try {
      if (!isAuthenticated) {
        if (window.location.pathname !== '/login') {
          try {
            // Preserve the requested path so the user can be restored after authenticating
            if (pathToModule[window.location.pathname]) {
              sessionStorage.setItem('corevia_intended_route', window.location.pathname);
            }
          } catch (e) {
            // sessionStorage unavailable in strict sandbox
          }
          window.history.replaceState({}, '', '/login');
        }
      } else if (isAuthenticated && window.location.pathname === '/login') {
        let targetPath = '/dashboard';
        try {
          const saved = sessionStorage.getItem('corevia_intended_route');
          if (saved && pathToModule[saved]) {
            targetPath = saved;
            sessionStorage.removeItem('corevia_intended_route');
          }
        } catch (e) {
          // fallback
        }
        window.history.replaceState({}, '', targetPath);
        const targetModule = pathToModule[targetPath] || 'dashboard';
        setActiveModule(targetModule);
      }
    } catch (e) {
      console.warn('history.replaceState blocked by sandbox environment');
    }
  }, [isAuthenticated, isLoading]);

  // Core Banking Data States
  const [metrics, setMetrics] = useState<BankExecutiveMetrics>(INITIAL_METRICS);
  const [accounts, setAccounts] = useState<BankAccount[]>(INITIAL_ACCOUNTS);
  const [customers, setCustomers] = useState<CustomerKYC[]>(INITIAL_CUSTOMERS);
  const [loans, setLoans] = useState<LoanAccount[]>(INITIAL_LOANS);
  const [payments, setPayments] = useState<PaymentTransaction[]>(INITIAL_PAYMENTS);
  const [tradeItems, setTradeItems] = useState<TradeFinanceItem[]>(INITIAL_TRADE_FINANCE);
  const [pendingAuthorizations, setPendingAuthorizations] = useState<PendingAuthorization[]>(
    INITIAL_AUTHORIZATIONS
  );
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);

  // Modals
  const [isNewTxnModalOpen, setIsNewTxnModalOpen] = useState<boolean>(false);
  const [isAccountDetailModalOpen, setIsAccountDetailModalOpen] = useState<boolean>(false);
  const [isLienModalOpen, setIsLienModalOpen] = useState<boolean>(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);
  const [selectedAccount, setSelectedAccount] = useState<BankAccount | null>(null);

  // Desktop Sidebar Rail Collapse State (Persisted)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem('corevia_sidebar_collapsed') === 'true';
    }
    return false;
  });

  const handleToggleSidebarCollapse = useCallback(() => {
    setIsSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          window.localStorage.setItem('corevia_sidebar_collapsed', String(next));
        }
      } catch {
        // Storage restricted
      }
      return next;
    });
  }, []);

  // Functional Keyboard Shortcuts (F1 - F8 standard in enterprise banking terminals)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting when user is typing in an input or textarea
      if (
        document.activeElement?.tagName === 'INPUT' ||
        document.activeElement?.tagName === 'TEXTAREA' ||
        document.activeElement?.tagName === 'SELECT'
      ) {
        return;
      }

      if (e.key === 'F1') {
        e.preventDefault();
        setActiveModule('dashboard');
      } else if (e.key === 'F2') {
        e.preventDefault();
        setActiveModule('accounts');
      } else if (e.key === 'F3') {
        e.preventDefault();
        setActiveModule('customers');
      } else if (e.key === 'F4') {
        e.preventDefault();
        setActiveModule('lending');
      } else if (e.key === 'F5') {
        e.preventDefault();
        setActiveModule('payments');
      } else if (e.key === 'F6') {
        e.preventDefault();
        setActiveModule('trade-finance');
      } else if (e.key === 'F7') {
        e.preventDefault();
        setActiveModule('maker-checker');
      } else if (e.key === 'F8') {
        e.preventDefault();
        setActiveModule('next-best-actions');
      } else if (e.key === 'F9') {
        e.preventDefault();
        setActiveModule('opportunity-radar');
      } else if (e.key === 'F10') {
        e.preventDefault();
        toggleDrawer();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        handleToggleSidebarCollapse();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        toggleDrawer();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleToggleSidebarCollapse, toggleDrawer]);

  // Filter accounts when global search is used
  const filteredAccountsForSearch = useMemo(() => {
    if (!searchQuery.trim()) return accounts;
    const q = searchQuery.toLowerCase();
    return accounts.filter(
      (a) =>
        a.accountNumber.includes(q) ||
        a.customerName.toLowerCase().includes(q) ||
        a.cifNumber.toLowerCase().includes(q) ||
        a.panNumber.toLowerCase().includes(q)
    );
  }, [accounts, searchQuery]);

  // Handle New Transaction Creation
  const handleCreateTransaction = (data: {
    sourceAccount: string;
    rail: PaymentTransaction['rail'];
    destAccount: string;
    destName: string;
    destBankIfsc: string;
    amount: number;
    narration: string;
    biometricVerification?: BiometricVerificationPayload;
  }) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;
    const txnId = `TXN-20260909-${Math.floor(100 + Math.random() * 900)}`;
    const utrNumber = `CRVIAR520260909${Math.floor(10000000 + Math.random() * 90000000)}`;

    const sourceAcc = accounts.find((a) => a.accountNumber === data.sourceAccount);
    const sourceName = sourceAcc ? sourceAcc.customerName : 'Fort Branch Client';

    const isHighValue = data.amount >= 10000000; // >= ₹1 Crore triggers dual-control

    const newPayment: PaymentTransaction = {
      transactionId: txnId,
      utrNumber,
      rail: data.rail,
      timestamp: timeString,
      sourceAccount: data.sourceAccount,
      sourceName,
      sourceBankIfsc: BANK_META.currentBranch.ifsc,
      destAccount: data.destAccount,
      destName: data.destName,
      destBankIfsc: data.destBankIfsc,
      amount: data.amount,
      status: isHighValue ? 'HELD_FOR_VERIFICATION' : 'SETTLED',
      narration: data.narration,
    };

    setPayments((prev) => [newPayment, ...prev]);

    if (isHighValue) {
      // Escalate to Maker-Checker Queue
      const newAuth: PendingAuthorization = {
        id: `AUTH-${Date.now()}`,
        voucherNumber: `VCH-${data.rail}-0104-${Math.floor(1000 + Math.random() * 9000)}`,
        timestamp: timeString,
        actionType: 'RTGS_OUTWARD_APPROVAL',
        description: `High Value ${data.rail} Transfer of ${formatINR(data.amount)}`,
        makerUserId: user?.employeeId || 'EMP-401928',
        makerUserName: `${user?.name || 'Deepak Nambiar'} (Maker)`,
        makerRole: user?.roleName || user?.role || 'Clearing Desk Officer',
        accountNumber: data.sourceAccount,
        amount: data.amount,
        criticality: 'CRITICAL',
        status: 'PENDING',
        auditReason: `Amount of ${formatINR(data.amount)} exceeds ₹1.00 Cr threshold. Mandatory Level-3 Checker sign-off required.${
          data.biometricVerification ? ' [Biometrically Authenticated via FIDO2]' : ''
        }`,
        details: {
          remitter: sourceName,
          remitterAccount: data.sourceAccount,
          beneficiary: data.destName,
          beneficiaryBank: data.destBankIfsc,
          narration: data.narration,
          ...(data.biometricVerification
            ? {
                biometricSignature: `${data.biometricVerification.method} (Token: ${data.biometricVerification.tokenHash})`,
                biometricOfficer: `${data.biometricVerification.officerName} (${data.biometricVerification.officerEmployeeId})`,
                biometricVerifiedAt: data.biometricVerification.verifiedAt,
              }
            : {}),
        },
        biometricVerification: data.biometricVerification,
      };

      setPendingAuthorizations((prev) => [newAuth, ...prev]);

      // Audit entry for initiation
      const auditEntry: AuditLogEntry = {
        id: `LOG-${Date.now()}`,
        timestamp: timeString,
        operatorId: user?.employeeId || BANK_META.systemTerminal.employeeId,
        operatorName: user?.name || BANK_META.systemTerminal.workstationUser,
        terminalId: 'TER-MUM-0104-D',
        module: `PAYMENTS_${data.rail}`,
        action: data.biometricVerification ? 'INITIATE_HIGH_VALUE_TRANSFER_WITH_BIOMETRICS' : 'INITIATE_HIGH_VALUE_TRANSFER',
        recordIdentifier: `${txnId} (${formatINR(data.amount)})${data.biometricVerification ? ` | BIO: ${data.biometricVerification.method}` : ''}`,
        ipAddress: '10.14.104.42',
        authorizationLevel: data.biometricVerification ? 'LEVEL_1_MAKER_BIOMETRIC' : 'LEVEL_1_MAKER',
        severity: 'ALERT',
        rbiReportable: true,
      };

      // Additional dedicated Biometric Audit Log if step-up was executed
      const logsToAdd = [auditEntry];
      if (data.biometricVerification) {
        logsToAdd.push({
          id: `LOG-BIO-${Date.now()}`,
          timestamp: timeString,
          operatorId: data.biometricVerification.officerEmployeeId,
          operatorName: data.biometricVerification.officerName,
          terminalId: data.biometricVerification.terminalId,
          module: 'SECURITY_BIOMETRICS',
          action: 'HIGH_VALUE_BIOMETRIC_STEP_UP_VERIFIED',
          recordIdentifier: `FIDO2 Token: ${data.biometricVerification.tokenHash} | Quality: ${data.biometricVerification.qualityScore}% | Amount: ${formatINR(data.amount)}`,
          ipAddress: '10.14.104.42',
          authorizationLevel: 'LEVEL_1_MAKER_BIOMETRIC',
          severity: 'NOTICE',
          rbiReportable: true,
        });
      }

      setAuditLogs((prev) => [...logsToAdd, ...prev]);
    } else {
      // Commit immediately to ledger
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.accountNumber === data.sourceAccount) {
            return {
              ...acc,
              availableBalance: acc.availableBalance - data.amount,
              ledgerBalance: acc.ledgerBalance - data.amount,
            };
          }
          return acc;
        })
      );

      // Audit entry for immediate settlement
      const auditEntry: AuditLogEntry = {
        id: `LOG-${Date.now()}`,
        timestamp: timeString,
        operatorId: user?.employeeId || BANK_META.systemTerminal.employeeId,
        operatorName: user?.name || BANK_META.systemTerminal.workstationUser,
        terminalId: BANK_META.systemTerminal.terminalId,
        module: `PAYMENTS_${data.rail}`,
        action: 'SETTLE_OUTWARD_TRANSFER',
        recordIdentifier: `${txnId} (${formatINR(data.amount)})`,
        ipAddress: '10.14.104.11',
        authorizationLevel: 'LEVEL_3_CHECKER',
        severity: 'INFO',
        rbiReportable: data.amount >= 1000000, // Reportable if >= 10 Lakhs
      };

      setAuditLogs((prev) => [auditEntry, ...prev]);
    }
  };

  // Handle Maker-Checker Approval
  const handleApproveAuthorization = (
    item: PendingAuthorization,
    checkerRemark: string
  ) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    // 1. Update pending authorizations list
    setPendingAuthorizations((prev) => prev.filter((a) => a.id !== item.id));

    // 2. Perform business logic depending on action
    if (item.actionType === 'RTGS_OUTWARD_APPROVAL' && item.amount && item.accountNumber) {
      // Update payment transaction to SETTLED
      setPayments((prev) =>
        prev.map((p) => {
          if (p.sourceAccount === item.accountNumber && p.status === 'HELD_FOR_VERIFICATION') {
            return { ...p, status: 'SETTLED' };
          }
          return p;
        })
      );

      // Deduct from account ledger
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.accountNumber === item.accountNumber) {
            return {
              ...acc,
              availableBalance: Math.max(0, acc.availableBalance - item.amount!),
              ledgerBalance: Math.max(0, acc.ledgerBalance - item.amount!),
            };
          }
          return acc;
        })
      );
    } else if (item.actionType === 'ACCOUNT_LIEN_MARK' && item.accountNumber && item.amount) {
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.accountNumber === item.accountNumber) {
            return {
              ...acc,
              lienAmount: item.amount!,
            };
          }
          return acc;
        })
      );
    } else if (item.actionType === 'ACCOUNT_STATUS_CHANGE' && item.accountNumber) {
      const newStatus = (item.details?.requestedStatus as AccountStatus) || 'ACTIVE';
      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.accountNumber === item.accountNumber) {
            return { ...acc, status: newStatus };
          }
          return acc;
        })
      );
    } else if (item.actionType === 'KYC_RISK_OVERRIDE' && item.cifNumber) {
      setCustomers((prev) =>
        prev.map((c) => {
          if (c.cifNumber === item.cifNumber) {
            return { ...c, riskCategory: 'HIGH' };
          }
          return c;
        })
      );
    } else if (item.actionType === 'CASH_VAULT_DEPOSIT' && item.amount) {
      setMetrics((prev) => ({
        ...prev,
        vaultCashInHandInr: Math.max(0, prev.vaultCashInHandInr - item.amount!),
      }));
    }

    // 3. Log immutable audit entry
    const auditEntry: AuditLogEntry = {
      id: `LOG-${Date.now()}`,
      timestamp: timeString,
      operatorId: user?.employeeId || BANK_META.systemTerminal.employeeId,
      operatorName: user?.name || BANK_META.systemTerminal.workstationUser,
      terminalId: BANK_META.systemTerminal.terminalId,
      module: 'MAKER_CHECKER_SIGN_OFF',
      action: `AUTHORIZE_${item.actionType}`,
      recordIdentifier: `${item.voucherNumber} • Checker: ${checkerRemark}`,
      ipAddress: '10.14.104.11',
      authorizationLevel: 'LEVEL_3_CHECKER',
      severity: 'NOTICE',
      rbiReportable: true,
    };

    setAuditLogs((prev) => [auditEntry, ...prev]);
  };

  // Handle Maker-Checker Rejection
  const handleRejectAuthorization = (
    item: PendingAuthorization,
    checkerRemark: string
  ) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    // 1. Remove from queue
    setPendingAuthorizations((prev) => prev.filter((a) => a.id !== item.id));

    // 2. If it was a payment, mark as REJECTED
    if (item.actionType === 'RTGS_OUTWARD_APPROVAL' && item.accountNumber) {
      setPayments((prev) =>
        prev.map((p) => {
          if (p.sourceAccount === item.accountNumber && p.status === 'HELD_FOR_VERIFICATION') {
            return {
              ...p,
              status: 'REJECTED',
              returnReason: `Rejected by Checker: ${checkerRemark}`,
            };
          }
          return p;
        })
      );
    }

    // 3. Log audit entry
    const auditEntry: AuditLogEntry = {
      id: `LOG-${Date.now()}`,
      timestamp: timeString,
      operatorId: user?.employeeId || BANK_META.systemTerminal.employeeId,
      operatorName: user?.name || BANK_META.systemTerminal.workstationUser,
      terminalId: BANK_META.systemTerminal.terminalId,
      module: 'MAKER_CHECKER_SIGN_OFF',
      action: `REJECT_${item.actionType}`,
      recordIdentifier: `${item.voucherNumber} • Rejection Remark: ${checkerRemark}`,
      ipAddress: '10.14.104.11',
      authorizationLevel: 'LEVEL_3_CHECKER',
      severity: 'WARNING',
      rbiReportable: true,
    };

    setAuditLogs((prev) => [auditEntry, ...prev]);
  };

  // Handle Request Account Status Change (Escalates to Maker-Checker)
  const handleRequestStatusChange = (account: BankAccount, newStatus: AccountStatus) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    const newAuth: PendingAuthorization = {
      id: `AUTH-${Date.now()}`,
      voucherNumber: `VCH-STATUS-0104-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: timeString,
      actionType: 'ACCOUNT_STATUS_CHANGE',
      description: `Alter Operational Status of Account ${account.accountNumber} to ${newStatus}`,
      makerUserId: user?.employeeId || 'EMP-401928',
      makerUserName: `${user?.name || 'Deepak Nambiar'} (Maker)`,
      makerRole: user?.roleName || user?.role || 'Accounts Officer',
      accountNumber: account.accountNumber,
      cifNumber: account.cifNumber,
      criticality: 'HIGH',
      status: 'PENDING',
      auditReason: `Request to place account under ${newStatus} per statutory / compliance mandate.`,
      details: {
        customerName: account.customerName,
        currentStatus: account.status,
        requestedStatus: newStatus,
      },
    };

    setPendingAuthorizations((prev) => [newAuth, ...prev]);
    setActiveModule('maker-checker');
  };

  // Handle Submit Lien Modification (Escalates to Maker-Checker)
  const handleSubmitLien = (account: BankAccount, lienAmount: number, reason: string) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    const newAuth: PendingAuthorization = {
      id: `AUTH-${Date.now()}`,
      voucherNumber: `VCH-LIEN-0104-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: timeString,
      actionType: 'ACCOUNT_LIEN_MARK',
      description: `Mark Account Lien of ${formatINR(lienAmount)} on ${account.accountNumber}`,
      makerUserId: user?.employeeId || 'EMP-591024',
      makerUserName: `${user?.name || 'Pooja Iyer'} (Maker)`,
      makerRole: user?.roleName || user?.role || 'Trade Finance Officer',
      accountNumber: account.accountNumber,
      cifNumber: account.cifNumber,
      amount: lienAmount,
      criticality: 'HIGH',
      status: 'PENDING',
      auditReason: reason,
      details: {
        customerName: account.customerName,
        previousLien: formatINR(account.lienAmount),
        proposedLien: formatINR(lienAmount),
      },
    };

    setPendingAuthorizations((prev) => [newAuth, ...prev]);
    setActiveModule('maker-checker');
  };

  // Handle Customer AML Risk Reclassification
  const handleRequestRiskOverride = (customer: CustomerKYC) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    const newAuth: PendingAuthorization = {
      id: `AUTH-${Date.now()}`,
      voucherNumber: `VCH-KYC-0104-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: timeString,
      actionType: 'KYC_RISK_OVERRIDE',
      description: `Reclassify Customer Risk Profile from ${customer.riskCategory} to HIGH`,
      makerUserId: user?.employeeId || 'EMP-771029',
      makerUserName: `${user?.name || 'Rohit Kulkarni'} (Maker)`,
      makerRole: user?.roleName || user?.role || 'AML Compliance Officer',
      cifNumber: customer.cifNumber,
      criticality: 'NORMAL',
      status: 'PENDING',
      auditReason: 'Overdue trade bills and repeated court freeze notice on export remittances.',
      details: {
        customer: customer.name,
        existingRisk: customer.riskCategory,
        proposedRisk: 'HIGH',
        cKycRef: customer.cKycNumber,
      },
    };

    setPendingAuthorizations((prev) => [newAuth, ...prev]);
    setActiveModule('maker-checker');
  };

  // Handle Loan Limit Revision Request
  const handleRequestLimitRevision = (loan: LoanAccount) => {
    const now = new Date();
    const timeString = `${BANK_META.activeBusinessDate} ${now.toTimeString().split(' ')[0]} IST`;

    const newAuth: PendingAuthorization = {
      id: `AUTH-${Date.now()}`,
      voucherNumber: `VCH-LOAN-0104-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: timeString,
      actionType: 'LOAN_LIMIT_REVISION',
      description: `Stock Audit Drawing Power Re-assessment for ${loan.borrowerName}`,
      makerUserId: user?.employeeId || 'EMP-884102',
      makerUserName: `${user?.name || 'Ananya Deshmukh'} (Credit Analyst)`,
      makerRole: user?.roleName || user?.role || 'Credit Officer',
      accountNumber: loan.loanAccountNumber,
      cifNumber: loan.cifNumber,
      amount: loan.sanctionedLimit,
      criticality: 'HIGH',
      status: 'PENDING',
      auditReason: 'Updated stock and debtors statement received for August 2026; DP adjustment proposed.',
      details: {
        borrower: loan.borrowerName,
        currentLimit: formatINR(loan.sanctionedLimit),
        drawingPower: formatINR(loan.drawingPower),
      },
    };

    setPendingAuthorizations((prev) => [newAuth, ...prev]);
    setActiveModule('maker-checker');
  };

  const handleSelectSearchResult = (type: string, id: string) => {
    if (type === 'account') {
      handleSelectModule('accounts');
    } else if (type === 'loan') {
      handleSelectModule('lending');
    } else if (type === 'customer') {
      handleSelectModule('customers');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F4F6F8] dark:bg-[#080F19] flex flex-col items-center justify-center p-6 text-slate-800 dark:text-[#E8EEF5] font-sans">
        <div className="bg-white dark:bg-[#162638] border border-slate-300 dark:border-[#33485D] rounded-lg p-8 max-w-sm w-full shadow-sm text-center space-y-4">
          <div className="w-12 h-12 rounded bg-[#0b1626] dark:bg-[#101C2A] flex items-center justify-center text-amber-400 mx-auto shadow-2xs border border-transparent dark:border-[#33485D]">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-[#E8EEF5]">COREvia Terminal Gateway</h2>
            <p className="text-xs text-slate-500 dark:text-[#8194A8] mt-1">Verifying encrypted security session & TLS connection...</p>
          </div>
          <div className="w-full bg-slate-100 dark:bg-[#101C2A] rounded-full h-1.5 overflow-hidden">
            <div className="bg-[#0b1626] dark:bg-[#168C83] h-1.5 rounded-full animate-pulse w-2/3 mx-auto" />
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <LoginPage
        onSuccessRedirect={() => {
          let targetPath = '/dashboard';
          try {
            const saved = sessionStorage.getItem('corevia_intended_route');
            if (saved && pathToModule[saved]) {
              targetPath = saved;
              sessionStorage.removeItem('corevia_intended_route');
            }
          } catch (e) {
            // fallback
          }
          try {
            window.history.pushState({}, '', targetPath);
          } catch (e) {
            console.warn('history.pushState blocked by sandbox environment');
          }
          setActiveModule(pathToModule[targetPath] || 'dashboard');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F8] dark:bg-[#080F19] flex flex-col text-[#273444] dark:text-[#E8EEF5] font-sans selection:bg-[#168C83]/20 w-full max-w-full overflow-x-hidden">
      {/* Institutional Topmost Header */}
      <Header
        activeModule={activeModule}
        pendingAuthorizationsCount={pendingAuthorizations.length}
        onOpenMakerChecker={() => handleSelectModule('maker-checker')}
        onOpenNewTransaction={() => setIsNewTxnModalOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectSearchResult={handleSelectSearchResult}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        onNavigatePath={handleNavigatePath}
        onSelectModule={handleSelectModule}
      />

      {/* Primary Layout: Sidebar + Main Workplace */}
      <div className="flex-1 flex overflow-hidden min-w-0 w-full max-w-full">
        <Sidebar
          activeModule={activeModule}
          onSelectModule={handleSelectModule}
          pendingAuthorizationsCount={pendingAuthorizations.length}
          isMobileOpen={isMobileMenuOpen}
          onCloseMobile={() => setIsMobileMenuOpen(false)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={handleToggleSidebarCollapse}
        />

        {/* Main Work Area with Suspense and Accessible Fallback */}
        <main className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6 bg-[#F4F6F8] dark:bg-[#080F19] min-w-0 max-w-full">
          <React.Suspense fallback={<ModuleLoadingFallback />}>
            <div key={activeModule} className="max-w-7xl mx-auto space-y-4 sm:space-y-6 min-w-0 w-full motion-fade-in">
            {activeModule === 'dashboard' && (
              <DashboardModule
                metrics={metrics}
                accounts={accounts}
                recentPayments={payments}
                pendingAuthorizations={pendingAuthorizations}
                onNavigateToAccounts={() => setActiveModule('accounts')}
                onNavigateToPayments={() => setActiveModule('payments')}
                onNavigateToMakerChecker={() => setActiveModule('maker-checker')}
                onNavigateToLending={() => setActiveModule('lending')}
                onNavigateToTradeFinance={() => setActiveModule('trade-finance')}
                onNavigateToCustomers={() => setActiveModule('customers')}
                onNavigateToOpportunities={() => setActiveModule('opportunities')}
                onNavigateToCases={() => setActiveModule('cases')}
                onNavigateToTasks={() => setActiveModule('tasks')}
                onNavigateToPortfolio={() => setActiveModule('portfolio-intelligence')}
                onNavigateToIntelligence={() => setActiveModule('intelligence')}
                onNavigateToNextBestActions={() => setActiveModule('next-best-actions')}
                onNavigateToOpportunityRadar={() => setActiveModule('opportunity-radar')}
                onOpenNewTransaction={() => setIsNewTxnModalOpen(true)}
                onNavigateToEntity={handleNavigatePath}
                onViewAccountDetail={(acc) => {
                  setSelectedAccount(acc);
                  setIsAccountDetailModalOpen(true);
                }}
              />
            )}

            {activeModule === 'accounts' && (
              canAccessAccounts ? (
                <AccountsModule
                  accounts={filteredAccountsForSearch}
                  onSelectAccount={(acc) => {
                    setSelectedAccount(acc);
                    setIsAccountDetailModalOpen(true);
                  }}
                  onOpenNewAccountOrVoucher={() => setIsNewTxnModalOpen(true)}
                  onRequestStatusChange={handleRequestStatusChange}
                  onRequestLienChange={(acc) => {
                    setSelectedAccount(acc);
                    setIsLienModalOpen(true);
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="CASA & Term Deposits (Accounts)"
                  requiredPermission="accounts:read"
                  requiredRoles={['Branch Manager', 'Relationship Manager', 'Operations', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'customers' && (
              canAccessCustomers ? (
                <CustomerKYCModule
                  customers={customers}
                  onRequestRiskOverride={handleRequestRiskOverride}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Customer 360 & cKYC"
                  requiredPermission="customers:read"
                  requiredRoles={['Branch Manager', 'Relationship Manager', 'Service Agent', 'Analyst']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'onboarding' && (
              canAccessOnboarding ? (
                <OnboardingModule
                  onNavigateToCustomer={(customerCode) => {
                    handleSelectModule('customers');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Digital Onboarding & KYC Workspace"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Operations', 'Compliance']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'documents' && (
              canAccessDocuments ? (
                <DocumentIntelligenceModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Banking Document Intelligence & Vault"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Operations', 'Compliance', 'Analyst']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'products' && (
              <ProductsModule
                onNavigateToCustomer={(customerCode) => {
                  setActiveModule('customers');
                }}
              />
            )}

            {activeModule === 'cases' && (
              canAccessCases ? (
                <CasesModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Service Cases & Customer Grievances"
                  requiredPermission="cases:manage"
                  requiredRoles={['Service Agent', 'Relationship Manager', 'Branch Manager']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'opportunities' && (
              canAccessOpportunities ? (
                <OpportunitiesModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Deals & Relationship Pipeline"
                  requiredPermission="opportunities:manage"
                  requiredRoles={['Relationship Manager', 'Branch Manager']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'tasks' && <TasksModule />}

            {activeModule === 'interactions' && (
              canAccessInteractions ? (
                <InteractionsModule
                  onNavigateToCustomer={(cId) => {
                    handleSelectModule('customers');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Customer Communication & Interaction Hub"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Service Agent', 'Analyst']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'intelligence' && (
              canAccessIntelligence ? (
                <RelationshipIntelligenceModule
                  onNavigateToModule={(mod) => handleSelectModule(mod)}
                  onNavigateToCustomer={(cif) => {
                    handleSelectModule('customers');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Relationship Intelligence Engine"
                  requiredPermission="intelligence:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'next-best-actions' && (
              canAccessNBA ? (
                <NextBestActionModule
                  onNavigateToCustomer={(customerId) => {
                    handleSelectModule('customers');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Next Best Action Engine"
                  requiredPermission="nba:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'opportunity-radar' && (
              canAccessRadar ? (
                <OpportunityRadarModule
                  onNavigateToCustomer={(customerId) => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToOpportunities={() => {
                    handleSelectModule('opportunities');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Customer Opportunity Radar"
                  requiredPermission="radar:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Administrator']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'relationship-twin' && (
              canAccessTwin ? (
                <RelationshipTwinModule
                  initialCustomerId={1}
                  onNavigateToCustomer={(cId) => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToModule={(mod) => {
                    handleSelectModule(mod as any);
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Relationship Digital Twin"
                  requiredPermission="intelligence:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'relationship-graph' && (
              canAccessGraph ? (
                <RelationshipGraphModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Relationship Graph & Network Intelligence"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'strategy-simulator' && (
              canAccessSimulator ? (
                <StrategySimulatorModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Relationship Strategy Simulator"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'agent' && (
              canAccessAgent ? (
                <AgentWorkspaceModule
                  onNavigateToCustomer={(_customerId) => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToModule={(mod) => {
                    handleSelectModule(mod as ModuleType);
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Controlled Banking Agent"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'journeys' && (
              canAccessJourneys ? (
                <JourneysModule
                  onNavigateToCustomer={(_customerId) => {
                    handleSelectModule('customers');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Customer Lifecycle Journeys"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Service Agent']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'groups' && (
              canAccessCustomers ? (
                <GroupsModule
                  onNavigateToCustomer={(_customerId) => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToGraph={(_grpId) => {
                    handleSelectModule('relationship-graph');
                  }}
                  onNavigateToJourney={(_jId) => {
                    handleSelectModule('journeys');
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Household & Business Group 360"
                  requiredPermission="customers:read"
                  requiredRoles={['Relationship Manager', 'Branch Manager', 'Analyst', 'Private Banking Officer']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'governance' && (
              canAccessGovernance ? (
                <GovernanceModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Trust & Governance Center"
                  requiredPermission="governance:view"
                  requiredRoles={['Administrator', 'Compliance Officer', 'Branch Operations Head', 'Relationship Manager', 'Auditor']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'operations' && (
              canAccessOperations ? (
                <OperationsModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Banking Operations Workspace"
                  requiredPermission="operations:view"
                  requiredRoles={['Administrator', 'Branch Operations Head', 'Maker L2', 'Relationship Manager', 'Compliance Officer']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'portfolio-intelligence' && (
              canAccessPortfolio ? (
                <PortfolioIntelligenceModule
                  onNavigateToCustomer={() => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToTwin={() => {
                    handleSelectModule('relationship-twin');
                  }}
                  onNavigateToModule={(mod) => {
                    handleSelectModule(mod as any);
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Portfolio Intelligence"
                  requiredPermission="portfolio:view"
                  requiredRoles={['Administrator', 'Branch Manager', 'Relationship Manager', 'Branch Operations Head', 'Compliance Officer']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'integrations' && (
              canAccessIntegrations ? (
                <IntegrationsModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Enterprise Integration & API Gateway"
                  requiredPermission="integrations:view"
                  requiredRoles={['Administrator', 'Branch Manager', 'Relationship Manager', 'Branch Operations Head', 'Compliance Officer', 'Operations']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'admin' && (
              canAccessAdmin ? (
                <AdminModule />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Enterprise Administration & Governance Center"
                  requiredPermission="admin:all"
                  requiredRoles={['Administrator']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'showcase' && (
              <ShowcaseModule onNavigate={(mod) => handleSelectModule(mod)} />
            )}

            {activeModule === 'copilot' && (
              <CopilotModule onNavigate={handleNavigatePath} />
            )}

            {activeModule === 'analytics' && (
              canAccessAnalytics ? (
                <AnalyticsModule
                  onNavigateToCustomer={(cifOrId) => {
                    handleSelectModule('customers');
                  }}
                  onNavigateToModule={(mod) => {
                    handleSelectModule(mod);
                  }}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Management Intelligence & Advanced Analytics"
                  requiredPermission="analytics:read"
                  requiredRoles={['Administrator', 'Branch Manager', 'Relationship Manager', 'Analyst']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'lending' && (
              canAccessLending ? (
                <LendingModule
                  loans={loans}
                  onRequestLimitRevision={handleRequestLimitRevision}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Lending & Advances Portfolio"
                  requiredPermission="loans:read"
                  requiredRoles={['Credit Officer', 'Branch Manager', 'Relationship Manager', 'Analyst']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'payments' && (
              canAccessPayments ? (
                <PaymentsSwitchModule
                  payments={payments}
                  onOpenNewTransaction={() => setIsNewTxnModalOpen(true)}
                  onNavigateToMakerChecker={() => setActiveModule('maker-checker')}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Payments Switch & High-Value Settlement"
                  requiredRoles={['Operations', 'Service Agent', 'Branch Manager']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'trade-finance' && (
              canAccessTradeFinance ? (
                <TradeFinanceModule
                  tradeItems={tradeItems}
                  onOpenNewLC={() => setIsNewTxnModalOpen(true)}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Trade Finance, Guarantees & Forex"
                  requiredRoles={['Operations', 'Relationship Manager', 'Branch Manager']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}

            {activeModule === 'maker-checker' && (
              <MakerCheckerModule
                pendingAuthorizations={pendingAuthorizations}
                onApprove={handleApproveAuthorization}
                onReject={handleRejectAuthorization}
              />
            )}

            {activeModule === 'audit-regulatory' && (
              canAccessAudit ? (
                <AuditRegulatoryModule
                  auditLogs={auditLogs}
                  metrics={metrics}
                  accounts={accounts}
                  payments={payments}
                  loans={loans}
                  tradeItems={tradeItems}
                  pendingAuthorizations={pendingAuthorizations}
                />
              ) : (
                <AccessRestrictedNotice
                  moduleName="Statutory Audit & Regulatory Reporting"
                  requiredPermission="audit:read"
                  requiredRoles={['Branch Manager', 'Operations', 'Analyst', 'Compliance']}
                  onGoBack={() => handleSelectModule('dashboard')}
                />
              )
            )}
          </div>
          </React.Suspense>
        </main>
      </div>

      {/* Enterprise Bottom Status Bar */}
      <SystemStatusBar />

      {/* Transaction & Operational Modals (Deferred & Suspense-wrapped) */}
      <React.Suspense fallback={null}>
        <NewTransactionModal
          isOpen={isNewTxnModalOpen}
          onClose={() => setIsNewTxnModalOpen(false)}
          accounts={accounts}
          onSubmitTransaction={handleCreateTransaction}
          officerName={user?.name || 'Deepak Nambiar'}
          officerEmployeeId={user?.employeeId || 'EMP-401928'}
          terminalId="TER-MUM-0104-D"
        />

        <AccountDetailModal
          isOpen={isAccountDetailModalOpen}
          account={selectedAccount}
          onClose={() => {
            setIsAccountDetailModalOpen(false);
            setSelectedAccount(null);
          }}
          onRequestStatusChange={handleRequestStatusChange}
          onRequestLienChange={(acc) => {
            setSelectedAccount(acc);
            setIsLienModalOpen(true);
          }}
        />

        <LienMarkModal
          isOpen={isLienModalOpen}
          account={selectedAccount}
          onClose={() => {
            setIsLienModalOpen(false);
            setSelectedAccount(null);
          }}
          onSubmitLien={handleSubmitLien}
        />

        {/* Global Slide-Over Copilot Drawer */}
        <CopilotDrawer onNavigate={handleNavigatePath} />

        {/* Global AI Banking Assistant Modal (Treasury & Knowledge) */}
        <AiBankingAssistantModal
          isOpen={isAiAssistantOpen}
          onClose={() => setIsAiAssistantOpen(false)}
        />
      </React.Suspense>

      {/* Floating Gemini Banking Copilot Launcher */}
      <button
        onClick={() => toggleDrawer()}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5 px-4 py-2 bg-[#142C45] hover:bg-[#101C2A] dark:bg-[#162638] dark:hover:bg-[#1C3045] text-white rounded-full shadow-2xl border border-[#168C83]/50 hover:border-[#168C83] transition-all hover:scale-105 cursor-pointer group"
        title="Open COREvia Gemini Banking Copilot (F10)"
      >
        <div className="w-6 h-6 rounded-full bg-[#168C83]/20 flex items-center justify-center border border-[#168C83]/40 group-hover:bg-[#168C83]/40 transition-colors">
          <Bot className="w-3.5 h-3.5 text-[#168C83] dark:text-[#2dd4c7]" />
        </div>
        <div className="flex flex-col items-start leading-tight pr-1">
          <span className="text-xs font-semibold">Banking Copilot</span>
          <span className="text-[9px] text-slate-300 dark:text-[#8194A8] font-mono">F10 · Enterprise</span>
        </div>
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MotionProvider>
          <ToastProvider>
            <CopilotProvider>
              <BankingWorkplace />
            </CopilotProvider>
          </ToastProvider>
        </MotionProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

