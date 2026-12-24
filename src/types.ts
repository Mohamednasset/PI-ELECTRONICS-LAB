export type ComponentKind =
  | "source"
  | "resistor"
  | "led"
  | "ground";

export interface CircuitPart {
  id: string;
  kind: ComponentKind;
  x: number;
  y: number;
  value: string;
}

export interface CircuitTerminal {
  id: string;
  partId: string;
  name: string;
  x: number;
  y: number;
}

export interface CircuitConnection {
  id: string;
  fromPartId: string;
  fromTerminalId: string;
  toPartId: string;
  toTerminalId: string;
}

export interface CircuitProject {
  app: "PI ELECTRONICS LAB";
  version: string;
  projectName: string;
  parts: CircuitPart[];
  connections: CircuitConnection[];
}
