import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche le titre MediaAgent", () => {
  render(<App />);
  const title = screen.getAllByText(/MediaAgent/i);
  expect(title.length).toBeGreaterThan(0);
});
