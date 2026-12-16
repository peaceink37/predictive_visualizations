// Contains actions that communicate with the user API

export type SupportedMcpTarget = "rust" | "python" | "fastapi" | "nextjs";

export const supportedMcpTargets = [
  { id: "rust", label: "Rust" },
  { id: "python", label: "Python" },
  { id: "fastapi", label: "FastAPI" },
  { id: "nextjs", label: "NextJS" },
] as const satisfies ReadonlyArray<{
  id: SupportedMcpTarget;
  label: string;
}>;

export const getUser = () => ({ type: "GET_USER" as const });

export const updateUser = () => ({ type: "UPDATE_USER" as const });

export const requestMcpSupport = (target: SupportedMcpTarget) => ({
  type: "REQUEST_MCP_SUPPORT" as const,
  payload: { target },
});
