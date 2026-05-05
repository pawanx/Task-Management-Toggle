import "bootstrap/dist/css/bootstrap.min.css";
import Tasks from "./features/tasks/Tasks";
function App() {
  return (
    <main className="container">
      <div>
        <h1 className="text-center"> My Task App</h1>
      </div>
      <div>
        <Tasks />
      </div>
    </main>
  );
}

export default App;
