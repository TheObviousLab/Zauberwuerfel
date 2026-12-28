# Würfelhelden

[3D-Lernseite öffnen](https://theobviouslab.github.io/Zauberwuerfel/)

In acht Etappen lernen Kinder, einen 3×3-Zauberwürfel zu lösen. „Ziel“ zeigt das Ergebnis, „Zug zeigen“ führt die nächste Drehung vor. Im Übungsmodus helfen Wischgesten, Drehtasten und Tipps. Im freien Spiel kann man eigene Lösungen ausprobieren.

Die Seite läuft direkt im Browser. Der Lernfortschritt wird auf dem Gerät gespeichert. Die Vorlesefunktion nutzt die deutsche Sprachsynthese des Geräts.

## Entwicklung

Die statische Seite liegt im Stammverzeichnis. Zum lokalen Testen reicht ein einfacher Webserver, etwa `python3 -m http.server 8000`. Der Befehl `node test.js` prüft die acht Lernziele und die Drehungen.

Schriftart Nunito – siehe [OFL.txt](OFL.txt).
