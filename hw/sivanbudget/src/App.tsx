import React, { useState, useMemo } from 'react';
import type { Transaction, TransactionType } from './types';
import { Trash2, Edit2, PlusCircle } from 'lucide-react';

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<TransactionType>('expense');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description || !amount || !category) return;

    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      description,
      amount: parseFloat(amount),
      category,
      type,
      date
    };

    setTransactions([newTransaction, ...transactions]);
    setDescription('');
    setAmount('');
    setCategory('');
  };

  const handleDelete = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleEditDescription = (id: string) => {
    const newDesc = prompt("הכנס תיאור חדש:");
    if (newDesc) {
      setTransactions(transactions.map(t => 
        t.id === id ? { ...t, description: newDesc } : t
      ));
    }
  };

  const summary = useMemo(() => {
    const income = transactions
      .filter(t => t.type === 'income')
      .reduce((acc, curr) => acc + curr.amount, 0);
    const expense = transactions
      .filter(t => t.type === 'expense')
      .reduce((acc, curr) => acc + curr.amount, 0);
    return { income, expense, balance: income - expense };
  }, [transactions]);

  const expensesByCategory = useMemo(() => {
    const categories: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categories[t.category] = (categories[t.category] || 0) + t.amount;
      });
    return categories;
  }, [transactions]);

  return (
    <div className="min-h-screen bg-gray-100 p-8 font-sans" dir="rtl">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold text-center text-gray-800">ניהול תקציב אישי</h1>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">הוספת תנועה חדשה</h2>
          <form onSubmit={handleAddTransaction} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <select value={type} onChange={(e) => setType(e.target.value as TransactionType)} className="p-2 border rounded focus:ring-2 focus:ring-blue-500">
              <option value="expense">הוצאה</option>
              <option value="income">הכנסה</option>
            </select>
            <input type="text" placeholder="קטגוריה" value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 border rounded focus:ring-2 focus:ring-blue-500" />
            <input type="number" placeholder="סכום" value={amount} onChange={(e) => setAmount(e.target.value)} className="p-2 border rounded focus:ring-2 focus:ring-blue-500" />
            <input type="text" placeholder="תיאור" value={description} onChange={(e) => setDescription(e.target.value)} className="p-2 border rounded focus:ring-2 focus:ring-blue-500" />
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="p-2 border rounded focus:ring-2 focus:ring-blue-500" />
            <button type="submit" className="md:col-span-2 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition flex justify-center items-center gap-2">
              <PlusCircle size={20} /> הוסף לפעילות
            </button>
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg shadow text-center border-b-4 border-green-500">
            <h3 className="text-gray-500">סה"כ הכנסות</h3>
            <p className="text-2xl font-bold text-green-600">₪{summary.income.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center border-b-4 border-red-500">
            <h3 className="text-gray-500">סה"כ הוצאות</h3>
            <p className="text-2xl font-bold text-red-600">₪{summary.expense.toFixed(2)}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow text-center border-b-4 border-blue-500">
            <h3 className="text-gray-500">יתרה נוכחית</h3>
            <p className={`text-2xl font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-red-600'}`}>
              ₪{summary.balance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xl font-bold text-gray-700">היסטוריית פעולות</h2>
            {transactions.map((t) => (
              <div key={t.id} className={`flex justify-between items-center p-4 rounded-lg shadow ${t.type === 'income' ? 'bg-green-50 border-r-4 border-green-500' : 'bg-red-50 border-r-4 border-red-500'}`}>
                <div>
                  <h3 className="font-bold">{t.description}</h3>
                  <p className="text-sm text-gray-600">{t.category} • {t.date}</p>
                  <p className={`font-mono font-bold ${t.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>{t.type === 'income' ? '+' : '-'}₪{t.amount}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => handleEditDescription(t.id)} className="p-2 text-blue-500 hover:bg-blue-100 rounded"><Edit2 size={18} /></button>
                  <button onClick={() => handleDelete(t.id)} className="p-2 text-red-500 hover:bg-red-100 rounded"><Trash2 size={18} /></button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white p-6 rounded-lg shadow h-fit">
            <h2 className="text-xl font-bold mb-4 text-gray-700">לפי קטגוריה</h2>
            <ul className="space-y-3">
              {Object.entries(expensesByCategory).map(([cat, total]) => (
                <li key={cat} className="flex justify-between border-b pb-2">
                  <span className="text-gray-600">{cat}</span>
                  <span className="font-bold text-gray-800">₪{total.toFixed(2)}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;