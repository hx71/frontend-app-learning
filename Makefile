.PHONY: help install dev run build preview clean

help: ## Tampilkan daftar perintah
	@echo "Perintah yang tersedia (Frontend):"
	@echo "  make install  - Install dependencies (npm install)"
	@echo "  make dev      - Jalankan dev server (http://localhost:8001)"
	@echo "  make run      - Alias untuk make dev"
	@echo "  make build    - Build production ke folder dist/"
	@echo "  make preview  - Preview hasil build production"
	@echo "  make clean    - Hapus folder dist/"

install:
	npm install

dev:
	npm run dev

run: dev

build:
	npm run build

preview:
	npm run preview

clean:
	rm -rf dist
