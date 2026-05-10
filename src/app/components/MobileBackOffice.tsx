import { useState } from 'react';
import {
  Home,
  FileText,
  Search,
  User,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  ChevronRight,
  Bell,
  Menu,
  TrendingUp,
  AlertCircle,
  Calendar,
  ArrowLeft,
  Send,
  RotateCcw,
  ArrowRight,
  Download,
  ZoomIn,
  ZoomOut,
  Maximize2,
  X,
  Eye,
  BarChart3,
  HelpCircle,
  Settings,
  LogOut,
  Lock,
  Mail,
  Phone,
  MessageSquare,
  FileBarChart,
  PieChart,
  TrendingDown,
  Grid,
  ChevronDown,
  Check,
  Users,
  Minimize2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart as RePieChart, Pie, Cell, LineChart, Line } from 'recharts';

type Application = {
  id: string;
  type: string;
  department: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'returned';
  applicantName?: string;
  priority?: 'high' | 'medium' | 'low';
  documents?: Document[];
};

type Document = {
  id: string;
  name: string;
  type: 'pdf' | 'image';
  size: string;
  url?: string;
};

type Notification = {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'assignment' | 'approval' | 'return' | 'system';
};

type Screen = 'dashboard' | 'applications' | 'search' | 'profile' | 'notifications' | 'reports' | 'help' | 'more' | 'login';
type Language = 'km' | 'en';

const translations = {
  km: {
    // Auth
    loginTitle: 'ប្រព័ន្ធគ្រប់គ្រង',
    loginSubtitle: 'ចូលប្រើប្រាស់ដើម្បីបន្ត',
    emailPlaceholder: 'បញ្ចូលអ៊ីម៉ែល...',
    passwordPlaceholder: 'បញ្ចូលពាក្យសម្ងាត់...',
    loginButton: 'ចូលប្រើប្រាស់',
    forgotPassword: 'ភ្លេចពាក្យសម្ងាត់?',

    // Navigation
    home: 'ទំព័រដើម',
    applications: 'សំណើ',
    search: 'ស្វែងរក',
    profile: 'ប្រវត្តិរូប',
    more: 'ផ្សេងៗ',

    // Dashboard
    pending: 'កំពុងរង់ចាំ',
    approved: 'បានអនុម័ត',
    rejected: 'បានបដិសេធ',
    returned: 'ត្រឡប់មកវិញ',
    all: 'ទាំងអស់',
    total: 'សរុប',
    recentActivity: 'សកម្មភាពថ្មីៗ',
    todayProgress: 'ថ្ងៃនេះ',
    urgent: 'បន្ទាន់',
    needsReview: 'ចាំបាច់ត្រូវពិនិត្យបន្ទាន់',
    new: 'ថ្មី',
    viewReports: 'មើលរបាយការណ៍',
    viewMore: 'មើលបន្ថែម',
    viewLess: 'បិទ',

    // Actions
    approve: 'អនុម័ត',
    approveNext: 'អនុម័តបន្ត',
    returnToUser: 'ត្រឡប់ទៅអ្នកដាក់ពាក្យ',
    transfer: 'ផ្ទេរសំណើ',
    reject: 'បដិសេធសំណើ',

    // Application Detail
    applicationNumber: '{t.applicationNumber}',
    applicantInfo: '{t.applicantInfo}',
    name: 'ឈ្មោះ',
    applicationType: 'ប្រភេទសំណើ',
    department: 'នាយកដ្ឋាន',
    date: 'កាលបរិច្ឆេទ',
    attachedDocuments: '{t.attachedDocuments}',
    timeline: '{t.timeline}',
    received: 'បានទទួលសំណើ',
    reviewing: 'កំពុងពិនិត្យ',
    waitingApproval: 'រង់ចាំការអនុម័ត',
    backButton: 'ត្រឡប់ក្រោយ',

    // Search
    searchPlaceholder: 'ស្វែងរក{t.applicationNumber} ឬឈ្មោះ...',
    recentSearches: 'ស្វែងរកថ្មីៗ',

    // Notifications
    notifications: 'ការជូនដំណឹង',
    markAllRead: 'អានទាំងអស់',
    unread: 'មិនទាន់បានអាន',

    // Reports
    reports: 'របាយការណ៍',
    downloadReport: 'ទាញយករបាយការណ៍',
    statusDistribution: 'ចែកចាយតាមស្ថានភាព',
    monthlyActivity: 'សកម្មភាពប្រចាំខែ',

    // Profile
    officerInfo: 'ព័ត៌មានមន្ត្រី',
    settings: 'ការកំណត់',
    editProfile: 'កែប្រែព័ត៌មាន',
    language: 'ភាសា',
    preferences: 'ការកំណត់ផ្ទាល់ខ្លួន',
    help: 'ជំនួយ & គាំទ្រ',
    logout: 'ចាកចេញ',

    // Help
    needHelp: 'តើអ្នកត្រូវការជំនួយ?',
    weAreHere: 'យើងនៅទីនេះដើម្បីជួយអ្នក ២៤/៧',
    faq: 'សំណួរញឹកញាប់',
    contactUs: 'ទាក់ទងយើង',
    phone: 'ទូរស័ព្ទ',
    email: 'អ៊ីម៉ែល',
    chat: 'ជជែក',
    chatWithUs: 'ជជែកបន្តផ្ទាល់ជាមួយយើង',
    appVersion: 'កំណែប្រព័ន្ធ',

    // More
    features: 'មុខងារ',
    comingSoon: 'មកដល់ឆាប់ៗ',
    advancedDashboard: 'ផ្ទាំងគ្រប់គ្រងកម្រិតខ្ពស់',
    fileManagement: 'គ្រប់គ្រងឯកសារ',
    teamManagement: 'គ្រប់គ្រងក្រុម',
    advancedSettings: 'ការកំណត់កម្រិតខ្ពស់'
  },
  en: {
    // Auth
    loginTitle: 'Management System',
    loginSubtitle: 'Login to continue',
    emailPlaceholder: 'Enter email...',
    passwordPlaceholder: 'Enter password...',
    loginButton: 'Login',
    forgotPassword: 'Forgot password?',

    // Navigation
    home: 'Home',
    applications: 'Applications',
    search: 'Search',
    profile: 'Profile',
    more: 'More',

    // Dashboard
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    returned: 'Returned',
    all: 'All',
    total: 'Total',
    recentActivity: 'Recent Activity',
    todayProgress: 'Today',
    urgent: 'Urgent',
    needsReview: 'Needs Urgent Review',
    new: 'New',
    viewReports: 'View Reports',
    viewMore: 'View More',
    viewLess: 'Show Less',

    // Actions
    approve: 'Approve',
    approveNext: 'Approve & Forward',
    returnToUser: 'Return to Applicant',
    transfer: 'Transfer',
    reject: 'Reject Application',

    // Application Detail
    applicationNumber: 'Application No.',
    applicantInfo: 'Applicant Information',
    name: 'Name',
    applicationType: 'Application Type',
    department: 'Department',
    date: 'Date',
    attachedDocuments: 'Attached Documents',
    timeline: 'Process Timeline',
    received: 'Application Received',
    reviewing: 'Under Review',
    waitingApproval: 'Waiting for Approval',
    backButton: 'Back',

    // Search
    searchPlaceholder: 'Search by number or name...',
    recentSearches: 'Recent Searches',

    // Notifications
    notifications: 'Notifications',
    markAllRead: 'Mark All Read',
    unread: 'unread',

    // Reports
    reports: 'Reports',
    downloadReport: 'Download Report',
    statusDistribution: 'Status Distribution',
    monthlyActivity: 'Monthly Activity',

    // Profile
    officerInfo: 'Officer Information',
    settings: 'Settings',
    editProfile: 'Edit Profile',
    language: 'Language',
    preferences: 'Preferences',
    help: 'Help & Support',
    logout: 'Logout',

    // Help
    needHelp: 'Need Help?',
    weAreHere: 'We are here to help you 24/7',
    faq: 'Frequently Asked Questions',
    contactUs: 'Contact Us',
    phone: 'Phone',
    email: 'Email',
    chat: 'Chat',
    chatWithUs: 'Chat with us directly',
    appVersion: 'App Version',

    // More
    features: 'Features',
    comingSoon: 'Coming Soon',
    advancedDashboard: 'Advanced Dashboard',
    fileManagement: 'File Management',
    teamManagement: 'Team Management',
    advancedSettings: 'Advanced Settings'
  }
};

