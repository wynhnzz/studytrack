const storageKey = 'studytrack-demo-v1';

function seed(dates) {
  return {
    courses: [{ id: 'cloud', name: 'Komputasi Awan dan Terdistribusi', category: 'Kuliah' },
      { id: 'web', name: 'Pemrograman Web', category: 'Praktikum' }],
    tasks: [{ id: 'paas', title: 'Deploy frontend StudyTrack', courseId: 'cloud',
      due: dates.tomorrow, priority: 'Tinggi', status: 'Dikerjakan' },
    { id: 'wireframe', title: 'Rapikan wireframe halaman tugas', courseId: 'web',
      due: dates.today, priority: 'Sedang', status: 'Selesai' }],
    sessions: [{ id: 'review', taskId: 'paas', title: 'Review hasil deployment',
      date: dates.today, start: '19:00', end: '19:45' }]
  };
}

export function createDemoApi(today) {
  const day = today();
  const next = new Date(day + 'T00:00:00Z');
  next.setUTCDate(next.getUTCDate() + 1);
  const dates = { today: day, tomorrow: next.toISOString().slice(0, 10) };

  return (path, method, fields) => {
    if (path === '/me') return { user: { name: 'Demo StudyTrack' } };
    const saved = localStorage.getItem(storageKey);
    const data = saved ? JSON.parse(saved) : seed(dates);
    if (path === '/dashboard') return data;

    const [, collection, id] = path.split('/');
    const records = data[collection];
    const index = records.findIndex(record => record.id === id);

    if (collection === 'sessions' && fields && fields.end <= fields.start) {
      throw new Error('Jam selesai harus setelah jam mulai.');
    }
    if (method === 'POST') {
      records.push({ ...fields, id: crypto.randomUUID() });
    } else {
      if (index < 0) throw new Error('Data tidak ditemukan.');
      if (method === 'PUT') {
        records[index] = { ...fields, id };
      } else if (method === 'DELETE') {
        records.splice(index, 1);
        if (collection === 'courses') {
          for (const task of data.tasks) if (task.courseId === id) task.courseId = '';
        }
        if (collection === 'tasks') {
          for (const session of data.sessions) if (session.taskId === id) session.taskId = '';
        }
      }
    }
    localStorage.setItem(storageKey, JSON.stringify(data));
  };
}
