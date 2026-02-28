package controllers

import (
	"net/http"

	"github.com/abinmn/trade-journal/backend/db"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/gin-gonic/gin"
)

type DashboardStats struct {
	TotalPnL       float64 `json:"totalPnl"`
	WinRate        float64 `json:"winRate"`
	TotalTrades    int     `json:"totalTrades"`
	ProfitFactor   float64 `json:"profitFactor"`
	EquityCurve    []EquityPoint `json:"equityCurve"`
}

type EquityPoint struct {
	Date string  `json:"date"`
	PnL  float64 `json:"pnl"`
}

func GetDashboardStats(c *gin.Context) {
	userID, _ := c.Get("user_id")

	var accounts []models.Account
	db.DB.Where("user_id = ?", userID).Find(&accounts)

	var accountIDs []uint
	for _, acc := range accounts {
		accountIDs = append(accountIDs, acc.ID)
	}

	var trades []models.Trade
	query := db.DB.Where("account_id IN ? AND status = ?", accountIDs, "CLOSED")
	
	if accountIDStr := c.Query("accountId"); accountIDStr != "" && accountIDStr != "all" {
		query = query.Where("account_id = ?", accountIDStr)
	}
	
	query.Order("entry_date ASC").Find(&trades)

	totalPnL := 0.0
	wins := 0
	grossProfit := 0.0
	grossLoss := 0.0

	var equityCurve []EquityPoint
	currentEquity := 0.0

	for _, t := range trades {
		if t.PnL != nil {
			pnl := *t.PnL
			totalPnL += pnl
			if pnl > 0 {
				wins++
				grossProfit += pnl
			} else if pnl < 0 {
				grossLoss += (-pnl)
			}
			
			currentEquity += pnl
			// Format specific date assuming it might be grouped per day originally, simplified here
			equityCurve = append(equityCurve, EquityPoint{
				Date: t.ExitDate.Format("Jan 02"),
				PnL:  currentEquity,
			})
		}
	}

	totalTradesCount := len(trades)
	winRate := 0.0
	if totalTradesCount > 0 {
		winRate = float64(wins) / float64(totalTradesCount) * 100
	}

	profitFactor := 0.0
	if grossLoss > 0 {
		profitFactor = grossProfit / grossLoss
	} else if grossProfit > 0 {
		profitFactor = 999.9 // arbitrary high number
	}

	stats := DashboardStats{
		TotalPnL:     totalPnL,
		WinRate:      winRate,
		TotalTrades:  totalTradesCount,
		ProfitFactor: profitFactor,
		EquityCurve:  equityCurve,
	}

	c.JSON(http.StatusOK, stats)
}
