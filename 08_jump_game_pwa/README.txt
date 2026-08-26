08_jump_game_pwa · Team-Workshop
================================

Techcamp Paraguay: Jump Game mit vier Gruppen, KI und Git.

VORBEREITUNG DURCH DEN KURSLEITER
--------------------------------
1. Das Repository ist bereits eingetragen:

     https://github.com/martinkree2016-ai/techcamp_paraguay.git

2. Falls das Spiel im Repository in einem anderen Unterordner liegt,
   auch gameFolder anpassen.

3. Alle Dateien committen und zu GitHub pushen.

ABLAUF FÜR DIE GRUPPEN
----------------------
1. In der PWA Gruppe 1, 2, 3 oder 4 auswählen.
2. Den git-clone-Befehl kopieren und im Terminal ausführen.
3. In das Spielverzeichnis wechseln.
4. Lokal starten: python3 -m http.server 8000
5. Im Browser http://localhost:8000 öffnen.
6. Nur die eigene Datei bearbeiten:

     Gruppe 1: teams/team1.js
     Gruppe 2: teams/team2.js
     Gruppe 3: teams/team3.js
     Gruppe 4: teams/team4.js

KI-SHAPE
--------
Die PWA erzeugt für jede Gruppe einen fertigen Prompt. Der KI-Code wird nur
zwischen KI-BEREICH START und KI-BEREICH ENDE in drawObstacle eingefügt.
Die Funktion darf ausschließlich mit Canvas 2D und ctx, x, y, w, h zeichnen.

ZUSATZAUFGABE
-------------
In derselben Team-Datei darf name geändert werden. Der sichtbare Text hinter
"Jump!" wird vom Spiel automatisch auf maximal 10 Zeichen begrenzt.

GIT-ABGABE
----------
Die PWA zeigt passend zur ausgewählten Gruppe alle Befehle einzeln mit
Kopieren-Button: status, add, commit, pull --rebase und push.

Da jede Gruppe ausschließlich ihre eigene Datei verändert, sollten beim
pull --rebase keine Inhaltskonflikte entstehen.

BEAMER
------
Nach der Meldung einer Gruppe führt der Kursleiter im Spielverzeichnis
git pull aus und lädt die Seite neu. Die Hindernisse erscheinen nacheinander.
