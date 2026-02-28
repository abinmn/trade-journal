import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./dialog"

describe("Dialog component", () => {
  it("renders correctly when open", () => {
    // Dialog uses Portal, but Testing Library handles it mostly.
    render(
      <Dialog open={true}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>Dialog Description</DialogDescription>
          </DialogHeader>
          <div>Dialog Inner Content</div>
        </DialogContent>
      </Dialog>
    )

    expect(screen.getByText("Dialog Title")).toBeInTheDocument()
    expect(screen.getByText("Dialog Description")).toBeInTheDocument()
    expect(screen.getByText("Dialog Inner Content")).toBeInTheDocument()
  })
})
