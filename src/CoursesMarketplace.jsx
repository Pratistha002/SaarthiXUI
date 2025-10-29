import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses, enrollInCourse, seedSampleData } from './api/coursesApi';
import sampleCourses from './sampleData/courses.json';

function CoursesMarketplace() {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [sort, setSort] = useState('popular');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedSampleData(sampleCourses);
  }, []);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const { items: res, total: t } = await getCourses({
        search,
        filters: {
          topic: topic ? [topic] : undefined,
          difficulty: difficulty ? [difficulty] : undefined,
        },
        sort,
        page,
        pageSize: 12,
      });
      setItems(res);
      setTotal(t);
      setLoading(false);
    })();
  }, [search, topic, difficulty, sort, page]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(total / 12)), [total]);

  return (
    <div style={{ padding: 20 }}>
      <div style={{
        background: 'linear-gradient(135deg, #eef2ff 0%, #ecfeff 100%)',
        border: '1px solid #e5e7eb',
        borderRadius: 16,
        padding: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#0f172a' }}>Courses</div>
          <div style={{ color: '#475569' }}>Browse curated programs and track your learning progress.</div>
        </div>
        <div style={{ color: '#0f172a', fontWeight: 700 }}>{total} courses</div>
      </div>

      <div style={{
        marginTop: 16,
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap',
        alignItems: 'center',
        border: '1px solid #e5e7eb',
        borderRadius: 12,
        padding: 12,
        background: '#fff',
      }}>
        <input
          placeholder="Search courses"
          value={search}
          onChange={(e) => { setPage(1); setSearch(e.target.value); }}
          style={{ flex: 1, minWidth: 200, border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 12px' }}
        />
        <select value={topic} onChange={(e) => { setPage(1); setTopic(e.target.value); }} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 12px' }}>
          <option value="">All topics</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="CS">CS</option>
          <option value="Data">Data</option>
          <option value="Cloud">Cloud</option>
          <option value="AI">AI</option>
          <option value="DevOps">DevOps</option>
        </select>
        <select value={difficulty} onChange={(e) => { setPage(1); setDifficulty(e.target.value); }} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 12px' }}>
          <option value="">All levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: '10px 12px' }}>
          <option value="popular">Most popular</option>
          <option value="rating">Highest rated</option>
          <option value="newest">Newest</option>
        </select>
      </div>

      {loading ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginTop: 16 }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12 }}>
              <div style={{ height: 140, background: '#f1f5f9', borderRadius: 8 }} />
              <div style={{ height: 16, background: '#f1f5f9', marginTop: 12, width: '70%', borderRadius: 6 }} />
              <div style={{ height: 12, background: '#f1f5f9', marginTop: 8, width: '90%', borderRadius: 6 }} />
              <div style={{ height: 12, background: '#f1f5f9', marginTop: 8, width: '50%', borderRadius: 6 }} />
            </div>
          ))}
        </div>
      ) : items.length === 0 ? (
        <div style={{ textAlign: 'center', color: '#64748b', padding: 40 }}>No courses found. Try adjusting filters.</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16, marginTop: 16 }}>
          {items.map(c => (
            <div key={c.id} style={{ border: '1px solid #e5e7eb', borderRadius: 12, padding: 12, background: '#fff', transition: 'transform .2s', cursor: 'pointer' }} onClick={() => navigate(`/courses/${c.id}`)} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; }} onMouseLeave={(e) => { e.currentTarget.style.transform = 'none'; }}>
              <div style={{ height: 140, borderRadius: 8, background: c.bannerColor || 'linear-gradient(135deg,#dbeafe 0%,#ecfeff 100%)', display: 'flex', alignItems: 'flex-end', padding: 8 }}>
                <span style={{ fontSize: 12, background: '#0ea5e9', color: '#fff', padding: '4px 8px', borderRadius: 999 }}>{c.topic}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                <div style={{ fontWeight: 800, color: '#0f172a' }}>{c.title}</div>
                <span style={{ fontSize: 12, background: '#f1f5f9', color: '#0f172a', padding: '4px 8px', borderRadius: 999 }}>{c.difficulty}</span>
              </div>
              <div style={{ color: '#475569', marginTop: 6 }}>{c.description}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
                <div style={{ color: '#334155', fontSize: 13 }}>{c.durationHours}h • ⭐ {c.rating?.toFixed?.(1) ?? c.rating}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button onClick={(e) => { e.stopPropagation(); navigate(`/courses/${c.id}`); }} style={{ border: '1px solid #e5e7eb', background: '#fff', borderRadius: 8, padding: '8px 10px' }}>View</button>
                  <button onClick={(e) => { e.stopPropagation(); enrollInCourse(c.id); }} style={{ background: '#10b981', color: '#fff', border: 'none', borderRadius: 8, padding: '8px 10px' }}>Enroll</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 8, marginTop: 16, alignItems: 'center', justifyContent: 'center' }}>
        <button disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))} style={{ border: '1px solid #e5e7eb', background: '#fff', borderRadius: 8, padding: '8px 10px', opacity: page <= 1 ? 0.5 : 1 }}>Prev</button>
        <span style={{ color: '#0f172a', fontWeight: 700 }}>Page {page} of {totalPages}</span>
        <button disabled={page >= totalPages} onClick={() => setPage(p => Math.min(totalPages, p + 1))} style={{ border: '1px solid #e5e7eb', background: '#fff', borderRadius: 8, padding: '8px 10px', opacity: page >= totalPages ? 0.5 : 1 }}>Next</button>
      </div>
    </div>
  );
}

export default CoursesMarketplace;
