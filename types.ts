export type ComponentKind = "source" | "resistor" | "led" | "ground";

export interface CircuitPart {
  id: string;
  kind: ComponentKind;
  x: number;
  y: number;
  value: string;
}