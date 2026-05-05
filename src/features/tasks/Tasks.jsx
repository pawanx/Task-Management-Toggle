import { useSelector } from "react-redux";

const Tasks = () => {
  const tasks = useSelector((state) => {
    console.log(state.tasks);
    return state.tasks.tasks;
  });

  const groupedTasks = tasks.reduce((acc, task) => {
    if (!acc[task.date]) {
      acc[task.date] = [];
    }
    acc[task.date].push(task);
    return acc;
  }, {});

  return (
    <div>
      {/* Object.entries converts object to array */}
      {Object.entries(groupedTasks).map(([date, tasks]) => (
        <div key={date}>
          <h3>{date}</h3>
          <ul className="list-group mb-3">
            {tasks.map((task) => (
              <li key={task.id} className="list-group-item">
                <p>{task.taskName}</p>
                <p>Status: {task.status}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Tasks;
