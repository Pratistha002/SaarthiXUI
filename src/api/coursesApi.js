// Simple in-memory + localStorage backed mock API for courses

const STORAGE_KEYS = {
	courses: "sx_mock_courses",
	myCourses: "sx_mock_my_courses",
	progress: "sx_mock_progress",
};

function readStorage(key, fallback) {
	try {
		const raw = localStorage.getItem(key);
		return raw ? JSON.parse(raw) : fallback;
	} catch {
		return fallback;
	}
}

function writeStorage(key, value) {
	localStorage.setItem(key, JSON.stringify(value));
}

function seedCoursesIfEmpty(sampleCourses) {
	const existing = readStorage(STORAGE_KEYS.courses, null);
	if (!existing && sampleCourses) {
		writeStorage(STORAGE_KEYS.courses, sampleCourses);
	}
}

export function getCourses({ search = "", filters = {}, sort = "popular", page = 1, pageSize = 12 } = {}) {
	const all = readStorage(STORAGE_KEYS.courses, []);
	let results = [...all];
	if (search) {
		const q = search.toLowerCase();
		results = results.filter(c => c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
	}
	if (filters.topic?.length) {
		results = results.filter(c => filters.topic.includes(c.topic));
	}
	if (filters.difficulty?.length) {
		results = results.filter(c => filters.difficulty.includes(c.difficulty));
	}
	if (filters.durationMax) {
		results = results.filter(c => (c.durationHours || 0) <= filters.durationMax);
	}
	if (sort === "popular") results.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
	if (sort === "rating") results.sort((a, b) => (b.rating || 0) - (a.rating || 0));
	if (sort === "newest") results.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

	const total = results.length;
	const start = (page - 1) * pageSize;
	const pageItems = results.slice(start, start + pageSize);
	return Promise.resolve({ items: pageItems, total });
}

export function getCourseById(id) {
	const all = readStorage(STORAGE_KEYS.courses, []);
	return Promise.resolve(all.find(c => String(c.id) === String(id)) || null);
}

export function enrollInCourse(courseId) {
	const my = readStorage(STORAGE_KEYS.myCourses, []);
	if (!my.includes(courseId)) {
		my.push(courseId);
		writeStorage(STORAGE_KEYS.myCourses, my);
	}
	return Promise.resolve({ success: true });
}

export function getMyCourses() {
	const my = readStorage(STORAGE_KEYS.myCourses, []);
	const all = readStorage(STORAGE_KEYS.courses, []);
	return Promise.resolve(all.filter(c => my.includes(c.id)));
}

export function getProgress(courseId) {
	const progress = readStorage(STORAGE_KEYS.progress, {});
	return Promise.resolve(progress[courseId] || { completedLessonIds: [], percentage: 0 });
}

export function updateProgress(courseId, next) {
	const progress = readStorage(STORAGE_KEYS.progress, {});
	progress[courseId] = next;
	writeStorage(STORAGE_KEYS.progress, progress);
	return Promise.resolve({ success: true });
}

export function seedSampleData(sampleCourses) {
	seedCoursesIfEmpty(sampleCourses);
	return Promise.resolve({ ok: true });
}


