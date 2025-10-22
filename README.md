````markdown
#  String Analyzer API

A RESTful API that analyzes strings, computes properties, and stores them using Express.js and MongoDB.

##  Features

- Analyze and store string properties
- Check if a string is a palindrome
- Count unique characters (excluding spaces)
- Count words
- Generate SHA-256 hash
- Character frequency map
- Retrieve, filter, or delete stored strings
- Natural language filtering support

---

##  Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/string-analyzer-api.git
cd string-analyzer-api
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file

```
MONGODB_URI=mongodb://localhost:27017/string_analyzer
```

### 4. Run the server

```bash
npm start
```

---

##  Running Locally

Use Thunder Client, Postman, or CURL to test the API.

---

##  API Endpoints

### 1. Analyze/Create String

**POST /strings**

```json
{
  "value": "string to analyze"
}
```

 **Response:**

```json
{
  "id": "abc123...",
  "value": "string to analyze",
  "properties": {
    "length": 17,
    "is_palindrome": false,
    "unique_characters": 12,
    "word_count": 3,
    "sha256_hash": "abc123...",
    "character_frequency_map": {
      "s": 1, "t": 2, ...
    }
  },
  "created_at": "2025-08-27T10:00:00Z"
}
```

---

### 2. Get Specific String

**GET /strings/:string_value**

---

### 3. Get All Strings with Filters

**GET /strings?is_palindrome=true&min_length=5&word_count=2**

Query parameters:

* `is_palindrome` (true/false)
* `min_length` / `max_length` (integer)
* `word_count` (integer)
* `contains_character` (single character)

---

### 4. Natural Language Filtering

**GET /strings/filter-by-natural-language?query=palindromic strings containing a**

---

### 5. Delete a String

**DELETE /strings/:string_value**

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* Thunder Client/Postman (for testing)

---

##  Author

* **Full Name:** [Your Name]
* **Email:** [your.email@example.com](mailto:your.email@example.com)
