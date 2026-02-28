package controllers

import (
	"net/http"

	"github.com/abinmn/trade-journal/backend/db"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/gin-gonic/gin"
)

type CreateAccountInput struct {
	Name           string  `json:"name" binding:"required"`
	Broker         string  `json:"broker"`
	InitialBalance float64 `json:"initialBalance"`
}

func GetAccounts(c *gin.Context) {
	userID, _ := c.Get("user_id")

	var accounts []models.Account
	db.DB.Where("user_id = ?", userID).Find(&accounts)

	c.JSON(http.StatusOK, accounts)
}

func CreateAccount(c *gin.Context) {
	var input CreateAccountInput
	if err := c.ShouldBindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	userID, _ := c.Get("user_id")

	// user_id from jwt is float64 due to JSON decoding standard
	var finalUserID uint
	switch v := userID.(type) {
	case float64:
		finalUserID = uint(v)
	case uint:
		finalUserID = v
	}

	account := models.Account{
		UserID:         finalUserID,
		Name:           input.Name,
		Broker:         input.Broker,
		InitialBalance: input.InitialBalance,
	}

	db.DB.Create(&account)

	c.JSON(http.StatusOK, account)
}
