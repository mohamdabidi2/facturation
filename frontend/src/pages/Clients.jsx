import React, { useState, useEffect } from 'react';
import { clientService } from '../services/api';
import { Plus, Edit2, Trash2, X, Mail, Phone, MapPin, FileText } from 'lucide-react';

const Clients = () => {
    const [clients, setClients] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingClient, setEditingClient] = useState(null);
    const [formData, setFormData] = useState({
        nom: '',
        adresse: '',
        telephone: '',
        email: '',
        MF: ''
    });

    useEffect(() => {
        fetchClients();
    }, []);

    const fetchClients = async () => {
        try {
            const response = await clientService.getAll();
            setClients(response.data);
        } catch (error) {
            console.error('Error fetching clients:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingClient) {
                await clientService.update(editingClient._id, formData);
            } else {
                await clientService.create(formData);
            }
            setIsModalOpen(false);
            setEditingClient(null);
            setFormData({ nom: '', adresse: '', telephone: '', email: '', MF: '' });
            fetchClients();
        } catch (error) {
            console.error('Error saving client:', error);
        }
    };

    const handleEdit = (client) => {
        setEditingClient(client);
        setFormData(client);
        setIsModalOpen(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Êtes-vous sûr de vouloir supprimer ce client ?')) {
            try {
                await clientService.delete(id);
                fetchClients();
            } catch (error) {
                console.error('Error deleting client:', error);
            }
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="p-4 lg:p-6 border-b flex flex-col sm:flex-row justify-between items-center gap-4">
                <h2 className="text-xl lg:text-2xl font-bold text-gray-800 text-center sm:text-left">Gestion des Clients</h2>
                <button
                    onClick={() => {
                        setEditingClient(null);
                        setFormData({ nom: '', adresse: '', telephone: '', email: '', MF: '' });
                        setIsModalOpen(true);
                    }}
                    className="w-full sm:w-auto bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg flex items-center justify-center space-x-2 transition-colors"
                >
                    <Plus size={20} />
                    <span className="hidden sm:inline">Ajouter un Client</span>
                </button>
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 text-gray-600 uppercase text-sm font-semibold">
                        <tr>
                            <th className="px-6 py-4">Nom</th>
                            <th className="px-6 py-4">Email / Tel</th>
                            <th className="px-6 py-4">Adresse</th>
                            <th className="px-6 py-4">MF</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {clients.map((client) => (
                            <tr key={client._id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 font-medium text-gray-900">{client.nom}</td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-900">{client.email}</div>
                                    <div className="text-sm text-gray-500">{client.telephone}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-600">{client.adresse}</td>
                                <td className="px-6 py-4 text-sm text-gray-600">{client.MF || '-'}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button onClick={() => handleEdit(client)} className="text-primary-600 hover:text-primary-800 p-1">
                                        <Edit2 size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(client._id)} className="text-red-600 hover:text-red-800 p-1">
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
                {clients.map((client) => (
                    <div key={client._id} className="p-4 hover:bg-gray-50 transition-colors">
                        <div className="flex justify-between items-start mb-3">
                            <h3 className="text-lg font-bold text-gray-900">{client.nom}</h3>
                            <div className="flex space-x-2">
                                <button onClick={() => handleEdit(client)} className="text-primary-600 hover:text-primary-800 p-2 bg-primary-50 rounded-lg">
                                    <Edit2 size={18} />
                                </button>
                                <button onClick={() => handleDelete(client._id)} className="text-red-600 hover:text-red-800 p-2 bg-red-50 rounded-lg">
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600">
                                <Mail size={16} className="mr-2 text-primary-600" />
                                <span>{client.email}</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-600">
                                <Phone size={16} className="mr-2 text-primary-600" />
                                <span>{client.telephone}</span>
                            </div>
                            <div className="flex items-start text-sm text-gray-600">
                                <MapPin size={16} className="mr-2 text-primary-600 mt-0.5" />
                                <span>{client.adresse}</span>
                            </div>
                            {client.MF && (
                                <div className="flex items-center text-sm text-gray-600">
                                    <FileText size={16} className="mr-2 text-primary-600" />
                                    <span>MF: {client.MF}</span>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 className="text-xl font-bold text-gray-800">
                                {editingClient ? 'Modifier le Client' : 'Ajouter un Client'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nom Complet</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.nom}
                                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.telephone}
                                        onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">MF (Facultatif)</label>
                                    <input
                                        type="text"
                                        value={formData.MF}
                                        onChange={(e) => setFormData({ ...formData, MF: e.target.value })}
                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                                <textarea
                                    required
                                    value={formData.adresse}
                                    onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none h-24"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-lg transition-colors mt-6"
                            >
                                {editingClient ? 'Enregistrer les modifications' : 'Ajouter le Client'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Clients;
