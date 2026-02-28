import { render, screen, fireEvent } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { MemoryRouter } from "react-router-dom"
import { DashboardLayout } from "./DashboardLayout"

describe("DashboardLayout component", () => {
  it("renders the sidebar and children content", () => {
    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <DashboardLayout>
          <div data-testid="dashboard-content">Main Content Area</div>
        </DashboardLayout>
      </MemoryRouter>
    )

    // Check Sidebar is rendered by looking for the nav links or branding
    expect(screen.getByText("TradeJournal")).toBeInTheDocument()
    expect(screen.getByRole("link", { name: /dashboard/i })).toBeInTheDocument()
    
    // Check main children content is rendered properly
    expect(screen.getByTestId("dashboard-content")).toBeInTheDocument()
    expect(screen.getByText("Main Content Area")).toBeInTheDocument()
  })

  it("handles log out button click", () => {
    // Mock window.location
    const originalLocation = window.location;
    // @ts-ignore
    delete window.location;
    // @ts-ignore
    window.location = { ...originalLocation, href: '' };

    // Mock localStorage
    const localStorageMock = (function() {
      let store: Record<string, string> = {};
      return {
        getItem: function(key: string) {
          return store[key] || null;
        },
        setItem: function(key: string, value: string) {
          store[key] = value.toString();
        },
        removeItem: function(key: string) {
          delete store[key];
        },
        clear: function() {
          store = {};
        }
      };
    })();
    Object.defineProperty(window, 'localStorage', {
      value: localStorageMock,
      writable: true
    });

    localStorage.setItem('token', 'test_token');

    render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <DashboardLayout>
          <div>Content</div>
        </DashboardLayout>
      </MemoryRouter>
    )

    const logoutButton = screen.getByRole('button', { name: /log out/i });
    fireEvent.click(logoutButton);

    expect(localStorage.getItem('token')).toBeNull();
    expect(window.location.href).toBe('/auth');

    // Restore window.location
    // @ts-ignore
    window.location = originalLocation;
  })
})
