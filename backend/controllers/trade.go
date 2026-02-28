package controllers

import (
	"net/http"
	"time"
	"strconv"

	"github.com/abinmn/trade-journal/backend/db"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/gin-gonic/gin"
)

type CreateTradeInput struct {
	AccountID  uint       `json:"accountId" binding:"required"`
	Symbol     string     `json:"symbol" binding:"required"`
	Type       string     `json:"type" binding:"required"`
	EntryDate  time.Time  `json:"entryDate" binding:"required"`
	ExitDate   *time.Time `json:"exitDate"`
	EntryPrice float64    `json:"entryPrice" binding:"required"`
	ExitPrice  *float64   `json:"exitPrice"`
	Quantity   float64    `json:"quantity" binding:"required"`
	PnL        *float64   `json:"pnl"`
	Status     string     `json:"status"`
	StopLoss   *float64   `json:"stopLoss"`
	TakeProfit *float64   `json:"takeProfit"`
	ExitReason string     `json:"exitReason"`
	Strategy   string     `json:"strategy"`
	Notes      string     `json:"notes"`
}

func GetTrades(c *gin.Context) {
	userID, _ := c.Get("user_id")

	var accounts []models.Account
	db.DB.Where("user_id = ?", userID).Find(&accounts)

	var accountIDs []uint
	for _, acc := range accounts {
		accountIDs = append(accountIDs, acc.ID)
	}

	var trades []models.Trade
	query := db.DB.Where("account_id IN ?", accountIDs)
	
	if accountIDStr := c.Query("accountId"); accountIDStr != "" && accountIDStr != "all" {
		query = query.Where("account_id = ?", accountIDStr)
	}

	query.Order("entry_date DESC").Find(&trades)

	c.JSON(http.StatusOK, trades)
}

func CreateTrade(c *gin.Context) {
	var input CreateTradeInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Verify account belongs to user
	userID, _ := c.Get("user_id")
	var account models.Account
	
	var finalUserID uint
	switch v := userID.(type) {
	case float64:
		finalUserID = uint(v)
	case uint:
		finalUserID = v
	}
	
	db.DB.Where("id = ? AND user_id = ?", input.AccountID, finalUserID).First(&account)
	if account.ID == 0 {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Account not found or unauthorized"})
		return
	}

	status := input.Status
	if status == "" {
		status = "OPEN"
	}

	trade := models.Trade{
		AccountID:  input.AccountID,
		Symbol:     input.Symbol,
		Type:       input.Type,
		EntryDate:  input.EntryDate,
		ExitDate:   input.ExitDate,
		EntryPrice: input.EntryPrice,
		ExitPrice:  input.ExitPrice,
		Quantity:   input.Quantity,
		PnL:        input.PnL,
		Status:     status,
		StopLoss:   input.StopLoss,
		TakeProfit: input.TakeProfit,
		ExitReason: input.ExitReason,
		Strategy:   input.Strategy,
		Notes:      input.Notes,
	}

	db.DB.Create(&trade)

	c.JSON(http.StatusOK, trade)
}

func DeleteTrade(c *gin.Context) {
    idStr := c.Param("id")
    id, _ := strconv.Atoi(idStr)

    // Verify ownership indirectly or directly
    var trade models.Trade
    db.DB.First(&trade, id)
    if trade.ID == 0 {
        c.JSON(http.StatusNotFound, gin.H{"error": "Trade not found"})
        return
    }

	userID, _ := c.Get("user_id")
	var account models.Account
	db.DB.Where("id = ? AND user_id = ?", trade.AccountID, userID).First(&account)
	if account.ID == 0 {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
		return
	}

    db.DB.Delete(&models.Trade{}, id)
    c.JSON(http.StatusOK, gin.H{"message": "Trade deleted"})
}
