# Raccourcis docker compose pour le site d'accueil LiftUp.

.PHONY: up down clean

up: ## Construit si besoin et lance le conteneur (http://127.0.0.1:3001 par défaut)
	docker compose up -d --build

down: ## Arrête et supprime le conteneur
	docker compose down

clean: ## Arrête le conteneur et supprime l'image locale
	docker compose down --rmi local
