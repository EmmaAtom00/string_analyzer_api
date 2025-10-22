const StringRecord = require('../models/stringRecord');
const { analyzeString } = require('../utils/stringUtils');
const { parseNaturalLanguageQuery } = require('../utils/nlpParser');

// Create and analyze string
exports.createString = async (req, res) => {
    const { value: rawValue } = req.body;
    if (!rawValue) return res.status(400).json({ error: 'invalid request body or missing "value" field' });
    if (typeof rawValue !== 'string') return res.status(422).json({ error: 'invalid data type for "value" (must be string)' });

    const value = rawValue.trim();
    const properties = analyzeString(value);

    try {
        const exists = await StringRecord.findOne({
            $or: [
                { id: properties.sha256_hash },
                { value }
            ]
        });
        if (exists) return res.status(409).json({ error: 'String already exists in the system' });

        const record = await StringRecord.create({
            id: properties.sha256_hash,
            value,
            properties
        });

        res.status(201).json(record);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Get a string by its exact value
exports.getStringByValue = async (req, res) => {
    const value = req.params.string_value;

    try {
        const record = await StringRecord.findOne({ value });
        if (!record) return res.status(404).json({ error: 'String does not exist in the system' });
        res.json(record);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

// Get all strings with filtering
exports.getAllStringsWithFilters = async (req, res) => {
    try {
        const {
            is_palindrome,
            min_length,
            max_length,
            word_count,
            contains_character
        } = req.query;

        const filter = {};

        if (is_palindrome !== undefined) {
            if (is_palindrome !== 'true' && is_palindrome !== 'false') {
                return res.status(400).json({ error: 'Invalid query parameter values or types' });
            }
            filter['properties.is_palindrome'] = is_palindrome === 'true';
        }

        if (min_length !== undefined || max_length !== undefined) {
            filter['properties.length'] = {};
            if (min_length !== undefined) {
                const min = parseInt(min_length, 10);
                if (isNaN(min)) return res.status(400).json({ error: 'Invalid query parameter values or types' });
                filter['properties.length'].$gte = min;
            }
            if (max_length !== undefined) {
                const max = parseInt(max_length, 10);
                if (isNaN(max)) return res.status(400).json({ error: 'Invalid query parameter values or types' });
                filter['properties.length'].$lte = max;
            }
        }

        if (word_count !== undefined) {
            const count = parseInt(word_count, 10);
            if (isNaN(count)) return res.status(400).json({ error: 'Invalid query parameter values or types' });
            filter['properties.word_count'] = count;
        }

        if (contains_character !== undefined) {
            if (typeof contains_character !== 'string' || contains_character.trim().length !== 1) {
                return res.status(400).json({ error: 'Invalid query parameter values or types' });
            }
            const char = contains_character.trim().charAt(0);
            filter['value'] = new RegExp(char, 'i');
        }

        const records = await StringRecord.find(filter);

        res.status(200).json({
            data: records,
            count: records.length,
            filters_applied: {
                ...(is_palindrome !== undefined && { is_palindrome: is_palindrome === 'true' }),
                ...(min_length !== undefined && { min_length: parseInt(min_length) }),
                ...(max_length !== undefined && { max_length: parseInt(max_length) }),
                ...(word_count !== undefined && { word_count: parseInt(word_count) }),
                ...(contains_character !== undefined && { contains_character: contains_character.trim().charAt(0) }),
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

// Filter by natural language query
exports.filterByNaturalLanguage = async (req, res) => {
    const query = req.query.query;

    if (!query) {
        return res.status(400).json({ error: 'Query parameter is required' });
    }

    const { filters, error } = parseNaturalLanguageQuery(query);

    if (error) {
        return res.status(400).json({ error });
    }

    if (
        filters.min_length !== undefined &&
        filters.max_length !== undefined &&
        filters.min_length > filters.max_length
    ) {
        return res.status(422).json({ error: 'Conflicting length filters: min_length > max_length' });
    }

    const mongoFilter = {};

    if (filters.is_palindrome !== undefined) {
        mongoFilter['properties.is_palindrome'] = filters.is_palindrome;
    }

    if (filters.word_count !== undefined) {
        mongoFilter['properties.word_count'] = filters.word_count;
    }

    if (filters.min_length !== undefined || filters.max_length !== undefined) {
        mongoFilter['properties.length'] = {};
        if (filters.min_length !== undefined) {
            mongoFilter['properties.length'].$gte = filters.min_length;
        }
        if (filters.max_length !== undefined) {
            mongoFilter['properties.length'].$lte = filters.max_length;
        }
    }

    if (filters.contains_character !== undefined) {
        const char = filters.contains_character.trim().charAt(0);
        mongoFilter['value'] = new RegExp(char, 'i');
    }

    try {
        const records = await StringRecord.find(mongoFilter);

        res.status(200).json({
            data: records,
            count: records.length,
            interpreted_query: {
                original: query,
                parsed_filters: filters,
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

// Delete string
exports.deleteString = async (req, res) => {
    const value = req.params.string_value;

    try {
        const result = await StringRecord.deleteOne({ value });
        if (result.deletedCount === 0) return res.status(404).json({ error: 'String does not exist in the system' });
        res.status(204).send();
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};
