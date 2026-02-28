package main

import (
	"log"
	"os"

	"github.com/abinmn/trade-journal/backend/controllers"
	"github.com/abinmn/trade-journal/backend/db"
	"github.com/abinmn/trade-journal/backend/middleware"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	err := godotenv.Load()
	if err != nil {
		log.Println("Error loading .env file, relying on system environment variables")
	}

	db.Connect()

	r := gin.Default()

	// CORS config (simplified for development, usually needs specifics)
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	api := r.Group("/api")

	auth := api.Group("/auth")
	{
		auth.POST("/register", controllers.Register)
		auth.POST("/login", controllers.Login)
	}

	users := api.Group("/users")
	users.Use(middleware.RequireAuth)
	{
		users.GET("/me", controllers.GetMe)
	}

	accounts := api.Group("/accounts")
	accounts.Use(middleware.RequireAuth)
	{
		accounts.GET("", controllers.GetAccounts)
		accounts.POST("", controllers.CreateAccount)
	}

	trades := api.Group("/trades")
	trades.Use(middleware.RequireAuth)
	{
		trades.GET("", controllers.GetTrades)
		trades.POST("", controllers.CreateTrade)
		trades.DELETE("/:id", controllers.DeleteTrade)
	}

	dashboard := api.Group("/dashboard")
	dashboard.Use(middleware.RequireAuth)
	{
		dashboard.GET("/stats", controllers.GetDashboardStats)
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	r.Run(":" + port)
}
