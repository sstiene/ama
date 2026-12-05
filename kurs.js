/* Kursangaben für den gemeinsamen Motor (kapitelNN/widgets.js): KI-Tutor, Lernsession, Feedback.
 * Das ist die einzige kursspezifische JavaScript-Datei – widgets.js ist in allen Vorlesungen identisch.
 * Geladen von index.html und kapitelNN/widgets.html (vor widgets.js). Nach Änderungen alle Kapitel neu rendern
 * (das Lernskript bettet die Datei ein).
 */
window.KURS = {
  id: 'ama',                              // = Repository-Name; Präfix für Lernsessions im Browser
  repo: 'https://github.com/sstiene/ama', // Feedback-Issues, Link zur Tutor-Anleitung
  url: 'https://sstiene.github.io/ama/',  // veröffentlichte Seite (auch für tools/downloads.py)
  titel: { de: "Autonome mobile Arbeitsmaschinen", en: "Autonomous Mobile Machines" },
  art: { de: "Vorlesung", en: "lecture" },              // Art der Veranstaltung …
  artGen: { de: "der Vorlesung", en: "the lecture" },   // … im Genitiv bzw. mit Artikel …
  artZu: { de: "zur Vorlesung", en: "about the lecture" }, // … und mit „zu“ (nur DE genutzt)
  niveau: { de: "Master-Niveau", en: "master level" },
  kontext: { de: "Master-Studiengang Informatik, Fahrzeugtechnik oder Mechatronik", en: "master programme in computer science, vehicle engineering or mechatronics" },
  beispiel: { de: "Gib mir ein Beispiel mit einem Feldroboter oder einer autonomen Landmaschine.", en: "Give me an example with a field robot or an autonomous agricultural machine." },
  thema: { de: "zur Pfadplanung", en: "on path planning" },          // Beispiel „Zeig mir die Folie …“
  themaWo: { de: "Wo wird die Lokalisierung erklärt?", en: "Where is localisation explained?" }
};
