import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export async function analyzeSymptoms(options) {
  const {
    symptoms,
    includeConditions = true,
    includePrecautions = true,
    includeMedicalAttention = true,
    includeLifestyleRecommendations = true,
  } = options;

  let prompt = `Analyze the following symptoms and provide a detailed response based on the specified sections:\n\nSymptoms: ${symptoms}\n\nInclude:\n`;

  if (includeConditions) prompt += "1. Possible conditions\n";
  if (includePrecautions) prompt += "2. Precautions and immediate steps\n";
  if (includeMedicalAttention)
    prompt += "3. When to seek medical attention\n";
  if (includeLifestyleRecommendations)
    prompt += "4. Lifestyle recommendations\n\n";

  prompt +=
    "Note: This is not a substitute for professional medical advice.";

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text();
  } catch (error) {
    console.error("Error analyzing symptoms:", error);

    return "An error occurred while analyzing symptoms. Please ensure the input is correct and try again. If the issue persists, consult a medical professional.";
  }
}

export async function generateChatResponse(userMessage, systemPrompt) {
  const prompt = `${systemPrompt}\nUser: ${userMessage}\nAssistant:`;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text();
  } catch (error) {
    console.error("Error generating chatbot response:", error);

    return "I'm having trouble responding. Please try again later.";
  }
}
export async function analyzeNutrition(foodName, quantity) {
  const prompt = `
You are a professional nutritionist.

Analyze the following food item.

Food: ${foodName}
Quantity: ${quantity}

Provide the response in Markdown with the following sections:

# Nutrition Analysis

## Basic Information
- Food Name
- Quantity

## Estimated Nutrition Facts
| Nutrient | Amount |
|-----------|--------|
| Calories | |
| Protein | |
| Carbohydrates | |
| Fats | |
| Fiber | |
| Sugar | |
| Sodium | |
| Potassium | |
| Cholesterol | |

## Vitamins & Minerals

List important vitamins and minerals.

## Health Benefits

Provide bullet points.

## Dietary Considerations

Mention whether it is suitable for:
- Weight Loss
- Diabetics
- Heart Health
- High Protein Diet
- Low Carb Diet

## Recommendation

Give a short recommendation.

Mention that all nutritional values are approximate.
`;

  try {
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const result = await model.generateContent(prompt);

    return result.response.text();
  } catch (error) {
    console.error(error);
    return "Unable to analyze nutrition at the moment.";
  }
}

export const geminiUtils = {
  analyzeSymptoms,
  analyzeNutrition,
  generateChatResponse,
};