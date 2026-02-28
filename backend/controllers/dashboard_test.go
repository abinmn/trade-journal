package controllers_test

import (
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

func TestGetDashboardStats(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	user := models.User{Email: "dash@example.com", PasswordHash: "x", FullName: "x"}
	testDB.Create(&user)

	acc := models.Account{UserID: user.ID, Name: "Dash Acc"}
	testDB.Create(&acc)

	pnl1 := 100.0
	pnl2 := -50.0

	testDB.Create(&models.Trade{
		AccountID: acc.ID, Symbol: "AAPL", Type: "LONG",
		EntryDate: time.Now().Add(-48 * time.Hour), 
		ExitDate:  func(t time.Time) *time.Time { return &t }(time.Now().Add(-24 * time.Hour)),
		EntryPrice: 150, ExitPrice: func(f float64) *float64 { return &f }(160),
		Quantity: 10, PnL: &pnl1, Status: "CLOSED",
	})
	
	testDB.Create(&models.Trade{
		AccountID: acc.ID, Symbol: "TSLA", Type: "SHORT",
		EntryDate: time.Now().Add(-24 * time.Hour), 
		ExitDate:  func(t time.Time) *time.Time { return &t }(time.Now()),
		EntryPrice: 200, ExitPrice: func(f float64) *float64 { return &f }(210),
		Quantity: 5, PnL: &pnl2, Status: "CLOSED",
	})

	r.GET("/dashboard", mockAuthMiddleware(user.ID), controllers.GetDashboardStats)

	req, _ := http.NewRequest(http.MethodGet, "/dashboard", nil)
	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var stats controllers.DashboardStats
	err := json.Unmarshal(w.Body.Bytes(), &stats)
	require.NoError(t, err)

	assert.Equal(t, 2, stats.TotalTrades)
	assert.Equal(t, 50.0, stats.TotalPnL) // 100 - 50 = 50
	assert.Equal(t, 50.0, stats.WinRate)  // 1 win, 1 loss = 50%
	assert.Equal(t, 2.0, stats.ProfitFactor) // 100 / 50 = 2.0
	assert.Len(t, stats.EquityCurve, 2)
}
