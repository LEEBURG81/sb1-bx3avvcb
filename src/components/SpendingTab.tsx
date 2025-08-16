import React, { useState } from 'react';
import { Plus, TrendingUp, PieChart, Edit3, Trash2, Save, X } from 'lucide-react';
import type { Expense } from '../types';

interface SpendingTabProps {
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
}

const SpendingTab: React.FC<SpendingTabProps> = ({ expenses, setExpenses }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showIncomeForm, setShowIncomeForm] = useState(false);
  const [editingExpenseId, setEditingExpenseId] = useState<string | null>(null);
  const [income, setIncome] = useState<number>(() => {
    const savedIncome = localStorage.getItem('lifeTracker_income');
    return savedIncome ? parseFloat(savedIncome) : 0;
  });

  const [newExpense, setNewExpense] = useState({
    amount: '',
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [editExpenseData, setEditExpenseData] = useState({
    amount: '',
    category: '',
    description: '',
    date: ''
  });
  
  const [newIncome, setNewIncome] = useState({
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Other'];
  const categoryColors: Record<string, string> = {
    'Food': '#F59E0B',
    'Transportation': '#3B82F6',
    'Entertainment': '#8B5CF6',
    'Shopping': '#EF4444',
    'Bills': '#6B7280',
    'Healthcare': '#10B981',
    'Other': '#6366F1'
  };

  const addExpense = () => {
    if (newExpense.amount && newExpense.category) {
      const expenseAmount = parseFloat(newExpense.amount);
      if (isNaN(expenseAmount) || expenseAmount <= 0 || expenseAmount > 1000000) {
        alert('Please enter a valid amount between $0.01 and $1,000,000');
        return;
      }
      
      if (newExpense.description.length > 200) {
        alert('Description should be 200 characters or less');
        return;
      }
      
      // Validate date
      const expenseDate = new Date(newExpense.date);
      if (isNaN(expenseDate.getTime())) {
        alert('Please enter a valid date');
        return;
      }
      
      const expense: Expense = {
        id: Date.now().toString(),
        amount: expenseAmount,
        category: newExpense.category,
        description: newExpense.description,
        date: newExpense.date
      };
      setExpenses([expense, ...expenses]);
      setNewExpense({
        amount: '',
        category: 'Food',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
      setShowAddForm(false);
    }
  };

  const editExpense = (expense: Expense) => {
    setEditingExpenseId(expense.id);
    setEditExpenseData({
      amount: expense.amount.toString(),
      category: expense.category,
      description: expense.description,
      date: expense.date
    });
  };

  const updateExpense = () => {
    const editingExpense = expenses.find(e => e.id === editingExpenseId);
    if (!editingExpense || !editExpenseData.amount || !editExpenseData.category) return;
    
    const expenseAmount = parseFloat(editExpenseData.amount);
    if (isNaN(expenseAmount) || expenseAmount <= 0 || expenseAmount > 1000000) {
      alert('Please enter a valid amount between $0.01 and $1,000,000');
      return;
    }
    
    if (editExpenseData.description.length > 200) {
      alert('Description should be 200 characters or less');
      return;
    }
    
    // Validate date
    const expenseDate = new Date(editExpenseData.date);
    if (isNaN(expenseDate.getTime())) {
      alert('Please enter a valid date');
      return;
    }

    const updatedExpense: Expense = {
      ...editingExpense,
      amount: expenseAmount,
      category: editExpenseData.category,
      description: editExpenseData.description,
      date: editExpenseData.date
    };

    setExpenses(expenses.map(expense => 
      expense.id === editingExpense.id ? updatedExpense : expense
    ));

    cancelEdit();
  };

  const deleteExpense = (expenseId: string) => {
    if (window.confirm('Are you sure you want to delete this transaction? This action cannot be undone.')) {
      setExpenses(expenses.filter(expense => expense.id !== expenseId));
    }
  };

  const cancelEdit = () => {
    setEditingExpenseId(null);
    setEditExpenseData({
      amount: '', category: '', description: '', date: ''
    });
  };

  const resetForm = () => {
    setNewExpense({
      amount: '',
      category: '',
      description: '',
      date: new Date().toISOString().split('T')[0]
    });
    setShowAddForm(false);
  };

  const addIncome = () => {
    if (newIncome.amount) {
      const incomeAmount = parseFloat(newIncome.amount);
      if (isNaN(incomeAmount) || incomeAmount <= 0 || incomeAmount > 10000000) {
        alert('Please enter a valid amount between $0.01 and $10,000,000');
        return;
      }
      
      if (newIncome.description && newIncome.description.length > 200) {
        alert('Description should be 200 characters or less');
        return;
      }
      
      const newIncomeAmount = income + incomeAmount;
      setIncome(newIncomeAmount);
      localStorage.setItem('lifeTracker_income', newIncomeAmount.toString());
      
      // Show success message
      alert(`Successfully added $${incomeAmount.toFixed(2)} to your income!`);
      
      setNewIncome({
        amount: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });
      setShowIncomeForm(false);
    }
  };

  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyExpenses = expenses.filter(expense => expense.date.startsWith(currentMonth));
  const totalMonthly = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  const balance = income - totalExpenses;

  const categoryTotals = monthlyExpenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
    return acc;
  }, {} as Record<string, number>);

  const sortedCategories = Object.entries(categoryTotals)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Cashflow</h1>
        
        {/* Balance Display */}
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 mb-4 inline-block">
          <p className="text-sm font-medium text-gray-600">Current Balance</p>
          <p className={`text-2xl font-bold ${balance >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            ${balance.toFixed(2)}
          </p>
        </div>
        
        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Expense</span>
          </button>
          <button
            onClick={() => setShowIncomeForm(true)}
            className="flex items-center space-x-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>Add Income</span>
          </button>
        </div>
      </div>

      {/* Add/Edit Expense Form */}
      {showAddForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">
            Add New Expense
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            <input
              type="number"
              placeholder="Amount"
              value={newExpense.amount}
              onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <select
              value={newExpense.category}
              onChange={(e) => setNewExpense({ ...newExpense, category: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="">Select Category</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Description"
              value={newExpense.description}
              onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <input
              type="date"
              value={newExpense.date}
              onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-3">
            <button
              onClick={addExpense}
              className="flex items-center space-x-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Add Expense</span>
            </button>
            <button
              onClick={resetForm}
              className="flex items-center space-x-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Cancel</span>
            </button>
          </div>
        </div>
      )}

      {/* Add Income Form */}
      {showIncomeForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Add Income</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <input
              type="number"
              placeholder="Amount"
              value={newIncome.amount}
              onChange={(e) => setNewIncome({ ...newIncome, amount: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="text"
              placeholder="Description (optional)"
              value={newIncome.description}
              onChange={(e) => setNewIncome({ ...newIncome, description: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <input
              type="date"
              value={newIncome.date}
              onChange={(e) => setNewIncome({ ...newIncome, date: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-3">
            <button
              onClick={addIncome}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
            >
              Add Income
            </button>
            <button
              onClick={() => setShowIncomeForm(false)}
              className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Monthly Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">This Month</p>
              <p className="text-2xl font-bold text-gray-900">${totalMonthly.toFixed(2)}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Transactions</p>
              <p className="text-2xl font-bold text-gray-900">{monthlyExpenses.length}</p>
            </div>
            <PieChart className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Average/Day</p>
              <p className="text-2xl font-bold text-gray-900">
                ${(totalMonthly / new Date().getDate()).toFixed(2)}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Category Breakdown */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Top Categories This Month</h3>
          <div className="space-y-3">
            {sortedCategories.map(([category, amount]) => (
              <div key={category} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="w-4 h-4 rounded-full"
                    style={{ backgroundColor: categoryColors[category] }}
                  />
                  <span className="text-sm font-medium text-gray-700">{category}</span>
                </div>
                <span className="text-sm font-bold text-gray-900">${amount.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="lg:col-span-2 bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {expenses.slice(0, 20).map(expense => (
              <div key={expense.id}>
                <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                  <div className="flex items-center space-x-3 flex-1">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: categoryColors[expense.category] }}
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {expense.description || expense.category}
                      </p>
                      <p className="text-xs text-gray-500">{expense.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">${expense.amount.toFixed(2)}</p>
                      <p className="text-xs text-gray-500">{expense.category}</p>
                    </div>
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => editingExpenseId === expense.id ? cancelEdit() : editExpense(expense)}
                        className={`p-1 rounded transition-colors ${
                          editingExpenseId === expense.id 
                            ? 'text-gray-500 hover:bg-gray-50' 
                            : 'text-blue-500 hover:bg-blue-50'
                        }`}
                        title={editingExpenseId === expense.id ? "Cancel edit" : "Edit transaction"}
                      >
                        {editingExpenseId === expense.id ? <X className="w-3 h-3" /> : <Edit3 className="w-3 h-3" />}
                      </button>
                      <button
                        onClick={() => deleteExpense(expense.id)}
                        className="p-1 rounded text-red-500 hover:bg-red-50 transition-colors"
                        title="Delete transaction"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Inline Edit Form */}
                {editingExpenseId === expense.id && (
                  <div className="mt-3 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <h4 className="text-sm font-semibold text-blue-900 mb-3">Edit Transaction</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                      <input
                        type="number"
                        placeholder="Amount"
                        value={editExpenseData.amount}
                        onChange={(e) => setEditExpenseData({ ...editExpenseData, amount: e.target.value })}
                        className="px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <select
                        value={editExpenseData.category}
                        onChange={(e) => setEditExpenseData({ ...editExpenseData, category: e.target.value })}
                        className="px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      >
                        <option value="">Select Category</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                      <input
                        type="text"
                        placeholder="Description"
                        value={editExpenseData.description}
                        onChange={(e) => setEditExpenseData({ ...editExpenseData, description: e.target.value })}
                        className="px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <input
                        type="date"
                        value={editExpenseData.date}
                        onChange={(e) => setEditExpenseData({ ...editExpenseData, date: e.target.value })}
                        className="px-3 py-2 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={updateExpense}
                        className="flex items-center space-x-1 bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                      >
                        <Save className="w-3 h-3" />
                        <span>Save Changes</span>
                      </button>
                      <button
                        onClick={cancelEdit}
                        className="flex items-center space-x-1 bg-gray-500 text-white px-3 py-2 rounded-lg hover:bg-gray-600 transition-colors text-sm"
                      >
                        <X className="w-3 h-3" />
                        <span>Cancel</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {expenses.length === 0 && (
        <div className="text-center py-12">
          <PieChart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses tracked yet</h3>
          <p className="text-gray-500 mb-4">Start tracking your spending to gain insights into your financial habits.</p>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Add Your First Expense
          </button>
        </div>
      )}
    </div>
  );
};

export default SpendingTab;