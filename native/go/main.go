package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
)

func main() {
	port := os.Getenv("KAYOS_SERVICE_PORT")
	if port == "" {
		port = "8787"
	}
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]string{
			"service": "KayOS companion",
			"status":  "ok",
			"version": "0.1.0",
		})
	})
	log.Printf("KayOS companion service listening on :%s", port)
	log.Fatal(http.ListenAndServe(":"+port, nil))
}
