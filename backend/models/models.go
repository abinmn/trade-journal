package models

import (
	"time"
)

type User struct {
	ID           uint      `gorm:"primaryKey" json:"id"`
	Email        string    `gorm:"uniqueIndex;not null" json:"email"`
	PasswordHash string    `gorm:"not null" json:"-"`
	FullName     string    `gorm:"not null" json:"fullName"`
	CreatedAt    time.Time `json:"createdAt"`
	UpdatedAt    time.Time `json:"updatedAt"`
	Accounts     []Account `gorm:"foreignKey:UserID" json:"accounts,omitempty"`
}

type Account struct {
	ID             uint      `gorm:"primaryKey" json:"id"`
	UserID         uint      `gorm:"not null" json:"userId"`
	Name           string    `gorm:"not null" json:"name"`
	Broker         string    `json:"broker"`
	InitialBalance float64   `gorm:"default:0" json:"initialBalance"`
	CreatedAt      time.Time `json:"createdAt"`
	UpdatedAt      time.Time `json:"updatedAt"`
	Trades         []Trade   `gorm:"foreignKey:AccountID" json:"trades,omitempty"`
}

type Trade struct {
	ID         uint       `gorm:"primaryKey" json:"id"`
	AccountID  uint       `gorm:"not null" json:"accountId"`
	Symbol     string     `gorm:"not null" json:"symbol"`
	Type       string     `gorm:"not null" json:"type"` // LONG or SHORT
	EntryDate  time.Time  `gorm:"not null" json:"entryDate"`
	ExitDate   *time.Time `json:"exitDate"`
	EntryPrice float64    `gorm:"not null" json:"entryPrice"`
	ExitPrice  *float64   `json:"exitPrice"`
	Quantity   float64    `gorm:"not null" json:"quantity"`
	PnL        *float64   `json:"pnl"`
	Status     string     `gorm:"default:'OPEN'" json:"status"` // OPEN or CLOSED
	StopLoss   *float64   `json:"stopLoss"`
	TakeProfit *float64   `json:"takeProfit"`
	ExitReason string     `json:"exitReason"`
	Strategy   string     `json:"strategy"`
	Notes      string     `json:"notes"`
	CreatedAt  time.Time  `json:"createdAt"`
	UpdatedAt  time.Time  `json:"updatedAt"`
}
