import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './components/auth/LoginPage';
import { SignUpPage } from './components/auth/SignUpPage';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { ManageExpenses } from './components/admin/ManageExpenses';
import { ManageUsers } from './components/admin/ManageUsers';
import { AdminSettings } from './components/admin/AdminSettings';
import { UserDashboard } from './components/user/UserDashboard';
import { MyExpenses } from './components/user/MyExpenses';
import { UserProfile } from './components/user/UserProfile';
import { Toaster } from './components/ui/sonner';
import { Expense } from './types';
import { mockExpenses } from './utils/mockData';

function AppContent() {
  const { user, logout } = useAuth();
  const [authView, setAuthView] = useState<'login' | 'signup' | 'forgot'>('login');
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [expenses, setExpenses] = useState<Expense[]>(mockExpenses);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Reset to dashboard when user changes
  useEffect(() => {
    setCurrentPage('dashboard');
  }, [user]);

  const handleAddExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Math.random().toString(36).substr(2, 9),
    };
    setExpenses([...expenses, newExpense]);
  };

  const handleUpdateExpense = (updatedExpense: Expense) => {
    setExpenses(expenses.map(exp => exp.id === updatedExpense.id ? updatedExpense : exp));
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  // Not authenticated - show auth pages
  if (!user) {
    if (authView === 'signup') {
      return <SignUpPage onNavigateToLogin={() => setAuthView('login')} />;
    }
    if (authView === 'forgot') {
      return (
        <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-gray-50 flex items-center justify-center p-4">
          <div className="text-center">
            <h2 className="text-teal-600 mb-2">Password Reset</h2>
            <p className="text-gray-600 mb-4">This is a demo application. Use the login credentials provided.</p>
            <button
              onClick={() => setAuthView('login')}
              className="text-teal-600 hover:underline"
            >
              Back to Login
            </button>
          </div>
        </div>
      );
    }
    return (
      <LoginPage
        onNavigateToSignUp={() => setAuthView('signup')}
        onNavigateToForgotPassword={() => setAuthView('forgot')}
      />
    );
  }

  // Authenticated - show dashboard
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        role={user.role}
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        onLogout={logout}
        collapsed={sidebarCollapsed}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header userName={user.name} onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />

        <main className="flex-1 overflow-y-auto">
          {/* Admin Routes */}
          {user.role === 'Admin' && (
            <>
              {currentPage === 'dashboard' && (
                <AdminDashboard
                  expenses={expenses}
                  onAddExpense={handleAddExpense}
                  userId={user.id}
                  userName={user.name}
                />
              )}
              {currentPage === 'expenses' && (
                <ManageExpenses
                  expenses={expenses}
                  onUpdateExpense={handleUpdateExpense}
                  onDeleteExpense={handleDeleteExpense}
                />
              )}
              {currentPage === 'users' && <ManageUsers />}
              {currentPage === 'settings' && <AdminSettings />}
            </>
          )}

          {/* User Routes */}
          {user.role === 'User' && (
            <>
              {currentPage === 'dashboard' && (
                <UserDashboard
                  expenses={expenses}
                  onAddExpense={handleAddExpense}
                  userId={user.id}
                  userName={user.name}
                />
              )}
              {currentPage === 'my-expenses' && (
                <MyExpenses
                  expenses={expenses}
                  userId={user.id}
                  userName={user.name}
                  onAddExpense={handleAddExpense}
                  onUpdateExpense={handleUpdateExpense}
                  onDeleteExpense={handleDeleteExpense}
                />
              )}
              {currentPage === 'profile' && <UserProfile user={user} />}
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster position="top-right" />
    </AuthProvider>
  );
}
