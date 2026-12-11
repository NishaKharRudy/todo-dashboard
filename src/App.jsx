import { useState } from 'react'
import {
  LayoutDashboard,
  ListTodo,
  CheckCircle2,
  CalendarDays,
  Settings,
  Plus,
  Trash2,
  Circle,
  Menu
} from 'lucide-react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [task, setTask] = useState('')
  const [active, setActive] = useState('Dashboard')

  const addTask = () => {
    if (!task.trim()) return
    setTasks([...tasks, {
      id: Date.now(),
      title: task,
      completed: false
    }])
    setTask('')
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(item =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(item => item.id !== id))
  }

  const completed = tasks.filter(item => item.completed).length

  const menu = [
    { name: 'Dashboard', icon: LayoutDashboard },
    { name: 'My Tasks', icon: ListTodo },
    { name: 'Completed', icon: CheckCircle2 },
    { name: 'Calendar', icon: CalendarDays },
    { name: 'Settings', icon: Settings }
  ]

  const filteredTasks = tasks.filter(item => {
    if (active === 'Completed') return item.completed
    if (active === 'My Tasks') return !item.completed
    return true
  })

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <h2 className="logo">TaskFlow<span>.</span></h2>

        <p className="menu-label">MENU</p>

        <nav>
          {menu.map(item => {
            const Icon = item.icon
            return (
              <button
                key={item.name}
                className={`nav-item ${active === item.name ? 'active' : ''}`}
                onClick={() => setActive(item.name)}
              >
                <Icon size={19} />
                {item.name}
              </button>
            )
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile">
            <div className="avatar">U</div>
            <div>
              <strong>My Account</strong>
              <small>Personal Workspace</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{active}</h1>
            <p>Welcome back! Here's your productivity overview.</p>
          </div>
          <span className="today">My Workspace</span>
        </header>

        <section className="stats">
          <div className="stat-card">
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
          <div className="stat-card">
            <span>Completed</span>
            <h2>{completed}</h2>
          </div>
          <div className="stat-card">
            <span>Pending</span>
            <h2>{tasks.length - completed}</h2>
          </div>
        </section>

        {active !== 'Settings' && active !== 'Calendar' ? (
          <section className="todo-card">
            <div className="section-heading">
              <div>
                <h2>{active === 'Completed' ? 'Completed Tasks' : 'My Tasks'}</h2>
                <p>Manage your daily activities</p>
              </div>
            </div>

            {active !== 'Completed' && (
              <div className="input-area">
                <input
                  value={task}
                  onChange={e => setTask(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && addTask()}
                  placeholder="What do you need to do?"
                />
                <button className="add-btn" onClick={addTask}>
                  <Plus size={18} /> Add Task
                </button>
              </div>
            )}

            <div className="task-list">
              {filteredTasks.length === 0 ? (
                <p className="empty">No tasks here yet!</p>
              ) : (
                filteredTasks.map(item => (
                  <div className="task-item" key={item.id}>
                    <span onClick={() => toggleTask(item.id)}>
                      {item.completed
                        ? <CheckCircle2 color="#16a34a" />
                        : <Circle />}
                    </span>
                    <p className={item.completed ? 'done' : ''}>
                      {item.title}
                    </p>
                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(item.id)}
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        ) : (
          <section className="todo-card">
            <h2>{active === 'Calendar' ? 'Calendar' : 'Settings'}</h2>
            <p>
              {active === 'Calendar'
                ? 'Calendar features will be added soon.'
                : 'Your workspace settings will be available here soon.'}
            </p>
          </section>
        )}
      </main>
    </div>
  )
}

export default App