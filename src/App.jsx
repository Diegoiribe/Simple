import './App.css';
import { useState, useEffect } from 'react';

function App() {
  const defaultProjects = [
    {
      name: 'Ingles',
      tasks: [
        {
          name: 'Modern Family',
          description: 'Watch one episode of modern family',
          status: 'pending',
          view: true,
          onRepeat: true
        },
        {
          name: 'Capitulo 9.1 - cambrigde',
          description:
            'Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
          status: 'done',
          view: false,
          onRepeat: false
        },
        {
          name: 'Talking with AI',
          description:
            'Talk with AI about any topic (advice: talk about something youve just watchen ',
          status: 'pending',
          view: true,
          onRepeat: true
        }
      ]
    }
  ];

  const [projects, setProjects] = useState(() => {
    try {
      const saved = localStorage.getItem('kanban-projects');
      if (!saved) return defaultProjects;
      const parsed = JSON.parse(saved);
      const today = new Date().toDateString();
      return parsed.map((p) => ({
        ...p,
        tasks: p.tasks.map((t) => {
          if (!t.onRepeat) return t;
          if (t.completedDate && t.completedDate !== today) {
            return { ...t, view: true, completedDate: null };
          }
          return t;
        })
      }));
    } catch {
      return defaultProjects;
    }
  });

  useEffect(() => {
    localStorage.setItem('kanban-projects', JSON.stringify(projects));
  }, [projects]);

  const [showNewProject, setShowNewProject] = useState(false);
  const [showNewTask, setShowNewTask] = useState(false);
  const [projectForm, setProjectForm] = useState({ name: '' });
  const [taskForm, setTaskForm] = useState({
    name: '',
    description: '',
    project: '',
    onRepeat: false
  });

  function addProject() {
    const name = projectForm.name.trim();
    if (!name) return;
    setProjects([...projects, { name, tasks: [] }]);
    setProjectForm({ name: '' });
    setShowNewProject(false);
  }

  function addTask() {
    const { name, description, project, onRepeat } = taskForm;
    if (!name.trim() || !project) return;
    setProjects(
      projects.map((p) =>
        p.name === project
          ? {
              ...p,
              tasks: [
                ...p.tasks,
                {
                  name: name.trim(),
                  description: description.trim(),
                  status: 'pending',
                  view: true,
                  onRepeat
                }
              ]
            }
          : p
      )
    );
    setTaskForm({ name: '', description: '', project: '', onRepeat: false });
    setShowNewTask(false);
  }

  function markDone(projectName, taskIndex) {
    setProjects(
      projects.map((p) =>
        p.name === projectName
          ? {
              ...p,
              tasks: p.tasks.map((t, i) =>
                i === taskIndex
                  ? {
                      ...t,
                      status: t.onRepeat ? 'pending' : 'done',
                      view: false,
                      ...(t.onRepeat && {
                        completedDate: new Date().toDateString()
                      })
                    }
                  : t
              )
            }
          : p
      )
    );
  }

  return (
    <>
      <div className="w-screen min-h-screen p-6 bg-neutral-100">
        <div className="flex items-center justify-end gap-3 mb-6">
          <button
            onClick={() => setShowNewTask(true)}
            className="px-3 py-2 transition-colors border-2 rounded-lg border-neutral-200 hover:border-neutral-400"
          >
            <p className="text-xs font-medium">New tasks</p>
          </button>
          <button
            onClick={() => setShowNewProject(true)}
            className="px-3 py-2 transition-colors bg-black border border-black rounded-md hover:bg-neutral-800"
          >
            <p className="text-xs font-medium text-white">New project</p>
          </button>
        </div>

        <p className="mb-3 text-6xl font-semibold">Project nobody</p>
        <div>
          <div className="flex">
            <div className="border-b-2 border-neutral-600">
              <p>Board</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-12">
          {projects.map((item, i) => (
            <div key={i} className="w-1/4">
              <div className="flex items-center gap-6">
                <p className="text-2xl font-semibold">{item.name}</p>
                <p className="text-2xl font-semibold text-neutral-300">
                  {item.tasks.filter((t) => t.view).length}
                </p>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                {item.tasks.map(
                  (task, j) =>
                    task.view && (
                      <div key={j} className="p-3 bg-white rounded-xl">
                        <p className="inline p-1 text-xs font-semibold text-blue-400 rounded-md bg-blue-50">
                          {task.name}
                        </p>
                        <p className="mt-3 text-xs text-neutral-400">
                          {task.description}
                        </p>
                        <div className="flex items-center justify-end gap-1 mt-3">
                          {task.onRepeat && (
                            <div className="flex items-center justify-center w-5 h-5 rounded-md cursor-pointer ">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="p-1 text-black"
                              >
                                <path d="m17 2 4 4-4 4" />
                                <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
                                <path d="m7 22-4-4 4-4" />
                                <path d="M21 13v1a4 4 0 0 1-4 4H3" />
                              </svg>
                            </div>
                          )}
                          <div
                            onClick={() => markDone(item.name, j)}
                            className="flex items-center justify-center w-5 h-5 transition-colors rounded-md cursor-pointer text-neutral-400 bg-neutral-100 hover:bg-green-50 hover:text-green-400"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="20"
                              height="20"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="p-1 "
                            >
                              <path d="M12 6.528V3a1 1 0 0 1 1-1h0" />
                              <path d="M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21" />
                            </svg>
                          </div>
                        </div>
                      </div>
                    )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Project Modal */}
      {showNewProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
          onClick={() => setShowNewProject(false)}
        >
          <div
            className="p-6 bg-white shadow-xl rounded-2xl w-80"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-4 text-lg font-semibold">New project</p>
            <input
              autoFocus
              className="w-full px-3 py-2 text-sm border rounded-lg border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-300"
              placeholder="Project name"
              value={projectForm.name}
              onChange={(e) => setProjectForm({ name: e.target.value })}
              onKeyDown={(e) => e.key === 'Enter' && addProject()}
            />
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowNewProject(false)}
                className="px-4 py-2 text-sm border rounded-lg border-neutral-200 hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button
                onClick={addProject}
                className="px-4 py-2 text-sm text-white bg-black rounded-lg hover:bg-neutral-800"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      {/* New Task Modal */}
      {showNewTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30"
          onClick={() => setShowNewTask(false)}
        >
          <div
            className="p-6 bg-white shadow-xl rounded-2xl w-80"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="mb-4 text-lg font-semibold">New task</p>
            <div className="flex flex-col gap-3">
              <input
                autoFocus
                className="w-full px-3 py-2 text-sm border rounded-lg border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                placeholder="Task name"
                value={taskForm.name}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, name: e.target.value })
                }
              />
              <textarea
                className="w-full px-3 py-2 text-sm border rounded-lg resize-none border-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-300"
                placeholder="Description"
                rows={3}
                value={taskForm.description}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, description: e.target.value })
                }
              />
              <select
                className="w-full px-4 py-2.5 text-sm  border border-gray-200 rounded-xl 
             text-gray-700
             focus:outline-none 
             hover:border-gray-300 transition-all duration-150
             appearance-none"
                value={taskForm.project}
                onChange={(e) =>
                  setTaskForm({ ...taskForm, project: e.target.value })
                }
              >
                <option value="" disabled className="text-gray-400">
                  Choose a project
                </option>

                {projects.map((p, i) => (
                  <option key={i} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
              <label className="flex items-center gap-2 text-sm cursor-pointer text-neutral-600">
                <input
                  type="checkbox"
                  checked={taskForm.onRepeat}
                  onChange={(e) =>
                    setTaskForm({ ...taskForm, onRepeat: e.target.checked })
                  }
                  className="rounded"
                />
                On repeat
              </label>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={() => setShowNewTask(false)}
                className="px-4 py-2 text-sm border rounded-lg border-neutral-200 hover:bg-neutral-50"
              >
                Cancel
              </button>
              <button
                onClick={addTask}
                className="px-4 py-2 text-sm text-white bg-black rounded-lg hover:bg-neutral-800"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
