import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getCourseById, enrollInCourse, getCourses } from '../api/coursesApi';

export default function CourseDetail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [course, setCourse] = useState(null);
	const [recommended, setRecommended] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		(async () => {
			const c = await getCourseById(id);
			setCourse(c);
			const rec = await getCourses({ filters: { topic: c ? [c.topic] : [] }, pageSize: 4 });
			setRecommended(rec.items.filter(x => String(x.id) !== String(id)));
			setLoading(false);
		})();
	}, [id]);

	if (loading) return <div style={{ padding: 20 }}>Loading...</div>;
	if (!course) return <div style={{ padding: 20 }}>Course not found.</div>;

	const onEnroll = async () => {
		await enrollInCourse(course.id);
		navigate(`/courses/${course.id}/learn`);
	};

	return (
		<div style={{ padding: 20 }}>
			<h1>{course.title}</h1>
			<p>{course.description}</p>
			<div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
				<span>Instructor: {course.instructor?.name}</span>
				<span>Difficulty: {course.difficulty}</span>
				<span>Duration: {course.durationHours}h</span>
			</div>
			<h3 style={{ marginTop: 16 }}>Curriculum</h3>
			<ul>
				{course.modules?.map(m => (
					<li key={m.id}>
						<strong>{m.title}</strong>
						<ul>
							{m.lessons?.map(l => (
								<li key={l.id}>{l.title}</li>
							))}
						</ul>
					</li>
				))}
			</ul>
			<button onClick={onEnroll} aria-label="Enroll in course">Enroll</button>
			<h3 style={{ marginTop: 24 }}>Recommended next</h3>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
				{recommended.map(r => (
					<div key={r.id} style={{ border: '1px solid #eee', padding: 12, cursor: 'pointer' }} onClick={() => navigate(`/courses/${r.id}`)}>
						<div style={{ fontWeight: 700 }}>{r.title}</div>
						<div style={{ color: '#555' }}>{r.difficulty} • {r.durationHours}h</div>
					</div>
				))}
			</div>
		</div>
	);
}