const mockApplications: Application[] = [
  {
    id: '00001/6',
    type: 'សំណើសុំ លិខិត ប',
    department: 'អគ្គនាយកដ្ឋានរដ្ឋបាល',
    submittedDate: '30-04-2026',
    status: 'pending',
    applicantName: 'សុខ វណ្ណា',
    priority: 'high',
    documents: [
      { id: '1', name: 'ឯកសារអត្តសញ្ញាណប័ណ្ណ.pdf', type: 'pdf', size: '245 KB' },
      { id: '2', name: 'ពាក្យសុំសំណើ.pdf', type: 'pdf', size: '180 KB' },
      { id: '3', name: 'រូបថត.jpg', type: 'image', size: '420 KB' }
    ]
  },
  {
    id: '00001/2',
    type: 'សំណើសុំ លិខិត ប',
    department: 'អគ្គនាយកដ្ឋានរដ្ឋបាល',
    submittedDate: '29-04-2026',
    status: 'pending',
    applicantName: 'ចាន់ សុផល',
    priority: 'medium',
    documents: [
      { id: '4', name: 'ឯកសារអត្តសញ្ញាណប័ណ្ណ.pdf', type: 'pdf', size: '230 KB' },
      { id: '5', name: 'ពាក្យសុំ.pdf', type: 'pdf', size: '150 KB' }
    ]
  },
  {
    id: '00001/1',
    type: 'សំណើសុំ លិខិត ប',
    department: 'ថ្នាក់ជាតិនៃការងារ និងការបណ្ដុះបណ្ដាល',
    submittedDate: '29-04-2026',
    status: 'approved',
    applicantName: 'សុខ មករា',
    priority: 'low',
    documents: [
      { id: '6', name: 'ឯកសារគាំទ្រ.pdf', type: 'pdf', size: '320 KB' }
    ]
  },
  {
    id: '00001/8',
    type: 'សំណើសុំ លិខិត ប',
    department: 'អគ្គនាយកដ្ឋានរដ្ឋបាល',
    submittedDate: '29-04-2026',
    status: 'pending',
    applicantName: 'ពេជ្រ សុវណ្ណ',
    priority: 'medium',
    documents: [
      { id: '7', name: 'ឯកសារផ្សេងៗ.pdf', type: 'pdf', size: '280 KB' }
    ]
  },
  {
    id: '00001/4',
    type: 'សំណើសុំ លិខិត ប',
    department: 'អគ្គនាយកដ្ឋានរដ្ឋបាល',
    submittedDate: '29-04-2026',
    status: 'returned',
    applicantName: 'ឈុន សុធា',
    priority: 'low',
    documents: [
      { id: '8', name: 'ឯកសារ.pdf', type: 'pdf', size: '190 KB' }
    ]
  }
];

