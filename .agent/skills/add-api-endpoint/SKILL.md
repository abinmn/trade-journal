---
name: add-api-endpoint
description: Create a new API endpoint in the Go/Gin backend using Red-Green Test-Driven Development (TDD). Use this skill whenever the user asks to add a new route, create a new API endpoint, or add functionality to the backend API.
---

# Add API Endpoint (TDD)

This skill helps you add a new API endpoint to the Go/Gin backend following **Red-Green Test-Driven Development (TDD)** practices. The backend uses the `gin-gonic/gin` framework and `gorm` for database interactions.

## How to add an endpoint

You MUST follow these strict TDD steps (Red, Green, Refactor) to ensure the code is robust and test coverage remains high.

### Step 1: Write the Failing Test (Red)

Before writing any implementation code, create or update a test file in the `backend/controllers` folder (e.g., `domain_test.go`).

- Define test cases covering success scenarios and edge cases (e.g., unauthorized access, invalid payloads, missing required fields, boundary values).
- **Test Realism:** Validate incoming JSON decoding by using `bytes.NewBufferString("{\"accountId\": \"invalid_string\"}")` to simulate authentic frontend mismatch failures. **_Do not_** just construct perfect Go structs via `body, _ := json.Marshal(controllers.MyStruct{...})`, as this bypasses testing the parser's type validation and structure.
- Assert on HTTP status codes and exact response JSON payloads.
- **Run the test and watch it fail**. This confirms your test is actually asserting behavior, not false positives.

### Step 2: Define Models and Input Structs (Green Preparation)

If the endpoint manages new data or takes specific JSON inputs:

- Add or update the necessary model structs in `backend/models` (e.g., `type Trade struct` with `gorm` tags).
- Define input payload structs inside the controller file with proper validation using `json` and `binding` tags (e.g., `json:"accountId" binding:"required"`).

### Step 3: Implement the Controller Function (Green)

Write the minimal code necessary in `backend/controllers` to make the test pass.

- Create a new handler: `func YourHandlerName(c *gin.Context)`.
- Parse inputs using `c.ShouldBindJSON(&input)`.
- Handle Authentication (if required):
  ```go
  userID, exists := c.Get("user_id")
  if !exists {
      c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
      return
  }
  var finalUserID uint
  switch v := userID.(type) {
  case float64:
      finalUserID = uint(v)
  case uint:
      finalUserID = v
  }
  ```
- Use the global `db.DB` instance to perform CRUD operations. Always scope queries to `finalUserID` to ensure data isolation.
- Return responses using `c.JSON`.

### Step 4: Update the Router (Green)

Register the new route in `backend/main.go` so the live application (and your tests, if they spin up the full router) can access the endpoint.

- Add the route to the appropriate group (e.g., `trades.POST("/new", controllers.CreateNewTrade)`).

### Step 5: Verify tests and Refactor (Refactor)

- Rerun tests. **They should all pass (Green).**
- Once passing, review the code and refactor for readability, reducing duplication, and improving structure, ensuring tests continue to pass.
