const mongoose = require('../config/database');

const authorizationSchema = new mongoose.Schema(
    { 
        ra: { type: Number, required: true },
        date: {type: Date, required: true},
        quantity: {type: Number, required: true},
        delivered: {type: Boolean, required: false}
    }
)

authorizationSchema.index({ ra: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Authorization', authorizationSchema);
