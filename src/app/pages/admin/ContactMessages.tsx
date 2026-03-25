import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';
import {
  Mail,
  Phone,
  Building2,
  MessageSquare,
  Eye,
  Trash2,
  Search,
  Filter,
  CheckCircle,
  Clock,
  MessageCircle,
  Archive,
  X,
  Loader2,
} from 'lucide-react';
import {
  getContactMessages,
  getContactMessagesStats,
  updateContactMessageStatus,
  deleteContactMessage,
  type ContactMessage,
} from '../../api/contactApi';

export default function ContactMessages() {
  const { language } = useLanguage();
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [filteredMessages, setFilteredMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    unread: 0,
    read: 0,
    replied: 0,
    archived: 0,
  });

  useEffect(() => {
    loadMessages();
    loadStats();
  }, []);

  useEffect(() => {
    filterMessages();
  }, [messages, searchQuery, statusFilter]);

  const loadMessages = async () => {
    setLoading(true);
    const data = await getContactMessages();
    setMessages(data);
    setLoading(false);
  };

  const loadStats = async () => {
    const data = await getContactMessagesStats();
    setStats(data);
  };

  const filterMessages = () => {
    let filtered = [...messages];

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(msg => msg.status === statusFilter);
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        msg =>
          msg.name.toLowerCase().includes(query) ||
          msg.email.toLowerCase().includes(query) ||
          msg.phone.includes(query) ||
          msg.message.toLowerCase().includes(query) ||
          (msg.company_name && msg.company_name.toLowerCase().includes(query))
      );
    }

    setFilteredMessages(filtered);
  };

  const handleStatusChange = async (id: string, newStatus: ContactMessage['status']) => {
    if (!newStatus) return;
    
    const updated = await updateContactMessageStatus(id, newStatus);
    if (updated) {
      setMessages(messages.map(msg => (msg.id === id ? updated : msg)));
      if (selectedMessage?.id === id) {
        setSelectedMessage(updated);
      }
      loadStats();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm(language === 'ar' ? 'هل أنت متأكد من حذف هذه الرسالة؟' : 'Are you sure you want to delete this message?')) {
      return;
    }

    const success = await deleteContactMessage(id);
    if (success) {
      setMessages(messages.filter(msg => msg.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
      loadStats();
    }
  };

  const getStatusBadge = (status?: string) => {
    const badges = {
      unread: {
        ar: 'غير مقروءة',
        en: 'Unread',
        color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
        icon: Clock,
      },
      read: {
        ar: 'مقروءة',
        en: 'Read',
        color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
        icon: Eye,
      },
      replied: {
        ar: 'تم الرد',
        en: 'Replied',
        color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
        icon: CheckCircle,
      },
      archived: {
        ar: 'مؤرشفة',
        en: 'Archived',
        color: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
        icon: Archive,
      },
    };

    const badge = badges[status as keyof typeof badges] || badges.unread;
    const Icon = badge.icon;

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold ${badge.color}`}>
        <Icon className="w-3 h-3" />
        {language === 'ar' ? badge.ar : badge.en}
      </span>
    );
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            {language === 'ar' ? 'رسائل التواصل' : 'Contact Messages'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {language === 'ar' ? 'إدارة ومتابعة رسائل العملاء' : 'Manage and track customer messages'}
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-lg border border-gray-100 dark:border-gray-700"
          >
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{stats.total}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'ar' ? 'إجمالي' : 'Total'}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 shadow-lg border border-yellow-200 dark:border-yellow-800"
          >
            <div className="text-2xl font-bold text-yellow-800 dark:text-yellow-400">{stats.unread}</div>
            <div className="text-sm text-yellow-700 dark:text-yellow-500">
              {language === 'ar' ? 'غير مقروءة' : 'Unread'}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 shadow-lg border border-blue-200 dark:border-blue-800"
          >
            <div className="text-2xl font-bold text-blue-800 dark:text-blue-400">{stats.read}</div>
            <div className="text-sm text-blue-700 dark:text-blue-500">
              {language === 'ar' ? 'مقروءة' : 'Read'}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 shadow-lg border border-green-200 dark:border-green-800"
          >
            <div className="text-2xl font-bold text-green-800 dark:text-green-400">{stats.replied}</div>
            <div className="text-sm text-green-700 dark:text-green-500">
              {language === 'ar' ? 'تم الرد' : 'Replied'}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-600"
          >
            <div className="text-2xl font-bold text-gray-800 dark:text-gray-300">{stats.archived}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {language === 'ar' ? 'مؤرشفة' : 'Archived'}
            </div>
          </motion.div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute start-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder={language === 'ar' ? 'ابحث بالاسم، البريد، الهاتف...' : 'Search by name, email, phone...'}
                className="w-full ps-12 pe-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="relative">
              <Filter className="absolute start-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="ps-12 pe-8 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-[200px]"
              >
                <option value="all">{language === 'ar' ? 'الكل' : 'All Status'}</option>
                <option value="unread">{language === 'ar' ? 'غير مقروءة' : 'Unread'}</option>
                <option value="read">{language === 'ar' ? 'مقروءة' : 'Read'}</option>
                <option value="replied">{language === 'ar' ? 'تم الرد' : 'Replied'}</option>
                <option value="archived">{language === 'ar' ? 'مؤرشفة' : 'Archived'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Messages List */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-purple-600" />
          </div>
        ) : filteredMessages.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-12 text-center border border-gray-100 dark:border-gray-700">
            <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {language === 'ar' ? 'لا توجد رسائل' : 'No Messages'}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              {language === 'ar' ? 'لم يتم العثور على أي رسائل بهذه المعايير' : 'No messages found with these criteria'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredMessages.map((message, index) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-lg">
                          {message.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                          {message.name}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                          <span className="flex items-center gap-1">
                            <Mail className="w-4 h-4" />
                            {message.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-4 h-4" />
                            {message.phone}
                          </span>
                          {message.company_name && (
                            <span className="flex items-center gap-1">
                              <Building2 className="w-4 h-4" />
                              {message.company_name}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mb-3">
                      <span className="inline-block px-3 py-1 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 rounded-full text-xs font-semibold mb-2">
                        {message.service_required}
                      </span>
                      <p className="text-gray-700 dark:text-gray-300 line-clamp-2">
                        {message.message}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      {getStatusBadge(message.status)}
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {formatDate(message.created_at)}
                      </span>
                    </div>
                  </div>

                  <div className="flex md:flex-col gap-2">
                    <button
                      onClick={() => {
                        setSelectedMessage(message);
                        if (message.status === 'unread') {
                          handleStatusChange(message.id!, 'read');
                        }
                      }}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="hidden md:inline">
                        {language === 'ar' ? 'عرض' : 'View'}
                      </span>
                    </button>

                    <button
                      onClick={() => handleDelete(message.id!)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="hidden md:inline">
                        {language === 'ar' ? 'حذف' : 'Delete'}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6 flex items-center justify-between z-10">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {language === 'ar' ? 'تفاصيل الرسالة' : 'Message Details'}
              </h2>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Sender Info */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-bold text-2xl">
                    {selectedMessage.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {selectedMessage.name}
                  </h3>
                  <div className="space-y-1">
                    <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Mail className="w-4 h-4" />
                      <a href={`mailto:${selectedMessage.email}`} className="hover:text-purple-600 transition-colors">
                        {selectedMessage.email}
                      </a>
                    </p>
                    <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Phone className="w-4 h-4" />
                      <a href={`tel:${selectedMessage.phone}`} className="hover:text-purple-600 transition-colors">
                        {selectedMessage.phone}
                      </a>
                    </p>
                    {selectedMessage.company_name && (
                      <p className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Building2 className="w-4 h-4" />
                        {selectedMessage.company_name}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Service & Status */}
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-800 dark:text-purple-400 rounded-lg font-semibold">
                  {selectedMessage.service_required}
                </span>
                {getStatusBadge(selectedMessage.status)}
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(selectedMessage.created_at)}
                </span>
              </div>

              {/* Message */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {language === 'ar' ? 'الرسالة' : 'Message'}
                </h4>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {selectedMessage.message}
                  </p>
                </div>
              </div>

              {/* Status Actions */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {language === 'ar' ? 'تحديث الحالة' : 'Update Status'}
                </h4>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleStatusChange(selectedMessage.id!, 'read')}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    {language === 'ar' ? 'مقروءة' : 'Mark as Read'}
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedMessage.id!, 'replied')}
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4" />
                    {language === 'ar' ? 'تم الرد' : 'Mark as Replied'}
                  </button>
                  <button
                    onClick={() => handleStatusChange(selectedMessage.id!, 'archived')}
                    className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Archive className="w-4 h-4" />
                    {language === 'ar' ? 'أرشفة' : 'Archive'}
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-3">
                  {language === 'ar' ? 'إجراءات سريعة' : 'Quick Actions'}
                </h4>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`mailto:${selectedMessage.email}`}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    {language === 'ar' ? 'إرسال بريد' : 'Send Email'}
                  </a>
                  <a
                    href={`https://wa.me/${selectedMessage.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    {language === 'ar' ? 'واتساب' : 'WhatsApp'}
                  </a>
                  <a
                    href={`tel:${selectedMessage.phone}`}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    {language === 'ar' ? 'اتصال' : 'Call'}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
