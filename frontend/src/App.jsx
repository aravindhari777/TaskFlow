import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import './App.css';

const initialTasks = [
    { id: 1, title: 'Prepare DSA Practice', description: 'Practice algorithms and data structures', status: 'Pending', priority: 'High', category: 'Learning', dueDate: '2026-12-12' },
    { id: 2, title: 'Build TaskFlow Backend', description: 'Complete Node.js and MongoDB APIs', status: 'In Progress', priority: 'High', category: 'Work', dueDate: '2026-12-13' },
    { id: 3, title: 'Complete React Learning', description: 'Learn React components and hooks', status: 'Completed', priority: 'Medium', category: 'Learning', dueDate: '2026-12-10' },
    { id: 4, title: 'Update Portfolio', description: 'Improve personal portfolio website', status: 'Pending', priority: 'Medium', category: 'Personal', dueDate: '2026-12-15' },
    { id: 5, title: 'Integrate Frontend with APIs', description: 'Connect React with backend APIs', status: 'In Progress', priority: 'High', category: 'Work', dueDate: '2026-12-14' },
    { id: 6, title: 'Create Dashboard UI', description: 'Design premium TaskFlow dashboard', status: 'Completed', priority: 'High', category: 'UI/UX', dueDate: '2026-12-09' }
];

const initialActivities = [
    { id: 1, text: 'Create Dashboard UI', action: 'marked as Completed', time: 'Recently', type: 'success' },
    { id: 2, text: 'Build TaskFlow Backend', action: 'updated to In Progress', time: 'Recently', type: 'edit' }
];

function Icon({ name, size = 20 }) {
    const paths = {
        home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9" /><path d="M9 20v-6h6v6" /></>,
        check: <><circle cx="12" cy="12" r="9" /><path d="m8 12 3 3 5-6" /></>,
        board: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 3v18M15 3v18" /></>,
        calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
        chart: <><path d="M3 3v18h18" /><path d="m7 14 4-4 4 3 6-7" /></>,
        users: <><circle cx="9" cy="8" r="4" /><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8M19 14a6 6 0 0 1 3 5v2" /></>,
        settings: <><circle cx="12" cy="12" r="3" /><path d="m19.4 15 .1.1 1.4 1.1-1.5 2.6-1.8-.6a8 8 0 0 1-1.6.9l-.3 1.9h-3l-.4-1.9a8 8 0 0 1-1.6-.9l-1.8.6-1.5-2.6 1.5-1.1a8 8 0 0 1 0-1.9L5.4 12l1.5-2.6 1.8.6a8 8 0 0 1 1.6-.9l.4-1.9h3l.3 1.9a8 8 0 0 1 1.6.9l1.8-.6 1.5 2.6-1.5 1.1a8 8 0 0 1 0 1.9Z" /></>,
        search: <><circle cx="11" cy="11" r="7" /><path d="m16 16 5 5" /></>,
        bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4" /></>,
        plus: <><path d="M12 5v14M5 12h14" /></>,
        close: <><path d="m18 6-12 12M6 6l12 12" /></>,
        layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
        clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
        trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7" /></>,
        edit: <><path d="m15 5 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15l0 5Z" /></>,
        filter: <><path d="M4 5h16M7 12h10m-7 7h4" /></>,
        arrow: <><path d="m9 18 6-6-6-6" /></>
    };
    return (
        <svg width={size} height={size} viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1.8"
            strokeLinecap="round" strokeLinejoin="round">
            {paths[name]}
        </svg>
    );
}

