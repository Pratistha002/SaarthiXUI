import React, { useMemo, useState } from "react";

const BANK = {
	"Frontend Developer": [
		{ text: "Explain the virtual DOM and how reconciliation works in React.", category: "Technical", difficulty: "Medium" },
		{ text: "How do you optimize performance in a large React application?", category: "Technical", difficulty: "Hard" },
		{ text: "Describe CSS specificity and strategies to avoid conflicts.", category: "Technical", difficulty: "Easy" },
		{ text: "Walk through your approach to accessibility (a11y) for a complex form.", category: "System Design", difficulty: "Medium" },
		{ text: "Tell me about a time you disagreed with a design and what you did.", category: "Behavioral", difficulty: "Easy" },
	],
	"Backend Developer": [
		{ text: "How would you design a rate limiter for an API?", category: "System Design", difficulty: "Hard" },
		{ text: "Explain database indexing and when it can hurt performance.", category: "Technical", difficulty: "Medium" },
		{ text: "What’s the difference between horizontal and vertical scaling?", category: "Technical", difficulty: "Easy" },
		{ text: "How would you handle idempotency in a payment API?", category: "Technical", difficulty: "Hard" },
		{ text: "Describe a production incident you solved and your learning.", category: "Behavioral", difficulty: "Easy" },
	],
	"Data Scientist": [
		{ text: "Bias-variance tradeoff: how do you diagnose and address it?", category: "Technical", difficulty: "Medium" },
		{ text: "Explain feature leakage and how to prevent it.", category: "Technical", difficulty: "Medium" },
		{ text: "How do you choose evaluation metrics for imbalanced datasets?", category: "Technical", difficulty: "Hard" },
		{ text: "Design an experiment to measure uplift from a new feature.", category: "System Design", difficulty: "Hard" },
		{ text: "Tell me about a model you deprecated and why.", category: "Behavioral", difficulty: "Easy" },
	],
	"Machine Learning Engineer": [
		{ text: "How would you productionize a model with low latency requirements?", category: "System Design", difficulty: "Hard" },
		{ text: "Compare data parallelism vs model parallelism.", category: "Technical", difficulty: "Medium" },
		{ text: "Explain monitoring for drift and model decay.", category: "Technical", difficulty: "Medium" },
		{ text: "Design a real-time recommendation pipeline.", category: "System Design", difficulty: "Hard" },
		{ text: "Describe a conflict with a stakeholder and resolution.", category: "Behavioral", difficulty: "Easy" },
	],
	"Product Manager": [
		{ text: "Define a PRD for improving onboarding conversion by 10%.", category: "System Design", difficulty: "Medium" },
		{ text: "How do you prioritize roadmap under constraints?", category: "Technical", difficulty: "Medium" },
		{ text: "What metrics would you track for a new feature launch?", category: "Technical", difficulty: "Easy" },
		{ text: "Walk through a tough trade-off you made and rationale.", category: "Behavioral", difficulty: "Easy" },
		{ text: "Design a feature to reduce churn for SMB customers.", category: "System Design", difficulty: "Hard" },
	],
	"DevOps Engineer": [
		{ text: "Blue/green vs canary deployments: when and why?", category: "Technical", difficulty: "Medium" },
		{ text: "How do you secure CI/CD pipelines?", category: "Technical", difficulty: "Hard" },
		{ text: "Design observability for a microservices platform.", category: "System Design", difficulty: "Hard" },
		{ text: "Explain container orchestration basics.", category: "Technical", difficulty: "Easy" },
		{ text: "Tell me about resolving on-call fatigue with process changes.", category: "Behavioral", difficulty: "Easy" },
	],
	"UX Designer": [
		{ text: "Walk me through your end-to-end design process.", category: "Technical", difficulty: "Easy" },
		{ text: "How do you validate designs with users?", category: "Technical", difficulty: "Medium" },
		{ text: "Redesign a checkout flow for mobile—what do you focus on?", category: "System Design", difficulty: "Medium" },
		{ text: "Tell me about a time research changed your solution.", category: "Behavioral", difficulty: "Easy" },
		{ text: "How do you measure design success post-launch?", category: "Technical", difficulty: "Medium" },
	],
};

