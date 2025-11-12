// UNUSED FOR NOW
/*
interface MidiMessage {
    type: string;
    note: number;
    velocity: number;
    timeStamp: number;
}

interface MidiDevice {
    id: string;
    name: string;
    manufacturer: string;
    version: string;
    type: 'input' | 'output';
}
/** */

interface MidiInputEvent {
    data: Uint8Array;
    timeStamp: number;
}

interface MidiOutput {
    send: (data: Uint8Array, timestamp?: number) => void;
}

interface MidiInput {
    onmidimessage: (event: MidiInputEvent) => void;
    close: () => Promise<void>;
}

interface MidiAccess {
    inputs: Map<string, MidiInput>;
    outputs: Map<string, MidiOutput>;
    onstatechange: (event: Event) => void;
}

declare global {
    interface Window {
        navigator: {
            requestMIDIAccess: () => Promise<MidiAccess>;
        };
    }
}