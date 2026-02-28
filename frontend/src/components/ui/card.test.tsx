import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from "./card"

describe("Card component", () => {
  it("renders a full card structure properly", () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Test Title</CardTitle>
          <CardDescription>Test Description</CardDescription>
        </CardHeader>
        <CardContent>Test Content</CardContent>
        <CardFooter>Test Footer</CardFooter>
      </Card>
    )

    expect(screen.getByText("Test Title")).toBeInTheDocument()
    expect(screen.getByText("Test Description")).toBeInTheDocument()
    expect(screen.getByText("Test Content")).toBeInTheDocument()
    expect(screen.getByText("Test Footer")).toBeInTheDocument()
  })
})
