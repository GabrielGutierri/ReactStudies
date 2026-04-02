const mongoose = require('../config/database');

const studentSchema = new mongoose.Schema(
    {
        ra: { type: Number, required: true },
        name: { type: String, required: true },
        photo: {type: Buffer, required: true}
    }
)

module.exports = mongoose.model('Student', studentSchema);
