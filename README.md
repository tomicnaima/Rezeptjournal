# Rezeptjournal

## Über das Projekt

Rezeptjournal ist eine Webseite, auf der man eigene Rezepte speichern und verwalten kann.

Man kann Rezepte hinzufügen und Informationen wie Zutaten, Kochzeit, Portionen und Zubereitungsschritte eintragen.

Das Projekt wird im Rahmen des Moduls 426 entwickelt.

## Funktionen

Folgende Funktionen sind für die erste Version geplant:

- Alle Rezepte anzeigen
- Neue Rezepte hinzufügen
- Rezeptnamen eingeben
- Bilder hinzufügen
- Kochzeit und Schwierigkeitsgrad angeben
- Portionen festlegen
- Eine Beschreibung schreiben
- Mehrere Zutaten mit Menge hinzufügen und zusammen mit dem Rezept speichern
- Zubereitungsschritte hinzufügen und in Reihenfolge speichern
- Rezepte einer Kategorie zuordnen
- Rezeptdetails ansehen

## Entwurfsmuster

Der Zutaten- und der Zubereitungs-Editor werden über Factories erstellt. Das `recipeRepository` kapselt das Speichern und Laden der Rezepte aus dem Browser-Speicher (Repository Pattern).

## Verwendete Technologien

- **HTML**: Aufbau der Webseite
- **CSS**: Design der Webseite
- **JavaScript**: Funktionen der Webseite
- **Git und GitHub**: Zusammenarbeit und Speicherung des Codes
- **Node.js und npm**: Projektumgebung

## Projektstruktur

```text
Rezeptjournal/
│
├── assets/
├── css/
├── js/
├── index.html
└── README.md
```

## Voraussetzungen überprüfen

Bevor man mit dem Projekt arbeitet, sollte man überprüfen, ob die benötigten Programme installiert sind.

**Git überprüfen:**

```bash
git --version
```

**Node.js überprüfen:**

```bash
node -v
```

**npm überprüfen:**

```bash
npm -v
```

## Projekt starten

Abhängigkeiten installieren:

```bash
npm install
```

Projekt starten:

```bash
npm run dev
```

Danach die angezeigte Adresse im Browser öffnen.

## Branch-Namen

Wir verwenden englische Branch-Namen. Die Bezeichnung zeigt, woran gearbeitet wird.

| Bezeichnung | Bedeutung | Beispiel |
|---|---|---|
| `feature/` | Neue Funktion | `feature/recipe-form` |
| `fix/` | Fehler beheben | `fix/image-upload` |
| `chore/` | Allgemeine Aufgaben | `chore/project-setup` |
| `docs/` | Dokumentation | `docs/readme-update` |
| `style/` | Design ändern | `style/header-design` |

**Regeln:**
- Alles kleinschreiben.
- Wörter mit Bindestrichen trennen.
- Englische Bezeichnungen verwenden.

## Wichtige Git-Befehle

Neuen Branch erstellen:

```bash
git checkout -b feature/branch-name
```

Änderungen vorbereiten:

```bash
git add .
```

Änderungen speichern:

```bash
git commit -m "Describe your changes"
```

Branch hochladen:

```bash
git push -u origin feature/branch-name
```

## Zusammenarbeit

- Jedes Teammitglied arbeitet auf einem eigenen Branch.
- Änderungen werden regelmässig gespeichert und hochgeladen.
- Fertige Änderungen werden mit einem Pull Request in `main` übernommen.
- Änderungen werden vor dem Zusammenführen überprüft.

## Team

- Teodora
- Margarita
- Naima
- Kaylee
