import React, { useState, useEffect } from 'react';
import { clientService, productService, invoiceService } from '../services/api';
import { Plus, Trash2, Save, ShoppingCart, UserPlus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CreateInvoice = () => {
    const navigate = useNavigate();
    const [clients, setClients] = useState([]);
    const [availableProducts, setAvailableProducts] = useState([]);
    const [invoice, setInvoice] = useState({
        clientId: '',
        date: new Date().toISOString().split('T')[0],
        products: [{ nom: '', quantity: 1, prix: 0, tva: 19, total: 0 }],
        paymentMethod: 'Espèces',
        notes: ''
    });

    const [totals, setTotals] = useState({ ht: 0, tva: 0, ttc: 0 });

    useEffect(() => {
        fetchData();
    }, []);

    useEffect(() => {
        calculateTotals();
    }, [invoice.products]);

    const fetchData = async () => {
        try {
            const [cRes, pRes] = await Promise.all([
                clientService.getAll(),
                productService.getAll()
            ]);
            setClients(cRes.data);
            setAvailableProducts(pRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    const calculateTotals = () => {
        const ht = invoice.products.reduce((sum, p) => sum + (p.prix * p.quantity), 0);
        const tva = invoice.products.reduce((sum, p) => sum + (p.prix * p.quantity * (p.tva / 100)), 0);
        const ttc = ht + tva;
        setTotals({ ht, tva, ttc });
    };

    const handleAddLine = () => {
        setInvoice({
            ...invoice,
            products: [...invoice.products, { nom: '', quantity: 1, prix: 0, tva: 19, total: 0 }]
        });
    };

    const handleRemoveLine = (index) => {
        if (invoice.products.length === 1) return;
        const newProducts = invoice.products.filter((_, i) => i !== index);
        setInvoice({ ...invoice, products: newProducts });
    };

    const handleProductSelect = (index, productId) => {
        const product = availableProducts.find(p => p._id === productId);
        if (!product) return;

        const newProducts = [...invoice.products];
        newProducts[index] = {
            ...newProducts[index],
            nom: product.nom,
            prix: product.prix,
            tva: product.tva,
            total: product.prix * newProducts[index].quantity
        };
        setInvoice({ ...invoice, products: newProducts });
    };

    const handleLineChange = (index, field, value) => {
        const newProducts = [...invoice.products];
        newProducts[index][field] = value;

        // Recalculate line total
        if (field === 'prix' || field === 'quantity') {
            newProducts[index].total = newProducts[index].prix * newProducts[index].quantity;
        }

        setInvoice({ ...invoice, products: newProducts });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!invoice.clientId) return alert('Veuillez sélectionner un client.');

        try {
            const payload = {
                client: invoice.clientId,
                date: invoice.date,
                products: invoice.products,
                totalHT: totals.ht,
                totalTVA: totals.tva,
                totalTTC: totals.ttc,
                paymentMethod: invoice.paymentMethod,
                notes: invoice.notes
            };
            await invoiceService.create(payload);
            navigate('/invoices');
        } catch (error) {
            alert('Erreur lors de la création de la facture');
        }
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-extrabold text-gray-900">Établir une Nouvelle Facture</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Header Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                    <div className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                            <UserPlus size={16} className="text-primary-600" /> Client
                        </label>
                        <select
                            required
                            value={invoice.clientId}
                            onChange={(e) => setInvoice({ ...invoice, clientId: e.target.value })}
                            className="w-full px-4 py-2 lg:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 text-sm lg:text-base"
                        >
                            <option value="">Sélectionner un client</option>
                            {clients.map(c => <option key={c._id} value={c._id}>{c.nom}</option>)}
                        </select>
                    </div>

                    <div className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Date de Facturation</label>
                        <input
                            type="date"
                            required
                            value={invoice.date}
                            onChange={(e) => setInvoice({ ...invoice, date: e.target.value })}
                            className="w-full px-4 py-2 lg:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 text-sm lg:text-base"
                        />
                    </div>

                    <div className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100 sm:col-span-2 lg:col-span-1">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Mode de Paiement</label>
                        <select
                            value={invoice.paymentMethod}
                            onChange={(e) => setInvoice({ ...invoice, paymentMethod: e.target.value })}
                            className="w-full px-4 py-2 lg:py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 text-sm lg:text-base"
                        >
                            <option value="Espèces">Espèces</option>
                            <option value="Chèque">Chèque</option>
                            <option value="Virement">Virement</option>
                            <option value="Traite">Traite</option>
                        </select>
                    </div>
                </div>


                {/* Products Section */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-6 bg-gray-50 border-b flex justify-between items-center">
                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                            <ShoppingCart size={18} /> Lignes de Produits
                        </h3>
                        <button
                            type="button"
                            onClick={handleAddLine}
                            className="text-primary-600 hover:text-primary-700 font-bold text-sm flex items-center gap-1"
                        >
                            <Plus size={16} /> Ajouter une ligne
                        </button>
                    </div>

                    <table className="w-full text-left">
                        <thead className="bg-gray-100 text-gray-600 text-xs font-bold uppercase">
                            <tr>
                                <th className="px-6 py-3 w-1/3">Désignation</th>
                                <th className="px-6 py-3 w-20">Qté</th>
                                <th className="px-6 py-3">Prix U (HT)</th>
                                <th className="px-6 py-3 w-24">TVA (%)</th>
                                <th className="px-6 py-3 text-right">Total (HT)</th>
                                <th className="px-6 py-3"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {invoice.products.map((line, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-6 py-3">
                                        <div className="space-y-2">
                                            <select
                                                onChange={(e) => handleProductSelect(index, e.target.value)}
                                                className="w-full px-3 py-2 border rounded-lg text-sm bg-white"
                                            >
                                                <option value="">Choisir un produit pré-enregistré</option>
                                                {availableProducts.map(p => <option key={p._id} value={p._id}>{p.nom}</option>)}
                                            </select>
                                            <input
                                                type="text"
                                                placeholder="Ou saisir manuellement..."
                                                value={line.nom}
                                                onChange={(e) => handleLineChange(index, 'nom', e.target.value)}
                                                className="w-full px-3 py-2 border rounded-lg text-sm"
                                            />
                                        </div>
                                    </td>
                                    <td className="px-6 py-3">
                                        <input
                                            type="number"
                                            min="1"
                                            value={line.quantity}
                                            onChange={(e) => handleLineChange(index, 'quantity', parseInt(e.target.value) || 0)}
                                            className="w-full px-3 py-2 border rounded-lg text-sm text-center"
                                        />
                                    </td>
                                    <td className="px-6 py-3">
                                        <input
                                            type="number"
                                            step="0.001"
                                            value={line.prix}
                                            onChange={(e) => handleLineChange(index, 'prix', parseFloat(e.target.value) || 0)}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        />
                                    </td>
                                    <td className="px-6 py-3">
                                        <select
                                            value={line.tva}
                                            onChange={(e) => handleLineChange(index, 'tva', parseInt(e.target.value))}
                                            className="w-full px-3 py-2 border rounded-lg text-sm"
                                        >
                                            <option value="0">0%</option>
                                            <option value="7">7%</option>
                                            <option value="13">13%</option>
                                            <option value="19">19%</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-3 text-right font-semibold text-gray-700">
                                        {line.total.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT
                                    </td>
                                    <td className="px-6 py-3 text-right">
                                        <button
                                            type="button"
                                            onClick={() => handleRemoveLine(index)}
                                            className="text-red-400 hover:text-red-600 transition-colors"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Footer Section: Totals & Notes */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                    <div className="bg-white p-4 lg:p-6 rounded-xl shadow-sm border border-gray-100">
                        <label className="block text-sm font-bold text-gray-700 mb-2">Notes Additionnelles</label>
                        <textarea
                            placeholder="Conditions de livraison, validité de l'offre, etc..."
                            value={invoice.notes}
                            onChange={(e) => setInvoice({ ...invoice, notes: e.target.value })}
                            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 outline-none bg-gray-50 h-24 lg:h-32 text-sm"
                        ></textarea>
                    </div>

                    <div className="bg-primary-900 p-6 lg:p-8 rounded-xl shadow-lg text-white space-y-4">
                        <div className="flex justify-between items-center text-primary-200 text-sm lg:text-base">
                            <span>Total Hors Taxe</span>
                            <span className="font-semibold">{totals.ht.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT</span>
                        </div>
                        <div className="flex justify-between items-center text-primary-200 text-sm lg:text-base">
                            <span>Total TVA</span>
                            <span className="font-semibold">{totals.tva.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT</span>
                        </div>
                        <div className="pt-4 border-t border-primary-800 flex justify-between items-center">
                            <span className="text-lg lg:text-xl font-bold">TOTAL TTC</span>
                            <span className="text-2xl lg:text-3xl font-black text-white">{totals.ttc.toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT</span>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-white text-primary-900 hover:bg-primary-50 font-black py-3 lg:py-4 rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-95 shadow-xl mt-4 lg:mt-6 uppercase tracking-widest text-sm lg:text-base"
                        >
                            <Save size={24} /> Enregistrer la Facture
                        </button>
                    </div>
                </div>

            </form>
        </div>
    );
};

export default CreateInvoice;
