import React from 'react';

export default function CertificateCard({ course, onDownload }) {
	return (
		<div style={{ border: '1px dashed #cbd5e1', borderRadius: 8, padding: 12 }}>
			<div style={{ fontWeight: 700 }}>Certificate of Completion</div>
			<div style={{ color: '#475569' }}>{course.title}</div>
			<button style={{ marginTop: 8 }} onClick={onDownload}>Download PDF</button>
		</div>
	);
}


