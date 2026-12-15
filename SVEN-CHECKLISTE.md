# Reform You: Checkliste für den Betrieb im Rechenzentrum

Zwei Teile: Was gemacht werden muss, und welche Angaben wir dafür brauchen. Die technische Anleitung steht in `BETRIEB.md`.

Standort des Rechenzentrums: Skylink Datacenter, Eygelshoven (Niederlande, EU).

## 1. Was gemacht werden muss

### Server und Programm
- [ ] Server oder virtuelle Maschine mit Docker und Docker Compose bereitstellen.
- [ ] Paket entpacken, `.env.beispiel` nach `.env` kopieren und ausfüllen (Werte siehe Teil 2).
- [ ] Starten mit `docker compose up -d --build`, danach `/api/health` im Browser prüfen.
- [ ] Zeitzone `Europe/Berlin` ist in den Containern gesetzt, am Server nichts weiter nötig.

### Erreichbarkeit und HTTPS
- [ ] Öffentliche IP-Adresse an Lennard geben, er setzt den DNS-Eintrag bei Wix.
- [ ] HTTPS einrichten: entweder das mitgelieferte Caddy-Profil (`docker compose --profile proxy up -d`) oder den vorhandenen Reverse Proxy. Der Proxy soll komprimieren (Brotli oder Gzip), HTTP/2 sprechen und den Server-Kopf entfernen.
- [ ] Ports 80 und 443 (TCP) und 443 (UDP, für HTTP/3) von außen erreichbar machen.
- [ ] Erste Tests unter einer eigenen Adresse, zum Beispiel `neu.reform-you.de`. Die Hauptadresse und `app.reform-you.de` werden erst nach erfolgreichem Test umgestellt.

### E-Mail-Versand (SMTP)
Die Website versendet Mails nicht selbst, sie übergibt sie an einen SMTP-Server. Dieser Server muss bereitstehen:
- [ ] **Empfohlen: Google Workspace.** Die Mails von `reform-you.de` laufen dort schon, SPF und DKIM passen, es ist keine DNS-Änderung nötig. Nötig ist ein App-Passwort für `info@reform-you.de` oder der SMTP-Relay-Dienst von Google.
- [ ] **Alternative: eigener Mailserver** im Rechenzentrum. Dann zusätzlich: Reverse-DNS (PTR) für die IP, SPF-Eintrag um die IP erweitern, DKIM einrichten, DMARC prüfen. Die Mail-Einträge liegen bei Wix und werden von Lennard geändert. Ohne saubere Einrichtung landen die Mails im Spam.
- [ ] Zugangsdaten nur direkt in die `.env` auf dem Server schreiben, nicht per Mail oder Chat verschicken.
- [ ] Testmail: Konto anlegen, Willkommenscode und Buchungsbestätigung müssen ankommen.

### Betrieb
- [ ] Datensicherung prüfen: täglich ein Dump nach `./backups`. Zusätzlich ein Ziel außerhalb des Servers festlegen und eine Wiederherstellung einmal ausprobieren.
- [ ] Alarm oder Überwachung auf `/api/health` einrichten.
- [ ] Firewall: nur 80, 443 und die Verwaltung (SSH) öffnen, Datenbank-Port nicht nach außen.
- [ ] Updates für Betriebssystem und Docker einplanen. Wer macht sie, wie oft?
- [ ] Erster Admin-Login mit dem Startpasswort, dann ein eigenes Passwort setzen und `ADMIN_PASSWORT` in der `.env` ändern.

### Beim Umzug (Stichtag)
- [ ] Lennard stellt die Domain bei Wix um: nur die A-Einträge und `www`, Mail-Einträge nicht anfassen.
- [ ] Danach `SITE_URL` und `NEXT_PUBLIC_BASE_URL` auf `https://reform-you.de` setzen, Stripe-Webhook mit der echten Adresse anlegen, auf Live-Schlüssel umstellen.
- [ ] `app.reform-you.de` (die Adresse, auf die die App im Store zeigt) auf den Rechenzentrums-Server umstellen. Die App braucht dafür kein Update.

## 2. Welche Angaben wir brauchen

### Vom Rechenzentrum
- [ ] Öffentliche IPv4-Adresse (und IPv6, falls vorhanden)
- [ ] Betriebssystem und Docker-Version
- [ ] Gibt es schon einen Reverse Proxy oder eine Firewall davor? Welche?
- [ ] Sind 80, 443 (TCP) und 443 (UDP) frei und von außen erreichbar?
- [ ] Zugang für die Einrichtung (SSH, VPN) und wer ihn nutzt
- [ ] Reverse-DNS (PTR) möglich? Nur nötig bei eigenem Mailserver
- [ ] Backup-Ziel außerhalb des Servers und Aufbewahrungsdauer
- [ ] Ansprechpartner und Erreichbarkeit bei Störungen
- [ ] Auftragsverarbeitungsvertrag (AVV) zwischen Reform You und dem Betreiber: liegt er vor? Die Datenschutzerklärung nennt Eygelshoven und die DELTATEC COMPUTER IT Lösungen GmbH.

### Für den E-Mail-Versand
- [ ] Welcher SMTP-Server: Google Workspace oder eigener Server?
- [ ] `SMTP_HOST` und `SMTP_PORT` (587 mit STARTTLS oder 465 mit SSL)
- [ ] `SMTP_SECURE` (false bei 587, true bei 465)
- [ ] `SMTP_USER` und `SMTP_PASS`. Das Passwort nur in die `.env`.
- [ ] Absender `SMTP_FROM` (Vorschlag: `Janina von Reform You <info@reform-you.de>`)
- [ ] `STUDIO_BENACHRICHTIGUNG_EMAIL`: Adresse, an die neue Buchungen gemeldet werden (Vorschlag: `info@reform-you.de`)

### Für die Website (Lennard und Janina)
- [ ] Stripe: Live-Schlüssel und Webhook-Signaturschlüssel, erst am Stichtag
- [ ] Neue Passwörter: `POSTGRES_PASSWORD`, `ADMIN_PASSWORT`, `CRON_SECRET`
- [ ] USt-IdNr. fürs Impressum: Janina hat keine, deshalb entfällt sie
