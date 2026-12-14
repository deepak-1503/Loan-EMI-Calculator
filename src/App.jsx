
import EmiCalculator from "./components/EmiCalculator";
import { ThemeProvider } from "./context/ThemeContext";

function App() {
  return (
    <ThemeProvider>
      <EmiCalculator />
    </ThemeProvider>
  );
}

export default App;
