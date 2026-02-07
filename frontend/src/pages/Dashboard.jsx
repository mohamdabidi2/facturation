import React, { useState, useEffect } from 'react';
import { clientService, productService, invoiceService } from '../services/api';
import { Users, Package, FileText, TrendingUp, Clock, CheckCircle, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [stats, setStats] = useState({
        clients: 0,
        products: 0,
        invoices: 0,
        totalRevenue: 0,
        unpaidCount: 0
    });
    const [recentInvoices, setRecentInvoices] = useState([]);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const [clientsRes, productsRes, invoicesRes] = await Promise.all([
                clientService.getAll(),
                productService.getAll(),
                invoiceService.getAll()
            ]);

            const invoices = invoicesRes.data;
            const unpaid = invoices.filter(inv => inv.status === 'unpaid').length;
            const total = invoices.reduce((sum, inv) => sum + inv.totalTTC, 0);

            setStats({
                clients: clientsRes.data.length,
                products: productsRes.data.length,
                invoices: invoices.length,
                totalRevenue: total,
                unpaidCount: unpaid
            });

            setRecentInvoices(invoices.slice(0, 5));
        } catch (error) {
            console.error('Error fetching dashboard stats:', error);
        }
    };

    const statCards = [
        { title: 'Clients', value: stats.clients, icon: Users, color: 'bg-blue-500' },
        { title: 'Produits', value: stats.products, icon: Package, color: 'bg-purple-500' },
        { title: 'Factures Total', value: stats.invoices, icon: FileText, color: 'bg-green-500' },
        { title: 'CA Total (TTC)', value: `${stats.totalRevenue.toLocaleString()} DT`, icon: TrendingUp, color: 'bg-indigo-500' },
    ];

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                {statCards.map((card, index) => {
                    const Icon = card.icon;
                    return (
                        <div key={index} className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">

                            <div className={`${card.color} p-3 rounded-lg text-white`}>
                                <Icon size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{card.title}</p>
                                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 border-b flex justify-between items-center">
                        <h3 className="text-lg font-bold text-gray-800">Factures Récentes</h3>
                        <Link to="/invoices" className="text-primary-600 hover:text-primary-700 text-sm font-semibold">Voir tout</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-600 text-xs font-semibold uppercase">
                                <tr>
                                    <th className="px-6 py-3">Numéro</th>
                                    <th className="px-6 py-3">Client</th>
                                    <th className="px-6 py-3">Montant</th>
                                    <th className="px-6 py-3">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentInvoices.map((inv) => (
                                    <tr key={inv._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{inv.invoiceNumber}</td>
                                        <td className="px-6 py-4 text-sm text-gray-600">{inv.client?.nom || 'N/A'}</td>
                                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{inv.totalTTC.toLocaleString()} DT</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${inv.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                                }`}>
                                                {inv.status === 'paid' ? 'Payé' : 'Impayé'}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Aperçu des Paiements</h3>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <Clock className="text-yellow-600" size={20} />
                                <span className="text-sm font-medium text-yellow-800">Factures Impayées</span>
                            </div>
                            <span className="text-lg font-bold text-yellow-900">{stats.unpaidCount}</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                            <div className="flex items-center space-x-3">
                                <CheckCircle className="text-green-600" size={20} />
                                <span className="text-sm font-medium text-green-800">Factures Payées</span>
                            </div>
                            <span className="text-lg font-bold text-green-900">{stats.invoices - stats.unpaidCount}</span>
                        </div>

                        <div className="pt-6 border-t">
                            <Link
                                to="/invoices/new"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                            >
                                <PlusCircle size={20} />
                                <span>Créer une Facture</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
