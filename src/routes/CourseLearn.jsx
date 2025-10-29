import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCourseById, getProgress, updateProgress } from '../api/coursesApi';

export default function CourseLearn() {
	const { id } = useParams();
	const [course, setCourse] = useState(null);
	const [progress, setProgress] = useState({ completedLessonIds: [], percentage: 0 });
	const [currentLesson, setCurrentLesson] = useState(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		(async () => {
			const c = await getCourseById(id);
			const p = await getProgress(id);
			setCourse(c);
			setProgress(p);
			const allLessons = c?.modules?.flatMap(m => m.lessons) || [];
			setCurrentLesson(allLessons[0] || null);
			setLoading(false);
		})();
	}, [id]);

	if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
	if (!course) return <div style={{ padding: 20 }}>Course not found.</div>;

	const allLessons = course.modules?.flatMap(m => m.lessons) || [];
	const onCompleteLesson = async (lessonId) => {
		const completedSet = new Set(progress.completedLessonIds);
		completedSet.add(lessonId);
		const pct = Math.round((completedSet.size / Math.max(1, allLessons.length)) * 100);
		const next = { completedLessonIds: Array.from(completedSet), percentage: pct };
		setProgress(next);
		await updateProgress(id, next);
	};

	return (
		<div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: 16, padding: 20 }}>
			<aside style={{ borderRight: '1px solid #eee', paddingRight: 12 }}>
				<h3>Lessons</h3>
				<ol style={{ paddingLeft: 18 }}>
					{allLessons.map(l => (
						<li key={l.id} style={{ cursor: 'pointer', marginBottom: 6 }} onClick={() => setCurrentLesson(l)}>
							{l.title}
							{progress.completedLessonIds.includes(l.id) ? ' ✅' : ''}
						</li>
					))}
				</ol>
				<div>Progress: {progress.percentage}%</div>
			</aside>
			<main>
				<h2>{currentLesson?.title}</h2>
				<div style={{ background: '#000', color: '#fff', height: 360, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8 }} aria-label="Lesson video player">
					Mock Video Player
				</div>
				{currentLesson?.attachments?.length ? (
					<div style={{ marginTop: 12 }}>
						<strong>Attachments</strong>
						<ul>
							{currentLesson.attachments.map((a, idx) => (
								<li key={idx}><a href={a.url} target="_blank" rel="noreferrer">{a.label}</a></li>
							))}
						</ul>
					</div>
				) : null}
				{currentLesson?.quiz ? (
					<div style={{ marginTop: 12 }}>
						<strong>Quiz</strong>
						{currentLesson.quiz.questions.map((q, i) => (
							<div key={i} style={{ marginTop: 8 }}>
								<div>{q.prompt}</div>
								{q.options.map((opt, j) => (
									<label key={j} style={{ display: 'block' }}>
										<input type="radio" name={`q${i}`} /> {opt}
									</label>
								))}
							</div>
						))}
					</div>
				) : null}
				<button style={{ marginTop: 12 }} onClick={() => currentLesson && onCompleteLesson(currentLesson.id)}>Mark lesson complete</button>
			</main>
		</div>
	);
}


