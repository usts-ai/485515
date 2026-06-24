import "@testing-library/jest-dom";

jest.mock("framer-motion", () => {
  const mockReact = require("react");

  const filterDomProps = (props: Record<string, unknown>) => {
    const domProps = { ...props };
    [
      "whileHover", "whileTap", "whileInView", "initial", "animate", "exit",
      "variants", "transition", "layoutId", "viewport", "style",
    ].forEach((key) => delete domProps[key]);
    return domProps;
  };

  const createMotionComponent = (tag: string) =>
    mockReact.forwardRef((props: Record<string, unknown>, ref: unknown) =>
      mockReact.createElement(tag, { ...filterDomProps(props), ref }, props.children)
    );

  return {
    motion: new Proxy(
      {},
      {
        get: (_target: unknown, prop: string) => createMotionComponent(prop),
      }
    ),
    AnimatePresence: ({ children }: { children: unknown }) =>
      mockReact.createElement(mockReact.Fragment, null, children),
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
  };
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

window.ResizeObserver = ResizeObserverMock;
