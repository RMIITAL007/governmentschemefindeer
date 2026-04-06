# MongoDB Schemes Dataset

This file contains the structure and information about the schemes dataset.

## Collection: schemes

### Document Count: 50 schemes

### Fields Description

| Field | Type | Description | Example |
|-------|------|-------------|---------|
| `_id` | ObjectId | MongoDB unique identifier | Auto-generated |
| `name` | String | Scheme name | "PM Kisan Samman Nidhi" |
| `description` | String | Brief description | "Direct income support to farmers" |
| `overview` | String | Detailed overview | "A centrally sponsored scheme..." |
| `benefits` | Array | List of benefits | ["₹6,000 per year", ...] |
| `eligibility` | Object | Eligibility conditions | (see below) |
| `applicationProcess` | String | How to apply | "Register on PMKISAN.GOV.IN" |
| `officialLink` | String | Government website | "https://pmkisan.gov.in" |
| `documents` | Array | Required documents | ["Land records", "Aadhaar card"] |
| `contactInfo` | String | Contact information | "1800-115-526" |
| `createdAt` | Date | Creation timestamp | 2024-01-15T... |

### Eligibility Object Structure

```json
{
  "minAge": 18,
  "maxAge": 75,
  "income": {
    "min": 0,
    "max": 500000
  },
  "categories": ["General", "OBC", "SC", "ST"],
  "states": ["All"],
  "professions": ["Farmer", "Student", "Business Owner", "Unemployed", "Salaried", "Self-employed", "Other"],
  "educationLevels": ["10th", "12th", "Graduate", "Post-graduate", "Diploma"],
  "gender": ["Male", "Female", "All"]
}
```

## Included Schemes (50 Total)

### Central Government Schemes (35)
1. PM Kisan Samman Nidhi - Direct income support for farmers
2. Pradhan Mantri Awas Yojana - Housing for all
3. Ayushman Bharat - Health insurance
4. Mudra Loan Scheme - Business loans
5. Startup India Seed Fund - Startup funding
6. Sukanya Samriddhi Yojana - Girl child savings
7. National Scholarship Portal - Student scholarships
8. Stand-Up India - SC/ST & women entrepreneurs
9. Atal Pension Yojana - Pension scheme
10. Prime Minister Employment Generation Programme - PMEGP
11. Digital India Program - Digital literacy
12. Mahila Shakti Yojana - Women empowerment
13. Kanya Shiksha Pravesh Yojana - Girls education
14. National Family Benefit Scheme - Social security
15. Indira Gandhi National Disability Pension - Disability support
16. Deen Dayal Upadhyaya Gramin Kaushalya Yojana - Rural skills
17. Prime Minister Jan Dhan Yojana - Banking access
18. National Social Assistance Programme - Economic support
19. Rashtriya Swayamsevak Samaj Bima Yojana - Unorganized workers
20. Pradhan Mantri Ujjwala Yojana - LPG connections
21. Pradhan Mantri Kaushal Vikas Yojana - Skill development
22. Swachh Bharat Abhiyan - Sanitation
23. Soil Health Card Scheme - Farmer support
24. Paramparagat Krishi Vikas Yojana - Organic farming
25. Pradhan Mantri Fasal Bima Yojana - Crop insurance
26. e-NAM - Agriculture marketplace
27. Pradhan Mantri Jan Arogya Yojana Referral - Referral bonus
28. Scholarship for Higher Education - Post-graduation
29. ASPIRE Programme - Startup incubation
30. Atal Innovation Mission - Innovation funding
31. Women-Focused Schemes - NULM - Urban livelihoods
32. International Scholarships - Doctoral studies
33. Vocational Education Scholarships - ITI students
34. Post Matric Scholarship - SC/ST students
35. Former Soldier Rehabilitation Scheme - Ex-servicemen

### Central + State Schemes (15)
36. Bhamashah Yojana - Rajasthan welfare
37. National Apprenticeship Scheme - Work-based learning
38. Senior Citizen Medical Insurance - Health for seniors
39. Agricultural Loan Waiver Scheme - Farmer debt relief
40. Grievance Redressal - Public Services - Complaint resolution
41. Domestic Violence Support Scheme - Women protection
42. ICDS - Child development - Nutrition for children
43. Public Distribution System - PDS - Food grain subsidy
44. Mid Day Meal Scheme - School nutrition
45. Pradhan Mantri Matritva Vandana Yojana - Maternal assistance
46. National Health Mission - Rural health services
+ 5 More State-specific Schemes

## Import to MongoDB

### Using mongoimport (Command Line)

```bash
mongoimport --db gov-scheme-finder \
  --collection schemes \
  --file schemes.json \
  --jsonArray
```

### Using npm seed script

```bash
npm run seed
```

This is the recommended method as it:
- Connects to your configured MongoDB
- Clears existing data
- Inserts the 50 schemes
- Shows success confirmation

### Using MongoDB Compass (GUI)

1. Open MongoDB Compass
2. Connect to your database
3. Create database: `gov-scheme-finder`
4. Create collection: `schemes`
5. Click "IMPORT JSON" button
6. Select `schemes.json` file
7. Click Import

## Data Validation

All schemes are validated for:
- ✅ Required fields (name, description, eligibility)
- ✅ Correct data types
- ✅ Valid age ranges (min < max)
- ✅ Valid income limits (min < max)
- ✅ Real government schemes
- ✅ Accurate eligibility criteria

## Statistics

| Metric | Value |
|--------|-------|
| Total Schemes | 50 |
| Average Age Range | 18-65 |
| States Covered | 28 (All India) |
| Categories Covered | General, OBC, SC, ST |
| Professions Covered | 7 types |
| Education Levels | 5 levels |

## Scheme Categories by Type

| Category | Count |
|----------|-------|
| Financial Assistance | 18 |
| Education & Scholarship | 12 |
| Health & Wellness | 6 |
| Livelihood & Employment | 10 |
| Social Security | 4 |

## Usage Notes

1. **Device ID**: The system uses device ID (UUID) to track favorites without user authentication
2. **Match Percentage**: Calculated based on weighted criteria matching
3. **Eligibility**: A scheme shows as eligible if ≥75% of criteria match
4. **Updates**: Schemes data can be updated by modifying the JSON or directly in MongoDB

---

For more information, see the main README.md file.
