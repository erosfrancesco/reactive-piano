import "./App.css";
import MidiDevices from "./components/MidiDevices";
import MidiProvider from "./contexts/MidiDevice";

function App() {
  return (
    <MidiProvider>
      <MidiDevices />
    </MidiProvider>
  );
}

export default App;
