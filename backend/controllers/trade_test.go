package controllers_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"github.com/abinmn/trade-journal/backend/controllers"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

func TestGetTrades(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	user := models.User{Email: "trade1@example.com", PasswordHash: "x", FullName: "x"}
	testDB.Create(&user)
	acc := models.Account{UserID: user.ID, Name: "Trade Acc"}
	testDB.Create(&acc)

	testDB.Create(&models.Trade{
		AccountID: acc.ID, Symbol: "MSFT", Type: "LONG",
		EntryDate: time.Now(), EntryPrice: 250, Quantity: 10, Status: "OPEN",
	})
	testDB.Create(&models.Trade{
		AccountID: acc.ID, Symbol: "AMZN", Type: "SHORT",
		EntryDate: time.Now(), EntryPrice: 100, Quantity: 20, Status: "OPEN",
	})

	r.GET("/trades", mockAuthMiddleware(user.ID), controllers.GetTrades)

	req, _ := http.NewRequest(http.MethodGet, "/trades", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var trades []models.Trade
	err := json.Unmarshal(w.Body.Bytes(), &trades)
	require.NoError(t, err)

	assert.Len(t, trades, 2)
}

func TestCreateTrade(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	user := models.User{Email: "trade2@example.com", PasswordHash: "x", FullName: "x"}
	testDB.Create(&user)
	acc := models.Account{UserID: user.ID, Name: "Trade Acc 2"}
	testDB.Create(&acc)

	r.POST("/trades", mockAuthMiddleware(user.ID), controllers.CreateTrade)

	payload := controllers.CreateTradeInput{
		AccountID:  acc.ID,
		Symbol:     "NVDA",
		Type:       "LONG",
		EntryDate:  time.Now(),
		EntryPrice: 400.0,
		Quantity:   5,
		StopLoss:   floatPtr(380.0),
		TakeProfit: floatPtr(450.0),
		ExitReason: "Not Set",
		Strategy:   "Breakout",
		Notes:      "Test notes for trade",
	}
	body, _ := json.Marshal(payload)

	req, _ := http.NewRequest(http.MethodPost, "/trades", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var createdTrade models.Trade
	err := json.Unmarshal(w.Body.Bytes(), &createdTrade)
	require.NoError(t, err)

	assert.NotZero(t, createdTrade.ID)
	assert.Equal(t, "NVDA", createdTrade.Symbol)
	assert.Equal(t, "OPEN", createdTrade.Status)
	assert.Equal(t, 380.0, *createdTrade.StopLoss)
	assert.Equal(t, 450.0, *createdTrade.TakeProfit)
	assert.Equal(t, "Not Set", createdTrade.ExitReason)
	assert.Equal(t, "Breakout", createdTrade.Strategy)
	assert.Equal(t, "Test notes for trade", createdTrade.Notes)
}

func floatPtr(v float64) *float64 {
	return &v
}
