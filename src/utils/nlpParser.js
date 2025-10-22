function parseNaturalLanguageQuery(query) {
    const filters = {};

    const q = query.toLowerCase();

    // Palindromic check
    if (q.includes('palindromic')) {
        filters.is_palindrome = true;
    }

    // Word count checks
    if (q.includes('single word')) {
        filters.word_count = 1;
    }

    // Length filters
    const longerMatch = q.match(/longer than (\d+)/);
    if (longerMatch) {
        filters.min_length = parseInt(longerMatch[1]) + 1;
    }

    const shorterMatch = q.match(/shorter than (\d+)/);
    if (shorterMatch) {
        filters.max_length = parseInt(shorterMatch[1]) - 1;
    }

    // Contains character
    const containsCharMatch = q.match(/letter (\w)/);
    if (containsCharMatch) {
        filters.contains_character = containsCharMatch[1];
    }

    // Heuristic: "first vowel"
    if (q.includes('first vowel')) {
        filters.contains_character = 'a';
    }

    // Return error if nothing was parsed
    if (Object.keys(filters).length === 0) {
        return { error: 'Unable to parse query' };
    }

    return { filters };
}

module.exports = { parseNaturalLanguageQuery };
