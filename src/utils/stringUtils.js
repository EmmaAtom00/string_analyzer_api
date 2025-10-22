const crypto = require('crypto');

exports.analyzeString = (value) => {
    const trimmedValue = value.trim();

    const normalized = trimmedValue.toLowerCase();

    const uniqueChars = new Set(normalized.replace(/\s+/g, '').split(''));
    const charFreq = {};

    for (const char of normalized) {
        if (char === ' ') continue; // ignore space in frequency map
        charFreq[char] = (charFreq[char] || 0) + 1;
    }

    return {
        length: trimmedValue.length,
        is_palindrome: normalized.replace(/\s+/g, '') === normalized.replace(/\s+/g, '').split('').reverse().join(''),
        unique_characters: uniqueChars.size,
        word_count: trimmedValue.trim().split(/\s+/).length,
        sha256_hash: crypto.createHash('sha256').update(trimmedValue).digest('hex'),
        character_frequency_map: charFreq,
    };
};