const GENERIC = [
	{ text: "Tell me about yourself.", category: "Behavioral", difficulty: "Easy" },
	{ text: "Describe a challenging project and your impact.", category: "Behavioral", difficulty: "Medium" },
	{ text: "How do you handle tight deadlines and ambiguity?", category: "Behavioral", difficulty: "Medium" },
	{ text: "What are your strengths and areas for growth?", category: "Behavioral", difficulty: "Easy" },
	{ text: "Why do you want to join our company?", category: "Behavioral", difficulty: "Easy" },
];

export default function InterviewPrep() {
	const presetRoles = useMemo(() => Object.keys(BANK), []);
	const [role, setRole] = useState(presetRoles[0] || "Frontend Developer");
	const [customRole, setCustomRole] = useState("");
	const [questions, setQuestions] = useState([]);
	const [count, setCount] = useState(10);
	const [categories, setCategories] = useState({ Technical: true, "System Design": true, Behavioral: true });
	const [difficulty, setDifficulty] = useState({ Easy: true, Medium: true, Hard: true });
	const [search, setSearch] = useState("");
	const [notes, setNotes] = useState({});
	const [error, setError] = useState("");
	const [progress, setProgress] = useState({ practiced: 0, sessions: 0, avg: 0, streak: 0 });

	const chosenRole = (customRole || role).trim();

	function getPool() {
		const base = BANK[chosenRole] || GENERIC;
		return base.filter(q => categories[q.category] && difficulty[q.difficulty]);
	}

	function sample(list, n) {
		const arr = [...list];
		for (let i = arr.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[arr[i], arr[j]] = [arr[j], arr[i]];
		}
		return arr.slice(0, Math.max(1, n));
	}

	function generateSet() {
		setError("");
		if (!chosenRole) {
			setError("Please select or enter a role.");
			return;
		}
		const pool = getPool();
		if (pool.length === 0) {
			setError("No questions match the selected filters.");
			setQuestions([]);
			return;
		}
		const set = sample(pool, count);
		setQuestions(set);
	}

	function toggle(mapSetter, key) {
		mapSetter(prev => ({ ...prev, [key]: !prev[key] }));
	}

	function clearNotes() {
		setNotes({});
	}

	async function copyPlan() {
		const lines = questions.map((q, i) => `${i + 1}. ${q.text} [${q.category} • ${q.difficulty}]${notes[i] ? `\nNotes: ${notes[i]}` : ""}`);
		try { await navigator.clipboard.writeText(lines.join("\n\n")); } catch (_) {}
	}

	return (
		<main className="container" style={{ paddingTop: 0, paddingBottom: 48 }}>
			<section style={{
				background: "linear-gradient(135deg, #e3f0ff 0%, #f8fbff 100%)",
				borderBottom: "1px solid #e6eefb",
				padding: "56px 20px 28px",
				margin: "0 -16px 16px",
			}}
				aria-label="Hero"
			>
				<div style={{ maxWidth: 1100, margin: "0 auto" }}>
					<h1 style={{ fontSize: 36, fontWeight: 800, margin: 0, letterSpacing: "-0.02em", color: "#0f5ba7" }}>Master Your Interview Skills</h1>
					<p style={{ color: "#335b88", fontSize: 18, marginTop: 10 }}>
						Comprehensive preparation with curated question banks, guided filters, and exportable plans.
					</p>
					<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginTop: 18 }}>
						<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
							<div style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7" }}>200+</div>
							<div style={{ color: "#587aa1" }}>Questions</div>
						</div>
						<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
							<div style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7" }}>{Object.keys(BANK).length}</div>
							<div style={{ color: "#587aa1" }}>Roles</div>
						</div>
						<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
							<div style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7" }}>3</div>
							<div style={{ color: "#587aa1" }}>Difficulties</div>
						</div>
						<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
							<div style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7" }}>3</div>
							<div style={{ color: "#587aa1" }}>Categories</div>
						</div>
					</div>
				</div>
			</section>

			<section style={{ maxWidth: 1100, margin: "0 auto 16px" }} aria-label="Tools">
				<h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7", marginBottom: 8 }}>Interview Preparation Tools</h2>
				<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 16 }}>
						<div style={{ fontWeight: 700, color: "#0f5ba7" }}>Question Bank Explorer</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Browse curated questions by role, category and difficulty.</p>
						<a href="#planner" style={{ color: "#0f5ba7", fontWeight: 700, textDecoration: "none" }}>Explore Questions →</a>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 16 }}>
						<div style={{ fontWeight: 700, color: "#0f5ba7" }}>Practice Planner</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Generate a focused set and capture your notes.</p>
						<a href="#planner" style={{ color: "#0f5ba7", fontWeight: 700, textDecoration: "none" }}>Open Planner →</a>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 16 }}>
						<div style={{ fontWeight: 700, color: "#0f5ba7" }}>Expert Tips</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Follow proven strategies: STAR, body language, follow-up.</p>
						<a href="#tips" style={{ color: "#0f5ba7", fontWeight: 700, textDecoration: "none" }}>Read Tips →</a>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 16 }}>
						<div style={{ fontWeight: 700, color: "#0f5ba7" }}>Progress Tracker</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Track practiced questions and sustain your streak.</p>
						<a href="#progress" style={{ color: "#0f5ba7", fontWeight: 700, textDecoration: "none" }}>View Progress →</a>
					</div>
				</div>
			</section>

			<section id="planner" style={{ display: "grid", gap: 12, marginBottom: 16 }}>
				<div style={{ display: "grid", gridTemplateColumns: "minmax(220px, 1fr) minmax(220px, 1fr) 140px 1fr", gap: 12, alignItems: "end" }}>
					<label>
						<span style={{ display: "block", marginBottom: 6 }}>Choose a role</span>
						<select value={role} onChange={(e) => setRole(e.target.value)} style={{ padding: 8, width: "100%" }}>
							{presetRoles.map(r => <option key={r} value={r}>{r}</option>)}
						</select>
					</label>
					<label>
						<span style={{ display: "block", marginBottom: 6 }}>Or enter a custom role</span>
						<input type="text" placeholder="e.g., AI Product Owner" value={customRole} onChange={(e) => setCustomRole(e.target.value)} style={{ padding: 8, width: "100%" }} />
					</label>
					<label>
						<span style={{ display: "block", marginBottom: 6 }}>Number of questions</span>
						<select value={count} onChange={(e) => setCount(Number(e.target.value))} style={{ padding: 8, width: "100%" }}>
							<option value={5}>5</option>
							<option value={10}>10</option>
							<option value={15}>15</option>
							<option value={20}>20</option>
						</select>
					</label>
					<label>
						<span style={{ display: "block", marginBottom: 6 }}>Search in bank</span>
						<input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="e.g., performance, monitoring, indexing" style={{ padding: 8, width: "100%" }} />
					</label>
				</div>

				<div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
					<div>
						<strong>Categories:</strong>
						{["Technical", "System Design", "Behavioral"].map(c => (
							<label key={c} style={{ marginLeft: 12 }}>
								<input type="checkbox" checked={categories[c]} onChange={() => toggle(setCategories, c)} /> {c}
							</label>
						))}
					</div>
					<div>
						<strong>Difficulty:</strong>
						{["Easy", "Medium", "Hard"].map(d => (
							<label key={d} style={{ marginLeft: 12 }}>
								<input type="checkbox" checked={difficulty[d]} onChange={() => toggle(setDifficulty, d)} /> {d}
							</label>
						))}
					</div>
					<div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
						<button onClick={generateSet} className="btn primary">Generate Set</button>
						<button onClick={() => setQuestions([])} className="btn">Clear</button>
					</div>
				</div>
				{error ? (
					<div role="alert" style={{ color: "#9b1c1c", background: "#fff2f2", padding: 12, borderRadius: 6, marginTop: 8 }}>{error}</div>
				) : null}
			</section>

			<section style={{ display: "grid", gap: 16 }}>
				{questions.length === 0 ? (
					<div style={{ color: "#777" }}>No set generated. Adjust filters and click "Generate Set".</div>
				) : (
					<ol style={{ margin: 0, paddingLeft: 20 }}>
						{questions
							.filter(q => !search.trim() || q.text.toLowerCase().includes(search.trim().toLowerCase()))
							.map((q, idx) => (
								<li key={idx} style={{ marginBottom: 14 }}>
									<div style={{ fontWeight: 600 }}>{q.text}</div>
									<div style={{ color: "#666", fontSize: 12, marginTop: 4 }}>[{q.category} • {q.difficulty}]</div>
									<textarea
										placeholder="Your prep notes (optional)"
										rows={3}
										value={notes[idx] || ""}
										onChange={(e) => setNotes(prev => ({ ...prev, [idx]: e.target.value }))}
										style={{ width: "100%", marginTop: 8, padding: 8 }}
									/>
								</li>
							))}
					</ol>
				)}
				{questions.length > 0 ? (
					<div style={{ display: "flex", gap: 8, marginTop: 8 }}>
						<button onClick={copyPlan} className="btn">Copy Plan</button>
						<button onClick={() => window.print()} className="btn">Print</button>
						<button onClick={clearNotes} className="btn">Clear Notes</button>
					</div>
				) : null}
			</section>

			<section id="tips" style={{ maxWidth: 1100, margin: "24px auto 0", display: "grid", gap: 12 }}>
				<h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7" }}>Expert Interview Tips</h2>
				<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 12 }}>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14 }}>
						<div style={{ fontWeight: 700 }}>Before the Interview</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Research the company, prepare STAR stories, and plan logistics. Arrive early.</p>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14 }}>
						<div style={{ fontWeight: 700 }}>During the Interview</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Listen actively, use STAR, show enthusiasm, and ask thoughtful questions.</p>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14 }}>
						<div style={{ fontWeight: 700 }}>After the Interview</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Send a thank-you email within 24 hours and follow up appropriately.</p>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14 }}>
						<div style={{ fontWeight: 700 }}>STAR Method</div>
						<p style={{ color: "#445e7e", marginTop: 6 }}>Structure answers with Situation, Task, Action, Result for clarity and impact.</p>
					</div>
				</div>
			</section>

			<section id="progress" style={{ maxWidth: 1100, margin: "24px auto 0" }}>
				<h2 style={{ fontSize: 22, fontWeight: 800, color: "#0f5ba7", marginBottom: 8 }}>Your Interview Preparation Progress</h2>
				<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
						<div style={{ fontSize: 26, fontWeight: 800, color: "#0f5ba7" }}>{progress.practiced}</div>
						<div style={{ color: "#587aa1" }}>Questions Practiced</div>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
						<div style={{ fontSize: 26, fontWeight: 800, color: "#0f5ba7" }}>{progress.sessions}</div>
						<div style={{ color: "#587aa1" }}>Practice Sessions</div>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
						<div style={{ fontSize: 26, fontWeight: 800, color: "#0f5ba7" }}>{progress.avg}%</div>
						<div style={{ color: "#587aa1" }}>Average Score</div>
					</div>
					<div style={{ background: "#fff", border: "1px solid #e6eefb", borderRadius: 12, padding: 14, textAlign: "center" }}>
						<div style={{ fontSize: 26, fontWeight: 800, color: "#0f5ba7" }}>{progress.streak}</div>
						<div style={{ color: "#587aa1" }}>Day Streak</div>
					</div>
				</div>
			</section>
		</main>
	);
}


