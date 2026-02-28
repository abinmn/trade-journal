import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs"

describe("Tabs component", () => {
  it("renders defaultValue tab correctly", () => {
    render(
      <Tabs defaultValue="tab1">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Tab 1 Content</TabsContent>
        <TabsContent value="tab2">Tab 2 Content</TabsContent>
      </Tabs>
    )

    expect(screen.getByText("Tab 1 Content")).toHaveAttribute("data-state", "active")
    expect(screen.queryByText("Tab 2 Content")).toBeNull()
  })

  it("renders another tab when defaultValue is different", () => {
    render(
      <Tabs defaultValue="tab2">
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Tab 1 Content</TabsContent>
        <TabsContent value="tab2">Tab 2 Content</TabsContent>
      </Tabs>
    )

    expect(screen.queryByText("Tab 1 Content")).toBeNull()
    expect(screen.getByText("Tab 2 Content")).toHaveAttribute("data-state", "active")
  })
})
