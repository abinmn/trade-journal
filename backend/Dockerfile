FROM golang:alpine

WORKDIR /app

# Install reflex for hot reloading (optional, good for dev) wrapper
# but we'll just run regular go build for simplicity.
# If you want hot reload, you can mount volume and run go run.

COPY go.mod go.sum ./
RUN go mod download

COPY . .

# Build the Go app
RUN go build -o main .

# Expose port 8080 to the outside world
EXPOSE 8080

# Command to run the executable
CMD ["./main"]