const mockNotifications: Notification[] = [
  {
    id: '1',
    title: 'សំណើថ្មីត្រូវបានចាត់តាំង',
    message: 'សំណើលេខ 00001/6 ត្រូវបានចាត់តាំងឱ្យអ្នកពិនិត្យ',
    timestamp: '5 នាទីមុន',
    read: false,
    type: 'assignment'
  },
  {
    id: '2',
    title: 'សំណើត្រូវបានអនុម័ត',
    message: 'សំណើលេខ 00001/1 ត្រូវបានអនុម័តដោយអ្នកគ្រប់គ្រង',
    timestamp: '1 ម៉ោងមុន',
    read: false,
    type: 'approval'
  },
  {
    id: '3',
    title: 'សំណើត្រូវបានត្រឡប់មកវិញ',
    message: 'សំណើលេខ 00001/4 ត្រូវបានត្រឡប់មកវិញសម្រាប់កែប្រែបន្ថែម',
    timestamp: '2 ម៉ោងមុន',
    read: false,
    type: 'return'
  },
  {
    id: '4',
    title: 'ការធ្វើបច្ចុប្បន្នភាពប្រព័ន្ធ',
    message: 'ប្រព័ន្ធនឹងត្រូវបានថែទាំនៅថ្ងៃស្អែក',
    timestamp: '3 ម៉ោងមុន',
    read: true,
    type: 'system'
  },
  {
    id: '5',
    title: 'សំណើថ្មី 3 ត្រូវបានចាត់តាំង',
    message: 'អ្នកមានសំណើថ្មី 3 ត្រូវបានចាត់តាំងថ្ងៃនេះ',
    timestamp: 'ម្សិលមិញ',
    read: true,
    type: 'assignment'
  }
];

