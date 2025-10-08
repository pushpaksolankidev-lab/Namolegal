const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const LegalModel = new mongoose.Schema({
    appNo: {
        type: String,
        default: ""
    },
    custName: {
        type: String,
        default: ""
    },
    bankName: {
        type: String,
        default: ""
    },
    address: {
        type: String,
        default: ""
    },
    type: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ["active", "pending", "Rejected"],
        default: "active"
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
    },
    // Soft delete fields
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date, default: null }
}, { timestamps: true })
module.exports = mongoose.model('legal', LegalModel);