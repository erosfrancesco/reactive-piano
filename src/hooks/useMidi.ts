import { createContext, useContext } from "react";

interface MidiContextType {
  midiDevice: MIDIAccess | null;
  midiInputs: MIDIInput[];
  midiOutputs: MIDIOutput[];
  connectMIDI: () => Promise<MIDIAccess | null>;
}

export const MidiContext = createContext<MidiContextType | undefined>(
  undefined
);

export const useMidi = () => {
  const context = useContext(MidiContext);
  if (!context) {
    throw new Error("useMidi must be used within a MidiProvider");
  }
  return context;
};
