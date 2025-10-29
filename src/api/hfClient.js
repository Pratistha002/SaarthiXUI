// Lightweight Hugging Face Inference API client for text generation
// Reads from env VITE_HF_API_KEY with a safe fallback provided by the user

const DEFAULT_MODEL = (typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_HF_MODEL) || "HuggingFaceH4/zephyr-7b-beta";

function getApiKey(overriddenKey) {
	if (overriddenKey) return overriddenKey;
	const envKey = typeof import.meta !== "undefined" && import.meta.env && import.meta.env.VITE_HF_API_KEY;
	// Fallback to the provided key only for local dev usage
	return envKey || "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";
}

async function callHuggingFace({ prompt, model = DEFAULT_MODEL, parameters = {}, apiKeyOverride }) {
	const apiKey = getApiKey(apiKeyOverride);
	const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
		method: "POST",
		headers: {
			Authorization: `Bearer ${apiKey}`,
			"Content-Type": "application/json",
			"X-Wait-For-Model": "true",
		},
		body: JSON.stringify({
			inputs: prompt,
			parameters: {
				max_new_tokens: 512,
				temperature: 0.7,
				return_full_text: false,
				...parameters,
			},
		}),
	});

	if (!response.ok) {
		const text = await response.text().catch(() => "");
		let message = `Hugging Face API error: ${response.status} ${text}`;
		if (response.status === 401) {
			message = "Unauthorized (401). Check your Hugging Face API key.";
		}
		if (response.status === 403) {
			message = "Forbidden (403). Your token lacks permissions for Inference API or the model is gated. Use a token with Inference permissions or select a public model.";
		}
		if (response.status === 404) {
			message = "Not Found (404). The model name is invalid or unavailable. Pick a public model (e.g., HuggingFaceH4/zephyr-7b-beta) or correct typos.";
		}
		throw new Error(message);
	}

	// Typical HF text-generation output: [{ generated_text: "..." }]
	const data = await response.json();
	if (Array.isArray(data) && data.length && data[0].generated_text) {
		return data[0].generated_text;
	}
	// Some models return a plain object or string
	if (typeof data === "string") return data;
	return JSON.stringify(data);
}

export async function generateQuestionsForRole(role, opts = {}) {
	const prompt = `You are an expert interviewer. Generate exactly 5 concise, realistic interview questions for the role: "${role}".
Return ONLY a valid JSON array of strings. Example: ["Q1", "Q2", "Q3", "Q4", "Q5"].`;
	const text = await callHuggingFace({ prompt, model: opts.model || DEFAULT_MODEL, apiKeyOverride: opts.apiKey });
	try {
		const parsed = JSON.parse(text);
		if (Array.isArray(parsed)) return parsed.slice(0, 5);
	} catch (_) {
		// fall through
	}
	// Fallback: split lines if model didn't respect JSON
	return text
		.split(/\n|\r/) // split by newlines
		.map((s) => s.replace(/^[-*\d.\)\s]+/, "").trim())
		.filter(Boolean)
		.slice(0, 5);
}

export async function reviewAnswers(role, qaPairs, opts = {}) {
	// qaPairs: [{ question, answer }]
	const qaText = qaPairs
		.map((p, i) => `Q${i + 1}: ${p.question}\nA${i + 1}: ${p.answer}`)
		.join("\n\n");
	const prompt = `You are a senior interviewer for the role: "${role}".
Given the following candidate answers, provide structured feedback.
Return ONLY valid JSON with the following shape:
{
  "perQuestion": [
    { "question": string, "score": number, "feedback": string, "improvements": string[] }
  ],
  "overallSummary": string,
  "overallScore": number
}

Answers:\n\n${qaText}`;

	const text = await callHuggingFace({ prompt, parameters: { max_new_tokens: 700 }, model: opts.model || DEFAULT_MODEL, apiKeyOverride: opts.apiKey });
	try {
		const parsed = JSON.parse(text);
		return parsed;
	} catch (_) {
		// Provide a tolerant fallback structure
		return {
			perQuestion: qaPairs.map((p) => ({
				question: p.question,
				score: 0,
				feedback: "Model returned unstructured feedback. Please refine and resubmit.",
				improvements: [],
			})),
			overallSummary: text,
			overallScore: 0,
		};
	}
}

export function isHfConfigured() {
	return Boolean(getApiKey());
}


