# Würfelhelden

[3D-Lernseite öffnen](https://theobviouslab.github.io/Zauberwuerfel/)

In acht Etappen lernen Kinder, einen 3×3-Zauberwürfel zu lösen. „Ziel“ zeigt das Ergebnis, „Zug zeigen“ führt die nächste Drehung vor. Im Übungsmodus helfen Wischgesten, Drehtasten und Tipps. Im freien Spiel kann man eigene Lösungen ausprobieren.

Die Seite läuft direkt im Browser. Der Lernfortschritt wird auf dem Gerät gespeichert. Die Vorlesefunktion nutzt die deutsche Sprachsynthese des Geräts.

## [Bildanleitung](https://theobviouslab.github.io/Zauberwuerfel/#bilder)

Öffne in einer Stufe „Bildanleitung“, um alle Züge nebeneinander zu sehen. Jedes Bild zeigt die Stellung vor dem Zug. Tippe auf einen Zug für den Vergleich davor und danach. Bei einem blauen Rahmen schaust du von hinten auf Blau, Gelb bleibt oben. Bei 2× drehst du zweimal in Pfeilrichtung.

[Alexanders-Bildanleitung.pdf](https://theobviouslab.github.io/Zauberwuerfel/Alexanders-Bildanleitung.pdf) enthält eine Übersicht der zwölf Grundzüge und zehn Beispiele zu den acht Stufen. Die Beispiele für die weißen Ecken und die mittlere Ebene gibt es in zwei Varianten. Jedes Beispiel lässt sich auch einzeln als A4-Blatt herunterladen. Für andere Startstellungen hilft „Mein Würfel“ mit einer eigenen Zugfolge und einem eigenen PDF. Dieses PDF wird lokal erzeugt. Speichere es vor dem Neuladen der Seite.

## [Mein Würfel](https://theobviouslab.github.io/Zauberwuerfel/#kamera)

1. Eine Kamera starten, ein Video öffnen oder die Farben von Hand eintragen. Das Bild sollte gut beleuchtet sein. Finger weg von den Feldern. Einfarbige Seiten mit „Bild übernehmen“ bestätigen.
2. Grün nach vorne und Gelb nach oben halten. Den ganzen Würfel nach links drehen, bis alle vier Seiten erfasst sind. Anschließend die gelbe Seite mit Blau am oberen Rand und die weiße Seite mit Grün am oberen Rand zeigen. Die Reihen dabei nicht verdrehen.
3. Das Raster auf die Felder ziehen und bei Bedarf anpassen. Eine ruhige Aufnahme wird im laufenden Video automatisch ausgewählt. Die Stelle im Video lässt sich auch von Hand wählen. Pro Seite die Farben prüfen und bestätigen. Wird Rot und Orange vertauscht, kann man die Zuordnung auf der rechten Seite wechseln.
4. „Lösung finden“ prüft den Würfel auf mögliche Anordnung der Steine. Bei eindeutig verdrehten Bildern wird eine Korrektur angeboten. Jeden Zug zeigen lassen, am echten Würfel nachmachen und vergleichen. Ein Schritt ist eine Vierteldrehung.

Für 3×3-Würfel mit den gegenüberliegenden Farben Gelb und Weiß, Grün und Blau sowie Rot und Orange. Direktes Licht, Spiegelungen, Schatten, schräge Aufnahmen und ähnliche Farben können die Erkennung stören. Die Seite verfolgt keine Drehungen während des Lösens. Bei einer Abweichung kann man zurückgehen oder den aktuellen Würfel neu zeigen.

Die Kamera wird erst nach Auswahl gestartet. Kamera und Video werden lokal ohne Ton ausgewertet. Es werden keine Aufnahmen hochgeladen oder dauerhaft gespeichert. Die Lösung wird auf dem Gerät in einem Web Worker ermittelt. Bei einem Neuladen gehen die erfassten Seiten und die aktuelle Zugfolge verloren.

## Entwicklung

Die statische Seite liegt im Stammverzeichnis. Zum lokalen Testen reicht ein einfacher Webserver, etwa `python3 -m http.server 8000`. Für die Kamera im Browser HTTPS oder localhost verwenden. Die Tests brauchen nur Node.js.

- `node test.js` prüft die acht Lernziele und die Drehungen.
- `node colors-test.js` prüft synthetische Bildausschnitte bei verschiedenen Lichtbedingungen.
- `node face-map-test.js` prüft Seitenorientierung und Farbfehler.
- `node solver-test.js` prüft die Lösungszüge und mechanisch unmögliche Würfel.
- `node bilder-test.js` prüft die Zwischenstände, alle Pfeilrichtungen und die Druckvorlagen. Mit `node bilder-test.js --pdf` wird anschließend die A4-Anleitung neu erzeugt.

Schriftart Nunito – siehe [OFL.txt](OFL.txt).
