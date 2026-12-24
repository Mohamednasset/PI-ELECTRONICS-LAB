import type {
  CircuitPart,
  CircuitTerminal,
} from "./types";

export function getPartTerminals(
  part: CircuitPart
): CircuitTerminal[] {
  const centerX = part.x;
  const centerY = part.y;

  switch (part.kind) {
    case "source":
      return [
        {
          id: `${part.id}-positive`,
          partId: part.id,
          name: "positive",
          x: centerX + 40,
          y: centerY,
        },
        {
          id: `${part.id}-negative`,
          partId: part.id,
          name: "negative",
          x: centerX - 40,
          y: centerY,
        },
      ];

    case "resistor":
      return [
        {
          id: `${part.id}-left`,
          partId: part.id,
          name: "left",
          x: centerX - 35,
          y: centerY,
        },
        {
          id: `${part.id}-right`,
          partId: part.id,
          name: "right",
          x: centerX + 35,
          y: centerY,
        },
      ];

    case "led":
      return [
        {
          id: `${part.id}-anode`,
          partId: part.id,
          name: "anode",
          x: centerX - 25,
          y: centerY,
        },
        {
          id: `${part.id}-cathode`,
          partId: part.id,
          name: "cathode",
          x: centerX + 25,
          y: centerY,
        },
      ];

    case "ground":
      return [
        {
          id: `${part.id}-ground`,
          partId: part.id,
          name: "ground",
          x: centerX,
          y: centerY - 20,
        },
      ];

    default:
      return [];
  }
}
