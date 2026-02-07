import React, { useState, useEffect } from 'react';
import { companyService } from '../services/api';
import { Save, Upload } from 'lucide-react';

const CompanySettings = () => {
    const [formData, setFormData] = useState({
        nomSociete: '',
        logo: '',
        adresse: '',
        telephone: '',
        email: '',
        MF: '',
        RIB: '',
        footerMessage: ''
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchCompany();
    }, []);

    const fetchCompany = async () => {
        try {
            const response = await companyService.get();
            if (response.data._id) {
                setFormData(response.data);
            }
        } catch (error) {
            console.error('Error fetching company:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, logo: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await companyService.update(formData);
            setMessage({ type: 'success', text: 'Paramètres enregistrés avec succès !' });
            setTimeout(() => setMessage({ type: '', text: '' }), 3000);
        } catch (error) {
            setMessage({ type: 'error', text: 'Une erreur est survenue lors de l\'enregistrement.' });
        }
    };

    if (loading) return <div className="text-center p-10">Chargement...</div>;

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-gray-800">Paramètres de la Société</h2>
                    {message.text && (
                        <span className={`px-4 py-2 rounded-lg text-sm font-semibold ${message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                            {message.text}
                        </span>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        <div className="w-full md:w-1/3 space-y-4">
                            <label className="block text-sm font-medium text-gray-700">Logo de la Société</label>
                            <div className="relative group w-48 h-48 border-2 border-dashed border-gray-300 rounded-xl flex items-center justify-center overflow-hidden bg-gray-50 hover:bg-gray-100 transition-colors">
                                {formData.logo ? (
                                    <img src={formData.logo} alt="Logo" className="w-full h-full object-contain" />
                                ) : (
                                    <Upload className="text-gray-400" size={48} />
                                )}
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 opacity-0 cursor-pointer"
                                />
                            </div>
                            <p className="text-xs text-gray-500 italic">Cliquez pour télécharger le logo (PNG, JPG).</p>
                        </div>

                        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nom de la Société</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.nomSociete}
                                    onChange={(e) => setFormData({ ...formData, nomSociete: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Professionnel</label>
                                <input
                                    type="email"
                                    required
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.telephone}
                                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.adresse}
                                    onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Matricule Fiscal (MF)</label>
                                <input
                                    type="text"
                                    value={formData.MF}
                                    onChange={(e) => setFormData({ ...formData, MF: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Compte RIB</label>
                                <input
                                    type="text"
                                    value={formData.RIB}
                                    onChange={(e) => setFormData({ ...formData, RIB: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Message de Pied de Page (Footer)</label>
                                <textarea
                                    value={formData.footerMessage}
                                    onChange={(e) => setFormData({ ...formData, footerMessage: e.target.value })}
                                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none h-24"
                                    placeholder="Merci pour votre confiance..."
                                ></textarea>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-end pt-6 border-t font-semibold">
                        <button
                            type="submit"
                            className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-xl flex items-center space-x-2 transition-transform active:scale-95"
                        >
                            <Save size={20} />
                            <span>Enregistrer les Paramètres</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CompanySettings;
