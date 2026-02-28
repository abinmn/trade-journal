import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "./table"

describe("Table component", () => {
  it("renders a full table structure correctly", () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Head 1</TableHead>
            <TableHead>Head 2</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Cell 1</TableCell>
            <TableCell>Cell 2</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    )

    expect(screen.getByRole("table")).toBeInTheDocument()
    expect(screen.getByText("Head 1")).toBeInTheDocument()
    expect(screen.getByText("Cell 1")).toBeInTheDocument()
  })
})
