import React, { useState } from 'react';

export default function Quiz({ quiz, onSubmit }) {
	const [answers, setAnswers] = useState({});
	const submit = (e) => {
		e.preventDefault();
		onSubmit?.(answers);
	};
	return (
		<form onSubmit={submit} aria-label="Multiple choice quiz">
			{quiz.questions.map((q, i) => (
				<fieldset key={i} style={{ marginTop: 12 }}>
					<legend>{q.prompt}</legend>
					{q.options.map((opt, j) => (
						<label key={j} style={{ display: 'block' }}>
							<input
								type="radio"
								name={`q${i}`}
								value={j}
								required
								onChange={() => setAnswers(a => ({ ...a, [`q${i}`]: j }))}
							/>
							{opt}
						</label>
					))}
				</fieldset>
			))}
			<button type="submit" style={{ marginTop: 12 }}>Submit</button>
		</form>
	);
}


