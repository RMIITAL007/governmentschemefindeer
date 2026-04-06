# API Routes Documentation

## Base URL
```
http://localhost:5000/api
```

## Health Check
```
GET /health
Response: { status: "Server running ✓" }
```

---

## Scheme Endpoints

### 1. Get All Schemes
```
GET /schemes

Response:
{
  "success": true,
  "count": 50,
  "data": [
    {
      "_id": "...",
      "name": "PM Kisan Samman Nidhi",
      "description": "...",
      "benefits": [...],
      "eligibility": { ... },
      "officialLink": "..."
    }
  ]
}
```

### 2. Get Scheme by ID
```
GET /schemes/:id

Response:
{
  "success": true,
  "data": { scheme object }
}

Error:
{
  "success": false,
  "error": "Scheme not found"
}
```

### 3. Find Eligible Schemes (Main Feature)
```
POST /schemes/find-eligible

Body:
{
  "age": 28,
  "gender": "Male",
  "income": 500000,
  "state": "Maharashtra",
  "profession": "Salaried",
  "category": "General",
  "educationLevel": "Graduate"
}

Response:
{
  "success": true,
  "userProfile": { ... },
  "totalSchemes": 50,
  "eligibleCount": 12,
  "eligibleSchemes": [
    {
      "_id": "...",
      "name": "...",
      "matchPercentage": 95,
      "isEligible": true,
      ...
    }
  ],
  "message": "Found 12 eligible scheme(s) for you"
}

Error:
{
  "success": false,
  "error": "All fields are required"
}
```

### 4. Search Schemes
```
GET /schemes/search?query=Kisan

Response:
{
  "success": true,
  "count": 5,
  "data": [ matching schemes ]
}
```

### 5. Filter by State
```
GET /schemes/filter/state?state=Maharashtra

Response:
{
  "success": true,
  "count": 40,
  "state": "Maharashtra",
  "data": [ schemes in state ]
}
```

### 6. Filter by Category
```
GET /schemes/filter/category?category=SC

Response:
{
  "success": true,
  "count": 25,
  "category": "SC",
  "data": [ schemes for category ]
}
```

### 7. Get Statistics
```
GET /schemes/stats/overview

Response:
{
  "success": true,
  "stats": {
    "totalSchemes": 50,
    "totalUsers": 234,
    "totalStatesSupported": 28
  }
}
```

---

## Favorites Endpoints

### 1. Get User's Favorites
```
GET /favorites?deviceId=<uuid>

Response:
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "...",
      "schemeId": "...",
      "schemeName": "...",
      "deviceId": "...",
      "addedAt": "2024-01-15T..."
    }
  ]
}
```

### 2. Add to Favorites
```
POST /favorites/add

Body:
{
  "schemeId": "...",
  "deviceId": "<uuid>",
  "schemeName": "PM Kisan Samman Nidhi"
}

Response:
{
  "success": true,
  "message": "Added to favorites",
  "data": { favorite object }
}

Error:
{
  "success": false,
  "error": "Already added to favorites"
}
```

### 3. Remove from Favorites
```
POST /favorites/remove

Body:
{
  "schemeId": "...",
  "deviceId": "<uuid>"
}

Response:
{
  "success": true,
  "message": "Removed from favorites"
}
```

### 4. Check if Favorited
```
GET /favorites/check?schemeId=<id>&deviceId=<uuid>

Response:
{
  "success": true,
  "isFavorited": true
}
```

---

## Error Handling

All error responses follow this format:
```
{
  "success": false,
  "error": "Error message describing what went wrong"
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `404` - Not Found
- `500` - Server Error

---

## Testing with Curl

### Find Eligible Schemes
```bash
curl -X POST http://localhost:5000/api/schemes/find-eligible \
  -H "Content-Type: application/json" \
  -d '{
    "age": 28,
    "gender": "Male",
    "income": 500000,
    "state": "Maharashtra",
    "profession": "Salaried",
    "category": "General",
    "educationLevel": "Graduate"
  }'
```

### Get All Schemes
```bash
curl http://localhost:5000/api/schemes
```

### Search Schemes
```bash
curl "http://localhost:5000/api/schemes/search?query=Kisan"
```

### Get Statistics
```bash
curl http://localhost:5000/api/schemes/stats/overview
```

---

## Testing with Postman

1. Import the following as requests in Postman:
   - Method: POST
   - URL: `http://localhost:5000/api/schemes/find-eligible`
   - Headers: Content-Type: application/json
   - Body (JSON):
     ```json
     {
       "age": 28,
       "gender": "Male",
       "income": 500000,
       "state": "Maharashtra",
       "profession": "Salaried",
       "category": "General",
       "educationLevel": "Graduate"
     }
     ```

2. Send and verify the response

---

## Response Examples

### Scheme Object
```json
{
  "_id": "ObjectId",
  "name": "PM Kisan Samman Nidhi",
  "description": "Direct income support to all farmers in India",
  "overview": "A centrally sponsored scheme...",
  "benefits": [
    "₹6,000 per year in three equal installments",
    "Financial stability for farmers",
    "Direct bank transfer"
  ],
  "eligibility": {
    "minAge": 18,
    "maxAge": 75,
    "income": {
      "min": 0,
      "max": 500000
    },
    "categories": ["General", "OBC", "SC", "ST"],
    "states": ["All"],
    "professions": ["Farmer"],
    "educationLevels": ["10th", "12th", "Graduate", "Post-graduate", "Diploma"],
    "gender": ["All"]
  },
  "benefits": [...],
  "applicationProcess": "Register on PMKISAN.GOV.IN",
  "officialLink": "https://pmkisan.gov.in",
  "documents": ["Land records", "Bank account details", "Aadhaar card"],
  "contactInfo": "1800-115-526 (Toll Free)",
  "createdAt": "2024-01-15T..."
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider adding rate limiting middleware.

---

## Authentication

Currently, the API doesn't require authentication. Consider adding JWT authentication for production use.
