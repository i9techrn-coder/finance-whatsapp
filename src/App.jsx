import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import {
    BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
    PieChart, Pie
} from 'recharts';
import { Wallet, Car, Home, Utensils, Baby, MoreHorizontal, TrendingUp } from 'lucide-react';

const supabase = createClient(
    import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co',
    import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder'
);

const COLORS = ['#bb86fc', '#03dac6', '#cf6679', '#ffb74d', '#4fc3f7'];

const CATEGORY_ICONS = {
    'Carro': <Car />,
    'Casa': <Home />,
    'Alimentação': <Utensils />,
    'Filho': <Baby />,
    'Outros': <MoreHorizontal />
};

export default function Dashboard() {
    const [transactions, setTransactions] = useState([]);
    const [stats, setStats] = useState([]);

    useEffect(() => {
        // Simulated data for demo if keys are missing
        const demoData = [
            { category: 'Carro', amount: 450 },
            { category: 'Casa', amount: 1200 },
            { category: 'Alimentação', amount: 800 },
            { category: 'Filho', amount: 300 },
            { category: 'Outros', amount: 150 },
        ];
        setStats(demoData);

        setTransactions([
            { id: 1, description: 'Combustível', amount: 200, category: 'Carro', created_at: '2024-02-15' },
            { id: 2, description: 'Mercado', amount: 450, category: 'Alimentação', created_at: '2024-02-14' },
            { id: 3, description: 'Aluguel', amount: 1200, category: 'Casa', created_at: '2024-02-10' },
        ]);
    }, []);

    const total = stats.reduce((acc, curr) => acc + curr.amount, 0);

    return (
        <div className="dashboard-container animate-fade-in">
            <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 style={{ fontSize: '2.5rem' }}>Controle <span className="text-secondary">Financeiro</span></h1>
                    <p style={{ opacity: 0.6 }}>Gerencie seus gastos via WhatsApp</p>
                </div>
                <div className="glass-card" style={{ padding: '1rem 2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Wallet className="text-primary" size={32} />
                        <div>
                            <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Total Mensal</p>
                            <h2 style={{ margin: 0 }}>R$ {total.toLocaleString('pt-BR')}</h2>
                        </div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-2" style={{ marginBottom: '2rem' }}>
                <div className="glass-card">
                    <h3>Gastos por Categoria</h3>
                    <div style={{ height: 300 }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={stats}>
                                <XAxis dataKey="category" stroke="#fff" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px' }}
                                    itemStyle={{ color: '#03dac6' }}
                                />
                                <Bar dataKey="amount" radius={[8, 8, 0, 0]}>
                                    {stats.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                    <h3>Distribuição</h3>
                    <div style={{ height: 300, width: '100%' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={stats}
                                    dataKey="amount"
                                    nameKey="category"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={100}
                                    innerRadius={60}
                                    stroke="none"
                                >
                                    {stats.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="glass-card">
                <h3>Últimas Transações</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ textAlign: 'left', borderBottom: '1px solid #333' }}>
                            <th style={{ padding: '1rem 0' }}>Descrição</th>
                            <th>Categoria</th>
                            <th>Data</th>
                            <th style={{ textAlign: 'right' }}>Valor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {transactions.map(t => (
                            <tr key={t.id} style={{ borderBottom: '1px solid #222' }}>
                                <td style={{ padding: '1rem 0' }}>{t.description}</td>
                                <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 0' }}>
                                    <span style={{ color: COLORS[Object.keys(CATEGORY_ICONS).indexOf(t.category)] }}>
                                        {CATEGORY_ICONS[t.category]}
                                    </span>
                                    {t.category}
                                </td>
                                <td>{new Date(t.created_at).toLocaleDateString('pt-BR')}</td>
                                <td style={{ textAlign: 'right', fontWeight: 600 }}>R$ {t.amount.toLocaleString('pt-BR')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
