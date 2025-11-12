import React, { useEffect, useState } from "react";
import { MidiContext } from "../hooks/useMidi";

const MidiProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [midiInputs, setMidiInputs] = useState<MIDIInput[]>([]);
  const [midiOutputs, setMidiOutputs] = useState<MIDIOutput[]>([]);
  const [midiDevice, setMidiDevice] = useState<MIDIAccess | null>(null);

  const connectMIDI = async () => {
    if (navigator.requestMIDIAccess) {
      const midiAccess = await navigator.requestMIDIAccess();
      console.log("MIDI connected:", midiAccess);
      setMidiDevice(midiAccess);

      if (midiAccess) {
        setMidiInputs(getMIDIInputs());
        setMidiOutputs(getMIDIOutputs());
      }

      return midiAccess;
    } else {
      console.error("Web MIDI API not supported in this browser.");
      return null;
    }
  };

  const getMIDIInputs = (): MIDIInput[] => {
    if (midiDevice) {
      return Array.from(midiDevice.inputs.values());
    }
    return [];
  };

  const getMIDIOutputs = (): MIDIOutput[] => {
    if (midiDevice) {
      return Array.from(midiDevice.outputs.values());
    }
    return [];
  };

  useEffect(() => {
    connectMIDI();

    return () => {
      // TODO: Clean up MIDI connections if necessary
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <MidiContext.Provider
      value={{
        midiDevice,
        midiInputs,
        midiOutputs,
        connectMIDI
      }}
    >
      {children}
    </MidiContext.Provider>
  );
};

export default MidiProvider;
/** */
