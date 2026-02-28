package controllers_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/abinmn/trade-journal/backend/controllers"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// mockAuthMiddleware is a helper to inject user_id into the gin context
func mockAuthMiddleware(userID uint) gin.HandlerFunc {
	return func(c *gin.Context) {
		c.Set("user_id", float64(userID)) // JWT typically decodes numbers to float64
		c.Next()
	}
}

func TestGetAccounts(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	// Create test user and accounts
	user := models.User{Email: "acc@example.com", PasswordHash: "x", FullName: "x"}
	testDB.Create(&user)

	testDB.Create(&models.Account{UserID: user.ID, Name: "Acc 1", Broker: "Broker 1"})
	testDB.Create(&models.Account{UserID: user.ID, Name: "Acc 2", Broker: "Broker 2"})

	r.GET("/accounts", mockAuthMiddleware(user.ID), controllers.GetAccounts)

	req, _ := http.NewRequest(http.MethodGet, "/accounts", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var accounts []models.Account
	err := json.Unmarshal(w.Body.Bytes(), &accounts)
	require.NoError(t, err)

	assert.Len(t, accounts, 2)
	assert.Equal(t, "Acc 1", accounts[0].Name)
	assert.Equal(t, "Acc 2", accounts[1].Name)
}

func TestCreateAccount(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	user := models.User{Email: "acc2@example.com", PasswordHash: "x", FullName: "x"}
	testDB.Create(&user)

	r.POST("/accounts", mockAuthMiddleware(user.ID), controllers.CreateAccount)

	payload := controllers.CreateAccountInput{
		Name:           "New Account",
		Broker:         "Robinhood",
		InitialBalance: 1000.50,
	}
	body, _ := json.Marshal(payload)

	req, _ := http.NewRequest(http.MethodPost, "/accounts", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var createdAccount models.Account
	err := json.Unmarshal(w.Body.Bytes(), &createdAccount)
	require.NoError(t, err)

	assert.NotZero(t, createdAccount.ID)
	assert.Equal(t, "New Account", createdAccount.Name)
	assert.Equal(t, user.ID, createdAccount.UserID)

	// Verify it's in the db
	var dbAccount models.Account
	testDB.First(&dbAccount, createdAccount.ID)
	assert.Equal(t, "New Account", dbAccount.Name)
}
