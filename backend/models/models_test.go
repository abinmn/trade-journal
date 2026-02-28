package models_test

import (
	"testing"
	"time"

	"github.com/abinmn/trade-journal/backend/models"
	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

func setupTestDB(t *testing.T) *gorm.DB {
	db, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)

	err = db.AutoMigrate(&models.User{}, &models.Account{}, &models.Trade{})
	require.NoError(t, err)

	return db
}

func TestUserCreation(t *testing.T) {
	db := setupTestDB(t)

	user := models.User{
		Email:        "test@example.com",
		PasswordHash: "hashedpassword",
		FullName:     "Test User",
	}

	result := db.Create(&user)
	assert.NoError(t, result.Error)
	assert.NotZero(t, user.ID)

	var fetchedUser models.User
	db.First(&fetchedUser, user.ID)
	assert.Equal(t, "test@example.com", fetchedUser.Email)
}

func TestAccountCreationWithDefaults(t *testing.T) {
	db := setupTestDB(t)

	user := models.User{
		Email:        "test2@example.com",
		PasswordHash: "hashedpassword",
		FullName:     "Test User 2",
	}
	db.Create(&user)

	account := models.Account{
		UserID: user.ID,
		Name:   "Main Trading Account",
	}

	result := db.Create(&account)
	assert.NoError(t, result.Error)
	assert.Equal(t, float64(0), account.InitialBalance, "InitialBalance should default to 0")
}

func TestTradeCreationStatusDefault(t *testing.T) {
	db := setupTestDB(t)

	user := models.User{Email: "test3@example.com", PasswordHash: "x", FullName: "x"}
	db.Create(&user)
	account := models.Account{UserID: user.ID, Name: "A1"}
	db.Create(&account)

	trade := models.Trade{
		AccountID:  account.ID,
		Symbol:     "AAPL",
		Type:       "LONG",
		EntryDate:  time.Now(),
		EntryPrice: 150.0,
		Quantity:   10,
	}

	result := db.Create(&trade)
	assert.NoError(t, result.Error)
	assert.Equal(t, "OPEN", trade.Status, "Status should default to OPEN")
}
