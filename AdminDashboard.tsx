import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Users, DollarSign, TrendingUp, Wallet, Plus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Expense } from '../../types';
import { AddExpenseDialog } from '../expenses/AddExpenseDialog';
import { mockExpenses, mockAllUsers } from '../../utils/mockData';

interface AdminDashboardProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id'>) => void;
  userId: string;
  userName: string;
}

export function AdminDashboard({ expenses, onAddExpense, userId, userName }: AdminDashboardProps) {
  const [showAddDialog, setShowAddDialog] = useState(false);

  const totalUsers = mockAllUsers.length;
  const totalTransactions = expenses.length;
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const monthlyBudget = 5000;
  const remainingBalance = monthlyBudget - totalSpent;

  // Prepare data for line chart (last 7 days)
  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const chartData = getLast7Days().map(date => {
    const dayExpenses = expenses.filter(exp => exp.date === date);
    const total = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    return {
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      amount: total,
    };
  });

  const recentTransactions = [...expenses].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  ).slice(0, 5);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-teal-600">Admin Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of budget tracking system</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)} className="bg-teal-600 hover:bg-teal-700">
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-teal-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Users</CardTitle>
            <Users className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-teal-600">{totalUsers}</div>
            <p className="text-xs text-gray-500 mt-1">Active accounts</p>
          </CardContent>
        </Card>

        <Card className="border-teal-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Transactions</CardTitle>
            <TrendingUp className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-teal-600">{totalTransactions}</div>
            <p className="text-xs text-gray-500 mt-1">All time</p>
          </CardContent>
        </Card>

        <Card className="border-teal-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Total Budget Spent</CardTitle>
            <DollarSign className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className="text-teal-600">${totalSpent.toFixed(2)}</div>
            <p className="text-xs text-gray-500 mt-1">This month</p>
          </CardContent>
        </Card>

        <Card className="border-teal-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm text-gray-600">Remaining Balance</CardTitle>
            <Wallet className="h-4 w-4 text-teal-600" />
          </CardHeader>
          <CardContent>
            <div className={remainingBalance >= 0 ? "text-teal-600" : "text-red-600"}>
              ${Math.abs(remainingBalance).toFixed(2)}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {remainingBalance >= 0 ? 'Available' : 'Over budget'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Expenses Chart */}
      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle>Expenses Over Time</CardTitle>
          <CardDescription>Daily spending for the last 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px' }}
                formatter={(value: number) => `$${value.toFixed(2)}`}
              />
              <Line 
                type="monotone" 
                dataKey="amount" 
                stroke="#14b8a6" 
                strokeWidth={2}
                dot={{ fill: '#14b8a6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Transactions */}
      <Card className="border-teal-100">
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest expense entries across all users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentTransactions.map((expense) => (
              <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p>{expense.title}</p>
                  <p className="text-xs text-gray-500">{expense.userName} • {expense.category}</p>
                </div>
                <div className="text-right">
                  <p className="text-teal-600">${expense.amount.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(expense.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <AddExpenseDialog
        open={showAddDialog}
        onOpenChange={setShowAddDialog}
        onAddExpense={onAddExpense}
        userId={userId}
        userName={userName}
      />
    </div>
  );
}
