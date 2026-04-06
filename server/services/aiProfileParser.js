const axios = require('axios');

const OPENAI_API_URL = 'https://api.openai.com/v1/responses';

const FIELD_OPTIONS = {
  genders: ['Male', 'Female', 'Other'],
  professions: ['Student', 'Farmer', 'Business Owner', 'Unemployed', 'Salaried', 'Self-employed', 'Other'],
  categories: ['General', 'OBC', 'SC', 'ST'],
  educationLevels: ['10th', '12th', 'Diploma', 'Graduate', 'Post-graduate'],
  states: [
    'Andhra Pradesh',
    'Arunachal Pradesh',
    'Assam',
    'Bihar',
    'Chhattisgarh',
    'Goa',
    'Gujarat',
    'Haryana',
    'Himachal Pradesh',
    'Jharkhand',
    'Karnataka',
    'Kerala',
    'Madhya Pradesh',
    'Maharashtra',
    'Manipur',
    'Meghalaya',
    'Mizoram',
    'Nagaland',
    'Odisha',
    'Punjab',
    'Rajasthan',
    'Sikkim',
    'Tamil Nadu',
    'Telangana',
    'Tripura',
    'Uttar Pradesh',
    'Uttarakhand',
    'West Bengal'
  ]
};

const autofillSchema = {
  name: 'scheme_profile_autofill',
  strict: true,
  schema: {
    type: 'object',
    additionalProperties: false,
    required: ['age', 'gender', 'income', 'state', 'profession', 'category', 'educationLevel', 'summary'],
    properties: {
      age: { type: 'integer', minimum: 0, maximum: 100 },
      gender: { type: 'string', enum: FIELD_OPTIONS.genders },
      income: { type: 'integer', minimum: 0 },
      state: { type: 'string', enum: FIELD_OPTIONS.states },
      profession: { type: 'string', enum: FIELD_OPTIONS.professions },
      category: { type: 'string', enum: FIELD_OPTIONS.categories },
      educationLevel: { type: 'string', enum: FIELD_OPTIONS.educationLevels },
      summary: { type: 'string' }
    }
  }
};

const getApiKey = () => {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey || apiKey === 'your_openai_api_key_here') {
    throw new Error('OpenAI API key is missing. Set OPENAI_API_KEY in server/.env to enable AI autofill.');
  }

  return apiKey;
};

const extractJsonPayload = (responseData) => {
  if (responseData.output_parsed) {
    return responseData.output_parsed;
  }

  if (typeof responseData.output_text === 'string' && responseData.output_text.trim()) {
    return JSON.parse(responseData.output_text);
  }

  const textPart = responseData.output
    ?.flatMap((item) => item.content || [])
    ?.find((part) => part.type === 'output_text' && typeof part.text === 'string');

  if (textPart?.text) {
    return JSON.parse(textPart.text);
  }

  throw new Error('AI response did not include structured profile data.');
};

const parseProfileFromPrompt = async (prompt) => {
  const apiKey = getApiKey();

  const response = await axios.post(
    OPENAI_API_URL,
    {
      model: 'gpt-4o-mini',
      input: [
        {
          role: 'system',
          content: [
            {
              type: 'input_text',
              text: [
                'Extract a government-scheme eligibility profile from the user text.',
                'Return values only from the allowed enums.',
                'Infer reasonable defaults when the user is vague:',
                '- category defaults to General',
                '- profession defaults to Other',
                '- educationLevel defaults to Graduate for college terms, 12th for school terms, otherwise Graduate',
                '- gender defaults to Other if unclear',
                'Convert incomes like "2 lakh" into rupees.',
                'The state must be one of the supported Indian states in the schema.'
              ].join('\n')
            }
          ]
        },
        {
          role: 'user',
          content: [
            {
              type: 'input_text',
              text: prompt
            }
          ]
        }
      ],
      text: {
        format: {
          type: 'json_schema',
          ...autofillSchema
        }
      }
    },
    {
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000
    }
  );

  return extractJsonPayload(response.data);
};

module.exports = {
  FIELD_OPTIONS,
  parseProfileFromPrompt
};
