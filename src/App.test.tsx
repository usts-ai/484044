import { render, screen } from "@testing-library/react";
import App from "./App";

test("affiche la marque Marius&Co", () => {
  render(<App />);
  const brand = screen.getAllByText(/Marius/i);
  expect(brand.length).toBeGreaterThan(0);
});
