import React, { useState } from 'react';

export default function CurriculumAccordion({ modules }) {
	const [open, setOpen] = useState({});
	return (
		<div>
			{modules?.map(m => (
				<div key={m.id} style={{ border: '1px solid #eee', marginBottom: 8, borderRadius: 8 }}>
					<button style={{ width: '100%', textAlign: 'left', padding: 8, background: 'transparent', border: 'none', cursor: 'pointer' }} onClick={() => setOpen(o => ({ ...o, [m.id]: !o[m.id] }))} aria-expanded={!!open[m.id]}>
						<strong>{m.title}</strong>
					</button>
					{open[m.id] ? (
						<ul style={{ padding: '0 16px 8px 24px' }}>
							{m.lessons?.map(l => (
								<li key={l.id}>{l.title}</li>
							))}
						</ul>
					) : null}
				</div>
			))}
		</div>
	);
}


