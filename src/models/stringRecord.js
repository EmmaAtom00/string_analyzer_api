const mongoose = require('mongoose');

const StringRecordSchema = new mongoose.Schema({
    id: { type: String, unique: true }, // SHA256
    value: { type: String, unique: true },
    properties: {
        length: Number,
        is_palindrome: Boolean,
        unique_characters: Number,
        word_count: Number,
        sha256_hash: String,
        character_frequency_map: Object
    },
    created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StringRecord', StringRecordSchema);
