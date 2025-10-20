# Netlify Deployment Checklist

## ✅ Vorbereitung (Erledigt)

- [x] Alle HTML-Dateien vorhanden (index.html, agb.html, impressum.html, datenschutz.html)
- [x] Fonts lokal im /fonts/ Ordner
- [x] netlify.toml Konfiguration erstellt
- [x] _redirects Datei konfiguriert
- [x] Alle Preise ohne "ab": 300 € und 100 €
- [x] Neues Auffrischungsbild eingebunden
- [x] CCM19 Cookie-Manager integriert
- [x] SSL-Siegel integriert
- [x] Lokale Fonts (DSGVO-konform)

## 📋 Netlify Deployment Steps

### 1. Bei Netlify anmelden
- Gehen Sie zu: https://app.netlify.com
- Melden Sie sich an

### 2. Build Settings konfigurieren
```
Branch to deploy:     main
Base directory:       (LEER LASSEN)
Build command:        (LEER LASSEN)
Publish directory:    .
```

### 3. Deploy triggern
- Klicken Sie auf "Deploy site" oder "Trigger deploy"
- Warten Sie ca. 1-2 Minuten

### 4. Domain einrichten

#### Option A: DNS bei Checkdomain (Empfohlen)

**Schritte:**
1. Bei checkdomain.de anmelden
2. Domains → oxanapeters.info auswählen
3. "checkdomain Nameserver" → "DNS-Zone bearbeiten" oder "Erweiterte Einstellungen"
4. Folgende Einträge hinzufügen/ändern:

**A-Record:**
```
Type: A
Name: @ (oder leer)
Value: 75.2.60.5
TTL: 3600
```

**CNAME-Record:**
```
Type: CNAME
Name: www
Value: [IHR-SITE-NAME].netlify.app (z.B. oxanapeters.netlify.app)
TTL: 3600
```

5. Speichern und 1-24 Stunden warten

#### Option B: Netlify DNS (Alternative)

**Bei Checkdomain:**
Nameserver ändern zu:
```
dns1.p03.nsone.net
dns2.p03.nsone.net
dns3.p03.nsone.net
dns4.p03.nsone.net
```

### 5. SSL-Zertifikat aktivieren (Automatisch)
- Netlify aktiviert automatisch Let's Encrypt SSL
- Nach DNS-Propagierung verfügbar (ca. 1-2 Stunden)

### 6. Verifizieren
- Besuchen Sie https://oxanapeters.info
- Prüfen Sie:
  - [ ] Seite lädt korrekt
  - [ ] Bilder werden angezeigt
  - [ ] Preise zeigen "300 €" und "100 €" (ohne "ab")
  - [ ] CCM19 Cookie-Banner erscheint
  - [ ] Impressum/Datenschutz Modals funktionieren
  - [ ] SSL-Zertifikat ist aktiv (Schloss-Symbol)

## 🔍 Troubleshooting

### Website nicht erreichbar?
- **DNS noch nicht propagiert:** Warten Sie bis zu 24h
- **Falsche DNS-Einträge:** Überprüfen Sie A-Record und CNAME
- **Prüfen über:** https://dnschecker.org

### Alte Version wird angezeigt?
- **Browser-Cache:** Strg+Shift+R (Hard Reload)
- **Cloudflare/CDN Cache:** Bei Netlify "Clear cache and deploy"

### Bilder fehlen?
- Prüfen Sie die Publish directory: sollte "." oder "/app" sein
- Fonts-Ordner muss mit deployed werden

## 📞 Support

Bei Problemen:
1. Netlify Support Docs: https://docs.netlify.com
2. Netlify Community Forum
3. Checkdomain Support für DNS-Fragen

## 🎉 Nach erfolgreichem Deployment

- [ ] Website auf oxanapeters.info testen
- [ ] Mobile Ansicht prüfen
- [ ] Alle Links testen
- [ ] Kontaktformular testen
- [ ] SSL-Badge im Footer prüfen
- [ ] Cookie-Banner testen

---

**Letztes Update:** Oktober 2024
**Status:** Bereit für Deployment ✅
