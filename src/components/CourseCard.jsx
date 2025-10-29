import React from 'react';

export default function CourseCard({ course, onClick, onEnroll }) {
	return (
		<div role="button" tabIndex={0} onClick={onClick} onKeyDown={(e) => { if (e.key === 'Enter') onClick?.(); }} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8, cursor: 'pointer' }}>
			<div style={{ fontWeight: 700 }}>{course.title}</div>
			<div style={{ color: '#555' }}>{course.difficulty} • {course.durationHours}h</div>
			<p style={{ marginTop: 8 }}>{course.description}</p>
			<div style={{ display: 'flex', gap: 8 }}>
				<button onClick={(e) => { e.stopPropagation(); onClick?.(); }}>View</button>
				<button onClick={(e) => { e.stopPropagation(); onEnroll?.(); }}>Enroll</button>
			</div>
		</div>
	);
}


