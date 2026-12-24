import type {
  CircuitConnection,
  CircuitTerminal,
} from "./types";

export function createConnection(
  from: CircuitTerminal,
  to: CircuitTerminal,
  existing: CircuitConnection[]
): CircuitConnection | null {
  // منع توصيل الطرف بنفسه
  if (from.id === to.id) {
    return null;
  }

  // منع توصيل طرفين من نفس المكون
  if (from.partId === to.partId) {
    return null;
  }

  // منع تكرار التوصيل في أي من الاتجاهين
  const alreadyConnected = existing.some(
    (connection) =>
      (
        connection.fromTerminalId === from.id &&
        connection.toTerminalId === to.id
      ) ||
      (
        connection.fromTerminalId === to.id &&
        connection.toTerminalId === from.id
      )
  );

  if (alreadyConnected) {
    return null;
  }

  return {
    id: crypto.randomUUID(),
    fromPartId: from.partId,
    fromTerminalId: from.id,
    toPartId: to.partId,
    toTerminalId: to.id,
  };
}

export function removeConnectionsForPart(
  connections: CircuitConnection[],
  partId: string
): CircuitConnection[] {
  return connections.filter(
    (connection) =>
      connection.fromPartId !== partId &&
      connection.toPartId !== partId
  );
}
