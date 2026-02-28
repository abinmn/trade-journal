import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./select"

describe("Select component", () => {
  // Select operates heavily on Radix UI's internally managed state for open/close
  it("renders trigger correctly", () => {
    render(
      <Select defaultValue="option1">
        <SelectTrigger>
          <SelectValue placeholder="Select an option" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="option1">Option 1</SelectItem>
          <SelectItem value="option2">Option 2</SelectItem>
        </SelectContent>
      </Select>
    )

    const trigger = screen.getByRole("combobox")
    expect(trigger).toBeInTheDocument()
    // It should display 'Option 1' since it's the default
    expect(trigger).toHaveTextContent("Option 1")
  })
})