export default function MobileBackOffice() {
  const [activeScreen, setActiveScreen] = useState<Screen>('login');
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'returned'>('all');
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);
  const [documentZoom, setDocumentZoom] = useState(100);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [language, setLanguage] = useState<Language>('km');
  const [showMoreStats, setShowMoreStats] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const t = translations[language];

  const filteredApplications = mockApplications.filter(app =>
    filterStatus === 'all' ? true : app.status === filterStatus
  );

  const stats = {
    total: mockApplications.length,
    pending: mockApplications.filter(a => a.status === 'pending').length,
    approved: mockApplications.filter(a => a.status === 'approved').length,
    rejected: mockApplications.filter(a => a.status === 'rejected').length,
    returned: mockApplications.filter(a => a.status === 'returned').length
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogin = () => {
    setIsAuthenticated(true);
    setActiveScreen('dashboard');
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setActiveScreen('login');
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const renderDashboard = () => (
    <div className="flex-1 overflow-auto pb-20 bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center">
              <Home className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs opacity-80">{language === 'km' ? 'អធិការកិច្ច' : 'Government'}</p>
              <h1 className="font-semibold text-base">{t.loginTitle}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveScreen('notifications')}
              className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center relative active:bg-white/30 transition-colors"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveScreen('profile')}
              className="w-9 h-9 bg-white/20 rounded-xl flex items-center justify-center active:bg-white/30 transition-colors"
            >
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 pt-4 pb-3">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setActiveScreen('reports')}
            className="bg-white rounded-xl shadow-sm p-4 active:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center mb-2">
              <BarChart3 className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-sm font-semibold text-gray-900">{t.reports}</p>
            <p className="text-xs text-gray-500 mt-0.5">{t.viewReports}</p>
          </button>
          <button
            onClick={() => setActiveScreen('applications')}
            className="bg-white rounded-xl shadow-sm p-4 active:bg-gray-50 transition-colors"
          >
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-2">
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-sm font-semibold text-gray-900">{t.all} {t.applications}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stats.total} {language === 'km' ? 'សំណើ' : 'items'}</p>
          </button>
        </div>
      </div>

      {/* Statistics Section */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900">{language === 'km' ? 'ស្ថានភាពសំណើ' : 'Application Status'}</h3>
          <button
            onClick={() => setShowMoreStats(!showMoreStats)}
            className="text-xs text-green-600 font-medium flex items-center gap-1 active:opacity-70"
          >
            {showMoreStats ? t.viewLess : t.viewMore}
            <ChevronRight className={`w-3 h-3 transition-transform ${showMoreStats ? 'rotate-90' : ''}`} />
          </button>
        </div>
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-xl">
              <div className="w-10 h-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">{t.pending}</p>
                <p className="text-xl font-bold text-gray-900">{stats.pending}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-xs text-gray-600">{t.approved}</p>
                <p className="text-xl font-bold text-gray-900">{stats.approved}</p>
              </div>
            </div>
            {showMoreStats && (
              <>
                <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-xl">
                  <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                    <RotateCcw className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">{t.returned}</p>
                    <p className="text-xl font-bold text-gray-900">{stats.returned}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                  <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
                    <XCircle className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-600">{t.rejected}</p>
                    <p className="text-xl font-bold text-gray-900">{stats.rejected}</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Today's Progress */}
      <div className="px-4 pb-3">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <h3 className="text-sm font-semibold text-gray-900">{t.todayProgress}</h3>
            </div>
            <span className="px-2.5 py-1 bg-green-50 text-green-700 rounded-lg text-xs font-medium">
              +12 {t.new}
            </span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-green-600 rounded-full transition-all" style={{ width: '65%' }} />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-500">{language === 'km' ? 'ដំណើរការ 65%' : '65% Complete'}</p>
            <p className="text-xs font-medium text-gray-900">8/12 {language === 'km' ? 'បានពិនិត្យ' : 'reviewed'}</p>
          </div>
        </div>
      </div>

      {/* Priority Applications */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-gray-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-orange-500" />
            {t.needsReview}
          </h3>
        </div>
        {mockApplications.filter(a => a.priority === 'high' && a.status === 'pending').map(app => (
          <motion.button
            key={app.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setSelectedApp(app);
              setActiveScreen('applications');
            }}
            className="w-full bg-white rounded-xl shadow-sm p-4 mb-3 border-l-4 border-orange-500 active:shadow-md transition-shadow text-left"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 text-sm mb-1 truncate">{app.type}</p>
                <p className="text-xs text-gray-500">{app.applicantName}</p>
              </div>
              <span className="px-2 py-0.5 bg-orange-50 text-orange-600 rounded-lg text-[11px] font-medium ml-2 flex-shrink-0">
                {t.urgent}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {app.submittedDate}
              </span>
              <ChevronRight className="w-4 h-4" />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );

  const renderApplicationList = () => (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="p-4 border-b border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-semibold text-gray-900">{t.applications}</h1>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center active:bg-gray-200 transition-colors"
            >
              <Filter className="w-4 h-4 text-gray-700" />
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Filter Pills */}
        <AnimatePresence>
          {showFilter && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="p-4 flex gap-2 overflow-x-auto scrollbar-hide">
                {(['all', 'pending', 'approved', 'rejected', 'returned'] as const).map(status => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors ${
                      filterStatus === status
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {status === 'all' && t.all}
                    {status === 'pending' && t.pending}
                    {status === 'approved' && t.approved}
                    {status === 'rejected' && t.rejected}
                    {status === 'returned' && t.returned}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Application Cards */}
      <div className="flex-1 overflow-auto p-4 pb-20">
        {filteredApplications.map((app, index) => (
          <motion.div
            key={app.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setSelectedApp(app)}
            className="bg-white rounded-2xl shadow-sm p-4 mb-3 active:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-gray-900">#{app.id}</span>
                  {app.priority === 'high' && (
                    <span className="w-2 h-2 bg-orange-500 rounded-full" />
                  )}
                </div>
                <p className="text-sm text-gray-900 mb-1">{app.type}</p>
                <p className="text-xs text-gray-500">{app.applicantName}</p>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                app.status === 'approved' ? 'bg-green-50 text-green-700' :
                app.status === 'rejected' ? 'bg-red-50 text-red-700' :
                'bg-orange-50 text-orange-700'
              }`}>
                {app.status === 'pending' && t.pending}
                {app.status === 'approved' && t.approved}
                {app.status === 'rejected' && t.rejected}
                {app.status === 'returned' && t.returned}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
              <span className="flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {app.department}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                {app.submittedDate}
              </span>
            </div>

            {app.status === 'pending' && (
              <div className="flex gap-2">
                <button className="flex-1 py-2 bg-green-600 text-white rounded-xl font-medium text-sm flex items-center justify-center gap-1 active:bg-green-700">
                  <CheckCircle className="w-4 h-4" />
                  អនុញ្ញាត
                </button>
                <button className="flex-1 py-2 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm flex items-center justify-center gap-1 active:bg-gray-200">
                  <XCircle className="w-4 h-4" />
                  បដិសេធ
                </button>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderApplicationDetail = () => {
    if (!selectedApp) return null;

    return (
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Header */}
        <div className="bg-green-600 text-white p-4">
          <button
            onClick={() => setSelectedApp(null)}
            className="mb-4 flex items-center gap-2 text-sm"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
{t.backButton}
          </button>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs opacity-90 mb-1">{t.applicationNumber}</p>
              <h1 className="text-2xl font-bold">#{selectedApp.id}</h1>
            </div>
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
              selectedApp.status === 'pending' ? 'bg-yellow-500 text-yellow-900' :
              selectedApp.status === 'approved' ? 'bg-green-400 text-green-900' :
              selectedApp.status === 'rejected' ? 'bg-red-400 text-red-900' :
              'bg-orange-400 text-orange-900'
            }`}>
              {selectedApp.status === 'pending' && 'កំពុងរង់ចាំ'}
              {selectedApp.status === 'approved' && 'បានអនុម័ត'}
              {selectedApp.status === 'rejected' && 'បានបដិសេធ'}
              {selectedApp.status === 'returned' && 'ត្រឡប់មកវិញ'}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 pb-32">
          {/* Applicant Info */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">{t.applicantInfo}</h3>
            <div className="space-y-2">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">{t.name}</span>
                <span className="text-sm font-medium text-gray-900">{selectedApp.applicantName}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">{t.applicationType}</span>
                <span className="text-sm font-medium text-gray-900">{selectedApp.type}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-600">{t.department}</span>
                <span className="text-sm font-medium text-gray-900 text-right">{selectedApp.department}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-sm text-gray-600">{t.date}</span>
                <span className="text-sm font-medium text-gray-900">{selectedApp.submittedDate}</span>
              </div>
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-2xl shadow-sm p-4 mb-4">
            <h3 className="font-semibold text-gray-900 mb-3">{t.attachedDocuments}</h3>
            <div className="space-y-2">
              {selectedApp.documents?.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDocument(doc)}
                  className="w-full flex items-center gap-3 p-3 bg-gray-50 rounded-xl active:bg-gray-100"
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    doc.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'
                  }`}>
                    {doc.type === 'pdf' ? (
                      <FileText className="w-5 h-5 text-red-600" />
                    ) : (
                      <Eye className="w-5 h-5 text-blue-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-medium text-gray-900 truncate">{doc.name}</p>
                    <p className="text-xs text-gray-500">{doc.size}</p>
                  </div>
                  <Eye className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">{t.timeline}</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="w-0.5 h-full bg-gray-200 mt-2" />
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900">{t.received}</p>
                  <p className="text-xs text-gray-500 mt-1">{selectedApp.submittedDate} 09:30</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-4 h-4 text-blue-600" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{t.reviewing}</p>
                  <p className="text-xs text-gray-500 mt-1">{t.waitingApproval}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        {selectedApp.status === 'pending' && (
          <div className="absolute bottom-20 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
            <div className="p-4 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <button className="py-3 bg-green-600 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 active:bg-green-700 text-sm shadow-sm">
                  <CheckCircle className="w-4 h-4" />
                  {t.approve}
                </button>
                <button className="py-3 bg-blue-600 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 active:bg-blue-700 text-sm shadow-sm">
                  <ArrowRight className="w-4 h-4" />
                  {t.approveNext}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button className="py-3 bg-orange-500 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 active:bg-orange-600 text-sm shadow-sm">
                  <RotateCcw className="w-4 h-4" />
                  {t.returnToUser}
                </button>
                <button className="py-3 bg-purple-600 text-white rounded-xl font-medium flex items-center justify-center gap-1.5 active:bg-purple-700 text-sm shadow-sm">
                  <Send className="w-4 h-4" />
                  {t.transfer}
                </button>
              </div>
              <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-xl font-medium flex items-center justify-center gap-1.5 active:bg-gray-200 text-sm">
                <XCircle className="w-4 h-4" />
                {t.reject}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderLogin = () => (
    <div className="flex-1 flex flex-col bg-gradient-to-br from-green-600 to-green-700 p-6">
      {/* Language Switcher */}
      <div className="flex justify-end">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-1 flex gap-1">
          <button
            onClick={() => setLanguage('km')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              language === 'km' ? 'bg-white text-green-600' : 'text-white'
            }`}
          >
            ខ្មែរ
          </button>
          <button
            onClick={() => setLanguage('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              language === 'en' ? 'bg-white text-green-600' : 'text-white'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center">
        <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mb-5 shadow-lg">
          <Lock className="w-10 h-10 text-green-600" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{t.loginTitle}</h1>
        <p className="text-white/80 mb-10 text-sm">{t.loginSubtitle}</p>

        <div className="w-full max-w-sm space-y-3.5">
          <div>
            <label className="text-white text-xs mb-2 block opacity-90">
              {language === 'km' ? 'អ៊ីម៉ែល ឬលេខទូរស័ព្ទ' : 'Email or Phone'}
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600" />
              <input
                type="text"
                placeholder={t.emailPlaceholder}
                className="w-full pl-11 pr-4 py-3.5 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="text-white text-xs mb-2 block opacity-90">
              {language === 'km' ? 'ពាក្យសម្ងាត់' : 'Password'}
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-green-600" />
              <input
                type="password"
                placeholder={t.passwordPlaceholder}
                className="w-full pl-11 pr-4 py-3.5 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-sm"
              />
            </div>
          </div>

          <button
            onClick={handleLogin}
            className="w-full py-3.5 bg-white text-green-600 rounded-xl font-semibold active:scale-98 transition-transform shadow-lg text-sm"
          >
            {t.loginButton}
          </button>

          <button className="w-full py-2 text-white/80 text-xs">
            {t.forgotPassword}
          </button>
        </div>
      </div>

      <div className="text-center">
        <p className="text-white/60 text-xs">
          {language === 'km' ? 'រដ្ឋាភិបាលកម្ពុជា' : 'Royal Government of Cambodia'} © 2026
        </p>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveScreen('dashboard')}
              className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center active:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-gray-700" />
            </button>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">{t.notifications}</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-gray-500">{unreadCount} {t.unread}</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-sm text-green-600 font-medium active:opacity-70"
            >
              {t.markAllRead}
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="flex-1 overflow-auto p-4">
        {notifications.map((notification) => (
          <motion.button
            key={notification.id}
            whileTap={{ scale: 0.98 }}
            onClick={() => markNotificationAsRead(notification.id)}
            className={`w-full text-left mb-3 p-4 rounded-2xl shadow-sm transition-colors ${
              notification.read ? 'bg-white' : 'bg-green-50 border-l-4 border-green-600'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                notification.type === 'assignment' ? 'bg-blue-100' :
                notification.type === 'approval' ? 'bg-green-100' :
                notification.type === 'return' ? 'bg-orange-100' :
                'bg-gray-100'
              }`}>
                {notification.type === 'assignment' && <FileText className="w-5 h-5 text-blue-600" />}
                {notification.type === 'approval' && <CheckCircle className="w-5 h-5 text-green-600" />}
                {notification.type === 'return' && <RotateCcw className="w-5 h-5 text-orange-600" />}
                {notification.type === 'system' && <AlertCircle className="w-5 h-5 text-gray-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-medium text-gray-900 text-sm">{notification.title}</h3>
                  {!notification.read && (
                    <div className="w-2 h-2 bg-green-600 rounded-full flex-shrink-0 mt-1" />
                  )}
                </div>
                <p className="text-sm text-gray-600 mb-2">{notification.message}</p>
                <p className="text-xs text-gray-500">{notification.timestamp}</p>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );

  const renderReports = () => {
    const chartData = [
      { name: 'មករា', pending: 24, approved: 45, rejected: 8 },
      { name: 'កុម្ភៈ', pending: 31, approved: 52, rejected: 12 },
      { name: 'មីនា', pending: 28, approved: 48, rejected: 9 },
      { name: 'មេសា', pending: 35, approved: 61, rejected: 15 },
      { name: 'ឧសភា', pending: 22, approved: 38, rejected: 7 }
    ];

    const pieData = [
      { name: 'កំពុងរង់ចាំ', value: stats.pending, color: '#EAB308' },
      { name: 'បានអនុម័ត', value: stats.approved, color: '#16A34A' },
      { name: 'បានបដិសេធ', value: stats.rejected, color: '#DC2626' },
      { name: 'ត្រឡប់មកវិញ', value: stats.returned, color: '#F97316' }
    ];

    return (
      <div className="flex-1 flex flex-col bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm p-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setActiveScreen('dashboard')}
              className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center active:bg-gray-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-gray-700" />
            </button>
            <h1 className="text-xl font-semibold text-gray-900">{t.reports}</h1>
          </div>

          {/* Date Filter */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {(language === 'km' ? ['ថ្ងៃនេះ', 'សប្តាហ៍នេះ', 'ខែនេះ', 'ឆ្នាំនេះ'] : ['Today', 'This Week', 'This Month', 'This Year']).map((period) => (
              <button
                key={period}
                className="px-4 py-2 bg-gray-100 rounded-xl text-xs font-medium whitespace-nowrap active:bg-gray-200 transition-colors"
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 pb-20">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2">
                <TrendingUp className="w-4 h-4 text-green-600" />
                <p className="text-xs text-gray-600">សរុប</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              <p className="text-xs text-green-600 mt-1">+12% ពីខែមុន</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-yellow-600" />
                <p className="text-xs text-gray-600">រង់ចាំ</p>
              </div>
              <p className="text-2xl font-bold text-gray-900">{stats.pending}</p>
              <p className="text-xs text-yellow-600 mt-1">ត្រូវការពិនិត្យ</p>
            </div>
          </div>

          {/* Pie Chart */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">{t.statusDistribution}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RePieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {pieData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-gray-600">{item.name}: {item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bar Chart */}
          <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">{t.monthlyActivity}</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" style={{ fontSize: '12px' }} />
                <YAxis style={{ fontSize: '12px' }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="pending" fill="#EAB308" name="រង់ចាំ" />
                <Bar dataKey="approved" fill="#16A34A" name="អនុម័ត" />
                <Bar dataKey="rejected" fill="#DC2626" name="បដិសេធ" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Export Button */}
          <button className="w-full py-3 bg-green-600 text-white rounded-xl font-medium flex items-center justify-center gap-2 active:bg-green-700 shadow-sm text-sm">
            <Download className="w-4 h-4" />
            {t.downloadReport}
          </button>
        </div>
      </div>
    );
  };

  const renderHelp = () => (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm p-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveScreen('dashboard')}
            className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center active:bg-gray-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-gray-700" />
          </button>
          <h1 className="text-xl font-semibold text-gray-900">{t.help}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20">
        {/* Quick Help */}
        <div className="bg-gradient-to-br from-green-600 to-green-700 rounded-xl p-6 text-white mb-4">
          <HelpCircle className="w-10 h-10 mb-3" />
          <h2 className="text-lg font-semibold mb-2">{t.needHelp}</h2>
          <p className="text-sm opacity-90">{t.weAreHere}</p>
        </div>

        {/* FAQ */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">{t.faq}</h3>
          <div className="space-y-2">
            {[
              { q: 'របៀបពិនិត្យសំណើ?', a: 'ចុចលើសំណើ ហើយពិនិត្យឯកសារ បន្ទាប់មកជ្រើសរើសសកម្មភាព' },
              { q: 'របៀបត្រឡប់សំណើទៅអ្នកដាក់ពាក្យ?', a: 'ប្រើប៊ូតុង "ត្រឡប់ទៅអ្នកដាក់ពាក្យ" ក្នុងផ្ទាំងសកម្មភាព' },
              { q: 'របៀបទាញយករបាយការណ៍?', a: 'ទៅកាន់ផ្នែករបាយការណ៍ ហើយចុច "ទាញយករបាយការណ៍"' }
            ].map((item, i) => (
              <button key={i} className="w-full bg-white rounded-xl p-4 text-left shadow-sm active:bg-gray-50">
                <h4 className="font-medium text-gray-900 mb-1 text-sm">{item.q}</h4>
                <p className="text-xs text-gray-600">{item.a}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Contact Options */}
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">{t.contactUs}</h3>
          <div className="space-y-2">
            <button className="w-full flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-sm active:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <Phone className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-gray-900 text-sm">{t.phone}</p>
                <p className="text-xs text-gray-600">023 123 456</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-sm active:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-gray-900 text-sm">{t.email}</p>
                <p className="text-xs text-gray-600">support@gov.kh</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>

            <button className="w-full flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-sm active:bg-gray-50 transition-colors">
              <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex-1 text-left">
                <p className="font-medium text-gray-900 text-sm">{t.chat}</p>
                <p className="text-xs text-gray-600">{t.chatWithUs}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          </div>
        </div>

        {/* App Version */}
        <div className="bg-white rounded-xl p-4 text-center">
          <p className="text-xs text-gray-600 mb-1">{t.appVersion}</p>
          <p className="font-medium text-gray-900 text-sm">1.0.0 (2026)</p>
        </div>
      </div>
    </div>
  );

  const renderMore = () => (
    <div className="flex-1 flex flex-col bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-5 pb-6 rounded-b-3xl">
        <h1 className="text-xl font-semibold mb-2">{t.more}</h1>
        <p className="text-sm opacity-90">{language === 'km' ? 'មុខងារ និងការកំណត់បន្ថែម' : 'Features & Settings'}</p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-4 pb-20 -mt-3">
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{t.features}</h3>
          </div>
          {[
            { icon: FileBarChart, label: t.reports, color: 'text-green-600', screen: 'reports' as Screen },
            { icon: HelpCircle, label: t.help, color: 'text-blue-600', screen: 'help' as Screen },
            { icon: Bell, label: t.notifications, color: 'text-purple-600', screen: 'notifications' as Screen }
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => setActiveScreen(item.screen)}
              className="w-full flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 active:bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 ${item.color.replace('text', 'bg').replace('600', '100')} rounded-xl flex items-center justify-center`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{language === 'km' ? 'មុខងារកំពុងអភិវឌ្ឍ' : 'In Development'}</h3>
          </div>
          {[
            { icon: Grid, label: t.advancedDashboard, badge: t.comingSoon },
            { icon: FileText, label: t.fileManagement, badge: t.comingSoon },
            { icon: Users, label: t.teamManagement, badge: t.comingSoon },
            { icon: Settings, label: t.advancedSettings, badge: t.comingSoon }
          ].map((item, i) => (
            <div
              key={i}
              className="w-full flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 opacity-60"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-gray-400" />
                </div>
                <span className="text-sm font-medium text-gray-600">{item.label}</span>
              </div>
              <span className="text-[10px] px-2 py-1 bg-gray-100 text-gray-500 rounded-lg font-medium">
                {item.badge}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium flex items-center justify-center gap-2 active:bg-red-100 transition-colors text-sm"
        >
          <LogOut className="w-4 h-4" />
          {t.logout}
        </button>
      </div>
    </div>
  );

  const renderProfile = () => (
    <div className="flex-1 overflow-auto pb-20 bg-gray-50">
      <div className="bg-gradient-to-br from-green-600 to-green-700 text-white p-5 pb-10 rounded-b-3xl">
        <h1 className="text-lg font-semibold mb-5">{t.officerInfo}</h1>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center overflow-hidden">
            <User className="w-8 h-8" />
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">{language === 'km' ? 'គង់ សុវណ្ណ' : 'Kong Sovann'}</h2>
            <p className="text-sm opacity-90">{language === 'km' ? 'មន្ត្រីពិនិត្យសំណើ' : 'Application Officer'}</p>
            <p className="text-xs opacity-75 mt-1">ID: OFF-2026-001</p>
          </div>
        </div>
      </div>

      <div className="p-4 -mt-4">
        {/* Language Preference */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{t.language}</h3>
          </div>
          <div className="p-4">
            <div className="flex gap-2">
              <button
                onClick={() => setLanguage('km')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  language === 'km'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                ខ្មែរ (KM)
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  language === 'en'
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                English (EN)
              </button>
            </div>
          </div>
        </div>

        {/* User Preferences */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{t.preferences}</h3>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-purple-100 rounded-xl flex items-center justify-center">
                  <Bell className="w-4 h-4 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{t.notifications}</p>
                  <p className="text-xs text-gray-500">
                    {notificationsEnabled
                      ? (language === 'km' ? 'បើកដំណើរការ' : 'Enabled')
                      : (language === 'km' ? 'បិទដំណើរការ' : 'Disabled')}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`relative w-12 h-7 rounded-full transition-colors ${
                  notificationsEnabled ? 'bg-green-600' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                    notificationsEnabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-3">
          <div className="p-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">{t.settings}</h3>
          </div>
          {[
            { icon: User, label: t.editProfile, color: 'text-blue-600', screen: null },
            { icon: Settings, label: language === 'km' ? 'ការកំណត់កម្រិតខ្ពស់' : 'Advanced Settings', color: 'text-gray-600', screen: null },
            { icon: HelpCircle, label: t.help, color: 'text-orange-600', screen: 'help' as Screen }
          ].map((item, i) => (
            <button
              key={i}
              onClick={() => item.screen && setActiveScreen(item.screen)}
              className="w-full flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 active:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 ${item.color.replace('text', 'bg').replace('600', '100')} rounded-xl flex items-center justify-center`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <span className="text-sm font-medium text-gray-900">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </button>
          ))}
        </div>

        <button
          onClick={handleLogout}
          className="w-full py-3 bg-red-50 text-red-600 rounded-xl font-medium text-sm flex items-center justify-center gap-2 active:bg-red-100 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          {t.logout}
        </button>
      </div>
    </div>
  );

  const renderDocumentPreview = () => {
    if (!selectedDocument) return null;

    return (
      <div className="fixed inset-0 bg-black/90 z-50 flex flex-col">
        {/* Header */}
        <div className="bg-black/50 backdrop-blur-sm p-4 flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium truncate text-sm">{selectedDocument.name}</p>
            <p className="text-white/60 text-xs">{selectedDocument.size}</p>
          </div>
          <button
            onClick={() => setSelectedDocument(null)}
            className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center ml-3"
          >
            <X className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Document Display */}
        <div className="flex-1 overflow-auto flex items-center justify-center p-4">
          {selectedDocument.type === 'pdf' ? (
            <div className="w-full max-w-2xl bg-white rounded-lg p-8">
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">ឯកសារ PDF</p>
                <p className="text-sm text-gray-500">{selectedDocument.name}</p>
                <p className="text-xs text-gray-400 mt-4">
                  ការមើលជាមុន PDF នឹងត្រូវបានបង្ហាញនៅទីនេះ
                </p>
              </div>
            </div>
          ) : (
            <img
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=800&q=80"
              alt="Document"
              className="max-w-full max-h-full rounded-lg"
              style={{ transform: `scale(${documentZoom / 100})` }}
            />
          )}
        </div>

        {/* Controls */}
        <div className="bg-black/50 backdrop-blur-sm p-4">
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={() => setDocumentZoom(Math.max(50, documentZoom - 25))}
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center active:bg-white/20"
            >
              <ZoomOut className="w-5 h-5 text-white" />
            </button>
            <div className="px-4 py-2 bg-white/10 rounded-full">
              <span className="text-white text-sm font-medium">{documentZoom}%</span>
            </div>
            <button
              onClick={() => setDocumentZoom(Math.min(200, documentZoom + 25))}
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center active:bg-white/20"
            >
              <ZoomIn className="w-5 h-5 text-white" />
            </button>
            <div className="w-px h-8 bg-white/20 mx-2" />
            <button className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center active:bg-white/20">
              <Download className="w-5 h-5 text-white" />
            </button>
            <button
              onClick={() => {
                setDocumentZoom(100);
              }}
              className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center active:bg-white/20"
            >
              <Maximize2 className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="h-screen flex flex-col bg-white max-w-md mx-auto">
        {renderLogin()}
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-white max-w-md mx-auto relative">
      {/* Main Content */}
      <AnimatePresence mode="wait">
        {activeScreen === 'dashboard' && !selectedApp && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 overflow-hidden flex flex-col"
          >
            {renderDashboard()}
          </motion.div>
        )}

        {activeScreen === 'applications' && !selectedApp && (
          <motion.div
            key="applications"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="flex-1 overflow-hidden"
          >
            {renderApplicationList()}
          </motion.div>
        )}

        {selectedApp && (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderApplicationDetail()}
          </motion.div>
        )}

        {activeScreen === 'search' && (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 flex flex-col bg-gray-50"
          >
            <div className="bg-white shadow-sm p-4">
              <h1 className="text-xl font-semibold text-gray-900 mb-4">{t.search}</h1>
              <div className="relative">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                />
              </div>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                {t.recentSearches}
              </h3>
              <div className="space-y-2 mb-6">
                {['00001/6', '00001/2', language === 'km' ? 'សុខ វណ្ណា' : 'Sample Name'].map((term, i) => (
                  <button
                    key={i}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-xl shadow-sm active:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm text-gray-700">{term}</span>
                    <Clock className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
              </div>

              {/* Sample Search Results - Clickable */}
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
                {language === 'km' ? 'លទ្ធផលស្វែងរក' : 'Search Results'}
              </h3>
              {mockApplications.slice(0, 3).map((app) => (
                <motion.button
                  key={app.id}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setSelectedApp(app);
                    setActiveScreen('applications');
                  }}
                  className="w-full bg-white rounded-xl shadow-sm p-4 mb-3 active:shadow-md transition-shadow text-left"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900 text-sm">#{app.id}</span>
                        {app.priority === 'high' && (
                          <span className="w-2 h-2 bg-orange-500 rounded-full" />
                        )}
                      </div>
                      <p className="text-sm text-gray-900 mb-1 truncate">{app.type}</p>
                      <p className="text-xs text-gray-500">{app.applicantName}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-xs font-medium ml-2 flex-shrink-0 ${
                      app.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                      app.status === 'approved' ? 'bg-green-50 text-green-700' :
                      app.status === 'rejected' ? 'bg-red-50 text-red-700' :
                      'bg-orange-50 text-orange-700'
                    }`}>
                      {app.status === 'pending' && t.pending}
                      {app.status === 'approved' && t.approved}
                      {app.status === 'rejected' && t.rejected}
                      {app.status === 'returned' && t.returned}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {app.submittedDate}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {activeScreen === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderProfile()}
          </motion.div>
        )}

        {activeScreen === 'notifications' && (
          <motion.div
            key="notifications"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderNotifications()}
          </motion.div>
        )}

        {activeScreen === 'reports' && (
          <motion.div
            key="reports"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderReports()}
          </motion.div>
        )}

        {activeScreen === 'help' && (
          <motion.div
            key="help"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderHelp()}
          </motion.div>
        )}

        {activeScreen === 'more' && (
          <motion.div
            key="more"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex-1 overflow-hidden"
          >
            {renderMore()}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      {!selectedApp && !['notifications', 'reports', 'help', 'login', 'more'].includes(activeScreen) && (
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
          <div className="flex items-center justify-around p-2">
            {[
              { id: 'dashboard' as Screen, icon: Home, label: t.home },
              { id: 'applications' as Screen, icon: FileText, label: t.applications },
              { id: 'search' as Screen, icon: Search, label: t.search },
              { id: 'profile' as Screen, icon: User, label: t.profile }
              // More tab temporarily hidden - implementation kept for future use
              // { id: 'more' as Screen, icon: Grid, label: t.more }
            ].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveScreen(id)}
                className={`flex-1 flex flex-col items-center gap-1 py-2 px-3 rounded-xl transition-colors ${
                  activeScreen === id
                    ? 'text-green-600 bg-green-50'
                    : 'text-gray-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs font-medium">{label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Document Preview Modal */}
      <AnimatePresence>
        {selectedDocument && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {renderDocumentPreview()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
