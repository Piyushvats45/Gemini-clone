
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;


import { GoogleGenAI } from "@google/genai";



const ai = new GoogleGenAI({ apiKey });

async function runChat(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,   // ✅ USE USER PROMPT
  });

  return response.text; // ✅ RETURN RESPONSE
}

export default runChat;


// import { GoogleGenAI } from "@google/genai";

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
// const ai = new GoogleGenAI({apiKey});

// async function runChat(prompt) {
//   const response = await ai.models.generateContent({
//     model: "gemini-2.5-flash",
//     contents: "Explain how AI works in a few words",
//   });
//   console.log(response.text);
// }

// export default runChat;