function App() {
    const [tasks, setTasks] = useState([]);


    const [activities, setActivities] = useState(initialActivities);
    const [activePage, setActivePage] = useState('Dashboard');
    const [view, setView] = useState('Board');
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: 'Medium',
        category: 'Work',
        dueDate: ''
    });

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/tasks');

                const formattedTasks = response.data.map(task => ({
                    ...task,
                    id: task._id,
                    dueDate: task.dueDate
                        ? task.dueDate.substring(0, 10)
                        : ''
                }));

                setTasks(formattedTasks);
            } catch (error) {
                console.error('Error fetching tasks:', error);
            }
        };

        fetchTasks();
    }, []);

    const completed = tasks.filter(t => t.status === 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const pending = tasks.filter(t => t.status === 'Pending').length;
    const overdue = tasks.filter(t =>
        t.status !== 'Completed' && t.dueDate &&
        t.dueDate < new Date().toISOString().slice(0, 10)
    ).length;

    const progress = tasks.length
        ? Math.round(completed / tasks.length * 100)
        : 0;

    const filteredTasks = useMemo(() =>
        tasks.filter(t =>
            `${t.title} ${t.description} ${t.category}`
                .toLowerCase().includes(search.toLowerCase())
        ), [tasks, search]);

    const addActivity = (text, action, type = 'success') => {
        setActivities(prev => [
            { id: Date.now(), text, action, type, time: 'Just now' },
            ...prev
        ].slice(0, 8));
    };

    const openCreate = () => {
        setEditingId(null);
        setForm({
            title: '',
            description: '',
            priority: 'Medium',
            category: 'Work',
            dueDate: ''
        });
        setModalOpen(true);
    };

    const openEdit = task => {
        setEditingId(task.id);
        setForm({
            title: task.title,
            description: task.description,
            priority: task.priority,
            category: task.category,
            dueDate: task.dueDate
        });
        setModalOpen(true);
    };

    const saveTask = async (e) => {
        e.preventDefault();

        if (!form.title.trim()) return;

        const taskData = {
            title: form.title.trim(),
            description: form.description,
            priority: form.priority,
            category: form.category,
            dueDate: form.dueDate || null,
            status: editingId
                ? tasks.find(t => t.id === editingId)?.status || 'Pending'
                : 'Pending'
        };

        try {
            if (editingId) {
                const response = await axios.put(
                    `http://localhost:5000/api/tasks/${editingId}`,
                    taskData
                );

                const updatedTask = {
                    ...response.data.task,
                    id: response.data.task._id,
                    dueDate: response.data.task.dueDate
                        ? response.data.task.dueDate.substring(0, 10)
                        : ''
                };

                setTasks(prev =>
                    prev.map(t => t.id === editingId ? updatedTask : t)
                );

                addActivity(form.title, 'task details updated', 'edit');
            } else {
                const response = await axios.post(
                    'http://localhost:5000/api/tasks',
                    taskData
                );

                const newTask = {
                    ...response.data.task,
                    id: response.data.task._id,
                    dueDate: response.data.task.dueDate
                        ? response.data.task.dueDate.substring(0, 10)
                        : ''
                };

                setTasks(prev => [newTask, ...prev]);

                addActivity(form.title, 'new task added', 'success');
            }

            setModalOpen(false);
        } catch (error) {
            console.error('Error saving task:', error);
            alert(error.response?.data?.message || 'Unable to save task.');
        }
    };

    const changeStatus = async (id, status) => {
        const task = tasks.find(t => t.id === id);

        if (!task) return;

        try {
            const response = await axios.put(
                `http://localhost:5000/api/tasks/${id}`,
                { status }
            );

            const updatedTask = {
                ...response.data.task,
                id: response.data.task._id,
                dueDate: response.data.task.dueDate
                    ? response.data.task.dueDate.substring(0, 10)
                    : ''
            };

            setTasks(prev =>
                prev.map(t => t.id === id ? updatedTask : t)
            );

            addActivity(task.title, `updated to ${status}`, 'edit');
        } catch (error) {
            console.error('Error updating status:', error);
            alert(error.response?.data?.message || 'Unable to update task status.');
        }
    };

    const deleteTask = async (id) => {
        const task = tasks.find(t => t.id === id);

        if (!task) return;

        try {
            await axios.delete(`http://localhost:5000/api/tasks/${id}`);

            setTasks(prev => prev.filter(t => t.id !== id));

            addActivity(task.title, 'task deleted', 'delete');
        } catch (error) {
            console.error('Error deleting task:', error);
            alert(error.response?.data?.message || 'Unable to delete task.');
        }
    };

    const columns = [
        { status: 'Pending', label: 'To Do', color: 'purple' },
        { status: 'In Progress', label: 'In Progress', color: 'blue' },
        { status: 'Completed', label: 'Done', color: 'green' }
    ];

    const formatDate = date => date
        ? new Date(date + 'T00:00:00').toLocaleDateString('en-IN', {
            day: 'numeric', month: 'short'
        })
        : 'No date';

    return (
        <div className="taskflow">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon"><Icon name="check" size={25} /></div>
                    <span>TaskFlow</span>
                </div>

                <div className="nav-label">WORKSPACE</div>
                {[
                    ['Dashboard', 'home'],
                    ['My Tasks', 'check'],
                    ['Board', 'board'],
                    ['Calendar', 'calendar'],
                    ['Reports', 'chart'],
                    ['Team', 'users'],
                    ['Settings', 'settings']
                ].map(([name, icon]) => (
                    <button key={name}
                        className={`nav-item ${activePage === name ? 'active' : ''}`}
                        onClick={() => {
                            setActivePage(name);
                            if (name === 'Board') setView('Board');
                            if (name === 'My Tasks') setView('List');
                            if (name === 'Calendar') setView('Calendar');
                        }}>
                        <Icon name={icon} />
                        <span>{name}</span>
                    </button>
                ))}

                <div className="sidebar-divider" />
                <div className="project-heading">
                    <span>Projects</span>
                    <button onClick={openCreate}><Icon name="plus" size={18} /></button>
                </div>

                {[
                    ['Personal', 'violet'],
                    ['Work', 'blue'],
                    ['Learning', 'green'],
                    ['Interview Prep', 'orange']
                ].map(([name, color]) => (
                    <div className="project-item" key={name}>
                        <span className={`project-dot ${color}`} />
                        {name}
                    </div>
                ))}

                <div className="user-profile">
                    <div className="user-avatar">A</div>
                    <div className="user-details">
                        <strong>Aravind</strong>
                        <small>TaskFlow Member</small>
                    </div>
                    <span>⌄</span>
                </div>
            </aside>

            <main className="main-area">
                <header className="topbar">
                    <div className="search-box">
                        <Icon name="search" />
                        <input
                            placeholder="Search tasks, projects..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                        <span>Ctrl + K</span>
                    </div>
                    <div className="top-actions">
                        <button className="icon-button"><Icon name="bell" /></button>
                        <div className="top-avatar">A</div>
                    </div>
                </header>

                <div className="content">
                    <section className="welcome">
                        <div>
                            <h1>Welcome back, <span>Aravind!</span> 👋</h1>
                            <p>Here's your task overview and progress.</p>
                        </div>
                        <button className="date-range">
                            <Icon name="calendar" size={17} />
                            Dec 2026
                        </button>
                    </section>

                    <section className="stats-grid">
                        {[
                            ['Completed Tasks', completed, 'check', 'green', 'Successfully finished'],
                            ['In Progress', inProgress, 'clock', 'blue', 'Currently working'],
                            ['Pending Tasks', pending, 'calendar', 'orange', 'Waiting to start'],
                            ['Total Tasks', tasks.length, 'layers', 'purple', 'Your workspace tasks']
                        ].map(([label, value, icon, color, detail]) => (
                            <div className={`stat-card ${color}`} key={label}>
                                <div className="stat-top">
                                    <div className={`stat-icon ${color}`}>
                                        <Icon name={icon} size={23} />
                                    </div>
                                    <span>{label}</span>
                                </div>
                                <h2>{value}</h2>
                                <small>{detail}</small>
                            </div>
                        ))}
                    </section>

                    <section className="analytics-grid">
                        <div className="panel progress-panel">
                            <div className="panel-heading">
                                <div>
                                    <h2>Task Progress</h2>
                                    <p>Current workspace overview</p>
                                </div>
                                <span className="subtle-pill">This month</span>
                            </div>

                            <div className="progress-visual">
                                <div className="progress-big">{progress}%</div>
                                <div className="progress-track">
                                    <div style={{ width: `${progress}%` }} />
                                </div>
                                <div className="progress-legend">
                                    <span><i className="green-dot" /> Completed {completed}</span>
                                    <span><i className="blue-dot" /> In Progress {inProgress}</span>
                                    <span><i className="orange-dot" /> Pending {pending}</span>
                                </div>
                            </div>
                            <div className="mini-bars">
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                                    <div className="bar-column" key={m}>
                                        <div style={{ height: `${20 + ((i * 17 + completed * 9) % 75)}%` }} />
                                        <span>{m}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="panel status-panel">
                            <div className="panel-heading">
                                <div>
                                    <h2>Tasks by Status</h2>
                                    <p>Task distribution</p>
                                </div>
                                <Icon name="chart" />
                            </div>
                            <div className="status-content">
                                <div className="donut" style={{
                                    background: `conic-gradient(#a855f7 0 ${tasks.length ? completed / tasks.length * 100 : 0}%, #2499f3 ${tasks.length ? completed / tasks.length * 100 : 0}% ${tasks.length ? (completed + inProgress) / tasks.length * 100 : 0}%, #f59e0b ${tasks.length ? (completed + inProgress) / tasks.length * 100 : 0}% 100%)`
                                }}>
                                    <div>
                                        <strong>{tasks.length}</strong>
                                        <span>Tasks</span>
                                    </div>
                                </div>
                                <div className="status-legend">
                                    <span><i className="purple-dot" /> Completed <b>{completed}</b></span>
                                    <span><i className="blue-dot" /> In Progress <b>{inProgress}</b></span>
                                    <span><i className="orange-dot" /> Pending <b>{pending}</b></span>
                                    <span><i className="green-dot" /> Overdue <b>{overdue}</b></span>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="bottom-grid">
                        <div className="panel board-panel">
                            <div className="panel-heading board-heading">
                                <div>
                                    <h2>{activePage === 'My Tasks' ? 'My Tasks' : 'Task Board'}</h2>
                                    <p>Organize and manage your daily tasks.</p>
                                </div>
                                <div className="view-switch">
                                    {['Board', 'List', 'Calendar'].map(v => (
                                        <button key={v}
                                            className={view === v ? 'selected' : ''}
                                            onClick={() => setView(v)}>
                                            {v}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {view === 'Board' && (
                                <div className="kanban">
                                    {columns.map(col => {
                                        const items = filteredTasks.filter(t => t.status === col.status);
                                        return (
                                            <div className={`kanban-column ${col.color}`} key={col.status}>
                                                <div className="column-title">
                                                    <span>{col.label}</span>
                                                    <b>{items.length}</b>
                                                    <button onClick={openCreate}><Icon name="plus" size={17} /></button>
                                                </div>
                                                {items.map(task => (
                                                    <TaskCard key={task.id} task={task}
                                                        onEdit={openEdit}
                                                        onDelete={deleteTask}
                                                        onStatus={changeStatus}
                                                        formatDate={formatDate} />
                                                ))}
                                                {items.length === 0 && <p className="empty-state">No tasks here</p>}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {view === 'List' && (
                                <div className="list-view">
                                    {filteredTasks.map(task => (
                                        <TaskCard key={task.id} task={task}
                                            onEdit={openEdit}
                                            onDelete={deleteTask}
                                            onStatus={changeStatus}
                                            formatDate={formatDate} />
                                    ))}
                                    {filteredTasks.length === 0 && <p className="empty-state">No tasks found.</p>}
                                </div>
                            )}

                            {view === 'Calendar' && (
                                <div className="calendar-view">
                                    {filteredTasks.slice().sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || '')).map(task => (
                                        <div className="calendar-task" key={task.id}>
                                            <div className="calendar-date">{formatDate(task.dueDate)}</div>
                                            <div>
                                                <strong>{task.title}</strong>
                                                <small>{task.status} · {task.category}</small>
                                            </div>
                                            <button onClick={() => openEdit(task)}><Icon name="edit" size={17} /></button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="right-column">
                            <div className="panel activity-panel">
                                <div className="panel-heading">
                                    <div>
                                        <h2>Recent Activity</h2>
                                        <p>Latest workspace updates</p>
                                    </div>
                                    <span className="live-dot">Live</span>
                                </div>
                                <div className="activity-list">
                                    {activities.map(item => (
                                        <div className="activity-item" key={item.id}>
                                            <div className={`activity-icon ${item.type}`}>
                                                {item.type === 'delete' ? <Icon name="trash" size={17} /> :
                                                    item.type === 'edit' ? <Icon name="edit" size={17} /> :
                                                        <Icon name="check" size={17} />}
                                            </div>
                                            <div>
                                                <strong>{item.text}</strong>
                                                <small>{item.action}</small>
                                            </div>
                                            <span>{item.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="panel productivity-panel">
                                <div className="panel-heading">
                                    <h2>Productivity</h2>
                                    <Icon name="chart" />
                                </div>
                                <div className="productivity-number">{progress}%</div>
                                <p>Task completion rate</p>
                                <div className="productivity-track">
                                    <div style={{ width: `${progress}%` }} />
                                </div>
                                <div className="productivity-bottom">
                                    <span>Completed: {completed}</span>
                                    <span>Total: {tasks.length}</span>
                                </div>
                            </div>

                            <button className="new-task-button" onClick={openCreate}>
                                <Icon name="plus" /> Create New Task
                            </button>
                        </div>
                    </section>
                    <footer className="footer">© 2026 TaskFlow. Built to organize your work.</footer>
                </div>
            </main>

            {modalOpen && (
                <div className="modal-backdrop" onClick={e => {
                    if (e.target === e.currentTarget) setModalOpen(false);
                }}>
                    <form className="task-modal" onSubmit={saveTask}>
                        <div className="modal-header">
                            <div className="modal-title-icon"><Icon name="check" size={24} /></div>
                            <div>
                                <h2>{editingId ? 'Edit Task' : 'Add New Task'}</h2>
                                <p>Quickly manage your workspace task.</p>
                            </div>
                            <button type="button" className="close-button" onClick={() => setModalOpen(false)}>
                                <Icon name="close" />
                            </button>
                        </div>

                        <label>Task Title *</label>
                        <input required autoFocus placeholder="Enter task title"
                            value={form.title}
                            onChange={e => setForm({ ...form, title: e.target.value })} />

                        <label>Task Description</label>
                        <textarea placeholder="Enter task description..."
                            value={form.description}
                            onChange={e => setForm({ ...form, description: e.target.value })} />

                        <div className="form-grid">
                            <div>
                                <label>Priority</label>
                                <select value={form.priority}
                                    onChange={e => setForm({ ...form, priority: e.target.value })}>
                                    <option>Low</option><option>Medium</option><option>High</option>
                                </select>
                            </div>
                            <div>
                                <label>Due Date</label>
                                <input type="date" value={form.dueDate}
                                    onChange={e => setForm({ ...form, dueDate: e.target.value })} />
                            </div>
                            <div>
                                <label>Category</label>
                                <select value={form.category}
                                    onChange={e => setForm({ ...form, category: e.target.value })}>
                                    <option>Work</option><option>Personal</option>
                                    <option>Learning</option><option>UI/UX</option>
                                    <option>Interview</option>
                                </select>
                            </div>
                        </div>

                        <div className="modal-actions">
                            <button type="button" className="cancel-button"
                                onClick={() => setModalOpen(false)}>Cancel</button>
                            <button type="submit" className="submit-button">
                                {editingId ? 'Save Changes' : 'Add Task'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}

function TaskCard({ task, onEdit, onDelete, onStatus, formatDate }) {
    return (
        <article className="task-card">
            <div className="task-card-title">
                <span className={`task-check ${task.status === 'Completed' ? 'done' : ''}`}>
                    {task.status === 'Completed' ? <Icon name="check" size={14} /> : ''}
                </span>
                <strong>{task.title}</strong>
            </div>
            <p>{task.description}</p>
            <div className="task-card-footer">
                <span className={`category-tag ${task.category.toLowerCase().replace('/', '-')}`}>
                    {task.category}
                </span>
                <span className={`priority-tag ${task.priority.toLowerCase()}`}>
                    {task.priority}
                </span>
                <span className="task-date"><Icon name="calendar" size={14} />{formatDate(task.dueDate)}</span>
            </div>
            <div className="task-card-actions">
                <select value={task.status} onChange={e => onStatus(task.id, e.target.value)}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>
                <button title="Edit task" onClick={() => onEdit(task)}><Icon name="edit" size={16} /></button>
                <button title="Delete task" onClick={() => onDelete(task.id)}><Icon name="trash" size={16} /></button>
            </div>
        </article>
    );
}

export default App;
