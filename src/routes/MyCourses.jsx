import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyCourses, getProgress } from '../api/coursesApi';

export default function MyCourses() {
	const [items, setItems] = useState([]);
	const [progressMap, setProgressMap] = useState({});
	const navigate = useNavigate();

	useEffect(() => {
		(async () => {
			const mine = await getMyCourses();
			setItems(mine);
			const entries = await Promise.all(mine.map(c => getProgress(c.id).then(p => [c.id, p])));
			setProgressMap(Object.fromEntries(entries));
		})();
	}, []);

	return (
		<div style={{ padding: 20 }}>
			<h1>My Courses</h1>
			<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
				{items.map(c => (
					<div key={c.id} style={{ border: '1px solid #eee', padding: 12, borderRadius: 8 }}>
						<div style={{ fontWeight: 700 }}>{c.title}</div>
						<div style={{ color: '#555' }}>{c.difficulty} • {c.durationHours}h</div>
						<div style={{ marginTop: 8 }}>Progress: {progressMap[c.id]?.percentage ?? 0}%</div>
						<div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
							<button onClick={() => navigate(`/courses/${c.id}`)}>Details</button>
							<button onClick={() => navigate(`/courses/${c.id}/learn`)}>Continue</button>
						</div>
					</div>
				))}
			</div>
		</div>
	);
}


