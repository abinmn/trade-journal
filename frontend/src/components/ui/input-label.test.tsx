import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Input } from "./input"
import { Label } from "./label"

describe("Input component", () => {
  it("renders correctly", () => {
    render(<Input placeholder="Enter text" />)
    const input = screen.getByPlaceholderText("Enter text")
    expect(input).toBeInTheDocument()
    expect(input).toHaveClass("h-9", "w-full", "rounded-md")
  })
})

describe("Label component", () => {
  it("renders correctly", () => {
    render(<Label htmlFor="test">Test Label</Label>)
    const label = screen.getByText("Test Label")
    expect(label).toBeInTheDocument()
    expect(label).toHaveAttribute("for", "test")
  })
})
