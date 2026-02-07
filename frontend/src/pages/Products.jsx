import React, { useState, useEffect } from 'react';
import { productService } from '../services/api';
import { Plus, Edit2, Trash2, X, Tag, DollarSign, Percent } from 'lucide-react';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [formData, setFormData] = useState({
        nom: '',
        description: '',
        prix: '',
        tva: 19,
        category: ''
    });

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await productService.getAll();
            setProducts(response.data);
        } catch (error) {
            console.error('Error fetching products:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingProduct) {
                await productService.update(editingProduct._id, formData);
            } else {
                await productService.create(formData);
            }
            setIsModalOpen(false);
            setEditingProduct(null);
            setFormData({ nom: '', description: '', prix: '', tva: 19, category: '' });
            fetchProducts();
        } catch (error) {
            console.error('Error saving product:', error);
        }
    };

    const handleEdit = (product) => {
        setEditingProduct(product);
        setFormData(product);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
            try {
                await productService.delete(id);
                fetchProducts();
            } catch (error) {
                console.error('Error deleting product:', error);
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 lg:p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 text-center sm:text-left">Gestion des Produits</h2>
                <button
                    onClick={() => {
                        setEditingProduct(null);
                        setFormData({ nom: '', description: '', prix: '', tva: 19, category: '' });
                        setIsModalOpen(true);
                    }}
                    className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                    <Plus size={20} />
                    <span className="hidden sm:inline">Ajouter un Produit</span>
                </button>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-sm font-semibold">
                        <tr>
                            <th className="px-6 py-4">Désignation</th>
                            <th className="px-6 py-4">Catégorie</th>
                            <th className="px-6 py-4 text-center">TVA (%)</th>
                            <th className="px-6 py-4 text-right">Prix Unitaire</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {products.map((product) => (
                            <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="font-medium text-gray-900">{product.nom}</div>
                                    <div className="text-xs text-gray-500 truncate max-w-xs">{product.description}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                                        {product.category || 'Standard'}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-center text-sm text-gray-600">{product.tva}%</td>
                                <td className="px-6 py-4 text-right font-semibold text-primary-600">
                                    {parseFloat(product.prix).toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT
                                </td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => handleEdit(product)} className="text-primary-600 hover:text-primary-800 p-1">
                                        <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-800 p-1">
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
                {products.map((product) => (
                    <div key={product._id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-gray-900 mb-1">{product.nom}</h3>
                                {product.description && (
                                    <p className="text-sm text-gray-500 line-clamp-2">{product.description}</p>
                                )}
                            </div>
                            <div className="flex space-x-2 ml-2">
                                <button onClick={() => handleEdit(product)} className="text-primary-600 hover:text-primary-800 p-2 bg-primary-50 rounded-lg">
                                    <Edit2 size={18} />
                                </button>
                                <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-800 p-2 bg-red-50 rounded-lg">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
                            <div className="flex items-center space-x-4 text-sm">
                                {product.category && (
                                    <div className="flex items-center text-gray-600">
                                        <Tag size={16} className="mr-1 text-primary-600" />
                                        <span>{product.category}</span>
                                    </div>
                                )}
                                <div className="flex items-center text-gray-600">
                                    <Percent size={16} className="mr-1 text-primary-600" />
                                    <span>TVA {product.tva}%</span>
                                </div>
                            </div>
                            <div className="text-lg font-bold text-primary-600">
                                {parseFloat(product.prix).toLocaleString('fr-FR', { minimumFractionDigits: 3 })} DT
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-800">
                                {editingProduct ? 'Modifier le Produit' : 'Ajouter un Produit'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Désignation</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.nom}
                                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Prix Unitaire (HT)</label>
                                    <input
                                        type="number"
                                        step="0.001"
                                        required
                                        value={formData.prix}
                                        onChange={(e) => setFormData({ ...formData, prix: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">TVA (%)</label>
                                    <select
                                        value={formData.tva}
                                        onChange={(e) => setFormData({ ...formData, tva: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    >
                                        <option value="0">0%</option>
                                        <option value="7">7%</option>
                                        <option value="13">13%</option>
                                        <option value="19">19%</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Catégorie</label>
                                <input
                                    type="text"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none h-24"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors mt-6"
                            >
                                {editingProduct ? 'Enregistrer les modifications' : 'Ajouter le Produit'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Products;
