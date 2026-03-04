# Fufa files - PDF Reader

Moderní webová aplikace pro prohlížení PDF souborů. Skládá se z Vue.js frontendu a jednoduchého Node.js/Express backendu, který vyhledává a servíruje PDF soubory z lokální složky.

## 🌟 Funkce

- **Automatické načítání PDF:** Stačí nahrát PDF soubor do složky `pdfs` a ten se okamžitě objeví v aplikaci.
- **Moderní UI:** Prémiový vzhled s využitím *glassmorphism* efektu a tmavého režimu.
- **Nativní prohlížeč:** Využívá vestavěný prohlížeč PDF vašeho internetového prohlížeče pro maximální kompatibilitu a výkon.

## 📂 Struktura projektu

Projekt je rozdělen na dvě hlavní části:

- `/frontend` - Vue.js (Vite) aplikace, která se stará o uživatelské rozhraní.
- `/backend` - Express.js server, který vrací seznam dostupných PDF souborů a staticky je servíruje.
- `/pdfs` - Zde nahrávejte své `.pdf` soubory.

## 🚀 Jak aplikaci spustit

K běhu aplikace potřebujete mít nainstalovaný **Node.js**. Aplikace běží na dvou portech (frontend: `5173`, backend: `3001`), proto je potřeba spustit obě části současně.

### 1. Spuštění backendu (API)

Otevřete si terminál ve složce projektu a spusťte:

```bash
cd backend
npm install
node server.js
```
*Backend nyní běží na `http://localhost:3001`.*

### 2. Spuštění frontendu (UI)

Otevřete si **druhý** terminál ve složce projektu a spusťte:

```bash
cd frontend
npm install
npm run dev
```
*Frontend nyní běží na `http://localhost:5173`.*

### 3. Přidání PDF souborů

Otevřete aplikaci v prohlížeči na adrese [http://localhost:5173](http://localhost:5173). 
Vložte libovolný `.pdf` soubor do složky `pdfs` (v kořenovém adresáři projektu) a obnovte stránku. Nyní si jej můžete přečíst!

## 🛠 Použité technologie

- **Frontend:** Vue.js 3, Vite, čisté Vanilla CSS.
- **Backend:** Node.js, Express, Cors.
