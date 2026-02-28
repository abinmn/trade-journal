import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Button } from "./button"

describe("Button component", () => {
  it("renders correctly with default props", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: "Click me" })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass("bg-primary")
  })

  it("applies variant classes correctly", () => {
    render(<Button variant="destructive">Delete</Button>)
    const button = screen.getByRole("button", { name: "Delete" })
    expect(button).toHaveClass("bg-destructive")
  })

  it("applies size classes correctly", () => {
    render(<Button size="sm">Small Button</Button>)
    const button = screen.getByRole("button", { name: "Small Button" })
    expect(button).toHaveClass("h-8")
  })

  it("can be disabled", () => {
    render(<Button disabled>Disabled Button</Button>)
    const button = screen.getByRole("button", { name: "Disabled Button" })
    expect(button).toBeDisabled()
  })

  it("supports asChild prop with Slot", () => {
    render(
      <Button asChild>
        <a href="/test">Link Button</a>
      </Button>
    )
    const link = screen.getByRole("link", { name: "Link Button" })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/test")
    expect(link).toHaveClass("bg-primary")
  })
})
