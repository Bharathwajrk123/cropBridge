import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { SocketProvider } from "../src/context/SocketContext";

vi.mock("react-redux", () => ({ useSelector: vi.fn() }));
vi.mock("socket.io-client", () => ({ io: vi.fn() }));

describe("SocketProvider", () => {
  let container;
  let root;
  let socket;

  beforeEach(() => {
    socket = {
      id: "socket-123",
      on: vi.fn(),
      emit: vi.fn(),
      disconnect: vi.fn(),
    };
    vi.mocked(useSelector).mockReturnValue({ user: { _id: "user-123" } });
    vi.mocked(io).mockReturnValue(socket);
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    if (root) {
      act(() => root.unmount());
    }
    container?.remove();
    vi.clearAllMocks();
  });

  it("connects through the current origin and disconnects on cleanup", () => {
    act(() => {
      root.render(createElement(SocketProvider, null, createElement("div")));
    });

    expect(io).toHaveBeenCalledWith(
      window.location.origin,
      expect.objectContaining({ transports: ["websocket"] })
    );
    expect(socket.emit).toHaveBeenCalledWith("get_online_users");

    act(() => root.unmount());
    root = null;
    expect(socket.disconnect).toHaveBeenCalledOnce();
  });
});
