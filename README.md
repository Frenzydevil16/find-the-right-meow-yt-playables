# Find the Right Meow – YouTube Playables Edition

Offizielle YouTube-Playables-kompatible Version von **Find the Right Meow** – mit vollständig unverändertem Gameplay, sämtlichen Minispielen (*Meow-Doku*, *Water Sort*, *Flappy Meow*, *Create Your Own Cat*, *My Cat*, *Cat Café*) und dedizierter YouTube-Playables-SDK-Integrationsschicht.

## YouTube Playables SDK Integration (`js/yt-playables.js`)
- Lädt `<script src="https://www.youtube.com/game_api/v1"></script>` als allererstes Skript im `<head>`.
- Sendet `ytgame.game.firstFrameReady()` beim Start und `ytgame.game.gameReady()` sobald das Spiel interaktiv ist.
- Synchronisiert Cloud-Spielstände sicher über `ytgame.game.loadData()` (zuerst abgewartet) und `ytgame.game.saveData(json)`.
- Sendet gültige Integer-Punktestände über `ytgame.engagement.sendScore({ value })`.
- Behandelt `ytgame.system.isAudioEnabled()`, `onAudioEnabledChange`, `onPause` und `onResume`.
- Keine externen Drittanbieter-CDN-Aufrufe (Google Fonts entfernt, lokaler abgerundeter Font-Fallback).
- Kompaktes Bundle (~1,56 MB, weit unter dem 30-MB-Limit).

## Testen mit der YouTube Playables Test Suite
1. Lade dieses Repository oder den Inhalt dieses Ordners als `.zip` (mit `index.html` direkt im Stammverzeichnis).
2. Öffne die offizielle **YouTube Playables Test Suite** und lade das Bundle bzw. die URL.
3. Prüfe `firstFrameReady`, `gameReady`, `onPause`/`onResume`, Audio-Mute und `sendScore`.
