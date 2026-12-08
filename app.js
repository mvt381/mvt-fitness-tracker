(() => {
  'use strict';

  const STORAGE_KEY = 'tfp_app_state_v1';

  const WEEKDAYS = [
    { id: 'mon', label: 'Montag', shortLabel: 'Mo' },
    { id: 'tue', label: 'Dienstag', shortLabel: 'Di' },
    { id: 'wed', label: 'Mittwoch', shortLabel: 'Mi' },
    { id: 'thu', label: 'Donnerstag', shortLabel: 'Do' },
    { id: 'fri', label: 'Freitag', shortLabel: 'Fr' },
    { id: 'sat', label: 'Samstag', shortLabel: 'Sa' },
    { id: 'sun', label: 'Sonntag', shortLabel: 'So' }
  ];

  const MEAL_SLOTS = ['Frühstück', 'Hauptmahlzeit', 'Snack'];
  const INGREDIENT_CATEGORIES = [
    'Milchprodukte & Eier',
    'Fleisch & Fisch',
    'Obst & Gemüse',
    'Vorrat & Trockenwaren',
    'Sonstiges'
  ];

  /**
   * Eingebetteter Fallback-Datensatz (identisch zu data.json),
   * damit die App auch direkt via file:// ohne lokalen Server sofort lädt.
   */
  const DEFAULT_DATA = {
    "version": 3,
    "meta": {
      "name": "ATÓRA 10-Wochen Trainings- & Essensplaner",
      "createdAt": "2026-12-03"
    },
    "nutritionGoals": {
      "calories": 2800,
      "protein": 180,
      "carbs": 340,
      "fat": 80
    },
    "trainingWeeks": [
      {
        "weekNumber": 1,
        "wave": "A",
        "waveName": "STRENGTH",
        "subtitle": "Spitzenkraft & saubere Bewegungseffizienz",
        "progressionHint": "Basiswerte für Welle A etablieren (Woche 4 & 7 vergleichen).",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper & Rumpf",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w1-mon-phase-1-1",
                    "baseKey": "waveA-mon-p1-1",
                    "name": "1A. Back Squats (Langhantel-Kniebeuge)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-mon-phase-1-2",
                    "baseKey": "waveA-mon-p1-2",
                    "name": "1B. Hanging Leg Raises (Beinheben hängend)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-mon-phase-1-3",
                    "baseKey": "waveA-mon-p1-3",
                    "name": "1C. Cossack Squats",
                    "prescription": "6 Wdh. pro Seite (aktive Hüft-Mobilität)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w1-mon-phase-2-1",
                    "baseKey": "waveA-mon-p2-1",
                    "name": "2A. Barbell Romanian Deadlifts (RDL)",
                    "prescription": "8 Wdh. (3 Sek. abwärts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-mon-phase-2-2",
                    "baseKey": "waveA-mon-p2-2",
                    "name": "2B. Barbell Walking Lunges",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-mon-phase-2-3",
                    "baseKey": "waveA-mon-p2-3",
                    "name": "2C. Leg Curl (Beinbeuger-Maschine)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w1-mon-phase-3-1",
                    "baseKey": "waveA-mon-p3-1",
                    "name": "3A. Sled Push (sehr schwer)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-mon-phase-3-2",
                    "baseKey": "waveA-mon-p3-2",
                    "name": "3B. Goblet Squats",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Engine & Kraftausdauer",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w1-tue-phase-1-1",
                    "baseKey": "waveA-tue-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-tue-phase-1-2",
                    "baseKey": "waveA-tue-p1-2",
                    "name": "1B. Heavy Kettlebell Swings",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-tue-phase-1-3",
                    "baseKey": "waveA-tue-p1-3",
                    "name": "1C. Front Plank",
                    "prescription": "35 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w1-tue-phase-2-1",
                    "baseKey": "waveA-tue-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "500 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-tue-phase-2-2",
                    "baseKey": "waveA-tue-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-tue-phase-2-3",
                    "baseKey": "waveA-tue-p2-3",
                    "name": "2C. Dumbbell Hang Clean & Jerk",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (15 – 12 – 9)",
                "exercises": [
                  {
                    "id": "w1-tue-phase-3-1",
                    "baseKey": "waveA-tue-p3-1",
                    "name": "3A. Burpees over Bar/Dumbbell",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-tue-phase-3-2",
                    "baseKey": "waveA-tue-p3-2",
                    "name": "3B. Box Step-Overs (mit Kurzhanteln)",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper (+ Abends 5 km Zone 2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w1-wed-phase-1-1",
                    "baseKey": "waveA-wed-p1-1",
                    "name": "1A. Barbell Bench Press (Flachbankdrücken)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-wed-phase-1-2",
                    "baseKey": "waveA-wed-p1-2",
                    "name": "1B. Weighted Pull-Ups (Klimmzüge mit Zusatzgewicht)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-wed-phase-1-3",
                    "baseKey": "waveA-wed-p1-3",
                    "name": "1C. Face Pulls am Kabelzug",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w1-wed-phase-2-1",
                    "baseKey": "waveA-wed-p2-1",
                    "name": "2A. Standing Barbell Overhead Press (Military Press)",
                    "prescription": "6–8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-wed-phase-2-2",
                    "baseKey": "waveA-wed-p2-2",
                    "name": "2B. Chest-Supported Dumbbell Row (Brustgestütztes Rudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-wed-phase-2-3",
                    "baseKey": "waveA-wed-p2-3",
                    "name": "2C. EZ-Bar Curls (SZ-Bizepscurls)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w1-wed-phase-3-1",
                    "baseKey": "waveA-wed-p3-1",
                    "name": "3A. Barren-Dips",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-wed-phase-3-2",
                    "baseKey": "waveA-wed-p3-2",
                    "name": "3B. Renegade Rows",
                    "prescription": "10 Wdh. (5 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Anaerobic & Sprints",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w1-thu-phase-1-1",
                    "baseKey": "waveA-thu-p1-1",
                    "name": "1A. Assault Bike Sprint",
                    "prescription": "25 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-thu-phase-1-2",
                    "baseKey": "waveA-thu-p1-2",
                    "name": "1B. Dumbbell Thrusters",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-thu-phase-1-3",
                    "baseKey": "waveA-thu-p1-3",
                    "name": "1C. Burpees",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w1-thu-phase-2-1",
                    "baseKey": "waveA-thu-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-thu-phase-2-2",
                    "baseKey": "waveA-thu-p2-2",
                    "name": "2B. Alternating Dumbbell Snatches",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-thu-phase-2-3",
                    "baseKey": "waveA-thu-p2-3",
                    "name": "2C. Toes-to-Bar (oder Hanging Knee Raises)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w1-thu-phase-3-1",
                    "baseKey": "waveA-thu-p3-1",
                    "name": "3A. Farmer’s Carry (schwer) · Min. 1, 3, 5",
                    "prescription": "40 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-thu-phase-3-2",
                    "baseKey": "waveA-thu-p3-2",
                    "name": "3B. Russian Twists (mit Gewicht) · Min. 2, 4, 6",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper & Hintere Kette",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w1-fri-phase-1-1",
                    "baseKey": "waveA-fri-p1-1",
                    "name": "1A. Conventional oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-fri-phase-1-2",
                    "baseKey": "waveA-fri-p1-2",
                    "name": "1B. Ab-Wheel Rollouts",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-fri-phase-1-3",
                    "baseKey": "waveA-fri-p1-3",
                    "name": "1C. Box Jumps (sauber & kontrolliert)",
                    "prescription": "4 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w1-fri-phase-2-1",
                    "baseKey": "waveA-fri-p2-1",
                    "name": "2A. Incline Dumbbell Bench Press (Schrägbank)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-fri-phase-2-2",
                    "baseKey": "waveA-fri-p2-2",
                    "name": "2B. Single-Arm Dumbbell Row",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-fri-phase-2-3",
                    "baseKey": "waveA-fri-p2-3",
                    "name": "2C. Bulgarian Split Squats",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w1-fri-phase-3-1",
                    "baseKey": "waveA-fri-p3-1",
                    "name": "3A. Sled Pull (rückwärts ziehen)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w1-fri-phase-3-2",
                    "baseKey": "waveA-fri-p3-2",
                    "name": "3B. Kettlebell Cleans",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w1-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w1-run-saturday",
            "title": "Zone 2 Long Run (8 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 8,
            "distanceKm": 8,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "8 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 2,
        "wave": "B",
        "waveName": "METCON",
        "subtitle": "Arbeitskapazität, Dichte & gemischte Modalitäten",
        "progressionHint": "Basis-Tempo & Rundenzeiten für Welle B setzen.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Volumen & Spannung",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w2-mon-phase-1-1",
                    "baseKey": "waveB-mon-p1-1",
                    "name": "1A. Front Squats (Langhantel-Frontkniebeuge)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-mon-phase-1-2",
                    "baseKey": "waveB-mon-p1-2",
                    "name": "1B. V-Ups (Klappmesser)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-mon-phase-1-3",
                    "baseKey": "waveB-mon-p1-3",
                    "name": "1C. Glute Bridges mit Kurz-/Langhantel",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w2-mon-phase-2-1",
                    "baseKey": "waveB-mon-p2-1",
                    "name": "2A. Barbell Hip Thrusts",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-mon-phase-2-2",
                    "baseKey": "waveB-mon-p2-2",
                    "name": "2B. Reverse Lunges (Ausfallschritte rückwärts mit Kurzhanteln)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-mon-phase-2-3",
                    "baseKey": "waveB-mon-p2-3",
                    "name": "2C. Seated Calf Raises (Wadenheben sitzend)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w2-mon-phase-3-1",
                    "baseKey": "waveB-mon-p3-1",
                    "name": "3A. Assault Bike",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-mon-phase-3-2",
                    "baseKey": "waveB-mon-p3-2",
                    "name": "3B. Dumbbell Front Squats",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "High-Intensity Metcon",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w2-tue-phase-1-1",
                    "baseKey": "waveB-tue-p1-1",
                    "name": "1A. Rudern (Sprint-Pace)",
                    "prescription": "200 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-tue-phase-1-2",
                    "baseKey": "waveB-tue-p1-2",
                    "name": "1B. Dumbbell Devil’s Press (oder 10 mit 2 Hanteln)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-tue-phase-1-3",
                    "baseKey": "waveB-tue-p1-3",
                    "name": "1C. Hollow Body Hold",
                    "prescription": "30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w2-tue-phase-2-1",
                    "baseKey": "waveB-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-tue-phase-2-2",
                    "baseKey": "waveB-tue-p2-2",
                    "name": "2B. Kettlebell Goblet Squats",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-tue-phase-2-3",
                    "baseKey": "waveB-tue-p2-3",
                    "name": "2C. Push-Ups (Hand-Release)",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (21 – 15 – 9)",
                "exercises": [
                  {
                    "id": "w2-tue-phase-3-1",
                    "baseKey": "waveB-tue-p3-1",
                    "name": "3A. SkiErg",
                    "prescription": "21 – 15 – 9 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-tue-phase-3-2",
                    "baseKey": "waveB-tue-p3-2",
                    "name": "3B. Kettlebell Swings (schwer)",
                    "prescription": "21 – 15 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Winkelwechsel (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w2-wed-phase-1-1",
                    "baseKey": "waveB-wed-p1-1",
                    "name": "1A. Incline Barbell Bench Press (Schrägbankdrücken Langhantel)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-wed-phase-1-2",
                    "baseKey": "waveB-wed-p1-2",
                    "name": "1B. Neutral-Grip Pull-Ups (Parallelgriff) oder Latzug eng",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-wed-phase-1-3",
                    "baseKey": "waveB-wed-p1-3",
                    "name": "1C. Rear Delt Flys (vorgebeugtes Seitheben)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w2-wed-phase-2-1",
                    "baseKey": "waveB-wed-p2-1",
                    "name": "2A. Seated Dumbbell Shoulder Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-wed-phase-2-2",
                    "baseKey": "waveB-wed-p2-2",
                    "name": "2B. Bent-Over Barbell Row (Vorgebeugtes Langhantelrudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-wed-phase-2-3",
                    "baseKey": "waveB-wed-p2-3",
                    "name": "2C. Cable Triceps Pushdowns (Trizepsdrücken Kabel)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w2-wed-phase-3-1",
                    "baseKey": "waveB-wed-p3-1",
                    "name": "3A. Close-Grip Push-Ups",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-wed-phase-3-2",
                    "baseKey": "waveB-wed-p3-2",
                    "name": "3B. Hammer Curls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Mixed Modalities & Laktat",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w2-thu-phase-1-1",
                    "baseKey": "waveB-thu-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-thu-phase-1-2",
                    "baseKey": "waveB-thu-p1-2",
                    "name": "1B. Burpee Box Jumps",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-thu-phase-1-3",
                    "baseKey": "waveB-thu-p1-3",
                    "name": "1C. Russian Twists",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w2-thu-phase-2-1",
                    "baseKey": "waveB-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-thu-phase-2-2",
                    "baseKey": "waveB-thu-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-thu-phase-2-3",
                    "baseKey": "waveB-thu-p2-3",
                    "name": "2C. Ring Rows oder Pull-Ups",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w2-thu-phase-3-1",
                    "baseKey": "waveB-thu-p3-1",
                    "name": "3A. Overhead Carry (Kurzhanteln/Kettlebells über Kopf) · Min. 1, 3, 5",
                    "prescription": "30 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-thu-phase-3-2",
                    "baseKey": "waveB-thu-p3-2",
                    "name": "3B. Mountain Climbers · Min. 2, 4, 6",
                    "prescription": "40 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Einseitig & Stabilität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w2-fri-phase-1-1",
                    "baseKey": "waveB-fri-p1-1",
                    "name": "1A. Sumo Deadlift (Sumo-Kreuzheben)",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-fri-phase-1-2",
                    "baseKey": "waveB-fri-p1-2",
                    "name": "1B. Hanging Knee Raises mit Twist",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-fri-phase-1-3",
                    "baseKey": "waveB-fri-p1-3",
                    "name": "1C. Medicine Ball Slams",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w2-fri-phase-2-1",
                    "baseKey": "waveB-fri-p2-1",
                    "name": "2A. Flat Dumbbell Bench Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-fri-phase-2-2",
                    "baseKey": "waveB-fri-p2-2",
                    "name": "2B. Seated Cable Row (Kabelrudern sitzend)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-fri-phase-2-3",
                    "baseKey": "waveB-fri-p2-3",
                    "name": "2C. Weighted Step-Ups (auf eine Box)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w2-fri-phase-3-1",
                    "baseKey": "waveB-fri-p3-1",
                    "name": "3A. Sled Push",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w2-fri-phase-3-2",
                    "baseKey": "waveB-fri-p3-2",
                    "name": "3B. Alternating Dumbbell Snatches",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w2-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w2-run-saturday",
            "title": "Zone 2 Long Run (9 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 9,
            "distanceKm": 9,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "9 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 3,
        "wave": "C",
        "waveName": "HYBRID",
        "subtitle": "Explosivität (Power), Athletik & komplexe Kombis",
        "progressionHint": "Explosive Qualität & Basis-Sprunghöhen/Lasten dokumentieren.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Power & Explosivität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w3-mon-phase-1-1",
                    "baseKey": "waveC-mon-p1-1",
                    "name": "1A. Pause Back Squats (2 Sek. Pause unten) oder Safety Bar Squat",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-mon-phase-1-2",
                    "baseKey": "waveC-mon-p1-2",
                    "name": "1B. Broad Jumps (Standweitsprünge)",
                    "prescription": "3 maximale Sprünge",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-mon-phase-1-3",
                    "baseKey": "waveC-mon-p1-3",
                    "name": "1C. Cable Woodchoppers (Rumpf-Rotation)",
                    "prescription": "8 Wdh. pro Seite",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w3-mon-phase-2-1",
                    "baseKey": "waveC-mon-p2-1",
                    "name": "2A. Single-Leg Dumbbell RDL (Einbeiniges RDL)",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-mon-phase-2-2",
                    "baseKey": "waveC-mon-p2-2",
                    "name": "2B. Leg Press (Beinpresse – explosiv hoch, langsam runter)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-mon-phase-2-3",
                    "baseKey": "waveC-mon-p2-3",
                    "name": "2C. Standing Single-Leg Calf Raises",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w3-mon-phase-3-1",
                    "baseKey": "waveC-mon-p3-1",
                    "name": "3A. Kettlebell Swings (sehr schwer)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-mon-phase-3-2",
                    "baseKey": "waveC-mon-p3-2",
                    "name": "3B. Box Jump-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Hybrid Engine & Complex",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w3-tue-phase-1-1",
                    "baseKey": "waveC-tue-p1-1",
                    "name": "1A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-tue-phase-1-2",
                    "baseKey": "waveC-tue-p1-2",
                    "name": "1B. Dumbbell Clean & Press",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-tue-phase-1-3",
                    "baseKey": "waveC-tue-p1-3",
                    "name": "1C. Side Plank",
                    "prescription": "30 Sek. (15s links / 15s rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w3-tue-phase-2-1",
                    "baseKey": "waveC-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-tue-phase-2-2",
                    "baseKey": "waveC-tue-p2-2",
                    "name": "2B. Dumbbell Thrusters",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-tue-phase-2-3",
                    "baseKey": "waveC-tue-p2-3",
                    "name": "2C. Burpees over Dumbbell",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (3 Runden)",
                "exercises": [
                  {
                    "id": "w3-tue-phase-3-1",
                    "baseKey": "waveC-tue-p3-1",
                    "name": "3A. Wall Balls",
                    "prescription": "15 Wdh. × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-tue-phase-3-2",
                    "baseKey": "waveC-tue-p3-2",
                    "name": "3B. SkiErg",
                    "prescription": "12 Kalorien × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Athletik & Druck/Zug (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w3-wed-phase-1-1",
                    "baseKey": "waveC-wed-p1-1",
                    "name": "1A. Close-Grip Bench Press (Enges Bankdrücken) oder Weighted Dips",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-wed-phase-1-2",
                    "baseKey": "waveC-wed-p1-2",
                    "name": "1B. Pendlay Rows (explosives Langhantelrudern vom Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-wed-phase-1-3",
                    "baseKey": "waveC-wed-p1-3",
                    "name": "1C. Medicine Ball Chest Pass (explosiv gegen Wand/Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w3-wed-phase-2-1",
                    "baseKey": "waveC-wed-p2-1",
                    "name": "2A. Single-Arm Landmine Press (oder einarmiges Schulterdrücken)",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-wed-phase-2-2",
                    "baseKey": "waveC-wed-p2-2",
                    "name": "2B. Lat Pulldown (weiter Griff)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-wed-phase-2-3",
                    "baseKey": "waveC-wed-p2-3",
                    "name": "2C. Incline Dumbbell Curls",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w3-wed-phase-3-1",
                    "baseKey": "waveC-wed-p3-1",
                    "name": "3A. Push-Ups auf Kurzhanteln + Renegade Row",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-wed-phase-3-2",
                    "baseKey": "waveC-wed-p3-2",
                    "name": "3B. Face Pulls",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Athletic Power & Conditioning",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w3-thu-phase-1-1",
                    "baseKey": "waveC-thu-p1-1",
                    "name": "1A. SkiErg All-Out Sprint",
                    "prescription": "20 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-thu-phase-1-2",
                    "baseKey": "waveC-thu-p1-2",
                    "name": "1B. Devil’s Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-thu-phase-1-3",
                    "baseKey": "waveC-thu-p1-3",
                    "name": "1C. Goblet Squats",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w3-thu-phase-2-1",
                    "baseKey": "waveC-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-thu-phase-2-2",
                    "baseKey": "waveC-thu-p2-2",
                    "name": "2B. Kettlebell Snatches",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-thu-phase-2-3",
                    "baseKey": "waveC-thu-p2-3",
                    "name": "2C. Toes-to-Bar / Hanging Leg Raises",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w3-thu-phase-3-1",
                    "baseKey": "waveC-thu-p3-1",
                    "name": "3A. Suitcase Carry (nur einseitig tragen) · Min. 1, 3, 5",
                    "prescription": "30 m (15 m links / 15 m rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-thu-phase-3-2",
                    "baseKey": "waveC-thu-p3-2",
                    "name": "3B. Burpees · Min. 2, 4, 6",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Hybrid-Kraft",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w3-fri-phase-1-1",
                    "baseKey": "waveC-fri-p1-1",
                    "name": "1A. Rack Pulls (Kreuzheben knapp unter dem Knie) oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-fri-phase-1-2",
                    "baseKey": "waveC-fri-p1-2",
                    "name": "1B. Weighted Plank",
                    "prescription": "40 Sek. halten",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-fri-phase-1-3",
                    "baseKey": "waveC-fri-p1-3",
                    "name": "1C. Kettlebell High Pulls (explosiv)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w3-fri-phase-2-1",
                    "baseKey": "waveC-fri-p2-1",
                    "name": "2A. Incline Dumbbell Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-fri-phase-2-2",
                    "baseKey": "waveC-fri-p2-2",
                    "name": "2B. Meadows Row oder Einarmiges Kabelrudern",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-fri-phase-2-3",
                    "baseKey": "waveC-fri-p2-3",
                    "name": "2C. Goblet Walking Lunges",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w3-fri-phase-3-1",
                    "baseKey": "waveC-fri-p3-1",
                    "name": "3A. Sled Push (Sprint-Tempo)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w3-fri-phase-3-2",
                    "baseKey": "waveC-fri-p3-2",
                    "name": "3B. Burpee Box Step-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w3-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w3-run-saturday",
            "title": "Zone 2 Long Run (10 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 10,
            "distanceKm": 10,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "10 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 4,
        "wave": "A",
        "waveName": "STRENGTH",
        "subtitle": "Spitzenkraft & saubere Bewegungseffizienz",
        "progressionHint": "Selbe Übungen wie Woche 1 – Gewicht kontrolliert steigern.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper & Rumpf",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w4-mon-phase-1-1",
                    "baseKey": "waveA-mon-p1-1",
                    "name": "1A. Back Squats (Langhantel-Kniebeuge)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-mon-phase-1-2",
                    "baseKey": "waveA-mon-p1-2",
                    "name": "1B. Hanging Leg Raises (Beinheben hängend)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-mon-phase-1-3",
                    "baseKey": "waveA-mon-p1-3",
                    "name": "1C. Cossack Squats",
                    "prescription": "6 Wdh. pro Seite (aktive Hüft-Mobilität)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w4-mon-phase-2-1",
                    "baseKey": "waveA-mon-p2-1",
                    "name": "2A. Barbell Romanian Deadlifts (RDL)",
                    "prescription": "8 Wdh. (3 Sek. abwärts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-mon-phase-2-2",
                    "baseKey": "waveA-mon-p2-2",
                    "name": "2B. Barbell Walking Lunges",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-mon-phase-2-3",
                    "baseKey": "waveA-mon-p2-3",
                    "name": "2C. Leg Curl (Beinbeuger-Maschine)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w4-mon-phase-3-1",
                    "baseKey": "waveA-mon-p3-1",
                    "name": "3A. Sled Push (sehr schwer)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-mon-phase-3-2",
                    "baseKey": "waveA-mon-p3-2",
                    "name": "3B. Goblet Squats",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Engine & Kraftausdauer",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w4-tue-phase-1-1",
                    "baseKey": "waveA-tue-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-tue-phase-1-2",
                    "baseKey": "waveA-tue-p1-2",
                    "name": "1B. Heavy Kettlebell Swings",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-tue-phase-1-3",
                    "baseKey": "waveA-tue-p1-3",
                    "name": "1C. Front Plank",
                    "prescription": "35 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w4-tue-phase-2-1",
                    "baseKey": "waveA-tue-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "500 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-tue-phase-2-2",
                    "baseKey": "waveA-tue-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-tue-phase-2-3",
                    "baseKey": "waveA-tue-p2-3",
                    "name": "2C. Dumbbell Hang Clean & Jerk",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (15 – 12 – 9)",
                "exercises": [
                  {
                    "id": "w4-tue-phase-3-1",
                    "baseKey": "waveA-tue-p3-1",
                    "name": "3A. Burpees over Bar/Dumbbell",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-tue-phase-3-2",
                    "baseKey": "waveA-tue-p3-2",
                    "name": "3B. Box Step-Overs (mit Kurzhanteln)",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper (+ Abends 5 km Zone 2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w4-wed-phase-1-1",
                    "baseKey": "waveA-wed-p1-1",
                    "name": "1A. Barbell Bench Press (Flachbankdrücken)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-wed-phase-1-2",
                    "baseKey": "waveA-wed-p1-2",
                    "name": "1B. Weighted Pull-Ups (Klimmzüge mit Zusatzgewicht)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-wed-phase-1-3",
                    "baseKey": "waveA-wed-p1-3",
                    "name": "1C. Face Pulls am Kabelzug",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w4-wed-phase-2-1",
                    "baseKey": "waveA-wed-p2-1",
                    "name": "2A. Standing Barbell Overhead Press (Military Press)",
                    "prescription": "6–8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-wed-phase-2-2",
                    "baseKey": "waveA-wed-p2-2",
                    "name": "2B. Chest-Supported Dumbbell Row (Brustgestütztes Rudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-wed-phase-2-3",
                    "baseKey": "waveA-wed-p2-3",
                    "name": "2C. EZ-Bar Curls (SZ-Bizepscurls)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w4-wed-phase-3-1",
                    "baseKey": "waveA-wed-p3-1",
                    "name": "3A. Barren-Dips",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-wed-phase-3-2",
                    "baseKey": "waveA-wed-p3-2",
                    "name": "3B. Renegade Rows",
                    "prescription": "10 Wdh. (5 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Anaerobic & Sprints",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w4-thu-phase-1-1",
                    "baseKey": "waveA-thu-p1-1",
                    "name": "1A. Assault Bike Sprint",
                    "prescription": "25 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-thu-phase-1-2",
                    "baseKey": "waveA-thu-p1-2",
                    "name": "1B. Dumbbell Thrusters",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-thu-phase-1-3",
                    "baseKey": "waveA-thu-p1-3",
                    "name": "1C. Burpees",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w4-thu-phase-2-1",
                    "baseKey": "waveA-thu-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-thu-phase-2-2",
                    "baseKey": "waveA-thu-p2-2",
                    "name": "2B. Alternating Dumbbell Snatches",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-thu-phase-2-3",
                    "baseKey": "waveA-thu-p2-3",
                    "name": "2C. Toes-to-Bar (oder Hanging Knee Raises)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w4-thu-phase-3-1",
                    "baseKey": "waveA-thu-p3-1",
                    "name": "3A. Farmer’s Carry (schwer) · Min. 1, 3, 5",
                    "prescription": "40 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-thu-phase-3-2",
                    "baseKey": "waveA-thu-p3-2",
                    "name": "3B. Russian Twists (mit Gewicht) · Min. 2, 4, 6",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper & Hintere Kette",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w4-fri-phase-1-1",
                    "baseKey": "waveA-fri-p1-1",
                    "name": "1A. Conventional oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-fri-phase-1-2",
                    "baseKey": "waveA-fri-p1-2",
                    "name": "1B. Ab-Wheel Rollouts",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-fri-phase-1-3",
                    "baseKey": "waveA-fri-p1-3",
                    "name": "1C. Box Jumps (sauber & kontrolliert)",
                    "prescription": "4 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w4-fri-phase-2-1",
                    "baseKey": "waveA-fri-p2-1",
                    "name": "2A. Incline Dumbbell Bench Press (Schrägbank)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-fri-phase-2-2",
                    "baseKey": "waveA-fri-p2-2",
                    "name": "2B. Single-Arm Dumbbell Row",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-fri-phase-2-3",
                    "baseKey": "waveA-fri-p2-3",
                    "name": "2C. Bulgarian Split Squats",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w4-fri-phase-3-1",
                    "baseKey": "waveA-fri-p3-1",
                    "name": "3A. Sled Pull (rückwärts ziehen)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w4-fri-phase-3-2",
                    "baseKey": "waveA-fri-p3-2",
                    "name": "3B. Kettlebell Cleans",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w4-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w4-run-saturday",
            "title": "Zone 2 Long Run (10 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 10,
            "distanceKm": 10,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "10 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 5,
        "wave": "B",
        "waveName": "METCON",
        "subtitle": "Arbeitskapazität, Dichte & gemischte Modalitäten",
        "progressionHint": "Mehr Wdh./Runden oder höheres Tempo als in Woche 2 halten.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Volumen & Spannung",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w5-mon-phase-1-1",
                    "baseKey": "waveB-mon-p1-1",
                    "name": "1A. Front Squats (Langhantel-Frontkniebeuge)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-mon-phase-1-2",
                    "baseKey": "waveB-mon-p1-2",
                    "name": "1B. V-Ups (Klappmesser)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-mon-phase-1-3",
                    "baseKey": "waveB-mon-p1-3",
                    "name": "1C. Glute Bridges mit Kurz-/Langhantel",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w5-mon-phase-2-1",
                    "baseKey": "waveB-mon-p2-1",
                    "name": "2A. Barbell Hip Thrusts",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-mon-phase-2-2",
                    "baseKey": "waveB-mon-p2-2",
                    "name": "2B. Reverse Lunges (Ausfallschritte rückwärts mit Kurzhanteln)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-mon-phase-2-3",
                    "baseKey": "waveB-mon-p2-3",
                    "name": "2C. Seated Calf Raises (Wadenheben sitzend)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w5-mon-phase-3-1",
                    "baseKey": "waveB-mon-p3-1",
                    "name": "3A. Assault Bike",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-mon-phase-3-2",
                    "baseKey": "waveB-mon-p3-2",
                    "name": "3B. Dumbbell Front Squats",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "High-Intensity Metcon",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w5-tue-phase-1-1",
                    "baseKey": "waveB-tue-p1-1",
                    "name": "1A. Rudern (Sprint-Pace)",
                    "prescription": "200 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-tue-phase-1-2",
                    "baseKey": "waveB-tue-p1-2",
                    "name": "1B. Dumbbell Devil’s Press (oder 10 mit 2 Hanteln)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-tue-phase-1-3",
                    "baseKey": "waveB-tue-p1-3",
                    "name": "1C. Hollow Body Hold",
                    "prescription": "30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w5-tue-phase-2-1",
                    "baseKey": "waveB-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-tue-phase-2-2",
                    "baseKey": "waveB-tue-p2-2",
                    "name": "2B. Kettlebell Goblet Squats",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-tue-phase-2-3",
                    "baseKey": "waveB-tue-p2-3",
                    "name": "2C. Push-Ups (Hand-Release)",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (21 – 15 – 9)",
                "exercises": [
                  {
                    "id": "w5-tue-phase-3-1",
                    "baseKey": "waveB-tue-p3-1",
                    "name": "3A. SkiErg",
                    "prescription": "21 – 15 – 9 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-tue-phase-3-2",
                    "baseKey": "waveB-tue-p3-2",
                    "name": "3B. Kettlebell Swings (schwer)",
                    "prescription": "21 – 15 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Winkelwechsel (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w5-wed-phase-1-1",
                    "baseKey": "waveB-wed-p1-1",
                    "name": "1A. Incline Barbell Bench Press (Schrägbankdrücken Langhantel)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-wed-phase-1-2",
                    "baseKey": "waveB-wed-p1-2",
                    "name": "1B. Neutral-Grip Pull-Ups (Parallelgriff) oder Latzug eng",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-wed-phase-1-3",
                    "baseKey": "waveB-wed-p1-3",
                    "name": "1C. Rear Delt Flys (vorgebeugtes Seitheben)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w5-wed-phase-2-1",
                    "baseKey": "waveB-wed-p2-1",
                    "name": "2A. Seated Dumbbell Shoulder Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-wed-phase-2-2",
                    "baseKey": "waveB-wed-p2-2",
                    "name": "2B. Bent-Over Barbell Row (Vorgebeugtes Langhantelrudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-wed-phase-2-3",
                    "baseKey": "waveB-wed-p2-3",
                    "name": "2C. Cable Triceps Pushdowns (Trizepsdrücken Kabel)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w5-wed-phase-3-1",
                    "baseKey": "waveB-wed-p3-1",
                    "name": "3A. Close-Grip Push-Ups",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-wed-phase-3-2",
                    "baseKey": "waveB-wed-p3-2",
                    "name": "3B. Hammer Curls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Mixed Modalities & Laktat",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w5-thu-phase-1-1",
                    "baseKey": "waveB-thu-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-thu-phase-1-2",
                    "baseKey": "waveB-thu-p1-2",
                    "name": "1B. Burpee Box Jumps",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-thu-phase-1-3",
                    "baseKey": "waveB-thu-p1-3",
                    "name": "1C. Russian Twists",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w5-thu-phase-2-1",
                    "baseKey": "waveB-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-thu-phase-2-2",
                    "baseKey": "waveB-thu-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-thu-phase-2-3",
                    "baseKey": "waveB-thu-p2-3",
                    "name": "2C. Ring Rows oder Pull-Ups",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w5-thu-phase-3-1",
                    "baseKey": "waveB-thu-p3-1",
                    "name": "3A. Overhead Carry (Kurzhanteln/Kettlebells über Kopf) · Min. 1, 3, 5",
                    "prescription": "30 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-thu-phase-3-2",
                    "baseKey": "waveB-thu-p3-2",
                    "name": "3B. Mountain Climbers · Min. 2, 4, 6",
                    "prescription": "40 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Einseitig & Stabilität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w5-fri-phase-1-1",
                    "baseKey": "waveB-fri-p1-1",
                    "name": "1A. Sumo Deadlift (Sumo-Kreuzheben)",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-fri-phase-1-2",
                    "baseKey": "waveB-fri-p1-2",
                    "name": "1B. Hanging Knee Raises mit Twist",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-fri-phase-1-3",
                    "baseKey": "waveB-fri-p1-3",
                    "name": "1C. Medicine Ball Slams",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w5-fri-phase-2-1",
                    "baseKey": "waveB-fri-p2-1",
                    "name": "2A. Flat Dumbbell Bench Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-fri-phase-2-2",
                    "baseKey": "waveB-fri-p2-2",
                    "name": "2B. Seated Cable Row (Kabelrudern sitzend)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-fri-phase-2-3",
                    "baseKey": "waveB-fri-p2-3",
                    "name": "2C. Weighted Step-Ups (auf eine Box)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w5-fri-phase-3-1",
                    "baseKey": "waveB-fri-p3-1",
                    "name": "3A. Sled Push",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w5-fri-phase-3-2",
                    "baseKey": "waveB-fri-p3-2",
                    "name": "3B. Alternating Dumbbell Snatches",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w5-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w5-run-saturday",
            "title": "Zone 2 Long Run (11 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 11,
            "distanceKm": 11,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "11 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 6,
        "wave": "C",
        "waveName": "HYBRID",
        "subtitle": "Explosivität (Power), Athletik & komplexe Kombis",
        "progressionHint": "Sprunghöhe, Sprint-Intensität oder Last gegenüber Woche 3 steigern.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Power & Explosivität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w6-mon-phase-1-1",
                    "baseKey": "waveC-mon-p1-1",
                    "name": "1A. Pause Back Squats (2 Sek. Pause unten) oder Safety Bar Squat",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-mon-phase-1-2",
                    "baseKey": "waveC-mon-p1-2",
                    "name": "1B. Broad Jumps (Standweitsprünge)",
                    "prescription": "3 maximale Sprünge",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-mon-phase-1-3",
                    "baseKey": "waveC-mon-p1-3",
                    "name": "1C. Cable Woodchoppers (Rumpf-Rotation)",
                    "prescription": "8 Wdh. pro Seite",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w6-mon-phase-2-1",
                    "baseKey": "waveC-mon-p2-1",
                    "name": "2A. Single-Leg Dumbbell RDL (Einbeiniges RDL)",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-mon-phase-2-2",
                    "baseKey": "waveC-mon-p2-2",
                    "name": "2B. Leg Press (Beinpresse – explosiv hoch, langsam runter)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-mon-phase-2-3",
                    "baseKey": "waveC-mon-p2-3",
                    "name": "2C. Standing Single-Leg Calf Raises",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w6-mon-phase-3-1",
                    "baseKey": "waveC-mon-p3-1",
                    "name": "3A. Kettlebell Swings (sehr schwer)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-mon-phase-3-2",
                    "baseKey": "waveC-mon-p3-2",
                    "name": "3B. Box Jump-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Hybrid Engine & Complex",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w6-tue-phase-1-1",
                    "baseKey": "waveC-tue-p1-1",
                    "name": "1A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-tue-phase-1-2",
                    "baseKey": "waveC-tue-p1-2",
                    "name": "1B. Dumbbell Clean & Press",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-tue-phase-1-3",
                    "baseKey": "waveC-tue-p1-3",
                    "name": "1C. Side Plank",
                    "prescription": "30 Sek. (15s links / 15s rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w6-tue-phase-2-1",
                    "baseKey": "waveC-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-tue-phase-2-2",
                    "baseKey": "waveC-tue-p2-2",
                    "name": "2B. Dumbbell Thrusters",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-tue-phase-2-3",
                    "baseKey": "waveC-tue-p2-3",
                    "name": "2C. Burpees over Dumbbell",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (3 Runden)",
                "exercises": [
                  {
                    "id": "w6-tue-phase-3-1",
                    "baseKey": "waveC-tue-p3-1",
                    "name": "3A. Wall Balls",
                    "prescription": "15 Wdh. × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-tue-phase-3-2",
                    "baseKey": "waveC-tue-p3-2",
                    "name": "3B. SkiErg",
                    "prescription": "12 Kalorien × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Athletik & Druck/Zug (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w6-wed-phase-1-1",
                    "baseKey": "waveC-wed-p1-1",
                    "name": "1A. Close-Grip Bench Press (Enges Bankdrücken) oder Weighted Dips",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-wed-phase-1-2",
                    "baseKey": "waveC-wed-p1-2",
                    "name": "1B. Pendlay Rows (explosives Langhantelrudern vom Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-wed-phase-1-3",
                    "baseKey": "waveC-wed-p1-3",
                    "name": "1C. Medicine Ball Chest Pass (explosiv gegen Wand/Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w6-wed-phase-2-1",
                    "baseKey": "waveC-wed-p2-1",
                    "name": "2A. Single-Arm Landmine Press (oder einarmiges Schulterdrücken)",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-wed-phase-2-2",
                    "baseKey": "waveC-wed-p2-2",
                    "name": "2B. Lat Pulldown (weiter Griff)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-wed-phase-2-3",
                    "baseKey": "waveC-wed-p2-3",
                    "name": "2C. Incline Dumbbell Curls",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w6-wed-phase-3-1",
                    "baseKey": "waveC-wed-p3-1",
                    "name": "3A. Push-Ups auf Kurzhanteln + Renegade Row",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-wed-phase-3-2",
                    "baseKey": "waveC-wed-p3-2",
                    "name": "3B. Face Pulls",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Athletic Power & Conditioning",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w6-thu-phase-1-1",
                    "baseKey": "waveC-thu-p1-1",
                    "name": "1A. SkiErg All-Out Sprint",
                    "prescription": "20 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-thu-phase-1-2",
                    "baseKey": "waveC-thu-p1-2",
                    "name": "1B. Devil’s Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-thu-phase-1-3",
                    "baseKey": "waveC-thu-p1-3",
                    "name": "1C. Goblet Squats",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w6-thu-phase-2-1",
                    "baseKey": "waveC-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-thu-phase-2-2",
                    "baseKey": "waveC-thu-p2-2",
                    "name": "2B. Kettlebell Snatches",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-thu-phase-2-3",
                    "baseKey": "waveC-thu-p2-3",
                    "name": "2C. Toes-to-Bar / Hanging Leg Raises",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w6-thu-phase-3-1",
                    "baseKey": "waveC-thu-p3-1",
                    "name": "3A. Suitcase Carry (nur einseitig tragen) · Min. 1, 3, 5",
                    "prescription": "30 m (15 m links / 15 m rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-thu-phase-3-2",
                    "baseKey": "waveC-thu-p3-2",
                    "name": "3B. Burpees · Min. 2, 4, 6",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Hybrid-Kraft",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w6-fri-phase-1-1",
                    "baseKey": "waveC-fri-p1-1",
                    "name": "1A. Rack Pulls (Kreuzheben knapp unter dem Knie) oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-fri-phase-1-2",
                    "baseKey": "waveC-fri-p1-2",
                    "name": "1B. Weighted Plank",
                    "prescription": "40 Sek. halten",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-fri-phase-1-3",
                    "baseKey": "waveC-fri-p1-3",
                    "name": "1C. Kettlebell High Pulls (explosiv)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w6-fri-phase-2-1",
                    "baseKey": "waveC-fri-p2-1",
                    "name": "2A. Incline Dumbbell Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-fri-phase-2-2",
                    "baseKey": "waveC-fri-p2-2",
                    "name": "2B. Meadows Row oder Einarmiges Kabelrudern",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-fri-phase-2-3",
                    "baseKey": "waveC-fri-p2-3",
                    "name": "2C. Goblet Walking Lunges",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w6-fri-phase-3-1",
                    "baseKey": "waveC-fri-p3-1",
                    "name": "3A. Sled Push (Sprint-Tempo)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w6-fri-phase-3-2",
                    "baseKey": "waveC-fri-p3-2",
                    "name": "3B. Burpee Box Step-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w6-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w6-run-saturday",
            "title": "Zone 2 Long Run (12 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 12,
            "distanceKm": 12,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "12 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 7,
        "wave": "A",
        "waveName": "STRENGTH",
        "subtitle": "Spitzenkraft & saubere Bewegungseffizienz",
        "progressionHint": "Peak der STRENGTH-Welle – Bestwerte aus W1 & W4 übertreffen.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper & Rumpf",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w7-mon-phase-1-1",
                    "baseKey": "waveA-mon-p1-1",
                    "name": "1A. Back Squats (Langhantel-Kniebeuge)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-mon-phase-1-2",
                    "baseKey": "waveA-mon-p1-2",
                    "name": "1B. Hanging Leg Raises (Beinheben hängend)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-mon-phase-1-3",
                    "baseKey": "waveA-mon-p1-3",
                    "name": "1C. Cossack Squats",
                    "prescription": "6 Wdh. pro Seite (aktive Hüft-Mobilität)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w7-mon-phase-2-1",
                    "baseKey": "waveA-mon-p2-1",
                    "name": "2A. Barbell Romanian Deadlifts (RDL)",
                    "prescription": "8 Wdh. (3 Sek. abwärts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-mon-phase-2-2",
                    "baseKey": "waveA-mon-p2-2",
                    "name": "2B. Barbell Walking Lunges",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-mon-phase-2-3",
                    "baseKey": "waveA-mon-p2-3",
                    "name": "2C. Leg Curl (Beinbeuger-Maschine)",
                    "prescription": "10–12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w7-mon-phase-3-1",
                    "baseKey": "waveA-mon-p3-1",
                    "name": "3A. Sled Push (sehr schwer)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-mon-phase-3-2",
                    "baseKey": "waveA-mon-p3-2",
                    "name": "3B. Goblet Squats",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Engine & Kraftausdauer",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w7-tue-phase-1-1",
                    "baseKey": "waveA-tue-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-tue-phase-1-2",
                    "baseKey": "waveA-tue-p1-2",
                    "name": "1B. Heavy Kettlebell Swings",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-tue-phase-1-3",
                    "baseKey": "waveA-tue-p1-3",
                    "name": "1C. Front Plank",
                    "prescription": "35 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w7-tue-phase-2-1",
                    "baseKey": "waveA-tue-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "500 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-tue-phase-2-2",
                    "baseKey": "waveA-tue-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-tue-phase-2-3",
                    "baseKey": "waveA-tue-p2-3",
                    "name": "2C. Dumbbell Hang Clean & Jerk",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (15 – 12 – 9)",
                "exercises": [
                  {
                    "id": "w7-tue-phase-3-1",
                    "baseKey": "waveA-tue-p3-1",
                    "name": "3A. Burpees over Bar/Dumbbell",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-tue-phase-3-2",
                    "baseKey": "waveA-tue-p3-2",
                    "name": "3B. Box Step-Overs (mit Kurzhanteln)",
                    "prescription": "15 – 12 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper (+ Abends 5 km Zone 2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w7-wed-phase-1-1",
                    "baseKey": "waveA-wed-p1-1",
                    "name": "1A. Barbell Bench Press (Flachbankdrücken)",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-wed-phase-1-2",
                    "baseKey": "waveA-wed-p1-2",
                    "name": "1B. Weighted Pull-Ups (Klimmzüge mit Zusatzgewicht)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-wed-phase-1-3",
                    "baseKey": "waveA-wed-p1-3",
                    "name": "1C. Face Pulls am Kabelzug",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w7-wed-phase-2-1",
                    "baseKey": "waveA-wed-p2-1",
                    "name": "2A. Standing Barbell Overhead Press (Military Press)",
                    "prescription": "6–8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-wed-phase-2-2",
                    "baseKey": "waveA-wed-p2-2",
                    "name": "2B. Chest-Supported Dumbbell Row (Brustgestütztes Rudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-wed-phase-2-3",
                    "baseKey": "waveA-wed-p2-3",
                    "name": "2C. EZ-Bar Curls (SZ-Bizepscurls)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w7-wed-phase-3-1",
                    "baseKey": "waveA-wed-p3-1",
                    "name": "3A. Barren-Dips",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-wed-phase-3-2",
                    "baseKey": "waveA-wed-p3-2",
                    "name": "3B. Renegade Rows",
                    "prescription": "10 Wdh. (5 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Anaerobic & Sprints",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w7-thu-phase-1-1",
                    "baseKey": "waveA-thu-p1-1",
                    "name": "1A. Assault Bike Sprint",
                    "prescription": "25 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-thu-phase-1-2",
                    "baseKey": "waveA-thu-p1-2",
                    "name": "1B. Dumbbell Thrusters",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-thu-phase-1-3",
                    "baseKey": "waveA-thu-p1-3",
                    "name": "1C. Burpees",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w7-thu-phase-2-1",
                    "baseKey": "waveA-thu-p2-1",
                    "name": "2A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-thu-phase-2-2",
                    "baseKey": "waveA-thu-p2-2",
                    "name": "2B. Alternating Dumbbell Snatches",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-thu-phase-2-3",
                    "baseKey": "waveA-thu-p2-3",
                    "name": "2C. Toes-to-Bar (oder Hanging Knee Raises)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w7-thu-phase-3-1",
                    "baseKey": "waveA-thu-p3-1",
                    "name": "3A. Farmer’s Carry (schwer) · Min. 1, 3, 5",
                    "prescription": "40 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-thu-phase-3-2",
                    "baseKey": "waveA-thu-p3-2",
                    "name": "3B. Russian Twists (mit Gewicht) · Min. 2, 4, 6",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper & Hintere Kette",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w7-fri-phase-1-1",
                    "baseKey": "waveA-fri-p1-1",
                    "name": "1A. Conventional oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-fri-phase-1-2",
                    "baseKey": "waveA-fri-p1-2",
                    "name": "1B. Ab-Wheel Rollouts",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-fri-phase-1-3",
                    "baseKey": "waveA-fri-p1-3",
                    "name": "1C. Box Jumps (sauber & kontrolliert)",
                    "prescription": "4 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w7-fri-phase-2-1",
                    "baseKey": "waveA-fri-p2-1",
                    "name": "2A. Incline Dumbbell Bench Press (Schrägbank)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-fri-phase-2-2",
                    "baseKey": "waveA-fri-p2-2",
                    "name": "2B. Single-Arm Dumbbell Row",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-fri-phase-2-3",
                    "baseKey": "waveA-fri-p2-3",
                    "name": "2C. Bulgarian Split Squats",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w7-fri-phase-3-1",
                    "baseKey": "waveA-fri-p3-1",
                    "name": "3A. Sled Pull (rückwärts ziehen)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w7-fri-phase-3-2",
                    "baseKey": "waveA-fri-p3-2",
                    "name": "3B. Kettlebell Cleans",
                    "prescription": "12 Wdh. (6 pro Seite)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w7-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w7-run-saturday",
            "title": "Zone 2 Long Run (12 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 12,
            "distanceKm": 12,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "12 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 8,
        "wave": "B",
        "waveName": "METCON",
        "subtitle": "Arbeitskapazität, Dichte & gemischte Modalitäten",
        "progressionHint": "Peak der METCON-Welle – maximale Dichte & Pace vs. W2/W5.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Volumen & Spannung",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w8-mon-phase-1-1",
                    "baseKey": "waveB-mon-p1-1",
                    "name": "1A. Front Squats (Langhantel-Frontkniebeuge)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-mon-phase-1-2",
                    "baseKey": "waveB-mon-p1-2",
                    "name": "1B. V-Ups (Klappmesser)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-mon-phase-1-3",
                    "baseKey": "waveB-mon-p1-3",
                    "name": "1C. Glute Bridges mit Kurz-/Langhantel",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w8-mon-phase-2-1",
                    "baseKey": "waveB-mon-p2-1",
                    "name": "2A. Barbell Hip Thrusts",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-mon-phase-2-2",
                    "baseKey": "waveB-mon-p2-2",
                    "name": "2B. Reverse Lunges (Ausfallschritte rückwärts mit Kurzhanteln)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-mon-phase-2-3",
                    "baseKey": "waveB-mon-p2-3",
                    "name": "2C. Seated Calf Raises (Wadenheben sitzend)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w8-mon-phase-3-1",
                    "baseKey": "waveB-mon-p3-1",
                    "name": "3A. Assault Bike",
                    "prescription": "15/12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-mon-phase-3-2",
                    "baseKey": "waveB-mon-p3-2",
                    "name": "3B. Dumbbell Front Squats",
                    "prescription": "14 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "High-Intensity Metcon",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w8-tue-phase-1-1",
                    "baseKey": "waveB-tue-p1-1",
                    "name": "1A. Rudern (Sprint-Pace)",
                    "prescription": "200 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-tue-phase-1-2",
                    "baseKey": "waveB-tue-p1-2",
                    "name": "1B. Dumbbell Devil’s Press (oder 10 mit 2 Hanteln)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-tue-phase-1-3",
                    "baseKey": "waveB-tue-p1-3",
                    "name": "1C. Hollow Body Hold",
                    "prescription": "30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w8-tue-phase-2-1",
                    "baseKey": "waveB-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-tue-phase-2-2",
                    "baseKey": "waveB-tue-p2-2",
                    "name": "2B. Kettlebell Goblet Squats",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-tue-phase-2-3",
                    "baseKey": "waveB-tue-p2-3",
                    "name": "2C. Push-Ups (Hand-Release)",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (21 – 15 – 9)",
                "exercises": [
                  {
                    "id": "w8-tue-phase-3-1",
                    "baseKey": "waveB-tue-p3-1",
                    "name": "3A. SkiErg",
                    "prescription": "21 – 15 – 9 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-tue-phase-3-2",
                    "baseKey": "waveB-tue-p3-2",
                    "name": "3B. Kettlebell Swings (schwer)",
                    "prescription": "21 – 15 – 9 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Winkelwechsel (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w8-wed-phase-1-1",
                    "baseKey": "waveB-wed-p1-1",
                    "name": "1A. Incline Barbell Bench Press (Schrägbankdrücken Langhantel)",
                    "prescription": "4 Arbeitssätze × 6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-wed-phase-1-2",
                    "baseKey": "waveB-wed-p1-2",
                    "name": "1B. Neutral-Grip Pull-Ups (Parallelgriff) oder Latzug eng",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-wed-phase-1-3",
                    "baseKey": "waveB-wed-p1-3",
                    "name": "1C. Rear Delt Flys (vorgebeugtes Seitheben)",
                    "prescription": "12–15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w8-wed-phase-2-1",
                    "baseKey": "waveB-wed-p2-1",
                    "name": "2A. Seated Dumbbell Shoulder Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-wed-phase-2-2",
                    "baseKey": "waveB-wed-p2-2",
                    "name": "2B. Bent-Over Barbell Row (Vorgebeugtes Langhantelrudern)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-wed-phase-2-3",
                    "baseKey": "waveB-wed-p2-3",
                    "name": "2C. Cable Triceps Pushdowns (Trizepsdrücken Kabel)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w8-wed-phase-3-1",
                    "baseKey": "waveB-wed-p3-1",
                    "name": "3A. Close-Grip Push-Ups",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-wed-phase-3-2",
                    "baseKey": "waveB-wed-p3-2",
                    "name": "3B. Hammer Curls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Mixed Modalities & Laktat",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w8-thu-phase-1-1",
                    "baseKey": "waveB-thu-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-thu-phase-1-2",
                    "baseKey": "waveB-thu-p1-2",
                    "name": "1B. Burpee Box Jumps",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-thu-phase-1-3",
                    "baseKey": "waveB-thu-p1-3",
                    "name": "1C. Russian Twists",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w8-thu-phase-2-1",
                    "baseKey": "waveB-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-thu-phase-2-2",
                    "baseKey": "waveB-thu-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-thu-phase-2-3",
                    "baseKey": "waveB-thu-p2-3",
                    "name": "2C. Ring Rows oder Pull-Ups",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w8-thu-phase-3-1",
                    "baseKey": "waveB-thu-p3-1",
                    "name": "3A. Overhead Carry (Kurzhanteln/Kettlebells über Kopf) · Min. 1, 3, 5",
                    "prescription": "30 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-thu-phase-3-2",
                    "baseKey": "waveB-thu-p3-2",
                    "name": "3B. Mountain Climbers · Min. 2, 4, 6",
                    "prescription": "40 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Einseitig & Stabilität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w8-fri-phase-1-1",
                    "baseKey": "waveB-fri-p1-1",
                    "name": "1A. Sumo Deadlift (Sumo-Kreuzheben)",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-fri-phase-1-2",
                    "baseKey": "waveB-fri-p1-2",
                    "name": "1B. Hanging Knee Raises mit Twist",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-fri-phase-1-3",
                    "baseKey": "waveB-fri-p1-3",
                    "name": "1C. Medicine Ball Slams",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w8-fri-phase-2-1",
                    "baseKey": "waveB-fri-p2-1",
                    "name": "2A. Flat Dumbbell Bench Press",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-fri-phase-2-2",
                    "baseKey": "waveB-fri-p2-2",
                    "name": "2B. Seated Cable Row (Kabelrudern sitzend)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-fri-phase-2-3",
                    "baseKey": "waveB-fri-p2-3",
                    "name": "2C. Weighted Step-Ups (auf eine Box)",
                    "prescription": "8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w8-fri-phase-3-1",
                    "baseKey": "waveB-fri-p3-1",
                    "name": "3A. Sled Push",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w8-fri-phase-3-2",
                    "baseKey": "waveB-fri-p3-2",
                    "name": "3B. Alternating Dumbbell Snatches",
                    "prescription": "16 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w8-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w8-run-saturday",
            "title": "Zone 2 Long Run (13 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 13,
            "distanceKm": 13,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "13 km ruhiges Grundlagen-Tempo in Zone 2",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 9,
        "wave": "C",
        "waveName": "HYBRID",
        "subtitle": "Explosivität (Power), Athletik & komplexe Kombis",
        "progressionHint": "Peak der HYBRID-Welle; Samstag kürzerer 9-km-Lauf für Frische in W10.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper – Power & Explosivität",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w9-mon-phase-1-1",
                    "baseKey": "waveC-mon-p1-1",
                    "name": "1A. Pause Back Squats (2 Sek. Pause unten) oder Safety Bar Squat",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-mon-phase-1-2",
                    "baseKey": "waveC-mon-p1-2",
                    "name": "1B. Broad Jumps (Standweitsprünge)",
                    "prescription": "3 maximale Sprünge",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-mon-phase-1-3",
                    "baseKey": "waveC-mon-p1-3",
                    "name": "1C. Cable Woodchoppers (Rumpf-Rotation)",
                    "prescription": "8 Wdh. pro Seite",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w9-mon-phase-2-1",
                    "baseKey": "waveC-mon-p2-1",
                    "name": "2A. Single-Leg Dumbbell RDL (Einbeiniges RDL)",
                    "prescription": "6–8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-mon-phase-2-2",
                    "baseKey": "waveC-mon-p2-2",
                    "name": "2B. Leg Press (Beinpresse – explosiv hoch, langsam runter)",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-mon-phase-2-3",
                    "baseKey": "waveC-mon-p2-3",
                    "name": "2C. Standing Single-Leg Calf Raises",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – AMRAP",
                "exercises": [
                  {
                    "id": "w9-mon-phase-3-1",
                    "baseKey": "waveC-mon-p3-1",
                    "name": "3A. Kettlebell Swings (sehr schwer)",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-mon-phase-3-2",
                    "baseKey": "waveC-mon-p3-2",
                    "name": "3B. Box Jump-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Hybrid Engine & Complex",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w9-tue-phase-1-1",
                    "baseKey": "waveC-tue-p1-1",
                    "name": "1A. Rudern",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-tue-phase-1-2",
                    "baseKey": "waveC-tue-p1-2",
                    "name": "1B. Dumbbell Clean & Press",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-tue-phase-1-3",
                    "baseKey": "waveC-tue-p1-3",
                    "name": "1C. Side Plank",
                    "prescription": "30 Sek. (15s links / 15s rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 3 Runden: 4 Min. Arbeit / 2 Min. Pause",
                "exercises": [
                  {
                    "id": "w9-tue-phase-2-1",
                    "baseKey": "waveC-tue-p2-1",
                    "name": "2A. Laufen",
                    "prescription": "400 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-tue-phase-2-2",
                    "baseKey": "waveC-tue-p2-2",
                    "name": "2B. Dumbbell Thrusters",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-tue-phase-2-3",
                    "baseKey": "waveC-tue-p2-3",
                    "name": "2C. Burpees over Dumbbell",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – For Time, Cap 7 Min. (3 Runden)",
                "exercises": [
                  {
                    "id": "w9-tue-phase-3-1",
                    "baseKey": "waveC-tue-p3-1",
                    "name": "3A. Wall Balls",
                    "prescription": "15 Wdh. × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-tue-phase-3-2",
                    "baseKey": "waveC-tue-p3-2",
                    "name": "3B. SkiErg",
                    "prescription": "12 Kalorien × 3 Runden",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper – Athletik & Druck/Zug (+ Abends 5 km Z2)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w9-wed-phase-1-1",
                    "baseKey": "waveC-wed-p1-1",
                    "name": "1A. Close-Grip Bench Press (Enges Bankdrücken) oder Weighted Dips",
                    "prescription": "4 Arbeitssätze × 5–6 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-wed-phase-1-2",
                    "baseKey": "waveC-wed-p1-2",
                    "name": "1B. Pendlay Rows (explosives Langhantelrudern vom Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-wed-phase-1-3",
                    "baseKey": "waveC-wed-p1-3",
                    "name": "1C. Medicine Ball Chest Pass (explosiv gegen Wand/Boden)",
                    "prescription": "6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w9-wed-phase-2-1",
                    "baseKey": "waveC-wed-p2-1",
                    "name": "2A. Single-Arm Landmine Press (oder einarmiges Schulterdrücken)",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-wed-phase-2-2",
                    "baseKey": "waveC-wed-p2-2",
                    "name": "2B. Lat Pulldown (weiter Griff)",
                    "prescription": "8–10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-wed-phase-2-3",
                    "baseKey": "waveC-wed-p2-3",
                    "name": "2C. Incline Dumbbell Curls",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 4 Runden: 90 Sek. Arbeit / 30 Sek. Pause",
                "exercises": [
                  {
                    "id": "w9-wed-phase-3-1",
                    "baseKey": "waveC-wed-p3-1",
                    "name": "3A. Push-Ups auf Kurzhanteln + Renegade Row",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-wed-phase-3-2",
                    "baseKey": "waveC-wed-p3-2",
                    "name": "3B. Face Pulls",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Athletic Power & Conditioning",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – 6 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w9-thu-phase-1-1",
                    "baseKey": "waveC-thu-p1-1",
                    "name": "1A. SkiErg All-Out Sprint",
                    "prescription": "20 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-thu-phase-1-2",
                    "baseKey": "waveC-thu-p1-2",
                    "name": "1B. Devil’s Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-thu-phase-1-3",
                    "baseKey": "waveC-thu-p1-3",
                    "name": "1C. Goblet Squats",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – 4 Runden alle 4:30 Min.",
                "exercises": [
                  {
                    "id": "w9-thu-phase-2-1",
                    "baseKey": "waveC-thu-p2-1",
                    "name": "2A. Assault Bike",
                    "prescription": "15 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-thu-phase-2-2",
                    "baseKey": "waveC-thu-p2-2",
                    "name": "2B. Kettlebell Snatches",
                    "prescription": "10 Wdh. (5 pro Arm)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-thu-phase-2-3",
                    "baseKey": "waveC-thu-p2-3",
                    "name": "2C. Toes-to-Bar / Hanging Leg Raises",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – EMOM im Wechsel (Min. 1,3,5 / Min. 2,4,6)",
                "exercises": [
                  {
                    "id": "w9-thu-phase-3-1",
                    "baseKey": "waveC-thu-p3-1",
                    "name": "3A. Suitcase Carry (nur einseitig tragen) · Min. 1, 3, 5",
                    "prescription": "30 m (15 m links / 15 m rechts)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-thu-phase-3-2",
                    "baseKey": "waveC-thu-p3-2",
                    "name": "3B. Burpees · Min. 2, 4, 6",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper – Hybrid-Kraft",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – E3MOM × 6 Runden",
                "exercises": [
                  {
                    "id": "w9-fri-phase-1-1",
                    "baseKey": "waveC-fri-p1-1",
                    "name": "1A. Rack Pulls (Kreuzheben knapp unter dem Knie) oder Trap-Bar Deadlift",
                    "prescription": "4 Arbeitssätze × 4–5 Wdh. (RPE 8,5)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-fri-phase-1-2",
                    "baseKey": "waveC-fri-p1-2",
                    "name": "1B. Weighted Plank",
                    "prescription": "40 Sek. halten",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-fri-phase-1-3",
                    "baseKey": "waveC-fri-p1-3",
                    "name": "1C. Kettlebell High Pulls (explosiv)",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "18 Min. – E2MOM × 9 Runden / 3 Durchgänge",
                "exercises": [
                  {
                    "id": "w9-fri-phase-2-1",
                    "baseKey": "waveC-fri-p2-1",
                    "name": "2A. Incline Dumbbell Press",
                    "prescription": "8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-fri-phase-2-2",
                    "baseKey": "waveC-fri-p2-2",
                    "name": "2B. Meadows Row oder Einarmiges Kabelrudern",
                    "prescription": "8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-fri-phase-2-3",
                    "baseKey": "waveC-fri-p2-3",
                    "name": "2C. Goblet Walking Lunges",
                    "prescription": "10 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "8 Min. – 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w9-fri-phase-3-1",
                    "baseKey": "waveC-fri-p3-1",
                    "name": "3A. Sled Push (Sprint-Tempo)",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w9-fri-phase-3-2",
                    "baseKey": "waveC-fri-p3-2",
                    "name": "3B. Burpee Box Step-Overs",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w9-run-midweek",
            "title": "Zone 2 Run (5 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 5 km Lauf in Zone 2 (entspanntes Gesprächs-Tempo)",
            "completed": false
          },
          {
            "id": "w9-run-saturday",
            "title": "Zone 2 Long Run (9 km)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 9,
            "distanceKm": 9,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "9 km locker in Zone 2 – etwas kürzer für frische Beine in Woche 10",
            "completed": false
          }
        ]
      },
      {
        "weekNumber": 10,
        "wave": "BENCHMARK",
        "waveName": "BENCHMARK",
        "subtitle": "Kraft- & Konditionstests mit reduzierter Vorermüdung",
        "progressionHint": "3RM/5RM Kraftwerte & Finisher-Zeiten dokumentieren und mit W1 vergleichen.",
        "days": [
          {
            "id": "mon",
            "label": "Montag",
            "shortLabel": "Mo",
            "type": "Strong",
            "focus": "Unterkörper Benchmark",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – Kraft-Benchmark",
                "exercises": [
                  {
                    "id": "w10-mon-phase-1-1",
                    "baseKey": "bench-mon-p1-1",
                    "name": "1A. Back Squat – schweres 3RM oder 5RM testen",
                    "prescription": "3RM oder 5RM Test",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p1-1"
                  },
                  {
                    "id": "w10-mon-phase-1-2",
                    "baseKey": "bench-mon-p1-2",
                    "name": "1B. Hanging Leg Raises",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p1-2"
                  },
                  {
                    "id": "w10-mon-phase-1-3",
                    "baseKey": "bench-mon-p1-3",
                    "name": "1C. Cossack Squats",
                    "prescription": "4 Wdh. pro Seite",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p1-3"
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "14 Min. – 3 lockere Runden",
                "exercises": [
                  {
                    "id": "w10-mon-phase-2-1",
                    "baseKey": "bench-mon-p2-1",
                    "name": "2A. RDL (Romanian Deadlifts)",
                    "prescription": "3 Runden × 6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p2-1"
                  },
                  {
                    "id": "w10-mon-phase-2-2",
                    "baseKey": "bench-mon-p2-2",
                    "name": "2B. Split Squats",
                    "prescription": "3 Runden × 6 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p2-3"
                  },
                  {
                    "id": "w10-mon-phase-2-3",
                    "baseKey": "bench-mon-p2-3",
                    "name": "2C. Calf Raises",
                    "prescription": "3 Runden × 12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveB-mon-p2-3"
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – zügig, nicht komplett abschießen",
                "exercises": [
                  {
                    "id": "w10-mon-phase-3-1",
                    "baseKey": "bench-mon-p3-1",
                    "name": "3A. Sled Push",
                    "prescription": "20 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p3-1"
                  },
                  {
                    "id": "w10-mon-phase-3-2",
                    "baseKey": "bench-mon-p3-2",
                    "name": "3B. Goblet Squats",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p3-2"
                  }
                ]
              }
            ]
          },
          {
            "id": "tue",
            "label": "Dienstag",
            "shortLabel": "Di",
            "type": "Fit",
            "focus": "Engine Benchmark",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "16 Min. – 4 Runden alle 4 Min.",
                "exercises": [
                  {
                    "id": "w10-tue-phase-1-1",
                    "baseKey": "bench-tue-p1-1",
                    "name": "1A. SkiErg",
                    "prescription": "12 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p1-1"
                  },
                  {
                    "id": "w10-tue-phase-1-2",
                    "baseKey": "bench-tue-p1-2",
                    "name": "1B. Kettlebell Swings",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p1-2"
                  },
                  {
                    "id": "w10-tue-phase-1-3",
                    "baseKey": "bench-tue-p1-3",
                    "name": "1C. Plank",
                    "prescription": "30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p1-3"
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "14 Min. – Benchmark (Zeit notieren!)",
                "exercises": [
                  {
                    "id": "w10-tue-phase-2-1",
                    "baseKey": "bench-tue-p2-1",
                    "name": "2A. 1000 m Rudern oder 2000 m BikeErg auf Zeit",
                    "prescription": "Auf Zeit (Zeit notieren!)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w10-tue-phase-2-2",
                    "baseKey": "bench-tue-p2-2",
                    "name": "2B. Wall Balls",
                    "prescription": "20 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p2-2"
                  },
                  {
                    "id": "w10-tue-phase-2-3",
                    "baseKey": "bench-tue-p2-3",
                    "name": "2C. DB Snatches",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-thu-p2-2"
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "5 Min. – 12 – 9 – 6",
                "exercises": [
                  {
                    "id": "w10-tue-phase-3-1",
                    "baseKey": "bench-tue-p3-1",
                    "name": "3A. Burpees",
                    "prescription": "12 – 9 – 6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p3-1"
                  },
                  {
                    "id": "w10-tue-phase-3-2",
                    "baseKey": "bench-tue-p3-2",
                    "name": "3B. Box Step-Overs",
                    "prescription": "12 – 9 – 6 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-tue-p3-2"
                  }
                ]
              }
            ]
          },
          {
            "id": "wed",
            "label": "Mittwoch",
            "shortLabel": "Mi",
            "type": "Strong",
            "focus": "Oberkörper Benchmark (+ Abends 4 km locker)",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – Kraft-Benchmark",
                "exercises": [
                  {
                    "id": "w10-wed-phase-1-1",
                    "baseKey": "bench-wed-p1-1",
                    "name": "1A. Bench Press – schweres 3RM oder 5RM testen",
                    "prescription": "3RM oder 5RM Test",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p1-1"
                  },
                  {
                    "id": "w10-wed-phase-1-2",
                    "baseKey": "bench-wed-p1-2",
                    "name": "1B. Weighted Pull-Ups",
                    "prescription": "3 × 5 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p1-2"
                  },
                  {
                    "id": "w10-wed-phase-1-3",
                    "baseKey": "bench-wed-p1-3",
                    "name": "1C. Face Pulls",
                    "prescription": "12 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p1-3"
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "14 Min. – 3 lockere Runden",
                "exercises": [
                  {
                    "id": "w10-wed-phase-2-1",
                    "baseKey": "bench-wed-p2-1",
                    "name": "2A. DB Overhead Press",
                    "prescription": "3 Runden × 8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveB-wed-p2-1"
                  },
                  {
                    "id": "w10-wed-phase-2-2",
                    "baseKey": "bench-wed-p2-2",
                    "name": "2B. Chest-Supported Row",
                    "prescription": "3 Runden × 8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p2-2"
                  },
                  {
                    "id": "w10-wed-phase-2-3",
                    "baseKey": "bench-wed-p2-3",
                    "name": "2C. SZ-Curls",
                    "prescription": "3 Runden × 10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p2-3"
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "6 Min. – 3 Runden",
                "exercises": [
                  {
                    "id": "w10-wed-phase-3-1",
                    "baseKey": "bench-wed-p3-1",
                    "name": "3A. Dips",
                    "prescription": "3 Runden × 8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-wed-p3-1"
                  },
                  {
                    "id": "w10-wed-phase-3-2",
                    "baseKey": "bench-wed-p3-2",
                    "name": "3B. Plank",
                    "prescription": "3 Runden × 30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              }
            ]
          },
          {
            "id": "thu",
            "label": "Donnerstag",
            "shortLabel": "Do",
            "type": "Fit",
            "focus": "Locker / Aktive Erholung",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "15 Min. – 5 Runden alle 3 Min.",
                "exercises": [
                  {
                    "id": "w10-thu-phase-1-1",
                    "baseKey": "bench-thu-p1-1",
                    "name": "1A. Lockeres Bike",
                    "prescription": "20 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w10-thu-phase-1-2",
                    "baseKey": "bench-thu-p1-2",
                    "name": "1B. Kettlebell Swings",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w10-thu-phase-1-3",
                    "baseKey": "bench-thu-p1-3",
                    "name": "1C. Burpees",
                    "prescription": "5 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "12 Min. – 3 Runden",
                "exercises": [
                  {
                    "id": "w10-thu-phase-2-1",
                    "baseKey": "bench-thu-p2-1",
                    "name": "2A. Farmer’s Carry",
                    "prescription": "30 m",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-thu-p3-1"
                  },
                  {
                    "id": "w10-thu-phase-2-2",
                    "baseKey": "bench-thu-p2-2",
                    "name": "2B. Goblet Squats",
                    "prescription": "10 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w10-thu-phase-2-3",
                    "baseKey": "bench-thu-p2-3",
                    "name": "2C. Rudern",
                    "prescription": "10 Kalorien",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "5 Min.",
                "exercises": [
                  {
                    "id": "w10-thu-phase-3-1",
                    "baseKey": "bench-thu-p3-1",
                    "name": "3A. Side Plank",
                    "prescription": "30 Sek. pro Seite",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false
                  },
                  {
                    "id": "w10-thu-phase-3-2",
                    "baseKey": "bench-thu-p3-2",
                    "name": "3B. Russian Twists",
                    "prescription": "15 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-thu-p3-2"
                  }
                ]
              }
            ]
          },
          {
            "id": "fri",
            "label": "Freitag",
            "shortLabel": "Fr",
            "type": "Strong",
            "focus": "Ganzkörper & Hybrid Benchmark",
            "phases": [
              {
                "id": "phase-1",
                "title": "Phase 1",
                "format": "18 Min. – Kraft-Benchmark",
                "exercises": [
                  {
                    "id": "w10-fri-phase-1-1",
                    "baseKey": "bench-fri-p1-1",
                    "name": "1A. Deadlift – schweres 3RM testen",
                    "prescription": "3RM Test",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p1-1"
                  },
                  {
                    "id": "w10-fri-phase-1-2",
                    "baseKey": "bench-fri-p1-2",
                    "name": "1B. Hollow Body Hold",
                    "prescription": "30 Sek.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveB-tue-p1-3"
                  },
                  {
                    "id": "w10-fri-phase-1-3",
                    "baseKey": "bench-fri-p1-3",
                    "name": "1C. Box Jumps",
                    "prescription": "4 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p1-3"
                  }
                ]
              },
              {
                "id": "phase-2",
                "title": "Phase 2",
                "format": "14 Min. – 3 lockere Runden",
                "exercises": [
                  {
                    "id": "w10-fri-phase-2-1",
                    "baseKey": "bench-fri-p2-1",
                    "name": "2A. Incline DB Press",
                    "prescription": "3 Runden × 8 Wdh.",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p2-1"
                  },
                  {
                    "id": "w10-fri-phase-2-2",
                    "baseKey": "bench-fri-p2-2",
                    "name": "2B. Single-Arm Row",
                    "prescription": "3 Runden × 8 Wdh. pro Arm",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p2-2"
                  },
                  {
                    "id": "w10-fri-phase-2-3",
                    "baseKey": "bench-fri-p2-3",
                    "name": "2C. Walking Lunges",
                    "prescription": "3 Runden × 8 Wdh. pro Bein",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p2-2"
                  }
                ]
              },
              {
                "id": "phase-3",
                "title": "Finisher (Phase 3)",
                "format": "7 Min. – Benchmark: 3 Runden For Time",
                "exercises": [
                  {
                    "id": "w10-fri-phase-3-1",
                    "baseKey": "bench-fri-p3-1",
                    "name": "3A. Sled Push",
                    "prescription": "3 Runden × 20 m (Zeit notieren!)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-mon-p3-1"
                  },
                  {
                    "id": "w10-fri-phase-3-2",
                    "baseKey": "bench-fri-p3-2",
                    "name": "3B. Kettlebell Cleans",
                    "prescription": "3 Runden × 12 Wdh. (Zeit mit Woche 1 vergleichen!)",
                    "weightKg": "",
                    "performance": "",
                    "notes": "",
                    "completed": false,
                    "compareBaseKey": "waveA-fri-p3-2"
                  }
                ]
              }
            ]
          }
        ],
        "runs": [
          {
            "id": "w10-run-midweek",
            "title": "Zone 2 Auslaufen (4 km)",
            "type": "Zone 2",
            "assignedDay": "wed",
            "targetDistanceKm": 4,
            "distanceKm": 4,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "Abends: 4 km ganz lockeres Auslaufen (Zone 2)",
            "completed": false
          },
          {
            "id": "w10-run-saturday",
            "title": "Lauf-Benchmark (5 km auf Zeit oder 8 km Zone 2)",
            "type": "Zone 2",
            "assignedDay": "sat",
            "targetDistanceKm": 5,
            "distanceKm": 5,
            "duration": "",
            "pace": "",
            "avgHr": "",
            "kneeCheck": 1,
            "notes": "5 km Lauf auf Zeit oder entspannter 8 km Zone-2-Lauf",
            "completed": false
          }
        ]
      }
    ],
    "mealTemplates": [
      {
        "id": "meal-banana-blueberry-cake",
        "name": "Gebackener Bananen-Blaubeer-Proteinkuchen mit griechischem Joghurt",
        "category": "Frühstück",
        "calories": 540,
        "protein": 42,
        "prepNote": "Reife Banane zerdrücken, mit Haferflocken, Ei, Whey & Blaubeeren bei 180 °C ca. 20 Min. backen und mit griechischem Joghurt toppen.",
        "ingredients": [
          {
            "name": "Reife Banane",
            "amount": 1,
            "unit": "Stk",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Blaubeeren",
            "amount": 100,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Haferflocken",
            "amount": 60,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Whey Protein (Vanille)",
            "amount": 30,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Ei",
            "amount": 1,
            "unit": "Stk",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Griechischer Joghurt (fettarm)",
            "amount": 180,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          }
        ],
        "carbs": 72,
        "fat": 10
      },
      {
        "id": "meal-overnight-oats-quark",
        "name": "Protein-Overnight-Oats mit Magerquark & Beeren",
        "category": "Frühstück",
        "calories": 520,
        "protein": 44,
        "prepNote": "Haferflocken, Chiasamen und Milch über Nacht quellen lassen, morgens mit Magerquark, Whey und Beeren verrühren.",
        "ingredients": [
          {
            "name": "Haferflocken",
            "amount": 70,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Magerquark",
            "amount": 200,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Whey Protein (Vanille)",
            "amount": 20,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Mandelmilch (ungesüßt)",
            "amount": 150,
            "unit": "ml",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Beerenmix",
            "amount": 100,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Chiasamen",
            "amount": 10,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 62,
        "fat": 10
      },
      {
        "id": "meal-egg-cottage-wrap",
        "name": "Rührei-Vollkornwrap mit körnigem Frischkäse & Spinat",
        "category": "Frühstück",
        "calories": 560,
        "protein": 42,
        "prepNote": "Eier mit Spinat zu cremigem Rührei braten, zusammen mit körnigem Frischkäse in zwei Vollkornwraps rollen.",
        "ingredients": [
          {
            "name": "Eier",
            "amount": 3,
            "unit": "Stk",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Körniger Frischkäse (Cottage Cheese)",
            "amount": 150,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Vollkornwrap",
            "amount": 2,
            "unit": "Stk",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Babyspinat",
            "amount": 60,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Tomaten",
            "amount": 100,
            "unit": "g",
            "category": "Obst & Gemüse"
          }
        ],
        "carbs": 50,
        "fat": 21
      },
      {
        "id": "meal-mash-almond-cottage",
        "name": "Kartoffelpüree mit Mandelmilch & körnigem Frischkäse",
        "category": "Hauptmahlzeit",
        "calories": 620,
        "protein": 44,
        "prepNote": "Kartoffeln weich kochen, mit warmer Mandelmilch stampfen, körnigen Frischkäse cremig unterheben und mit Muskat, Salz & Schnittlauch abschmecken.",
        "ingredients": [
          {
            "name": "Kartoffeln (mehlig)",
            "amount": 500,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Mandelmilch (ungesüßt)",
            "amount": 150,
            "unit": "ml",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Körniger Frischkäse (Cottage Cheese)",
            "amount": 300,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Frischer Schnittlauch",
            "amount": 1,
            "unit": "Bund",
            "category": "Obst & Gemüse"
          }
        ],
        "carbs": 82,
        "fat": 13
      },
      {
        "id": "meal-oven-chicken-veggies",
        "name": "Ofen-Hähnchenbruststreifen mit Gemüse & Kartoffelspalten",
        "category": "Hauptmahlzeit",
        "calories": 680,
        "protein": 58,
        "prepNote": "Hähnchenstreifen mit Paprika, Gewürzen und wenig Öl mischen; gemeinsam mit Kartoffelspalten, Paprika und Zucchini 22 Min. bei 200 °C backen.",
        "ingredients": [
          {
            "name": "Hähnchenbrustfilet",
            "amount": 220,
            "unit": "g",
            "category": "Fleisch & Fisch"
          },
          {
            "name": "Kartoffeln (festkochend)",
            "amount": 350,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Paprika",
            "amount": 1,
            "unit": "Stk",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Zucchini",
            "amount": 180,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Olivenöl",
            "amount": 10,
            "unit": "ml",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 75,
        "fat": 15
      },
      {
        "id": "meal-beef-rice-bowl",
        "name": "Rinderhack-Reis-Bowl mit Brokkoli & Joghurt-Knoblauch-Dip",
        "category": "Hauptmahlzeit",
        "calories": 760,
        "protein": 54,
        "prepNote": "Mageres Rinderhack scharf anbraten, mit Basmatireis, gedämpftem Brokkoli und gewürztem griechischem Joghurt servieren.",
        "ingredients": [
          {
            "name": "Rinderhackfleisch (mager)",
            "amount": 200,
            "unit": "g",
            "category": "Fleisch & Fisch"
          },
          {
            "name": "Basmatireis (trocken)",
            "amount": 100,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Brokkoli",
            "amount": 200,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Griechischer Joghurt (fettarm)",
            "amount": 120,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Passierte Tomaten",
            "amount": 100,
            "unit": "ml",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 92,
        "fat": 18
      },
      {
        "id": "meal-tuna-chickpea-salad",
        "name": "Thunfisch-Kichererbsen-Salat mit Zitronen-Skyr-Dressing",
        "category": "Hauptmahlzeit",
        "calories": 610,
        "protein": 48,
        "prepNote": "Thunfisch im eigenen Saft mit Kichererbsen, Gurke, Tomaten und einem schnellen Zitronen-Skyr-Dressing mischen.",
        "ingredients": [
          {
            "name": "Thunfisch (im eigenen Saft)",
            "amount": 150,
            "unit": "g",
            "category": "Fleisch & Fisch"
          },
          {
            "name": "Kichererbsen (gekocht/Dose)",
            "amount": 200,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Skyr natur",
            "amount": 120,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Salatgurke",
            "amount": 150,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Tomaten",
            "amount": 150,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Olivenöl",
            "amount": 10,
            "unit": "ml",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 58,
        "fat": 20
      },
      {
        "id": "meal-salmon-sweetpotato",
        "name": "Ofen-Lachsfilet mit Süßkartoffel & Kräuterquark",
        "category": "Hauptmahlzeit",
        "calories": 710,
        "protein": 46,
        "prepNote": "Süßkartoffelwürfel und grüne Bohnen im Ofen rösten, Lachs die letzten 12 Min. mitgaren und mit Magerquark-Kräuterdip servieren.",
        "ingredients": [
          {
            "name": "Lachsfilet",
            "amount": 180,
            "unit": "g",
            "category": "Fleisch & Fisch"
          },
          {
            "name": "Süßkartoffeln",
            "amount": 300,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Grüne Bohnen",
            "amount": 180,
            "unit": "g",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Magerquark",
            "amount": 150,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          }
        ],
        "carbs": 74,
        "fat": 25
      },
      {
        "id": "meal-quark-choco-crunch",
        "name": "Magerquark-Schoko-Crunch mit Whey & Mandeln",
        "category": "Snack",
        "calories": 380,
        "protein": 42,
        "prepNote": "Magerquark mit etwas Wasser und Schoko-Whey glatt rühren, mit Haferflocken und gehackten Mandeln toppen.",
        "ingredients": [
          {
            "name": "Magerquark",
            "amount": 250,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Whey Protein (Schoko)",
            "amount": 20,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Haferflocken",
            "amount": 25,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Mandeln",
            "amount": 15,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 28,
        "fat": 11
      },
      {
        "id": "meal-skyr-apple-cinnamon",
        "name": "Skyr-Apfel-Zimt-Bowl mit Walnüssen",
        "category": "Snack",
        "calories": 340,
        "protein": 30,
        "prepNote": "Skyr mit Zimt verrühren, gewürfelten Apfel, Honig und Walnüsse darübergeben.",
        "ingredients": [
          {
            "name": "Skyr natur",
            "amount": 250,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Apfel",
            "amount": 1,
            "unit": "Stk",
            "category": "Obst & Gemüse"
          },
          {
            "name": "Walnüsse",
            "amount": 15,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Honig",
            "amount": 10,
            "unit": "g",
            "category": "Vorrat & Trockenwaren"
          }
        ],
        "carbs": 35,
        "fat": 10
      },
      {
        "id": "meal-ricecakes-turkey-cottage",
        "name": "Körniger Frischkäse auf Reiswaffeln mit Putenbrust",
        "category": "Snack",
        "calories": 290,
        "protein": 31,
        "prepNote": "Reiswaffeln mit körnigem Frischkäse bestreichen, Putenbrust und Gurkenscheiben darauflegen, pfeffern.",
        "ingredients": [
          {
            "name": "Reiswaffeln",
            "amount": 3,
            "unit": "Stk",
            "category": "Vorrat & Trockenwaren"
          },
          {
            "name": "Körniger Frischkäse (Cottage Cheese)",
            "amount": 150,
            "unit": "g",
            "category": "Milchprodukte & Eier"
          },
          {
            "name": "Putenbrust-Aufschnitt",
            "amount": 60,
            "unit": "g",
            "category": "Fleisch & Fisch"
          },
          {
            "name": "Salatgurke",
            "amount": 80,
            "unit": "g",
            "category": "Obst & Gemüse"
          }
        ],
        "carbs": 28,
        "fat": 6
      }
    ],
    "mealPlan": {
      "mon": [
        {
          "instanceId": "mp-mon-1",
          "templateId": "meal-banana-blueberry-cake",
          "slot": "Frühstück",
          "name": "Gebackener Bananen-Blaubeer-Proteinkuchen mit griechischem Joghurt",
          "calories": 540,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Reife Banane",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Blaubeeren",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Haferflocken",
              "amount": 60,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Whey Protein (Vanille)",
              "amount": 30,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Ei",
              "amount": 1,
              "unit": "Stk",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 180,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            }
          ],
          "carbs": 72,
          "fat": 10
        },
        {
          "instanceId": "mp-mon-2",
          "templateId": "meal-oven-chicken-veggies",
          "slot": "Hauptmahlzeit",
          "name": "Ofen-Hähnchenbruststreifen mit Gemüse & Kartoffelspalten",
          "calories": 680,
          "protein": 58,
          "completed": false,
          "ingredients": [
            {
              "name": "Hähnchenbrustfilet",
              "amount": 220,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Kartoffeln (festkochend)",
              "amount": 350,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Paprika",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Zucchini",
              "amount": 180,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Olivenöl",
              "amount": 10,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 75,
          "fat": 15
        },
        {
          "instanceId": "mp-mon-3",
          "templateId": "meal-mash-almond-cottage",
          "slot": "Hauptmahlzeit",
          "name": "Kartoffelpüree mit Mandelmilch & körnigem Frischkäse",
          "calories": 620,
          "protein": 44,
          "completed": false,
          "ingredients": [
            {
              "name": "Kartoffeln (mehlig)",
              "amount": 500,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Mandelmilch (ungesüßt)",
              "amount": 150,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 300,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Frischer Schnittlauch",
              "amount": 1,
              "unit": "Bund",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 82,
          "fat": 13
        },
        {
          "instanceId": "mp-mon-4",
          "templateId": "meal-quark-choco-crunch",
          "slot": "Snack",
          "name": "Magerquark-Schoko-Crunch mit Whey & Mandeln",
          "calories": 380,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Magerquark",
              "amount": 250,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Whey Protein (Schoko)",
              "amount": 20,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Haferflocken",
              "amount": 25,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Mandeln",
              "amount": 15,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 28,
          "fat": 11
        }
      ],
      "tue": [
        {
          "instanceId": "mp-tue-1",
          "templateId": "meal-overnight-oats-quark",
          "slot": "Frühstück",
          "name": "Protein-Overnight-Oats mit Magerquark & Beeren",
          "calories": 520,
          "protein": 44,
          "completed": false,
          "ingredients": [
            {
              "name": "Haferflocken",
              "amount": 70,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Magerquark",
              "amount": 200,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Whey Protein (Vanille)",
              "amount": 20,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Mandelmilch (ungesüßt)",
              "amount": 150,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Beerenmix",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Chiasamen",
              "amount": 10,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 62,
          "fat": 10
        },
        {
          "instanceId": "mp-tue-2",
          "templateId": "meal-beef-rice-bowl",
          "slot": "Hauptmahlzeit",
          "name": "Rinderhack-Reis-Bowl mit Brokkoli & Joghurt-Knoblauch-Dip",
          "calories": 760,
          "protein": 54,
          "completed": false,
          "ingredients": [
            {
              "name": "Rinderhackfleisch (mager)",
              "amount": 200,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Basmatireis (trocken)",
              "amount": 100,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Brokkoli",
              "amount": 200,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 120,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Passierte Tomaten",
              "amount": 100,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 92,
          "fat": 18
        },
        {
          "instanceId": "mp-tue-3",
          "templateId": "meal-tuna-chickpea-salad",
          "slot": "Hauptmahlzeit",
          "name": "Thunfisch-Kichererbsen-Salat mit Zitronen-Skyr-Dressing",
          "calories": 610,
          "protein": 48,
          "completed": false,
          "ingredients": [
            {
              "name": "Thunfisch (im eigenen Saft)",
              "amount": 150,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Kichererbsen (gekocht/Dose)",
              "amount": 200,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Skyr natur",
              "amount": 120,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Salatgurke",
              "amount": 150,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Tomaten",
              "amount": 150,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Olivenöl",
              "amount": 10,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 58,
          "fat": 20
        },
        {
          "instanceId": "mp-tue-4",
          "templateId": "meal-skyr-apple-cinnamon",
          "slot": "Snack",
          "name": "Skyr-Apfel-Zimt-Bowl mit Walnüssen",
          "calories": 340,
          "protein": 30,
          "completed": false,
          "ingredients": [
            {
              "name": "Skyr natur",
              "amount": 250,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Apfel",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Walnüsse",
              "amount": 15,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Honig",
              "amount": 10,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 35,
          "fat": 10
        }
      ],
      "wed": [
        {
          "instanceId": "mp-wed-1",
          "templateId": "meal-egg-cottage-wrap",
          "slot": "Frühstück",
          "name": "Rührei-Vollkornwrap mit körnigem Frischkäse & Spinat",
          "calories": 560,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Eier",
              "amount": 3,
              "unit": "Stk",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Vollkornwrap",
              "amount": 2,
              "unit": "Stk",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Babyspinat",
              "amount": 60,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Tomaten",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 50,
          "fat": 21
        },
        {
          "instanceId": "mp-wed-2",
          "templateId": "meal-salmon-sweetpotato",
          "slot": "Hauptmahlzeit",
          "name": "Ofen-Lachsfilet mit Süßkartoffel & Kräuterquark",
          "calories": 710,
          "protein": 46,
          "completed": false,
          "ingredients": [
            {
              "name": "Lachsfilet",
              "amount": 180,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Süßkartoffeln",
              "amount": 300,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Grüne Bohnen",
              "amount": 180,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Magerquark",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            }
          ],
          "carbs": 74,
          "fat": 25
        },
        {
          "instanceId": "mp-wed-3",
          "templateId": "meal-oven-chicken-veggies",
          "slot": "Hauptmahlzeit",
          "name": "Ofen-Hähnchenbruststreifen mit Gemüse & Kartoffelspalten",
          "calories": 680,
          "protein": 58,
          "completed": false,
          "ingredients": [
            {
              "name": "Hähnchenbrustfilet",
              "amount": 220,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Kartoffeln (festkochend)",
              "amount": 350,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Paprika",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Zucchini",
              "amount": 180,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Olivenöl",
              "amount": 10,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 75,
          "fat": 15
        },
        {
          "instanceId": "mp-wed-4",
          "templateId": "meal-quark-choco-crunch",
          "slot": "Snack",
          "name": "Magerquark-Schoko-Crunch mit Whey & Mandeln",
          "calories": 380,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Magerquark",
              "amount": 250,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Whey Protein (Schoko)",
              "amount": 20,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Haferflocken",
              "amount": 25,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Mandeln",
              "amount": 15,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 28,
          "fat": 11
        }
      ],
      "thu": [
        {
          "instanceId": "mp-thu-1",
          "templateId": "meal-banana-blueberry-cake",
          "slot": "Frühstück",
          "name": "Gebackener Bananen-Blaubeer-Proteinkuchen mit griechischem Joghurt",
          "calories": 540,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Reife Banane",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Blaubeeren",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Haferflocken",
              "amount": 60,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Whey Protein (Vanille)",
              "amount": 30,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Ei",
              "amount": 1,
              "unit": "Stk",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 180,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            }
          ],
          "carbs": 72,
          "fat": 10
        },
        {
          "instanceId": "mp-thu-2",
          "templateId": "meal-mash-almond-cottage",
          "slot": "Hauptmahlzeit",
          "name": "Kartoffelpüree mit Mandelmilch & körnigem Frischkäse",
          "calories": 620,
          "protein": 44,
          "completed": false,
          "ingredients": [
            {
              "name": "Kartoffeln (mehlig)",
              "amount": 500,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Mandelmilch (ungesüßt)",
              "amount": 150,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 300,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Frischer Schnittlauch",
              "amount": 1,
              "unit": "Bund",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 82,
          "fat": 13
        },
        {
          "instanceId": "mp-thu-3",
          "templateId": "meal-beef-rice-bowl",
          "slot": "Hauptmahlzeit",
          "name": "Rinderhack-Reis-Bowl mit Brokkoli & Joghurt-Knoblauch-Dip",
          "calories": 760,
          "protein": 54,
          "completed": false,
          "ingredients": [
            {
              "name": "Rinderhackfleisch (mager)",
              "amount": 200,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Basmatireis (trocken)",
              "amount": 100,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Brokkoli",
              "amount": 200,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 120,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Passierte Tomaten",
              "amount": 100,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 92,
          "fat": 18
        },
        {
          "instanceId": "mp-thu-4",
          "templateId": "meal-ricecakes-turkey-cottage",
          "slot": "Snack",
          "name": "Körniger Frischkäse auf Reiswaffeln mit Putenbrust",
          "calories": 290,
          "protein": 31,
          "completed": false,
          "ingredients": [
            {
              "name": "Reiswaffeln",
              "amount": 3,
              "unit": "Stk",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Putenbrust-Aufschnitt",
              "amount": 60,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Salatgurke",
              "amount": 80,
              "unit": "g",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 28,
          "fat": 6
        }
      ],
      "fri": [
        {
          "instanceId": "mp-fri-1",
          "templateId": "meal-overnight-oats-quark",
          "slot": "Frühstück",
          "name": "Protein-Overnight-Oats mit Magerquark & Beeren",
          "calories": 520,
          "protein": 44,
          "completed": false,
          "ingredients": [
            {
              "name": "Haferflocken",
              "amount": 70,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Magerquark",
              "amount": 200,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Whey Protein (Vanille)",
              "amount": 20,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Mandelmilch (ungesüßt)",
              "amount": 150,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Beerenmix",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Chiasamen",
              "amount": 10,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 62,
          "fat": 10
        },
        {
          "instanceId": "mp-fri-2",
          "templateId": "meal-oven-chicken-veggies",
          "slot": "Hauptmahlzeit",
          "name": "Ofen-Hähnchenbruststreifen mit Gemüse & Kartoffelspalten",
          "calories": 680,
          "protein": 58,
          "completed": false,
          "ingredients": [
            {
              "name": "Hähnchenbrustfilet",
              "amount": 220,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Kartoffeln (festkochend)",
              "amount": 350,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Paprika",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Zucchini",
              "amount": 180,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Olivenöl",
              "amount": 10,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 75,
          "fat": 15
        },
        {
          "instanceId": "mp-fri-3",
          "templateId": "meal-tuna-chickpea-salad",
          "slot": "Hauptmahlzeit",
          "name": "Thunfisch-Kichererbsen-Salat mit Zitronen-Skyr-Dressing",
          "calories": 610,
          "protein": 48,
          "completed": false,
          "ingredients": [
            {
              "name": "Thunfisch (im eigenen Saft)",
              "amount": 150,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Kichererbsen (gekocht/Dose)",
              "amount": 200,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Skyr natur",
              "amount": 120,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Salatgurke",
              "amount": 150,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Tomaten",
              "amount": 150,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Olivenöl",
              "amount": 10,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 58,
          "fat": 20
        },
        {
          "instanceId": "mp-fri-4",
          "templateId": "meal-skyr-apple-cinnamon",
          "slot": "Snack",
          "name": "Skyr-Apfel-Zimt-Bowl mit Walnüssen",
          "calories": 340,
          "protein": 30,
          "completed": false,
          "ingredients": [
            {
              "name": "Skyr natur",
              "amount": 250,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Apfel",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Walnüsse",
              "amount": 15,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Honig",
              "amount": 10,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 35,
          "fat": 10
        }
      ],
      "sat": [
        {
          "instanceId": "mp-sat-1",
          "templateId": "meal-egg-cottage-wrap",
          "slot": "Frühstück",
          "name": "Rührei-Vollkornwrap mit körnigem Frischkäse & Spinat",
          "calories": 560,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Eier",
              "amount": 3,
              "unit": "Stk",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Vollkornwrap",
              "amount": 2,
              "unit": "Stk",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Babyspinat",
              "amount": 60,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Tomaten",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 50,
          "fat": 21
        },
        {
          "instanceId": "mp-sat-2",
          "templateId": "meal-salmon-sweetpotato",
          "slot": "Hauptmahlzeit",
          "name": "Ofen-Lachsfilet mit Süßkartoffel & Kräuterquark",
          "calories": 710,
          "protein": 46,
          "completed": false,
          "ingredients": [
            {
              "name": "Lachsfilet",
              "amount": 180,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Süßkartoffeln",
              "amount": 300,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Grüne Bohnen",
              "amount": 180,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Magerquark",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            }
          ],
          "carbs": 74,
          "fat": 25
        },
        {
          "instanceId": "mp-sat-3",
          "templateId": "meal-quark-choco-crunch",
          "slot": "Snack",
          "name": "Magerquark-Schoko-Crunch mit Whey & Mandeln",
          "calories": 380,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Magerquark",
              "amount": 250,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Whey Protein (Schoko)",
              "amount": 20,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Haferflocken",
              "amount": 25,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Mandeln",
              "amount": 15,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 28,
          "fat": 11
        }
      ],
      "sun": [
        {
          "instanceId": "mp-sun-1",
          "templateId": "meal-banana-blueberry-cake",
          "slot": "Frühstück",
          "name": "Gebackener Bananen-Blaubeer-Proteinkuchen mit griechischem Joghurt",
          "calories": 540,
          "protein": 42,
          "completed": false,
          "ingredients": [
            {
              "name": "Reife Banane",
              "amount": 1,
              "unit": "Stk",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Blaubeeren",
              "amount": 100,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Haferflocken",
              "amount": 60,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Whey Protein (Vanille)",
              "amount": 30,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Ei",
              "amount": 1,
              "unit": "Stk",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 180,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            }
          ],
          "carbs": 72,
          "fat": 10
        },
        {
          "instanceId": "mp-sun-2",
          "templateId": "meal-mash-almond-cottage",
          "slot": "Hauptmahlzeit",
          "name": "Kartoffelpüree mit Mandelmilch & körnigem Frischkäse",
          "calories": 620,
          "protein": 44,
          "completed": false,
          "ingredients": [
            {
              "name": "Kartoffeln (mehlig)",
              "amount": 500,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Mandelmilch (ungesüßt)",
              "amount": 150,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 300,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Frischer Schnittlauch",
              "amount": 1,
              "unit": "Bund",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 82,
          "fat": 13
        },
        {
          "instanceId": "mp-sun-3",
          "templateId": "meal-beef-rice-bowl",
          "slot": "Hauptmahlzeit",
          "name": "Rinderhack-Reis-Bowl mit Brokkoli & Joghurt-Knoblauch-Dip",
          "calories": 760,
          "protein": 54,
          "completed": false,
          "ingredients": [
            {
              "name": "Rinderhackfleisch (mager)",
              "amount": 200,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Basmatireis (trocken)",
              "amount": 100,
              "unit": "g",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Brokkoli",
              "amount": 200,
              "unit": "g",
              "category": "Obst & Gemüse"
            },
            {
              "name": "Griechischer Joghurt (fettarm)",
              "amount": 120,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Passierte Tomaten",
              "amount": 100,
              "unit": "ml",
              "category": "Vorrat & Trockenwaren"
            }
          ],
          "carbs": 92,
          "fat": 18
        },
        {
          "instanceId": "mp-sun-4",
          "templateId": "meal-ricecakes-turkey-cottage",
          "slot": "Snack",
          "name": "Körniger Frischkäse auf Reiswaffeln mit Putenbrust",
          "calories": 290,
          "protein": 31,
          "completed": false,
          "ingredients": [
            {
              "name": "Reiswaffeln",
              "amount": 3,
              "unit": "Stk",
              "category": "Vorrat & Trockenwaren"
            },
            {
              "name": "Körniger Frischkäse (Cottage Cheese)",
              "amount": 150,
              "unit": "g",
              "category": "Milchprodukte & Eier"
            },
            {
              "name": "Putenbrust-Aufschnitt",
              "amount": 60,
              "unit": "g",
              "category": "Fleisch & Fisch"
            },
            {
              "name": "Salatgurke",
              "amount": 80,
              "unit": "g",
              "category": "Obst & Gemüse"
            }
          ],
          "carbs": 28,
          "fat": 6
        }
      ]
    },
    "shoppingListState": {
      "checkedItems": {},
      "customItems": []
    }
  };

  let appState = null;

  const uiState = {
    activeTab: 'overview',
    selectedWeek: 1,
    selectedTrainingDay: getTodayDayId(true),
    selectedNutritionDay: getTodayDayId(false),
    editingExerciseId: null,
    libraryCategoryFilter: 'Alle',
    librarySearch: '',
    shoppingDayFilter: 'all',
    hideCheckedShopping: false
  };

  /* -------------------- Hilfsfunktionen -------------------- */

  function cloneDeep(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  }

  function getTodayDayId(clampToTrainingWeek) {
    const map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    const id = map[new Date().getDay()];
    if (clampToTrainingWeek && (id === 'sat' || id === 'sun')) {
      return 'mon';
    }
    return id;
  }

  function getWeekdayMeta(dayId) {
    return WEEKDAYS.find((d) => d.id === dayId) || WEEKDAYS[0];
  }

  function getWaveClass(wave) {
    if (wave === 'A') return 'wave-a';
    if (wave === 'B') return 'wave-b';
    if (wave === 'C') return 'wave-c';
    return 'wave-benchmark';
  }

  function getWaveDisplayTitle(weekObj) {
    if (weekObj.wave === 'BENCHMARK') return 'Woche 10 · BENCHMARK';
    return `Welle ${weekObj.wave} · ${weekObj.waveName}`;
  }

  function clampSliderCalories(val) {
    const n = Number(val) || 2800;
    return Math.min(3500, Math.max(2800, n));
  }

  function parseDurationSeconds(durationStr) {
    const clean = String(durationStr || '').trim();
    if (!clean) return 0;
    const parts = clean.split(':').map((p) => Number(p));
    if (parts.some((n) => Number.isNaN(n) || n < 0)) return 0;
    if (parts.length === 2) {
      return parts[0] * 60 + parts[1];
    }
    if (parts.length === 3) {
      return parts[0] * 3600 + parts[1] * 60 + parts[2];
    }
    return 0;
  }

  function computePace(distanceKm, durationStr) {
    const dist = Number(distanceKm);
    const secs = parseDurationSeconds(durationStr);
    if (!dist || dist <= 0 || !secs || secs <= 0) return '';
    const paceSec = Math.round(secs / dist);
    const min = Math.floor(paceSec / 60);
    const sec = paceSec % 60;
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  }

  function formatAmount(amount) {
    const num = Number(amount);
    if (Number.isNaN(num)) return '';
    return Number.isInteger(num) ? String(num) : String(Math.round(num * 10) / 10);
  }

  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3200);
  }

  function normalizeTrainingWeeks(rawWeeks) {
    const baseWeeks = cloneDeep(DEFAULT_DATA.trainingWeeks);
    if (!Array.isArray(rawWeeks) || rawWeeks.length !== 10) {
      return baseWeeks;
    }

    return baseWeeks.map((baseWeek, wIdx) => {
      const srcWeek = rawWeeks[wIdx];
      if (!srcWeek || !Array.isArray(srcWeek.days) || !Array.isArray(srcWeek.runs)) {
        return baseWeek;
      }

      const mergedDays = baseWeek.days.map((baseDay, dIdx) => {
        const srcDay = srcWeek.days.find((d) => d.id === baseDay.id) || srcWeek.days[dIdx];
        if (!srcDay || !Array.isArray(srcDay.phases)) return baseDay;

        const mergedPhases = baseDay.phases.map((basePhase, pIdx) => {
          const srcPhase = srcDay.phases.find((p) => p.id === basePhase.id) || srcDay.phases[pIdx];
          if (!srcPhase || !Array.isArray(srcPhase.exercises)) return basePhase;

          const mergedExercises = basePhase.exercises.map((baseEx, eIdx) => {
            const srcEx = srcPhase.exercises.find((e) => e.id === baseEx.id) || srcPhase.exercises[eIdx];
            if (!srcEx) return baseEx;

            let performance = srcEx.performance !== undefined ? String(srcEx.performance) : '';
            if (!performance && srcEx.targetValue !== undefined) {
              const unitLabel = srcEx.metricType === 'seconds' ? 'Sek.' : 'Wdh.';
              performance = `${srcEx.sets || 1}×${srcEx.targetValue} ${unitLabel}`;
            }

            const preservedName = srcEx.name && String(srcEx.name).trim()
              ? String(srcEx.name).trim()
              : baseEx.name;

            return {
              ...baseEx,
              name: preservedName,
              weightKg: srcEx.weightKg !== undefined && srcEx.weightKg !== null ? String(srcEx.weightKg) : '',
              performance,
              notes: srcEx.notes !== undefined && srcEx.notes !== null ? String(srcEx.notes) : '',
              completed: Boolean(srcEx.completed)
            };
          });

          return { ...basePhase, exercises: mergedExercises };
        });

        return { ...baseDay, phases: mergedPhases };
      });

      const mergedRuns = baseWeek.runs.map((baseRun, rIdx) => {
        const srcRun = srcWeek.runs.find((r) => r.id === baseRun.id) || srcWeek.runs[rIdx];
        if (!srcRun) return baseRun;
        return {
          ...baseRun,
          assignedDay: srcRun.assignedDay || baseRun.assignedDay,
          distanceKm: srcRun.distanceKm !== undefined ? srcRun.distanceKm : baseRun.distanceKm,
          duration: srcRun.duration !== undefined ? String(srcRun.duration) : '',
          pace: srcRun.pace !== undefined ? String(srcRun.pace) : '',
          avgHr: srcRun.avgHr !== undefined ? srcRun.avgHr : '',
          kneeCheck: Number(srcRun.kneeCheck) >= 1 && Number(srcRun.kneeCheck) <= 5 ? Number(srcRun.kneeCheck) : 1,
          notes: srcRun.notes !== undefined ? String(srcRun.notes) : baseRun.notes,
          completed: Boolean(srcRun.completed)
        };
      });

      return {
        ...baseWeek,
        days: mergedDays,
        runs: mergedRuns
      };
    });
  }

  function backfillMealMacros(meal, defaultLookup) {
    const fallback = defaultLookup.get(meal.templateId || meal.id);
    return {
      ...meal,
      calories: Number(meal.calories) || 0,
      protein: Number(meal.protein) || 0,
      carbs:
        meal.carbs !== undefined && meal.carbs !== null
          ? Number(meal.carbs) || 0
          : fallback
          ? fallback.carbs
          : 0,
      fat:
        meal.fat !== undefined && meal.fat !== null
          ? Number(meal.fat) || 0
          : fallback
          ? fallback.fat
          : 0
    };
  }

  function validateAndNormalizeState(raw) {
    if (!raw || typeof raw !== 'object') return null;

    const hasV2 = Array.isArray(raw.trainingWeeks) && raw.trainingWeeks.length > 0;
    const hasV1 = Boolean(raw.trainingWeek && Array.isArray(raw.trainingWeek.days));
    if (!hasV2 && !hasV1) return null;

    const defaultTemplateMap = new Map(
      DEFAULT_DATA.mealTemplates.map((t) => [t.id, t])
    );

    const rawGoals = raw.nutritionGoals || {};
    const templates = Array.isArray(raw.mealTemplates)
      ? cloneDeep(raw.mealTemplates).map((t) => backfillMealMacros(t, defaultTemplateMap))
      : cloneDeep(DEFAULT_DATA.mealTemplates);

    const mealPlan = raw.mealPlan && typeof raw.mealPlan === 'object'
      ? cloneDeep(raw.mealPlan)
      : cloneDeep(DEFAULT_DATA.mealPlan);

    WEEKDAYS.forEach((day) => {
      if (!Array.isArray(mealPlan[day.id])) {
        mealPlan[day.id] = [];
      } else {
        mealPlan[day.id] = mealPlan[day.id].map((m) => backfillMealMacros(m, defaultTemplateMap));
      }
    });

    const normalized = {
      version: 3,
      meta: cloneDeep(DEFAULT_DATA.meta),
      activeWeek: Number(raw.activeWeek) >= 1 && Number(raw.activeWeek) <= 10 ? Number(raw.activeWeek) : 1,
      nutritionGoals: {
        calories: clampSliderCalories(rawGoals.calories),
        protein: Number(rawGoals.protein) || 180,
        carbs: rawGoals.carbs !== undefined ? Number(rawGoals.carbs) || 340 : 340,
        fat: rawGoals.fat !== undefined ? Number(rawGoals.fat) || 80 : 80
      },
      trainingWeeks: hasV2
        ? normalizeTrainingWeeks(raw.trainingWeeks)
        : cloneDeep(DEFAULT_DATA.trainingWeeks),
      mealTemplates: templates,
      mealPlan,
      shoppingListState:
        raw.shoppingListState && typeof raw.shoppingListState === 'object'
          ? cloneDeep(raw.shoppingListState)
          : { checkedItems: {}, customItems: [] },
      _migratedFromOlder: !hasV2 && hasV1
    };

    if (!normalized.shoppingListState.checkedItems) {
      normalized.shoppingListState.checkedItems = {};
    }
    if (!Array.isArray(normalized.shoppingListState.customItems)) {
      normalized.shoppingListState.customItems = [];
    }

    return normalized;
  }

  function saveState() {
    try {
      const toStore = { ...appState };
      delete toStore._migratedFromOlder;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toStore));
    } catch (err) {
      console.error('Speichern in localStorage fehlgeschlagen:', err);
      showToast('Speichern im Browser fehlgeschlagen.', 'error');
    }
  }

  async function loadInitialState() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const valid = validateAndNormalizeState(parsed);
        if (valid) {
          const wasMigrated = valid._migratedFromOlder || Number(parsed.version || 1) < 3;
          delete valid._migratedFromOlder;
          if (wasMigrated) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
          }
          return valid;
        }
      } catch (err) {
        console.warn('Gespeicherter Stand unlesbar, lade Standarddaten.', err);
      }
    }

    if (window.location.protocol !== 'file:') {
      try {
        const res = await fetch('./data.json', { cache: 'no-store' });
        if (res.ok) {
          const json = await res.json();
          const valid = validateAndNormalizeState(json);
          if (valid) {
            delete valid._migratedFromOlder;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
            return valid;
          }
        }
      } catch (err) {
        // Fallback auf eingebetteten Datensatz
      }
    }

    const fallback = cloneDeep(DEFAULT_DATA);
    fallback.activeWeek = 1;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    } catch (err) {
      // ignore storage quota errors
    }
    return fallback;
  }

  /* -------------------- Berechnungen & Referenzwerte -------------------- */

  function getSelectedWeekObj() {
    const wk =
      appState.trainingWeeks.find((w) => w.weekNumber === uiState.selectedWeek) ||
      appState.trainingWeeks[0];
    uiState.selectedWeek = wk.weekNumber;
    return wk;
  }

  function getTrainingDayStats(day) {
    let total = 0;
    let done = 0;
    day.phases.forEach((phase) => {
      phase.exercises.forEach((ex) => {
        total += 1;
        if (ex.completed) done += 1;
      });
    });
    return { total, done, allDone: total > 0 && done === total };
  }

  function getWeekProgressStats(weekObj) {
    let totalExercises = 0;
    let doneExercises = 0;
    weekObj.days.forEach((d) => {
      const s = getTrainingDayStats(d);
      totalExercises += s.total;
      doneExercises += s.done;
    });
    const totalRuns = weekObj.runs.length;
    const doneRuns = weekObj.runs.filter((r) => r.completed).length;
    return { totalExercises, doneExercises, totalRuns, doneRuns };
  }

  /**
   * Sucht den zuletzt eingetragenen Referenzwert derselben Übung (oder desselben Übungsslots
   * nach Umbenennung) aus einer früheren Woche derselben Welle.
   */
  function getExerciseReference(currentWeek, exercise) {
    if (currentWeek.weekNumber <= 1) return null;
    const targetKey = exercise.compareBaseKey || exercise.baseKey;
    if (!targetKey) return null;

    for (let wNum = currentWeek.weekNumber - 1; wNum >= 1; wNum -= 1) {
      const prevWeek = appState.trainingWeeks.find((w) => w.weekNumber === wNum);
      if (!prevWeek) continue;
      if (!exercise.compareBaseKey && prevWeek.wave !== currentWeek.wave) continue;

      for (const day of prevWeek.days) {
        for (const phase of day.phases) {
          for (const prevEx of phase.exercises) {
            if (prevEx.baseKey !== targetKey) continue;
            const weightStr = String(prevEx.weightKg ?? '').trim();
            const perfStr = String(prevEx.performance ?? '').trim();
            const noteStr = String(prevEx.notes ?? '').trim();
            if (weightStr !== '' || perfStr !== '' || noteStr !== '') {
              return {
                weekNumber: prevWeek.weekNumber,
                name: prevEx.name,
                weightKg: weightStr,
                performance: perfStr,
                notes: noteStr
              };
            }
          }
        }
      }
    }
    return null;
  }

  function formatReferenceBadge(ref, currentExercise) {
    if (!ref) return '';
    const parts = [];
    if (ref.weightKg !== '') parts.push(`${ref.weightKg} kg`);
    if (ref.performance !== '') parts.push(ref.performance);
    if (parts.length === 0 && ref.notes !== '') parts.push(ref.notes);

    const diffName = ref.name && currentExercise && ref.name !== currentExercise.name;
    const prefix = diffName ? `Referenz W${ref.weekNumber} (${ref.name})` : `Referenz W${ref.weekNumber}`;
    return `${prefix}: ${parts.join(' · ')}`;
  }

  function getDayMacros(dayId) {
    const meals = appState.mealPlan[dayId] || [];
    return meals.reduce(
      (acc, meal) => {
        const kcal = Number(meal.calories) || 0;
        const protein = Number(meal.protein) || 0;
        const carbs = Number(meal.carbs) || 0;
        const fat = Number(meal.fat) || 0;
        acc.plannedKcal += kcal;
        acc.plannedProtein += protein;
        acc.plannedCarbs += carbs;
        acc.plannedFat += fat;
        if (meal.completed) {
          acc.achievedKcal += kcal;
          acc.achievedProtein += protein;
          acc.achievedCarbs += carbs;
          acc.achievedFat += fat;
        }
        return acc;
      },
      {
        plannedKcal: 0,
        plannedProtein: 0,
        plannedCarbs: 0,
        plannedFat: 0,
        achievedKcal: 0,
        achievedProtein: 0,
        achievedCarbs: 0,
        achievedFat: 0
      }
    );
  }

  function buildAggregatedShoppingItems(dayFilter) {
    const dayIds = dayFilter === 'all' ? WEEKDAYS.map((d) => d.id) : [dayFilter];
    const map = new Map();

    dayIds.forEach((dayId) => {
      const meals = appState.mealPlan[dayId] || [];
      meals.forEach((meal) => {
        const ingredients = Array.isArray(meal.ingredients) ? meal.ingredients : [];
        ingredients.forEach((ing) => {
          const name = String(ing.name || '').trim();
          if (!name) return;
          const unit = String(ing.unit || '').trim();
          const category = ing.category || 'Sonstiges';
          const amount = Number(ing.amount) || 0;
          const key = `${name.toLowerCase()}__${unit.toLowerCase()}`;

          if (map.has(key)) {
            const existing = map.get(key);
            existing.amount += amount;
          } else {
            map.set(key, {
              key,
              name,
              amount,
              unit,
              category,
              isCustom: false
            });
          }
        });
      });
    });

    (appState.shoppingListState.customItems || []).forEach((item) => {
      const key = `custom__${item.id}`;
      map.set(key, {
        key,
        id: item.id,
        name: item.name,
        amount: item.amount || 1,
        unit: item.unit || 'Stk',
        category: item.category || 'Sonstiges',
        isCustom: true
      });
    });

    return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }

  function updateHeaderAndBadges() {
    const goalsLabel = document.getElementById('header-goals-label');
    if (goalsLabel) {
      const g = appState.nutritionGoals;
      goalsLabel.textContent = `${g.calories} kcal · P ${g.protein}g · C ${g.carbs}g · F ${g.fat}g`;
    }

    const items = buildAggregatedShoppingItems(uiState.shoppingDayFilter);
    const uncheckedCount = items.filter(
      (item) => !appState.shoppingListState.checkedItems[item.key]
    ).length;
    const badge = document.getElementById('shopping-count-badge');
    if (badge) {
      badge.textContent = String(uncheckedCount);
    }
  }

  function renderWeekSwitcher(selectedWeek) {
    const buttonsHtml = appState.trainingWeeks
      .map((wk) => {
        const wCls = getWaveClass(wk.wave);
        const isActive = wk.weekNumber === selectedWeek.weekNumber;
        const stats = getWeekProgressStats(wk);
        const allDone =
          stats.totalExercises > 0 &&
          stats.doneExercises === stats.totalExercises &&
          stats.doneRuns === stats.totalRuns;
        return `
          <button
            type="button"
            class="week-btn ${wCls} ${isActive ? 'is-active' : ''}"
            data-select-week="${wk.weekNumber}"
            title="Woche ${wk.weekNumber}: ${escapeHtml(wk.waveName)}"
          >
            <span class="week-btn-num">W${wk.weekNumber}${allDone ? ' ✓' : ''}</span>
            <span class="week-btn-wave">${escapeHtml(wk.waveName)}</span>
          </button>
        `;
      })
      .join('');

    const waveCls = getWaveClass(selectedWeek.wave);
    return `
      <div class="week-switcher-card">
        <div class="week-switcher-grid">
          ${buttonsHtml}
        </div>
        <div class="wave-info-bar">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="wave-badge ${waveCls}">Woche ${selectedWeek.weekNumber} · ${escapeHtml(getWaveDisplayTitle(selectedWeek))}</span>
            <strong>${escapeHtml(selectedWeek.subtitle)}</strong>
          </div>
          <span style="color:var(--text-muted);">${escapeHtml(selectedWeek.progressionHint)}</span>
        </div>
      </div>
    `;
  }

  /* -------------------- Rendering: Übersicht -------------------- */

  function renderOverview() {
    const container = document.getElementById('view-overview');
    const selectedWeek = getSelectedWeekObj();
    const days = selectedWeek.days;
    const runs = selectedWeek.runs;

    const strongDays = days.filter((d) => d.type === 'Strong');
    const fitDays = days.filter((d) => d.type === 'Fit');
    const strongDone = strongDays.filter((d) => getTrainingDayStats(d).allDone).length;
    const fitDone = fitDays.filter((d) => getTrainingDayStats(d).allDone).length;
    const runsDone = runs.filter((r) => r.completed).length;

    const todayId = getTodayDayId(false);
    const todayMacros = getDayMacros(todayId);
    const goals = appState.nutritionGoals;

    const cardsHtml = WEEKDAYS.map((wd) => {
      const trainingDay = days.find((d) => d.id === wd.id);
      const dayRuns = runs.filter((r) => r.assignedDay === wd.id);
      const macros = getDayMacros(wd.id);
      const meals = appState.mealPlan[wd.id] || [];
      const mealsDone = meals.filter((m) => m.completed).length;
      const isToday = wd.id === todayId;

      let workoutHtml = '';
      if (trainingDay) {
        const stats = getTrainingDayStats(trainingDay);
        const typeCls = trainingDay.type.toLowerCase();
        workoutHtml += `
          <div class="overview-workout-box type-${typeCls}">
            <div class="overview-box-row">
              <span class="type-badge ${typeCls}">${escapeHtml(trainingDay.type)}</span>
              <span class="tabular">${stats.done}/${stats.total} Übungen</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(trainingDay.focus)}</div>
          </div>
        `;
      } else {
        workoutHtml += `
          <div class="overview-workout-box">
            <div class="overview-box-row">
              <span class="type-badge rest">Regeneration</span>
              <span style="font-size:0.78rem;color:var(--text-muted);">Kein Kraft/Fit</span>
            </div>
          </div>
        `;
      }

      dayRuns.forEach((run) => {
        workoutHtml += `
          <div class="overview-workout-box type-zone2">
            <div class="overview-box-row">
              <span class="type-badge zone2">Zone 2</span>
              <span class="tabular">${run.completed ? '✓ Erledigt' : `${escapeHtml(run.distanceKm)} km`}</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(run.title)}</div>
          </div>
        `;
      });

      const kcalPct = Math.min(100, Math.round((macros.plannedKcal / goals.calories) * 100));
      const protPct = Math.min(100, Math.round((macros.plannedProtein / goals.protein) * 100));
      const carbsPct = Math.min(100, Math.round((macros.plannedCarbs / goals.carbs) * 100));
      const fatPct = Math.min(100, Math.round((macros.plannedFat / goals.fat) * 100));

      return `
        <article class="day-overview-card ${isToday ? 'is-today' : ''}">
          <div class="day-overview-top">
            <div class="day-overview-name">
              <span>${escapeHtml(wd.label)}</span>
              ${isToday ? '<span class="today-pill">Heute</span>' : ''}
            </div>
            <span style="font-size:0.78rem;color:var(--text-muted);">${mealsDone}/${meals.length} Mahlzeiten</span>
          </div>

          ${workoutHtml}

          <div>
            <div class="overview-box-row" style="margin-bottom:4px;">
              <span style="color:var(--text-muted);">Geplant</span>
              <span class="tabular"><strong>${macros.plannedKcal}</strong> kcal</span>
            </div>
            <div class="overview-box-row" style="margin-bottom:6px;font-size:0.77rem;color:var(--text-muted);">
              <span>P ${macros.plannedProtein}g · C ${macros.plannedCarbs}g · F ${macros.plannedFat}g</span>
            </div>
            <div class="progress-track" style="height:6px;margin-bottom:4px;" title="Kalorien">
              <div class="progress-fill-achieved kcal" style="width:${kcalPct}%"></div>
            </div>
            <div class="progress-track" style="height:6px;margin-bottom:4px;" title="Protein">
              <div class="progress-fill-achieved protein" style="width:${protPct}%"></div>
            </div>
            <div class="progress-track" style="height:6px;margin-bottom:4px;" title="Carbs">
              <div class="progress-fill-achieved carbs" style="width:${carbsPct}%"></div>
            </div>
            <div class="progress-track" style="height:6px;" title="Fette">
              <div class="progress-fill-achieved fat" style="width:${fatPct}%"></div>
            </div>
          </div>

          <div class="overview-actions">
            ${
              trainingDay
                ? `<button type="button" class="btn btn-small btn-secondary" data-jump-training="${wd.id}">Training</button>`
                : dayRuns.length > 0
                ? `<button type="button" class="btn btn-small btn-secondary" data-jump-training="mon">Lauf öffnen</button>`
                : ''
            }
            <button type="button" class="btn btn-small btn-secondary" data-jump-nutrition="${wd.id}">Essen</button>
          </div>
        </article>
      `;
    }).join('');

    const runSummaryHint =
      selectedWeek.weekNumber === 10
        ? '4 km Auslaufen + 5 km / 8 km Benchmark'
        : `${runs[0].targetDistanceKm} km Mi + ${runs[1].targetDistanceKm} km Sa`;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">10-Wochen-Übersicht (ATÓRA-Blocksystem)</h2>
          <p class="section-sub">Wähle eine Woche (1–10) für Strong, Fit und Zone 2 sowie tägliche Makros (Protein, Carbs, Fette).</p>
        </div>
      </div>

      ${renderWeekSwitcher(selectedWeek)}

      <div class="overview-stats-grid">
        <div class="stat-card accent-strong">
          <span class="stat-label">Strong · Woche ${selectedWeek.weekNumber}</span>
          <span class="stat-value">${strongDone} / ${strongDays.length}</span>
          <span class="stat-hint">Mo / Mi / Fr (3–3–2 Split)</span>
        </div>
        <div class="stat-card accent-fit">
          <span class="stat-label">Fit · Woche ${selectedWeek.weekNumber}</span>
          <span class="stat-value">${fitDone} / ${fitDays.length}</span>
          <span class="stat-hint">Di / Do (3–3–2 Split)</span>
        </div>
        <div class="stat-card accent-zone2">
          <span class="stat-label">Zone 2 Läufe · W${selectedWeek.weekNumber}</span>
          <span class="stat-value">${runsDone} / ${runs.length}</span>
          <span class="stat-hint">${escapeHtml(runSummaryHint)}</span>
        </div>
        <div class="stat-card accent-protein">
          <span class="stat-label">Heute (${escapeHtml(getWeekdayMeta(todayId).label)})</span>
          <span class="stat-value">${todayMacros.achievedKcal} / ${goals.calories} kcal</span>
          <span class="stat-hint">P ${todayMacros.achievedProtein}/${goals.protein}g · C ${todayMacros.achievedCarbs}/${goals.carbs}g · F ${todayMacros.achievedFat}/${goals.fat}g</span>
        </div>
      </div>

      <div class="week-overview-grid">
        ${cardsHtml}
      </div>
    `;
  }

  /* -------------------- Rendering: Training -------------------- */

  function renderTraining() {
    const container = document.getElementById('view-training');
    const selectedWeek = getSelectedWeekObj();
    const days = selectedWeek.days;
    const selectedDay = days.find((d) => d.id === uiState.selectedTrainingDay) || days[0];
    uiState.selectedTrainingDay = selectedDay.id;

    const pillsHtml = days
      .map((day) => {
        const stats = getTrainingDayStats(day);
        const typeCls = day.type.toLowerCase();
        const isActive = day.id === selectedDay.id;
        return `
          <button type="button" class="day-pill ${isActive ? `is-active ${typeCls}` : ''}" data-select-training-day="${day.id}">
            <span class="day-pill-dot ${typeCls} ${stats.allDone ? 'done' : ''}"></span>
            <span>${escapeHtml(day.label)}</span>
            <span class="type-badge ${typeCls}">${escapeHtml(day.type)}</span>
            <span class="tabular" style="font-size:0.78rem;color:var(--text-muted);">${stats.done}/${stats.total}</span>
          </button>
        `;
      })
      .join('');

    const dayStats = getTrainingDayStats(selectedDay);
    const typeCls = selectedDay.type.toLowerCase();

    const phasesHtml = selectedDay.phases
      .map((phase) => {
        const phaseDone = phase.exercises.filter((e) => e.completed).length;
        const rowsHtml = phase.exercises
          .map((ex) => {
            const ref = getExerciseReference(selectedWeek, ex);
            const refText = formatReferenceBadge(ref, ex);
            const isEditingName = uiState.editingExerciseId === ex.id;

            const titleBlockHtml = isEditingName
              ? `
                <div class="exercise-name-edit-bar">
                  <input
                    type="text"
                    class="input-compact"
                    id="edit-ex-name-input-${ex.id}"
                    data-ex-name-input="${ex.id}"
                    data-week-num="${selectedWeek.weekNumber}"
                    data-day-id="${selectedDay.id}"
                    data-phase-id="${phase.id}"
                    data-ex-id="${ex.id}"
                    value="${escapeHtml(ex.name)}"
                  />
                  <button
                    type="button"
                    class="btn btn-small btn-primary"
                    data-ex-action="saveName"
                    data-week-num="${selectedWeek.weekNumber}"
                    data-day-id="${selectedDay.id}"
                    data-phase-id="${phase.id}"
                    data-ex-id="${ex.id}"
                  >Speichern</button>
                  <button
                    type="button"
                    class="btn btn-small btn-ghost"
                    data-ex-action="cancelName"
                  >Abbrechen</button>
                </div>
              `
              : `
                <div class="exercise-title-group">
                  <span class="exercise-title">${escapeHtml(ex.name)}</span>
                  <button
                    type="button"
                    class="btn-edit-ex-name"
                    data-ex-action="editName"
                    data-ex-id="${ex.id}"
                    title="Übungsnamen bearbeiten oder durch ähnliche Variante ersetzen"
                  >✎ Bearbeiten</button>
                </div>
              `;

            return `
              <div class="exercise-row ${ex.completed ? 'is-done' : ''}" data-exercise-id="${ex.id}">
                <input
                  type="checkbox"
                  class="check-control"
                  aria-label="${escapeHtml(ex.name)} erledigt"
                  data-ex-action="toggle"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-day-id="${selectedDay.id}"
                  data-phase-id="${phase.id}"
                  data-ex-id="${ex.id}"
                  ${ex.completed ? 'checked' : ''}
                />
                <div class="exercise-content">
                  <div class="exercise-title-row">
                    <div style="flex:1;min-width:220px;">
                      ${titleBlockHtml}
                      <div class="exercise-prescription">Vorgabe: ${escapeHtml(ex.prescription)}</div>
                    </div>
                    ${refText ? `<span class="exercise-ref-badge">${escapeHtml(refText)}</span>` : ''}
                  </div>
                  <div class="exercise-inputs">
                    <div class="mini-field">
                      <span class="mini-label">Gewicht (kg)</span>
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        class="input-compact tabular"
                        placeholder="kg"
                        value="${escapeHtml(ex.weightKg)}"
                        data-ex-action="weightKg"
                        data-week-num="${selectedWeek.weekNumber}"
                        data-day-id="${selectedDay.id}"
                        data-phase-id="${phase.id}"
                        data-ex-id="${ex.id}"
                      />
                    </div>
                    <div class="mini-field">
                      <span class="mini-label">Wdh. / Runden / Zeit</span>
                      <input
                        type="text"
                        class="input-compact tabular"
                        placeholder="${escapeHtml(ex.prescription)}"
                        value="${escapeHtml(ex.performance)}"
                        data-ex-action="performance"
                        data-week-num="${selectedWeek.weekNumber}"
                        data-day-id="${selectedDay.id}"
                        data-phase-id="${phase.id}"
                        data-ex-id="${ex.id}"
                      />
                    </div>
                    <div class="mini-field mini-field-notes">
                      <span class="mini-label">Notiz</span>
                      <input
                        type="text"
                        class="input-compact"
                        placeholder="RPE, Zeit, Technik, Progression..."
                        value="${escapeHtml(ex.notes)}"
                        data-ex-action="notes"
                        data-week-num="${selectedWeek.weekNumber}"
                        data-day-id="${selectedDay.id}"
                        data-phase-id="${phase.id}"
                        data-ex-id="${ex.id}"
                      />
                    </div>
                  </div>
                </div>
              </div>
            `;
          })
          .join('');

        return `
          <div class="phase-card">
            <div class="phase-header">
              <div class="phase-header-left">
                <h3>${escapeHtml(phase.title)}</h3>
                ${phase.format ? `<span class="phase-format-pill">${escapeHtml(phase.format)}</span>` : ''}
              </div>
              <span class="phase-count tabular">${phaseDone} / ${phase.exercises.length} erledigt</span>
            </div>
            <div class="exercise-list">${rowsHtml}</div>
          </div>
        `;
      })
      .join('');

    const runsHtml = selectedWeek.runs
      .map((run) => {
        const dayOptions = WEEKDAYS.map(
          (wd) => `<option value="${wd.id}" ${run.assignedDay === wd.id ? 'selected' : ''}>${escapeHtml(wd.label)}</option>`
        ).join('');

        const kneeBtns = [1, 2, 3, 4, 5]
          .map(
            (val) => `
              <button
                type="button"
                class="knee-btn ${Number(run.kneeCheck) === val ? 'is-selected' : ''}"
                data-val="${val}"
                data-run-action="kneeCheck"
                data-week-num="${selectedWeek.weekNumber}"
                data-run-id="${run.id}"
              >${val}</button>
            `
          )
          .join('');

        return `
          <article class="run-card ${run.completed ? 'is-done' : ''}">
            <div class="run-card-head">
              <div>
                <span class="type-badge zone2">Zone 2 · W${selectedWeek.weekNumber}</span>
                <h3>${escapeHtml(run.title)}</h3>
              </div>
              <label class="run-check-wrap">
                <input
                  type="checkbox"
                  class="check-control"
                  data-run-action="toggle"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-run-id="${run.id}"
                  ${run.completed ? 'checked' : ''}
                />
                <span>Erledigt</span>
              </label>
            </div>

            <div class="run-grid">
              <div class="mini-field">
                <span class="mini-label">Geplanter Tag</span>
                <select class="input-compact" data-run-action="assignedDay" data-week-num="${selectedWeek.weekNumber}" data-run-id="${run.id}">
                  ${dayOptions}
                </select>
              </div>
              <div class="mini-field">
                <span class="mini-label">Distanz (km)</span>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  class="input-compact tabular"
                  value="${escapeHtml(run.distanceKm)}"
                  data-run-action="distanceKm"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-run-id="${run.id}"
                />
              </div>
              <div class="mini-field">
                <span class="mini-label">Dauer (mm:ss / hh:mm:ss)</span>
                <input
                  type="text"
                  class="input-compact tabular"
                  placeholder="34:00"
                  value="${escapeHtml(run.duration)}"
                  data-run-action="duration"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-run-id="${run.id}"
                />
              </div>
              <div class="mini-field">
                <span class="mini-label">Pace (min/km)</span>
                <input
                  type="text"
                  class="input-compact tabular"
                  id="pace-input-${run.id}"
                  placeholder="06:45"
                  value="${escapeHtml(run.pace)}"
                  data-run-action="pace"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-run-id="${run.id}"
                />
              </div>
              <div class="mini-field">
                <span class="mini-label">Durchschnittspuls (bpm)</span>
                <input
                  type="number"
                  min="60"
                  max="220"
                  class="input-compact tabular"
                  placeholder="142"
                  value="${escapeHtml(run.avgHr)}"
                  data-run-action="avgHr"
                  data-week-num="${selectedWeek.weekNumber}"
                  data-run-id="${run.id}"
                />
              </div>
            </div>

            <div>
              <span class="mini-label" style="display:block;font-size:0.72rem;color:var(--text-muted);font-weight:600;margin-bottom:6px;">
                Knie-Check (1–5)
              </span>
              <div class="knee-scale">${kneeBtns}</div>
              <div class="knee-caption">
                <span>1 = Schmerzfrei / top</span>
                <span>5 = Beschwerden / Pause</span>
              </div>
            </div>

            <div class="mini-field">
              <span class="mini-label">Lauf-Notiz (Knie, Gefühl, Strecke)</span>
              <input
                type="text"
                class="input-compact"
                placeholder="z. B. Knie komplett ruhig, lockerer Tritt..."
                value="${escapeHtml(run.notes)}"
                data-run-action="notes"
                data-week-num="${selectedWeek.weekNumber}"
                data-run-id="${run.id}"
              />
            </div>
          </article>
        `;
      })
      .join('');

    const runSubtitle =
      selectedWeek.weekNumber === 10
        ? 'Mittwoch 4 km Auslaufen & Samstag Lauf-Benchmark (5 km auf Zeit / 8 km Z2)'
        : `Mittwoch ${selectedWeek.runs[0].targetDistanceKm} km & Samstag ${selectedWeek.runs[1].targetDistanceKm} km Long Run`;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">Trainingsplan · ATÓRA 10-Wochen-Blocksystem</h2>
          <p class="section-sub">Übungen direkt über „✎ Bearbeiten“ anpassbar. Werte früherer Wellen erscheinen automatisch als Referenz.</p>
        </div>
      </div>

      ${renderWeekSwitcher(selectedWeek)}

      <div class="day-pills">${pillsHtml}</div>

      <div class="training-layout">
        <div>
          <div class="workout-banner ${typeCls}">
            <div>
              <span class="type-badge ${typeCls}">${escapeHtml(selectedDay.type)}</span>
              <h2>W${selectedWeek.weekNumber} · ${escapeHtml(selectedDay.label)} – ${escapeHtml(selectedDay.focus)}</h2>
              <p class="section-sub">${escapeHtml(getWaveDisplayTitle(selectedWeek))} · ${escapeHtml(selectedWeek.subtitle)}</p>
            </div>
            <div class="workout-progress-pill">${dayStats.done} / ${dayStats.total} Übungen</div>
          </div>
          ${phasesHtml}
        </div>

        <aside class="runs-column">
          <div class="section-header" style="margin-bottom:0;">
            <div>
              <h3 class="section-title" style="font-size:1.05rem;">Zone 2 Lauf-Tracker (W${selectedWeek.weekNumber})</h3>
              <p class="section-sub">${escapeHtml(runSubtitle)}</p>
            </div>
          </div>
          ${runsHtml}
        </aside>
      </div>
    `;
  }

  /* -------------------- Rendering: Ernährung -------------------- */

  function renderMacroMeterHtml(title, cssKey, achieved, planned, goal, unit) {
    const safeGoal = Math.max(1, Number(goal) || 1);
    const achievedPct = Math.min(100, Math.round((achieved / safeGoal) * 100));
    const plannedPct = Math.min(100, Math.round((planned / safeGoal) * 100));
    const unitSuffix = unit ? ` ${unit}` : '';

    return `
      <div>
        <div class="macro-meter-head">
          <span class="macro-meter-title">${escapeHtml(title)}</span>
          <span class="macro-meter-numbers">
            <strong>${achieved}${unitSuffix}</strong> erreicht · ${planned}${unitSuffix} geplant / <span id="goal-label-${cssKey}">${goal}${unitSuffix}</span> Ziel
          </span>
        </div>
        <div class="progress-track">
          <div class="progress-fill-planned ${cssKey}" style="width:${plannedPct}%"></div>
          <div class="progress-fill-achieved ${cssKey}" id="achieved-bar-${cssKey}" style="width:${achievedPct}%"></div>
        </div>
        <div class="macro-legend">
          <span>● Kräftig: abgehakt (${achievedPct}%)</span>
          <span>● Transparent: geplant (${plannedPct}%)</span>
        </div>
      </div>
    `;
  }

  function renderNutrition() {
    const container = document.getElementById('view-nutrition');
    const selectedDayId = uiState.selectedNutritionDay;
    const selectedWeekday = getWeekdayMeta(selectedDayId);
    const goals = appState.nutritionGoals;
    const macros = getDayMacros(selectedDayId);

    const pillsHtml = WEEKDAYS.map((wd) => {
      const m = getDayMacros(wd.id);
      const isActive = wd.id === selectedDayId;
      return `
        <button type="button" class="day-pill ${isActive ? 'is-active' : ''}" data-select-nutrition-day="${wd.id}">
          <span>${escapeHtml(wd.label)}</span>
          <span class="tabular" style="font-size:0.78rem;color:var(--text-muted);">${m.plannedKcal} kcal · P ${m.plannedProtein}g</span>
        </button>
      `;
    }).join('');

    const dayMeals = appState.mealPlan[selectedDayId] || [];

    const slotsHtml = MEAL_SLOTS.map((slot) => {
      const slotMeals = dayMeals.filter((m) => m.slot === slot);
      const listHtml =
        slotMeals.length > 0
          ? slotMeals
              .map(
                (meal) => `
                  <div class="meal-item ${meal.completed ? 'is-done' : ''}">
                    <input
                      type="checkbox"
                      class="check-control"
                      aria-label="${escapeHtml(meal.name)} gegessen"
                      data-meal-action="toggle"
                      data-day-id="${selectedDayId}"
                      data-instance-id="${meal.instanceId}"
                      ${meal.completed ? 'checked' : ''}
                    />
                    <div class="meal-item-body">
                      <div class="meal-item-name">${escapeHtml(meal.name)}</div>
                      <div class="meal-macro-pills">
                        <span class="macro-pill kcal">${meal.calories} kcal</span>
                        <span class="macro-pill protein">P ${meal.protein} g</span>
                        <span class="macro-pill carbs">C ${meal.carbs ?? 0} g</span>
                        <span class="macro-pill fat">F ${meal.fat ?? 0} g</span>
                      </div>
                    </div>
                    <div class="meal-item-actions">
                      <button
                        type="button"
                        class="btn btn-small btn-ghost"
                        data-meal-action="edit"
                        data-day-id="${selectedDayId}"
                        data-instance-id="${meal.instanceId}"
                      >Bearbeiten</button>
                      <button
                        type="button"
                        class="btn btn-small btn-ghost btn-danger-subtle"
                        data-meal-action="delete"
                        data-day-id="${selectedDayId}"
                        data-instance-id="${meal.instanceId}"
                        aria-label="Mahlzeit entfernen"
                      >✕</button>
                    </div>
                  </div>
                `
              )
              .join('')
          : `<div class="empty-state">Noch keine Mahlzeit für „${escapeHtml(slot)}“ geplant.</div>`;

      return `
        <div class="meal-slot-group">
          <h3 class="meal-slot-title">${escapeHtml(slot)}</h3>
          <div class="meal-card-list">${listHtml}</div>
        </div>
      `;
    }).join('');

    const categories = ['Alle', ...MEAL_SLOTS];
    const filterChips = categories
      .map(
        (cat) => `
          <button
            type="button"
            class="filter-chip ${uiState.libraryCategoryFilter === cat ? 'is-active' : ''}"
            data-library-filter="${cat}"
          >${escapeHtml(cat)}</button>
        `
      )
      .join('');

    const searchTerm = uiState.librarySearch.trim().toLowerCase();
    const filteredTemplates = appState.mealTemplates.filter((tpl) => {
      const catOk = uiState.libraryCategoryFilter === 'Alle' || tpl.category === uiState.libraryCategoryFilter;
      const searchOk =
        !searchTerm ||
        tpl.name.toLowerCase().includes(searchTerm) ||
        (tpl.prepNote || '').toLowerCase().includes(searchTerm);
      return catOk && searchOk;
    });

    const templatesHtml =
      filteredTemplates.length > 0
        ? filteredTemplates
            .map(
              (tpl) => `
                <article class="template-card">
                  <div class="template-card-top">
                    <div>
                      <div class="template-card-name">${escapeHtml(tpl.name)}</div>
                      <div class="meal-macro-pills">
                        <span class="macro-pill" style="background:rgba(255,255,255,0.07);color:var(--text-muted);">${escapeHtml(tpl.category)}</span>
                        <span class="macro-pill kcal">${tpl.calories} kcal</span>
                        <span class="macro-pill protein">P ${tpl.protein} g</span>
                        <span class="macro-pill carbs">C ${tpl.carbs ?? 0} g</span>
                        <span class="macro-pill fat">F ${tpl.fat ?? 0} g</span>
                      </div>
                    </div>
                  </div>
                  ${tpl.prepNote ? `<p class="template-prep">${escapeHtml(tpl.prepNote)}</p>` : ''}
                  <div class="template-actions">
                    <button
                      type="button"
                      class="btn btn-small btn-primary"
                      data-template-action="add-to-day"
                      data-template-id="${tpl.id}"
                    >+ Zu ${escapeHtml(selectedWeekday.shortLabel)}</button>
                    <div style="display:flex;gap:6px;">
                      <button
                        type="button"
                        class="btn btn-small btn-ghost"
                        data-template-action="edit"
                        data-template-id="${tpl.id}"
                      >Anpassen</button>
                      <button
                        type="button"
                        class="btn btn-small btn-ghost btn-danger-subtle"
                        data-template-action="delete"
                        data-template-id="${tpl.id}"
                        aria-label="Vorlage löschen"
                      >✕</button>
                    </div>
                  </div>
                </article>
              `
            )
            .join('')
        : `<div class="empty-state">Keine passenden Rezepte gefunden.</div>`;

    const sliderCalVal = clampSliderCalories(goals.calories);

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">Essensplaner &amp; Makros</h2>
          <p class="section-sub">Kalorien (2800–3500 kcal), Protein, Carbs und Fette pro Tag planen &amp; tracken.</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-new-meal-for-day">+ Eigene Mahlzeit für ${escapeHtml(selectedWeekday.label)}</button>
      </div>

      <div class="day-pills">${pillsHtml}</div>

      <div class="macro-bars-card">
        <div class="calorie-quick-bar">
          <div>
            <strong style="font-size:0.92rem;">Tages-Kalorienziel (2800–3500 kcal)</strong>
            <div style="font-size:0.78rem;color:var(--text-muted);">Per Slider oder direkt eingeben – alle Makro-Ziele sind anpassbar.</div>
          </div>
          <div class="calorie-quick-controls">
            <input
              type="range"
              id="quick-calories-slider"
              class="range-slider"
              min="2800"
              max="3500"
              step="50"
              value="${sliderCalVal}"
              aria-label="Kalorienziel Slider"
            />
            <input
              type="number"
              id="quick-calories-input"
              class="input-compact tabular"
              style="width:86px;"
              min="2800"
              max="3500"
              step="50"
              value="${goals.calories}"
              aria-label="Kalorienziel in kcal"
            />
            <button type="button" class="btn btn-small btn-secondary" id="btn-open-goals-inline">Makro-Ziele</button>
          </div>
        </div>

        <div class="macro-bars-grid">
          ${renderMacroMeterHtml(`Kalorien · ${selectedWeekday.label}`, 'kcal', macros.achievedKcal, macros.plannedKcal, goals.calories, 'kcal')}
          ${renderMacroMeterHtml(`Protein · ${selectedWeekday.label}`, 'protein', macros.achievedProtein, macros.plannedProtein, goals.protein, 'g')}
          ${renderMacroMeterHtml(`Kohlenhydrate (Carbs) · ${selectedWeekday.label}`, 'carbs', macros.achievedCarbs, macros.plannedCarbs, goals.carbs, 'g')}
          ${renderMacroMeterHtml(`Fette · ${selectedWeekday.label}`, 'fat', macros.achievedFat, macros.plannedFat, goals.fat, 'g')}
        </div>
      </div>

      <div class="nutrition-layout">
        <div class="card">
          <div class="section-header" style="margin-bottom:12px;">
            <h3 class="section-title" style="font-size:1.02rem;">Tagesplan · ${escapeHtml(selectedWeekday.label)}</h3>
            <span class="tabular" style="font-size:0.82rem;color:var(--text-muted);">${dayMeals.length} Mahlzeiten</span>
          </div>
          ${slotsHtml}
        </div>

        <aside class="card">
          <div class="section-header" style="margin-bottom:6px;">
            <div>
              <h3 class="section-title" style="font-size:1.02rem;">Rezept-Bibliothek</h3>
              <p class="section-sub">Direkt zu ${escapeHtml(selectedWeekday.label)} hinzufügen oder anpassen</p>
            </div>
            <button type="button" class="btn btn-small btn-secondary" id="btn-new-template">+ Neue Vorlage</button>
          </div>
          <input
            type="search"
            id="library-search-input"
            class="input-compact"
            placeholder="Rezept suchen (z. B. Quark, Hähnchen, Püree)..."
            value="${escapeHtml(uiState.librarySearch)}"
          />
          <div class="library-filter-row">${filterChips}</div>
          <div class="template-list">${templatesHtml}</div>
        </aside>
      </div>
    `;
  }

  /* -------------------- Rendering: Einkaufsliste -------------------- */

  function renderShopping() {
    const container = document.getElementById('view-shopping');
    const items = buildAggregatedShoppingItems(uiState.shoppingDayFilter);
    const checkedMap = appState.shoppingListState.checkedItems || {};

    const visibleItems = uiState.hideCheckedShopping
      ? items.filter((item) => !checkedMap[item.key])
      : items;

    const filterBtns = [
      { id: 'all', label: 'Ganze Woche' },
      ...WEEKDAYS.map((wd) => ({ id: wd.id, label: wd.shortLabel }))
    ]
      .map(
        (opt) => `
          <button
            type="button"
            class="filter-chip ${uiState.shoppingDayFilter === opt.id ? 'is-active' : ''}"
            data-shopping-day="${opt.id}"
          >${escapeHtml(opt.label)}</button>
        `
      )
      .join('');

    const groupedHtml = INGREDIENT_CATEGORIES.map((cat) => {
      const catItems = visibleItems.filter((item) => item.category === cat);
      if (catItems.length === 0) return '';

      const rowsHtml = catItems
        .map((item) => {
          const checked = Boolean(checkedMap[item.key]);
          const qtyText = `${formatAmount(item.amount)} ${item.unit}`.trim();
          return `
            <div class="shopping-row ${checked ? 'is-checked' : ''}">
              <input
                type="checkbox"
                class="check-control"
                data-shopping-toggle="${escapeHtml(item.key)}"
                ${checked ? 'checked' : ''}
              />
              <span class="shopping-name">${escapeHtml(item.name)}</span>
              <span class="shopping-qty">${escapeHtml(qtyText)}</span>
              ${
                item.isCustom
                  ? `<button type="button" class="icon-btn" data-delete-custom-item="${item.id}" aria-label="Entfernen">✕</button>`
                  : ''
              }
            </div>
          `;
        })
        .join('');

      return `
        <section class="shopping-cat-card">
          <h3>
            <span>${escapeHtml(cat)}</span>
            <span class="tabular" style="font-size:0.78rem;color:var(--text-muted);">${catItems.length}</span>
          </h3>
          <div class="shopping-items">${rowsHtml}</div>
        </section>
      `;
    }).join('');

    const checkedCount = items.filter((i) => checkedMap[i.key]).length;

    container.innerHTML = `
      <div class="section-header">
        <div>
          <h2 class="section-title">Automatische Einkaufsliste</h2>
          <p class="section-sub">Summiert alle Zutaten aus deinen geplanten Mahlzeiten (${items.length} Artikel · ${checkedCount} abgehakt).</p>
        </div>
      </div>

      <div class="shopping-toolbar">
        <div class="shopping-day-filter">
          <span style="font-size:0.82rem;color:var(--text-muted);font-weight:600;margin-right:4px;">Zeitraum:</span>
          ${filterBtns}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn btn-small btn-secondary" id="btn-toggle-hide-checked">
            ${uiState.hideCheckedShopping ? 'Abgehakte anzeigen' : 'Abgehakte ausblenden'}
          </button>
          <button type="button" class="btn btn-small btn-ghost" id="btn-clear-shopping-checks">
            Häkchen leeren
          </button>
        </div>
      </div>

      <form id="custom-shopping-form" class="custom-item-bar">
        <input type="text" id="custom-item-name" class="input-compact" style="flex:2;min-width:160px;" placeholder="Zusatzartikel hinzufügen (z. B. Kaffee, Backpapier)..." required />
        <input type="number" id="custom-item-amount" class="input-compact tabular" style="width:90px;" min="0.1" step="0.1" value="1" />
        <input type="text" id="custom-item-unit" class="input-compact" style="width:86px;" value="Stk" placeholder="Einheit" />
        <select id="custom-item-cat" class="input-compact" style="width:180px;">
          ${INGREDIENT_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
        </select>
        <button type="submit" class="btn btn-primary">+ Hinzufügen</button>
      </form>

      ${
        groupedHtml
          ? `<div class="shopping-grid">${groupedHtml}</div>`
          : `<div class="empty-state">Keine offenen Zutaten für diese Auswahl vorhanden.</div>`
      }
    `;
  }

  function renderActiveView() {
    updateHeaderAndBadges();

    const panels = {
      overview: document.getElementById('view-overview'),
      training: document.getElementById('view-training'),
      nutrition: document.getElementById('view-nutrition'),
      shopping: document.getElementById('view-shopping')
    };

    Object.entries(panels).forEach(([tab, el]) => {
      const active = tab === uiState.activeTab;
      el.hidden = !active;
      el.classList.toggle('is-active', active);
    });

    document.querySelectorAll('.nav-tab').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.tab === uiState.activeTab);
    });

    if (uiState.activeTab === 'overview') renderOverview();
    if (uiState.activeTab === 'training') renderTraining();
    if (uiState.activeTab === 'nutrition') renderNutrition();
    if (uiState.activeTab === 'shopping') renderShopping();
  }

  /* -------------------- Modale -------------------- */

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  function renderIngredientRowsInModal(ingredients) {
    const list = document.getElementById('meal-ingredients-list');
    const items = ingredients && ingredients.length ? ingredients : [{ name: '', amount: 100, unit: 'g', category: 'Obst & Gemüse' }];

    list.innerHTML = items
      .map(
        (ing) => `
          <div class="ingredient-edit-row">
            <input type="text" class="input-compact ing-name" placeholder="Zutat" value="${escapeHtml(ing.name || '')}" />
            <input type="number" class="input-compact tabular ing-amount" min="0" step="0.1" value="${escapeHtml(ing.amount ?? 1)}" />
            <input type="text" class="input-compact ing-unit" placeholder="g / Stk" value="${escapeHtml(ing.unit || 'g')}" />
            <select class="input-compact ing-category">
              ${INGREDIENT_CATEGORIES.map(
                (cat) => `<option value="${escapeHtml(cat)}" ${ing.category === cat ? 'selected' : ''}>${escapeHtml(cat)}</option>`
              ).join('')}
            </select>
            <button type="button" class="icon-btn btn-remove-ing" aria-label="Zutat entfernen">✕</button>
          </div>
        `
      )
      .join('');
  }

  function openMealModal({ mode, dayId = '', instanceId = '', templateId = '' }) {
    document.getElementById('meal-mode').value = mode;
    document.getElementById('meal-day-id').value = dayId;
    document.getElementById('meal-instance-id').value = instanceId;
    document.getElementById('meal-template-id').value = templateId;

    const titleEl = document.getElementById('meal-modal-title');
    const saveTplWrap = document.getElementById('meal-save-template-wrap');
    const saveTplCheckbox = document.getElementById('meal-save-as-template');

    let source = {
      name: '',
      slot: 'Hauptmahlzeit',
      category: 'Hauptmahlzeit',
      calories: 500,
      protein: 40,
      carbs: 50,
      fat: 15,
      prepNote: '',
      ingredients: []
    };

    if (mode === 'edit-instance') {
      const meal = (appState.mealPlan[dayId] || []).find((m) => m.instanceId === instanceId);
      if (meal) source = meal;
      titleEl.textContent = 'Geplante Mahlzeit bearbeiten';
      saveTplWrap.hidden = false;
      saveTplCheckbox.checked = Boolean(meal && meal.templateId);
    } else if (mode === 'edit-template') {
      const tpl = appState.mealTemplates.find((t) => t.id === templateId);
      if (tpl) source = tpl;
      titleEl.textContent = 'Rezept-Vorlage bearbeiten';
      saveTplWrap.hidden = true;
    } else if (mode === 'new-template') {
      titleEl.textContent = 'Neue Rezept-Vorlage erstellen';
      saveTplWrap.hidden = true;
    } else {
      titleEl.textContent = `Eigene Mahlzeit für ${getWeekdayMeta(dayId).label}`;
      saveTplWrap.hidden = false;
      saveTplCheckbox.checked = true;
    }

    document.getElementById('meal-name').value = source.name || '';
    document.getElementById('meal-slot').value = source.slot || source.category || 'Hauptmahlzeit';
    document.getElementById('meal-calories').value = source.calories ?? 500;
    document.getElementById('meal-protein').value = source.protein ?? 40;
    document.getElementById('meal-carbs').value = source.carbs ?? 0;
    document.getElementById('meal-fat').value = source.fat ?? 0;
    document.getElementById('meal-prep-note').value = source.prepNote || '';

    renderIngredientRowsInModal(source.ingredients || []);
    openModal('meal-modal');
  }

  function readIngredientsFromModal() {
    const rows = Array.from(document.querySelectorAll('#meal-ingredients-list .ingredient-edit-row'));
    return rows
      .map((row) => ({
        name: row.querySelector('.ing-name').value.trim(),
        amount: Number(row.querySelector('.ing-amount').value) || 0,
        unit: row.querySelector('.ing-unit').value.trim() || 'Stk',
        category: row.querySelector('.ing-category').value || 'Sonstiges'
      }))
      .filter((ing) => ing.name.length > 0);
  }

  function updateGoalsModalPreview() {
    const kcal = Number(document.getElementById('goal-calories-input').value) || 2800;
    const p = Number(document.getElementById('goal-protein-input').value) || 0;
    const c = Number(document.getElementById('goal-carbs-input').value) || 0;
    const f = Number(document.getElementById('goal-fat-input').value) || 0;

    document.getElementById('goal-calories-badge').textContent =
      kcal < 2800 || kcal > 3500 ? `${clampSliderCalories(kcal)} kcal (2800–3500)` : `${kcal} kcal`;
    const macroKcal = p * 4 + c * 4 + f * 9;
    document.getElementById('goal-macro-kcal-hint').textContent =
      `Makro-Summe: ${macroKcal} kcal (P ${p} g · C ${c} g · F ${f} g)`;
  }

  function openGoalsModal() {
    const g = appState.nutritionGoals;
    document.getElementById('goal-calories-input').value = g.calories;
    document.getElementById('goal-calories-slider').value = clampSliderCalories(g.calories);
    document.getElementById('goal-protein-input').value = g.protein;
    document.getElementById('goal-carbs-input').value = g.carbs;
    document.getElementById('goal-fat-input').value = g.fat;
    updateGoalsModalPreview();
    openModal('goals-modal');
  }

  /* -------------------- Event-Handling -------------------- */

  function handleWeekSwitch(e) {
    const weekBtn = e.target.closest('[data-select-week]');
    if (!weekBtn) return false;
    const wkNum = Number(weekBtn.dataset.selectWeek);
    if (!wkNum || wkNum < 1 || wkNum > 10) return false;
    uiState.selectedWeek = wkNum;
    uiState.editingExerciseId = null;
    appState.activeWeek = wkNum;
    saveState();
    renderActiveView();
    return true;
  }

  function saveExerciseNameByIds(weekNum, dayId, phaseId, exId, newName) {
    const trimmed = String(newName || '').trim();
    if (!trimmed) {
      showToast('Bitte einen Übungsnamen eingeben.', 'error');
      return;
    }
    const week = appState.trainingWeeks.find((w) => w.weekNumber === Number(weekNum)) || getSelectedWeekObj();
    const day = week.days.find((d) => d.id === dayId);
    const phase = day && day.phases.find((p) => p.id === phaseId);
    const ex = phase && phase.exercises.find((item) => item.id === exId);
    if (!ex) return;

    ex.name = trimmed;
    uiState.editingExerciseId = null;
    saveState();
    renderTraining();
    showToast('Übung aktualisiert.');
  }

  function handleTrainingEvents(e) {
    if (handleWeekSwitch(e)) return;

    const dayBtn = e.target.closest('[data-select-training-day]');
    if (dayBtn) {
      uiState.selectedTrainingDay = dayBtn.dataset.selectTrainingDay;
      uiState.editingExerciseId = null;
      renderTraining();
      return;
    }

    const exTarget = e.target.closest('[data-ex-action]');
    if (exTarget) {
      const { exAction, weekNum, dayId, phaseId, exId } = exTarget.dataset;

      if (exAction === 'editName' && e.type === 'click') {
        uiState.editingExerciseId = exId;
        renderTraining();
        const inputEl = document.getElementById(`edit-ex-name-input-${exId}`);
        if (inputEl) {
          inputEl.focus();
          inputEl.select();
        }
        return;
      }

      if (exAction === 'cancelName' && e.type === 'click') {
        uiState.editingExerciseId = null;
        renderTraining();
        return;
      }

      if (exAction === 'saveName' && e.type === 'click') {
        const inputEl = document.getElementById(`edit-ex-name-input-${exId}`);
        saveExerciseNameByIds(weekNum, dayId, phaseId, exId, inputEl ? inputEl.value : '');
        return;
      }

      const week = appState.trainingWeeks.find((w) => w.weekNumber === Number(weekNum)) || getSelectedWeekObj();
      const day = week.days.find((d) => d.id === dayId);
      const phase = day && day.phases.find((p) => p.id === phaseId);
      const ex = phase && phase.exercises.find((item) => item.id === exId);
      if (!ex) return;

      if (exAction === 'toggle' && e.type === 'change') {
        ex.completed = exTarget.checked;
        saveState();
        renderTraining();
      } else if (exAction === 'weightKg' && e.type === 'input') {
        ex.weightKg = exTarget.value;
        saveState();
      } else if (exAction === 'performance' && e.type === 'input') {
        ex.performance = exTarget.value;
        saveState();
      } else if (exAction === 'notes' && e.type === 'input') {
        ex.notes = exTarget.value;
        saveState();
      }
      return;
    }

    const runTarget = e.target.closest('[data-run-action]');
    if (runTarget) {
      const { runAction, weekNum, runId } = runTarget.dataset;
      const week = appState.trainingWeeks.find((w) => w.weekNumber === Number(weekNum)) || getSelectedWeekObj();
      const run = week.runs.find((r) => r.id === runId);
      if (!run) return;

      if (runAction === 'toggle' && e.type === 'change') {
        run.completed = runTarget.checked;
        saveState();
        renderTraining();
      } else if (runAction === 'assignedDay' && e.type === 'change') {
        run.assignedDay = runTarget.value;
        saveState();
        showToast(`${run.title} auf ${getWeekdayMeta(run.assignedDay).label} gelegt.`);
      } else if (runAction === 'distanceKm' && e.type === 'input') {
        run.distanceKm = Number(runTarget.value) || 0;
        const autoPace = computePace(run.distanceKm, run.duration);
        if (autoPace) {
          run.pace = autoPace;
          const paceInput = document.getElementById(`pace-input-${run.id}`);
          if (paceInput) paceInput.value = autoPace;
        }
        saveState();
      } else if (runAction === 'duration' && e.type === 'input') {
        run.duration = runTarget.value;
        const autoPace = computePace(run.distanceKm, run.duration);
        if (autoPace) {
          run.pace = autoPace;
          const paceInput = document.getElementById(`pace-input-${run.id}`);
          if (paceInput) paceInput.value = autoPace;
        }
        saveState();
      } else if (runAction === 'pace' && e.type === 'input') {
        run.pace = runTarget.value;
        saveState();
      } else if (runAction === 'avgHr' && e.type === 'input') {
        run.avgHr = runTarget.value;
        saveState();
      } else if (runAction === 'notes' && e.type === 'input') {
        run.notes = runTarget.value;
        saveState();
      } else if (runAction === 'kneeCheck' && e.type === 'click') {
        run.kneeCheck = Number(runTarget.dataset.val) || 1;
        saveState();
        renderTraining();
      }
    }
  }

  function handleNutritionEvents(e) {
    const dayBtn = e.target.closest('[data-select-nutrition-day]');
    if (dayBtn) {
      uiState.selectedNutritionDay = dayBtn.dataset.selectNutritionDay;
      renderNutrition();
      return;
    }

    if (e.target.id === 'btn-new-meal-for-day') {
      openMealModal({ mode: 'add-to-day', dayId: uiState.selectedNutritionDay });
      return;
    }

    if (e.target.id === 'btn-new-template') {
      openMealModal({ mode: 'new-template' });
      return;
    }

    if (e.target.id === 'btn-open-goals-inline') {
      openGoalsModal();
      return;
    }

    const filterBtn = e.target.closest('[data-library-filter]');
    if (filterBtn) {
      uiState.libraryCategoryFilter = filterBtn.dataset.libraryFilter;
      renderNutrition();
      return;
    }

    const mealTarget = e.target.closest('[data-meal-action]');
    if (mealTarget) {
      const { mealAction, dayId, instanceId } = mealTarget.dataset;
      const list = appState.mealPlan[dayId] || [];
      const idx = list.findIndex((m) => m.instanceId === instanceId);
      if (idx === -1) return;

      if (mealAction === 'toggle' && e.type === 'change') {
        list[idx].completed = mealTarget.checked;
        saveState();
        renderNutrition();
      } else if (mealAction === 'edit' && e.type === 'click') {
        openMealModal({ mode: 'edit-instance', dayId, instanceId });
      } else if (mealAction === 'delete' && e.type === 'click') {
        list.splice(idx, 1);
        saveState();
        updateHeaderAndBadges();
        renderNutrition();
        showToast('Mahlzeit entfernt.');
      }
      return;
    }

    const tplTarget = e.target.closest('[data-template-action]');
    if (tplTarget) {
      const { templateAction, templateId } = tplTarget.dataset;
      const tplIdx = appState.mealTemplates.findIndex((t) => t.id === templateId);
      if (tplIdx === -1) return;
      const tpl = appState.mealTemplates[tplIdx];

      if (templateAction === 'add-to-day') {
        const dayId = uiState.selectedNutritionDay;
        appState.mealPlan[dayId].push({
          instanceId: uid('mp'),
          templateId: tpl.id,
          slot: tpl.category,
          name: tpl.name,
          calories: tpl.calories,
          protein: tpl.protein,
          carbs: tpl.carbs ?? 0,
          fat: tpl.fat ?? 0,
          prepNote: tpl.prepNote || '',
          ingredients: cloneDeep(tpl.ingredients || []),
          completed: false
        });
        saveState();
        updateHeaderAndBadges();
        renderNutrition();
        showToast(`„${tpl.name}“ zu ${getWeekdayMeta(dayId).label} hinzugefügt.`);
      } else if (templateAction === 'edit') {
        openMealModal({ mode: 'edit-template', templateId: tpl.id });
      } else if (templateAction === 'delete') {
        appState.mealTemplates.splice(tplIdx, 1);
        saveState();
        renderNutrition();
        showToast('Rezept-Vorlage gelöscht.');
      }
    }
  }

  function handleShoppingEvents(e) {
    const dayFilterBtn = e.target.closest('[data-shopping-day]');
    if (dayFilterBtn) {
      uiState.shoppingDayFilter = dayFilterBtn.dataset.shoppingDay;
      updateHeaderAndBadges();
      renderShopping();
      return;
    }

    if (e.target.id === 'btn-toggle-hide-checked') {
      uiState.hideCheckedShopping = !uiState.hideCheckedShopping;
      renderShopping();
      return;
    }

    if (e.target.id === 'btn-clear-shopping-checks') {
      appState.shoppingListState.checkedItems = {};
      saveState();
      updateHeaderAndBadges();
      renderShopping();
      showToast('Einkaufs-Häkchen zurückgesetzt.');
      return;
    }

    const toggleEl = e.target.closest('[data-shopping-toggle]');
    if (toggleEl && e.type === 'change') {
      const key = toggleEl.dataset.shoppingToggle;
      if (toggleEl.checked) {
        appState.shoppingListState.checkedItems[key] = true;
      } else {
        delete appState.shoppingListState.checkedItems[key];
      }
      saveState();
      updateHeaderAndBadges();
      renderShopping();
      return;
    }

    const delCustomBtn = e.target.closest('[data-delete-custom-item]');
    if (delCustomBtn) {
      const itemId = delCustomBtn.dataset.deleteCustomItem;
      appState.shoppingListState.customItems = appState.shoppingListState.customItems.filter(
        (i) => i.id !== itemId
      );
      delete appState.shoppingListState.checkedItems[`custom__${itemId}`];
      saveState();
      updateHeaderAndBadges();
      renderShopping();
    }
  }

  function bindGlobalEvents() {
    document.querySelector('.main-nav').addEventListener('click', (e) => {
      const tabBtn = e.target.closest('[data-tab]');
      if (!tabBtn) return;
      uiState.activeTab = tabBtn.dataset.tab;
      renderActiveView();
    });

    document.getElementById('view-overview').addEventListener('click', (e) => {
      if (handleWeekSwitch(e)) return;

      const trBtn = e.target.closest('[data-jump-training]');
      if (trBtn) {
        uiState.selectedTrainingDay = trBtn.dataset.jumpTraining;
        uiState.activeTab = 'training';
        renderActiveView();
        return;
      }
      const nuBtn = e.target.closest('[data-jump-nutrition]');
      if (nuBtn) {
        uiState.selectedNutritionDay = nuBtn.dataset.jumpNutrition;
        uiState.activeTab = 'nutrition';
        renderActiveView();
      }
    });

    const trainingView = document.getElementById('view-training');
    trainingView.addEventListener('click', handleTrainingEvents);
    trainingView.addEventListener('change', handleTrainingEvents);
    trainingView.addEventListener('input', handleTrainingEvents);
    trainingView.addEventListener('keydown', (e) => {
      const nameInput = e.target.closest('[data-ex-name-input]');
      if (!nameInput) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        const { weekNum, dayId, phaseId, exId } = nameInput.dataset;
        saveExerciseNameByIds(weekNum, dayId, phaseId, exId, nameInput.value);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        uiState.editingExerciseId = null;
        renderTraining();
      }
    });

    const nutritionView = document.getElementById('view-nutrition');
    nutritionView.addEventListener('click', handleNutritionEvents);
    nutritionView.addEventListener('change', handleNutritionEvents);
    nutritionView.addEventListener('input', (e) => {
      if (e.target.id === 'library-search-input') {
        uiState.librarySearch = e.target.value;
        const pos = e.target.selectionStart;
        renderNutrition();
        const freshInput = document.getElementById('library-search-input');
        if (freshInput) {
          freshInput.focus();
          freshInput.setSelectionRange(pos, pos);
        }
        return;
      }

      if (e.target.id === 'quick-calories-slider') {
        const val = Number(e.target.value) || 2800;
        appState.nutritionGoals.calories = val;
        const numInput = document.getElementById('quick-calories-input');
        if (numInput) numInput.value = val;
        saveState();
        updateHeaderAndBadges();
        const goalLbl = document.getElementById('goal-label-kcal');
        if (goalLbl) goalLbl.textContent = `${val} kcal`;
        return;
      }

      if (e.target.id === 'quick-calories-input') {
        const val = Number(e.target.value);
        // Während des Tippens nur gültige Werte übernehmen; finale Klammerung im change-Handler
        if (!val || val < 2800 || val > 3500) return;
        appState.nutritionGoals.calories = val;
        const slider = document.getElementById('quick-calories-slider');
        if (slider) slider.value = clampSliderCalories(val);
        saveState();
        updateHeaderAndBadges();
        const goalLbl = document.getElementById('goal-label-kcal');
        if (goalLbl) goalLbl.textContent = `${val} kcal`;
      }
    });

    nutritionView.addEventListener('change', (e) => {
      if (e.target.id === 'quick-calories-slider' || e.target.id === 'quick-calories-input') {
        appState.nutritionGoals.calories = clampSliderCalories(e.target.value);
        saveState();
        updateHeaderAndBadges();
        renderNutrition();
      }
    });

    const shoppingView = document.getElementById('view-shopping');
    shoppingView.addEventListener('click', handleShoppingEvents);
    shoppingView.addEventListener('change', handleShoppingEvents);
    shoppingView.addEventListener('submit', (e) => {
      if (e.target.id === 'custom-shopping-form') {
        e.preventDefault();
        const name = document.getElementById('custom-item-name').value.trim();
        const amount = Number(document.getElementById('custom-item-amount').value) || 1;
        const unit = document.getElementById('custom-item-unit').value.trim() || 'Stk';
        const category = document.getElementById('custom-item-cat').value || 'Sonstiges';
        if (!name) return;

        appState.shoppingListState.customItems.push({
          id: uid('cust'),
          name,
          amount,
          unit,
          category
        });
        saveState();
        updateHeaderAndBadges();
        renderShopping();
        showToast(`„${name}“ ergänzt.`);
      }
    });

    document.addEventListener('click', (e) => {
      const closeBtn = e.target.closest('[data-close-modal]');
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (e.target.classList.contains('modal-backdrop')) {
        e.target.hidden = true;
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop').forEach((m) => {
          m.hidden = true;
        });
      }
    });

    document.getElementById('btn-add-ingredient-row').addEventListener('click', () => {
      const list = document.getElementById('meal-ingredients-list');
      const row = document.createElement('div');
      row.className = 'ingredient-edit-row';
      row.innerHTML = `
        <input type="text" class="input-compact ing-name" placeholder="Zutat" value="" />
        <input type="number" class="input-compact tabular ing-amount" min="0" step="0.1" value="100" />
        <input type="text" class="input-compact ing-unit" placeholder="g / Stk" value="g" />
        <select class="input-compact ing-category">
          ${INGREDIENT_CATEGORIES.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('')}
        </select>
        <button type="button" class="icon-btn btn-remove-ing" aria-label="Zutat entfernen">✕</button>
      `;
      list.appendChild(row);
    });

    document.getElementById('meal-ingredients-list').addEventListener('click', (e) => {
      const rmBtn = e.target.closest('.btn-remove-ing');
      if (rmBtn) {
        rmBtn.closest('.ingredient-edit-row').remove();
      }
    });

    document.getElementById('meal-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const mode = document.getElementById('meal-mode').value;
      const dayId = document.getElementById('meal-day-id').value;
      const instanceId = document.getElementById('meal-instance-id').value;
      const templateId = document.getElementById('meal-template-id').value;

      const name = document.getElementById('meal-name').value.trim();
      const slot = document.getElementById('meal-slot').value;
      const calories = Number(document.getElementById('meal-calories').value) || 0;
      const protein = Number(document.getElementById('meal-protein').value) || 0;
      const carbs = Number(document.getElementById('meal-carbs').value) || 0;
      const fat = Number(document.getElementById('meal-fat').value) || 0;
      const prepNote = document.getElementById('meal-prep-note').value.trim();
      const ingredients = readIngredientsFromModal();
      const saveAsTemplate = document.getElementById('meal-save-as-template').checked;

      if (!name) return;

      if (mode === 'new-template') {
        appState.mealTemplates.unshift({
          id: uid('meal'),
          name,
          category: slot,
          calories,
          protein,
          carbs,
          fat,
          prepNote,
          ingredients
        });
        showToast('Neue Rezept-Vorlage gespeichert.');
      } else if (mode === 'edit-template') {
        const tpl = appState.mealTemplates.find((t) => t.id === templateId);
        if (tpl) {
          tpl.name = name;
          tpl.category = slot;
          tpl.calories = calories;
          tpl.protein = protein;
          tpl.carbs = carbs;
          tpl.fat = fat;
          tpl.prepNote = prepNote;
          tpl.ingredients = ingredients;
        }
        showToast('Rezept-Vorlage aktualisiert.');
      } else if (mode === 'edit-instance') {
        const meal = (appState.mealPlan[dayId] || []).find((m) => m.instanceId === instanceId);
        if (meal) {
          meal.name = name;
          meal.slot = slot;
          meal.calories = calories;
          meal.protein = protein;
          meal.carbs = carbs;
          meal.fat = fat;
          meal.prepNote = prepNote;
          meal.ingredients = ingredients;

          if (saveAsTemplate) {
            const tpl = meal.templateId
              ? appState.mealTemplates.find((t) => t.id === meal.templateId)
              : null;
            if (tpl) {
              tpl.name = name;
              tpl.category = slot;
              tpl.calories = calories;
              tpl.protein = protein;
              tpl.carbs = carbs;
              tpl.fat = fat;
              tpl.prepNote = prepNote;
              tpl.ingredients = cloneDeep(ingredients);
            } else {
              const newTplId = uid('meal');
              meal.templateId = newTplId;
              appState.mealTemplates.unshift({
                id: newTplId,
                name,
                category: slot,
                calories,
                protein,
                carbs,
                fat,
                prepNote,
                ingredients: cloneDeep(ingredients)
              });
            }
          }
        }
        showToast('Mahlzeit aktualisiert.');
      } else if (mode === 'add-to-day') {
        let linkedTemplateId = '';
        if (saveAsTemplate) {
          linkedTemplateId = uid('meal');
          appState.mealTemplates.unshift({
            id: linkedTemplateId,
            name,
            category: slot,
            calories,
            protein,
            carbs,
            fat,
            prepNote,
            ingredients: cloneDeep(ingredients)
          });
        }
        appState.mealPlan[dayId].push({
          instanceId: uid('mp'),
          templateId: linkedTemplateId,
          slot,
          name,
          calories,
          protein,
          carbs,
          fat,
          prepNote,
          ingredients,
          completed: false
        });
        showToast(`„${name}“ zu ${getWeekdayMeta(dayId).label} hinzugefügt.`);
      }

      saveState();
      closeModal('meal-modal');
      renderActiveView();
    });

    document.getElementById('btn-open-goals').addEventListener('click', openGoalsModal);

    document.getElementById('goal-calories-slider').addEventListener('input', (e) => {
      document.getElementById('goal-calories-input').value = e.target.value;
      updateGoalsModalPreview();
    });

    document.getElementById('goal-calories-input').addEventListener('input', (e) => {
      document.getElementById('goal-calories-slider').value = clampSliderCalories(e.target.value);
      updateGoalsModalPreview();
    });

    ['goal-protein-input', 'goal-carbs-input', 'goal-fat-input'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updateGoalsModalPreview);
    });

    document.getElementById('goals-form').addEventListener('submit', (e) => {
      e.preventDefault();
      appState.nutritionGoals.calories = clampSliderCalories(document.getElementById('goal-calories-input').value);
      appState.nutritionGoals.protein = Number(document.getElementById('goal-protein-input').value) || 180;
      appState.nutritionGoals.carbs = Number(document.getElementById('goal-carbs-input').value) || 340;
      appState.nutritionGoals.fat = Number(document.getElementById('goal-fat-input').value) || 80;
      saveState();
      closeModal('goals-modal');
      renderActiveView();
      showToast('Tagesziele gespeichert.');
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
      const payload = JSON.stringify(appState, null, 2);
      const blob = new Blob([payload], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const dateStr = new Date().toISOString().slice(0, 10);
      a.href = url;
      a.download = `training-food-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast('JSON-Backup heruntergeladen.');
    });

    const fileInput = document.getElementById('input-import-file');
    document.getElementById('btn-import-json').addEventListener('click', () => {
      fileInput.value = '';
      fileInput.click();
    });

    fileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const valid = validateAndNormalizeState(parsed);
          if (!valid) {
            showToast('Ungültiges JSON-Format für diesen Planer.', 'error');
            return;
          }
          delete valid._migratedFromOlder;
          appState = valid;
          uiState.selectedWeek = appState.activeWeek || 1;
          saveState();
          renderActiveView();
          showToast('Backup erfolgreich importiert.');
        } catch (err) {
          showToast('Datei konnte nicht als JSON gelesen werden.', 'error');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('btn-open-reset').addEventListener('click', () => {
      openModal('reset-modal');
    });

    document.getElementById('btn-reset-checkmarks').addEventListener('click', () => {
      appState.trainingWeeks.forEach((week) => {
        week.days.forEach((day) => {
          day.phases.forEach((phase) => {
            phase.exercises.forEach((ex) => {
              ex.completed = false;
            });
          });
        });
        week.runs.forEach((run) => {
          run.completed = false;
        });
      });
      WEEKDAYS.forEach((wd) => {
        (appState.mealPlan[wd.id] || []).forEach((meal) => {
          meal.completed = false;
        });
      });
      appState.shoppingListState.checkedItems = {};
      saveState();
      closeModal('reset-modal');
      renderActiveView();
      showToast('Alle Erledigt-Häkchen zurückgesetzt.');
    });

    document.getElementById('btn-reset-all').addEventListener('click', () => {
      appState = cloneDeep(DEFAULT_DATA);
      appState.activeWeek = 1;
      uiState.selectedWeek = 1;
      uiState.editingExerciseId = null;
      saveState();
      closeModal('reset-modal');
      renderActiveView();
      showToast('10-Wochen-Standardplan wiederhergestellt.');
    });
  }

  /* -------------------- Initialisierung -------------------- */

  async function init() {
    appState = await loadInitialState();
    uiState.selectedWeek = appState.activeWeek || 1;
    bindGlobalEvents();
    renderActiveView();
  }

  function registerServiceWorker() {
    // Service Worker funktionieren nur über http(s) (bzw. localhost), nicht über file://
    if (!('serviceWorker' in navigator)) return;
    if (!/^https?:$/.test(window.location.protocol)) return;
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('Service Worker Registrierung fehlgeschlagen:', err);
      });
    });
  }

  registerServiceWorker();
  document.addEventListener('DOMContentLoaded', init);
})();
