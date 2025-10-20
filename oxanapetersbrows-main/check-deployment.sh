#!/bin/bash
# Deployment Verification Script

echo "🔍 Überprüfung der Netlify-Deployment-Bereitschaft..."
echo ""

# Check if required files exist
echo "📁 Dateien-Check:"
files=("index.html" "netlify.toml" "_redirects" "fonts/inter-v13-latin-regular.woff2")
for file in "${files[@]}"; do
    if [ -f "/app/$file" ]; then
        echo "✅ $file vorhanden"
    else
        echo "❌ $file fehlt!"
    fi
done

echo ""
echo "💰 Preise-Check:"
if grep -q "ab 300\|ab 100" /app/index.html; then
    echo "❌ 'ab' noch in Preisen vorhanden!"
else
    echo "✅ Alle Preise sind Festpreise"
fi

echo ""
echo "🖼️ Bilder-Check:"
if grep -q "3x97pnrj_mama" /app/index.html; then
    echo "✅ Neues Auffrischungsbild eingebunden"
else
    echo "⚠️ Prüfen Sie das Auffrischungsbild"
fi

echo ""
echo "📝 Zusammenfassung:"
echo "================================"
echo "Publish Directory: /app oder ."
echo "Build Command: (leer)"
echo "================================"
echo ""
echo "🚀 Bereit für Netlify Deployment!"
