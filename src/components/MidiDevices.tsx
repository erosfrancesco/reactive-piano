import React from "react";
import { useMidi } from "../hooks/useMidi";

// TODO: - Layout improvements

const MidiDevices: React.FC = () => {
  const { midiInputs, connectMIDI } = useMidi();

  return (
    <div>
      <h2>MIDI Devices</h2>
      <button onClick={connectMIDI}>Check Devices</button>
      <div>
        <h3>MIDI Devices</h3>
        {midiInputs.length === 0 && <p>No MIDI devices detected.</p>}

        <ul>
          {midiInputs.map((device, index) => (
            <li key={index}>{device.name}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default MidiDevices;
