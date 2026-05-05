import { useDispatch, useSelector } from "react-redux";
import { toggleStatus } from "./taskSlice";

const Tasks = () => {
  const tasks = useSelector((state) => {
    console.log(state.tasks);
    return state.tasks.tasks;
  });

  const dispatch = useDispatch();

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
              <li key={task.taskId} className="list-group-item">
                <p>{task.taskName}</p>{" "}
                <button
                  onClick={() => dispatch(toggleStatus(task.taskId))}
                  className={
                    task.status === "Completed"
                      ? "btn btn-sm btn-primary"
                      : "btn btn-sm btn-warning"
                  }
                >
                  {task.status}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Tasks;
