import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { useForm } from "react-hook-form"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
} from "./form"
import { Input } from "./input"

// Wrapper component to simulate usage
const TestFormWrapper = () => {
  const form = useForm({
    defaultValues: {
      testField: "test value",
    },
  })

  return (
    <Form {...form}>
      <form>
        <FormField
          control={form.control}
          name="testField"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Test Label</FormLabel>
              <FormControl>
                <Input placeholder="Test Placeholder" {...field} />
              </FormControl>
              <FormDescription>Test Description</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
      </form>
    </Form>
  )
}

describe("Form component", () => {
  it("renders form elements correctly", () => {
    render(<TestFormWrapper />)

    expect(screen.getByText("Test Label")).toBeInTheDocument()
    expect(screen.getByText("Test Description")).toBeInTheDocument()
    
    // Check if input receives value
    const input = screen.getByPlaceholderText("Test Placeholder")
    expect(input).toHaveValue("test value")
  })
})
