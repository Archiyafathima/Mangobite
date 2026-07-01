import { BrowserRouter as Router } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import AppLayout from "./Routes/AppLayout";

function App() {
  return (
    <Router>
      <AppLayout />
      <Toaster />
    </Router>
  );
}

export default App;
