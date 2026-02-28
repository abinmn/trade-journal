package controllers_test

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"

	"github.com/abinmn/trade-journal/backend/controllers"
	"github.com/abinmn/trade-journal/backend/db"
	"github.com/abinmn/trade-journal/backend/models"
	"github.com/gin-gonic/gin"
	"github.com/glebarez/sqlite"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
	"gorm.io/gorm"
)

func setupRouterAndDB(t *testing.T) (*gin.Engine, *gorm.DB) {
	gin.SetMode(gin.TestMode)
	
	testDB, err := gorm.Open(sqlite.Open(":memory:"), &gorm.Config{})
	require.NoError(t, err)

	err = testDB.AutoMigrate(&models.User{}, &models.Account{}, &models.Trade{})
	require.NoError(t, err)

	// Replace the global db connection
	db.DB = testDB

	r := gin.Default()
	return r, testDB
}

func TestRegister(t *testing.T) {
	r, testDB := setupRouterAndDB(t)

	r.POST("/register", controllers.Register)

	payload := controllers.RegisterInput{
		Email:    "newuser@example.com",
		Password: "password123",
		FullName: "New User",
	}
	body, _ := json.Marshal(payload)

	req, _ := http.NewRequest(http.MethodPost, "/register", bytes.NewBuffer(body))
	req.Header.Set("Content-Type", "application/json")

	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var user models.User
	testDB.Where("email = ?", "newuser@example.com").First(&user)
	assert.NotZero(t, user.ID)
	assert.Equal(t, "New User", user.FullName)
}

func TestLogin_Success(t *testing.T) {
	os.Setenv("JWT_SECRET", "test_secret")
	defer os.Clearenv()

	r, _ := setupRouterAndDB(t)

	// Create user for login testing 
	// (Simulate existing user via register logic for proper hash)
	r.POST("/register", controllers.Register)
	r.POST("/login", controllers.Login)

	registerBody, _ := json.Marshal(controllers.RegisterInput{
		Email:    "loginuser@example.com",
		Password: "password123",
		FullName: "Login User",
	})
	
	reqReg, _ := http.NewRequest(http.MethodPost, "/register", bytes.NewBuffer(registerBody))
	reqReg.Header.Set("Content-Type", "application/json")
	wReg := httptest.NewRecorder()
	r.ServeHTTP(wReg, reqReg)
	require.Equal(t, http.StatusOK, wReg.Code)

	// Test login
	loginBody, _ := json.Marshal(controllers.LoginInput{
		Email:    "loginuser@example.com",
		Password: "password123",
	})

	req, _ := http.NewRequest(http.MethodPost, "/login", bytes.NewBuffer(loginBody))
	req.Header.Set("Content-Type", "application/json")

	w := httptest.NewRecorder()
	r.ServeHTTP(w, req)

	assert.Equal(t, http.StatusOK, w.Code)

	var response map[string]interface{}
	err := json.Unmarshal(w.Body.Bytes(), &response)
	require.NoError(t, err)

	assert.Contains(t, response, "token")
	assert.Contains(t, response, "user")
}
