import React from 'react';

export default function ProgressRing({ size = 64, stroke = 8, progress = 0 }) {
	const radius = (size - stroke) / 2;
	const circumference = 2 * Math.PI * radius;
	const offset = circumference - (progress / 100) * circumference;
	return (
		<svg width={size} height={size}>
			<circle stroke="#eee" fill="transparent" strokeWidth={stroke} r={radius} cx={size / 2} cy={size / 2} />
			<circle
				stroke="#10b981"
				fill="transparent"
				strokeWidth={stroke}
				strokeLinecap="round"
				r={radius}
				cx={size / 2}
				cy={size / 2}
				strokeDasharray={`${circumference} ${circumference}`}
				strokeDashoffset={offset}
				style={{ transition: 'stroke-dashoffset 0.35s' }}
			/>
			<text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize={size * 0.28} fill="#111">{progress}%</text>
		</svg>
	);
}


