import React, { useState, useEffect } from 'react';
import { invoiceService } from '../services/api';
import { Plus, Trash2, Download, Calendar, User, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import generatePDF from '../utils/generatePDF';

const Invoices = () => {
    const [invoices, setInvoices] = useState([]);

    useEffect(() => {
        fetchInvoices();
    }, []);

    const fetchInvoices = async () => {
        try {
            const response = await invoiceService.getAll();
            setInvoices(response.data);
        } catch (error) {
            console.error('Error fetching invoices:', error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer cette facture ?')) {
            try {
                await invoiceService.delete(id);
                fetchInvoices();
            } catch (error) {
                console.error('Error deleting invoice:', error);
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 lg:p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 text-center sm:text-left">Historique des Factures</h2>
                <Link
                    to="/invoices/new"
                    className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                    <Plus size={20} />
                    <span className="hidden sm:inline">Nouvelle Facture</span>
                </Link>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-sm font-semibold">
                        <tr>
                            <th className="px-6 py-4">Numéro</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Client</th>
                            <th className="px-6 py-4">Montant TTC</th>
                            <th className="px-6 py-4">Statut</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {invoices.map((inv) => (
                            <tr key={inv._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-bold text-primary-700">{inv.invoiceNumber}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">
                                    {new Date(inv.date).toLocaleDateString('fr-FR')}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-medium text-gray-900">{inv.client?.nom || 'N/A'}</div>
                                    <div className="text-xs text-gray-500">{inv.client?.email}</div>
                                </td>
                                <td className="px-6 py-4 font-semibold text-gray-900">
                                    {inv.totalTTC.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${inv.status === 'paid' ? 'bg-green-100 text-green-700' :
                                        inv.status === 'unpaid' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {inv.status === 'paid' ? 'Payée' : inv.status === 'unpaid' ? 'Non Payée' : 'Partielle'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right space-x-3">
                                    <button
                                        onClick={() => generatePDF(inv)}
                                        className="text-primary-600 hover:text-primary-800 p-1"
                                        title="Télécharger PDF"
                                    >
                                        <Download size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(inv._id)} className="text-red-600 hover:text-red-800 p-1">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden divide-y divide-gray-100">
                {invoices.map((inv) => (
                    <div key={inv._id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                                <div className="font-bold text-primary-700 text-lg mb-1">{inv.invoiceNumber}</div>
                                <span className={`inline-block px-2 py-1 rounded-full text-xs font-bold uppercase ${inv.status === 'paid' ? 'bg-green-100 text-green-700' :
                                    inv.status === 'unpaid' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {inv.status === 'paid' ? 'Payée' : inv.status === 'unpaid' ? 'Non Payée' : 'Partielle'}
                                </span>
                            </div>
                            <div className="flex space-x-2 ml-2">
                                <button
                                    onClick={() => generatePDF(inv)}
                                    className="text-primary-600 hover:text-primary-800 p-2 bg-primary-50 rounded-lg"
                                    title="Télécharger PDF"
                                >
                                    <Download size={18} />
                                </button>
                                <button onClick={() => handleDelete(inv._id)} className="text-red-600 hover:text-red-800 p-2 bg-red-50 rounded-lg">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                                <Calendar size={16} className="mr-2 text-primary-600" />
                                <span>{new Date(inv.date).toLocaleDateString('fr-FR')}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <User size={16} className="mr-2 text-primary-600" />
                                <div>
                                    <span className="font-medium text-gray-900">{inv.client?.nom || 'N/A'}</span>
                                    {inv.client?.email && <span className="text-xs text-gray-500 ml-1">({inv.client.email})</span>}
                                </div>
                            </div>
                            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                <div className="flex items-center text-sm text-gray-600">
                                    <DollarSign size={16} className="mr-1 text-primary-600" />
                                    <span className="font-medium">Montant TTC</span>
                                </div>
                                <span className="text-lg font-bold text-gray-900">
                                    {inv.totalTTC.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Invoices;
