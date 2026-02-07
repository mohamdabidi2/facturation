const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
    nom: { type: String, required: true },
    adresse: { type: String, required: true },
    telephone: { type: String, required: true },
    email: { type: String, required: true },
    MF: { type: String } // Optional: Matricule Fiscal
}, { timestamps: true });

module.exports = mongoose.model('Client', clientSchema);
