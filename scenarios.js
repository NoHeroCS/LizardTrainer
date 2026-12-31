window.LIZARD_SCENARIOS = [
  {
    "id": "ISO-KK",
    "title": "SB faces four limpers",
    "category": "Limped pot",
    "depth": 150,
    "hero": "SB",
    "cards": [
      "Ks",
      "Kd"
    ],
    "board": [
      "Kh",
      "9c",
      "4d",
      "7s",
      "2c"
    ],
    "villains": {
      "UTG": {
        "type": "Loose-passive",
        "cards": [
          "Kc",
          "Jd"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "MP": {
        "type": "Calling station",
        "cards": [
          "9h",
          "9d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Calls too wide with pairs and draws; rarely raises as a bluff."
      },
      "CO": {
        "type": "Loose-passive",
        "cards": [
          "Ad",
          "5d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "BTN": {
        "type": "Loose-passive",
        "cards": [
          "8h",
          "7h"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "UTG",
        "call"
      ],
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Preflop",
        "CO",
        "call"
      ],
      [
        "Preflop",
        "BTN",
        "call"
      ]
    ],
    "start": "Preflop",
    "plans": {
      "Preflop": {
        "UTG": {
          "callTo": 30
        },
        "MP": {
          "callTo": 60
        },
        "CO": {
          "callTo": 12
        },
        "BTN": {
          "callTo": 12
        }
      },
      "Flop": {
        "UTG": {
          "callTo": 90
        },
        "MP": {
          "callAll": true
        }
      },
      "Turn": {
        "UTG": {
          "callTo": 120
        },
        "MP": {
          "callAll": true
        }
      },
      "River": {
        "UTG": {
          "callTo": 85
        },
        "MP": {
          "callAll": true
        }
      }
    },
    "coach": {
      "Preflop": {
        "note": "Four limpers. OOP isolation default: 6–7 BB + 1 BB per limp. Premium hands raise; do not complete.",
        "ratings": [
          {
            "kind": "raise",
            "grade": 3,
            "why": "Build a pot and charge the field.",
            "min": 20,
            "max": 22
          },
          {
            "kind": "raise",
            "grade": 2,
            "why": "Defensible adjustment to sticky limpers.",
            "min": 23,
            "max": 30
          },
          {
            "kind": "raise",
            "grade": 1,
            "why": "This size departs from the default; avoid making the field too cheap or unnecessarily huge."
          },
          {
            "kind": "call",
            "grade": 0,
            "why": "Completing KK misses substantial value."
          },
          {
            "kind": "fold",
            "grade": 0,
            "why": "Never fold KK to limps."
          }
        ],
        "suggest": [
          20,
          22,
          26
        ]
      },
      "Flop": {
        "note": "Top set on a dry flop; Hero is first to act. Extract from Kx and smaller sets.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Build the pot with a size that keeps worse hands in.",
            "pctMin": 0.48,
            "pctMax": 0.8
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Still a value bet; sizing is less attractive."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Against passive opponents, checking risks losing a street."
          }
        ],
        "unopened": true,
        "opponents": 2
      },
      "Turn": {
        "note": "Top set remains very strong. Build toward a river value shove.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Charge Kx and sets and build a river stack-off.",
            "pctMin": 0.45,
            "pctMax": 0.85
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet is good; choose sizing with river SPR in mind."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Too passive against these callers."
          }
        ],
        "unopened": true,
        "opponents": 2
      },
      "River": {
        "note": "Top set on a non-straight, non-flush board. Seek the remaining value.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Value bet; smaller sets and Kx can pay."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Checking misses value against sticky opponents."
          }
        ],
        "unopened": true
      }
    }
  },
  {
    "id": "WEAK43",
    "title": "SB faces an oversized isolation raise",
    "category": "Limped pot",
    "depth": 100,
    "hero": "SB",
    "cards": [
      "4s",
      "3s"
    ],
    "board": [
      "Kc",
      "8d",
      "2h",
      "Jc",
      "6s"
    ],
    "villains": {
      "MP": {
        "type": "Loose-passive",
        "cards": [
          "9c",
          "8c"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "BTN": {
        "type": "Maniac",
        "cards": [
          "Ad",
          "Qh"
        ],
        "range": "22+, A2s+, K2s+, Q5s+, J5s+, T6s+, 96s+, 85s+, 74s+, 64s+, 54s, A2o+, K8o+, Q9o+, J9o+, T8o+, 98o, 87o",
        "read": "Raises aggressively and can apply pressure with weak hands and draws."
      }
    },
    "prefix": [
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Preflop",
        "BTN",
        "raise",
        25
      ]
    ],
    "start": "Preflop",
    "plans": {
      "Preflop": {
        "MP": {
          "callTo": 25
        },
        "BTN": {
          "callTo": 95
        }
      },
      "Flop": {
        "BTN": {
          "bet": {
            "pct": 0.66
          },
          "callTo": 45
        },
        "MP": {
          "callTo": 30
        }
      },
      "Turn": {
        "BTN": {
          "bet": {
            "pct": 0.66
          }
        }
      },
      "River": {
        "BTN": {
          "bet": {
            "pct": 0.8
          }
        }
      }
    },
    "coach": {
      "Preflop": {
        "note": "The $25 isolation raise is 12.5% of the effective stack. A weak suited connector OOP cannot justify this price through vague implied odds.",
        "ratings": [
          {
            "kind": "fold",
            "grade": 3,
            "why": "Disciplined fold; preserve the stack."
          },
          {
            "kind": "call",
            "grade": 0,
            "why": "Poor realization, non-nut draws, and small remaining SPR."
          },
          {
            "kind": "raise",
            "grade": 0,
            "why": "Weak blockers and poor playability when called."
          }
        ],
        "facing": true,
        "suggest": [
          75,
          100
        ]
      }
    }
  },
  {
    "id": "ISO-AT",
    "title": "BTN after two limpers",
    "category": "Limped pot",
    "depth": 200,
    "hero": "BTN",
    "cards": [
      "Ad",
      "Td"
    ],
    "board": [
      "Tc",
      "7h",
      "2s",
      "4c",
      "9d"
    ],
    "villains": {
      "UTG": {
        "type": "Loose-passive",
        "cards": [
          "Ah",
          "7d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "MP": {
        "type": "Calling station",
        "cards": [
          "Ts",
          "8s"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Calls too wide with pairs and draws; rarely raises as a bluff."
      }
    },
    "prefix": [
      [
        "Preflop",
        "UTG",
        "call"
      ],
      [
        "Preflop",
        "MP",
        "call"
      ]
    ],
    "start": "Preflop",
    "plans": {
      "Preflop": {
        "UTG": {
          "callTo": 22
        },
        "MP": {
          "callTo": 30
        }
      },
      "Flop": {
        "UTG": {
          "callTo": 20
        },
        "MP": {
          "callTo": 50
        }
      },
      "Turn": {
        "MP": {
          "callTo": 70
        }
      },
      "River": {
        "MP": {
          "callTo": 100
        }
      }
    },
    "coach": {
      "Preflop": {
        "note": "Range, position and likely skill advantages favor isolation. Default 5 BB + 1 BB per limper.",
        "ratings": [
          {
            "kind": "raise",
            "grade": 3,
            "why": "Raise to $14 at $1/$2; build value in position.",
            "min": 14,
            "max": 14
          },
          {
            "kind": "raise",
            "grade": 2,
            "why": "A reasonable sizing adjustment.",
            "min": 16,
            "max": 20
          },
          {
            "kind": "raise",
            "grade": 1,
            "why": "Less attractive sizing for this field."
          },
          {
            "kind": "call",
            "grade": 1,
            "why": "Playable but sacrifices initiative and value."
          },
          {
            "kind": "fold",
            "grade": 0,
            "why": "Too tight."
          }
        ],
        "suggest": [
          14,
          18,
          22
        ]
      },
      "Flop": {
        "note": "Top pair, top kicker on a fairly dry multiway board; worse Tx and 7x can call.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Value bet in position.",
            "pctMin": 0.45,
            "pctMax": 0.8
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "A value bet is preferable; adjust sizing to calls."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Too cautious against sticky opponents."
          }
        ],
        "unopened": true,
        "opponents": 2
      },
      "Turn": {
        "note": "Blank turn; keep extracting from worse Tx.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Continue for value.",
            "pctMin": 0.45,
            "pctMax": 0.8
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet with a less attractive size."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Misses a street against a station."
          }
        ],
        "unopened": true,
        "opponents": 1
      },
      "River": {
        "note": "River 9 can improve T9 and 98; enough weaker Tx may still pay a modest bet.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Thin value, with a measured size.",
            "pctMin": 0.25,
            "pctMax": 0.55
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "A bet may still work; size carefully."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Defensible if the continuing range is stronger than expected."
          }
        ],
        "unopened": true,
        "opponents": 1
      }
    }
  },
  {
    "id": "AK-VALUE",
    "title": "BTN on an ace-high flop",
    "category": "Single-raised",
    "depth": 150,
    "hero": "BTN",
    "cards": [
      "Ac",
      "Kd"
    ],
    "board": [
      "Ad",
      "7c",
      "2s",
      "4h",
      "9c"
    ],
    "villains": {
      "BB": {
        "type": "Calling station",
        "cards": [
          "Ah",
          "8d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Calls too wide with pairs and draws; rarely raises as a bluff."
      }
    },
    "prefix": [
      [
        "Preflop",
        "BTN",
        "raise",
        12
      ],
      [
        "Preflop",
        "BB",
        "call"
      ],
      [
        "Flop",
        "BB",
        "check"
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "BB": {
          "callTo": 35
        }
      },
      "Turn": {
        "BB": {
          "callTo": 80
        }
      },
      "River": {
        "BB": {
          "callTo": 130
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "Top pair top kicker, loose station in BB. Get value from weaker aces, pairs and curiosity calls.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Value bet with a moderate sizing.",
            "pctMin": 0.33,
            "pctMax": 0.72
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value is correct, but check whether the size is efficient."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Unnecessarily gives up value."
          }
        ],
        "unopened": true,
        "opponents": 1,
        "suggest": [
          10,
          15
        ]
      },
      "Turn": {
        "note": "Blank turn; the station still has many worse Ax. Aim for roughly 66% pot.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Continue value betting.",
            "pctMin": 0.53,
            "pctMax": 0.78
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "A value bet is good; sizing is less efficient."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Misses value versus a wide calling range."
          }
        ],
        "unopened": true,
        "opponents": 1,
        "suggest": [
          30
        ]
      },
      "River": {
        "note": "Most rivers still permit a third value bet. Here 9c changes some two-pair combos, but weaker Ax remains.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Extract a third street from weaker Ax.",
            "pctMin": 0.42,
            "pctMax": 0.78
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Still value; consider whether worse aces call that size."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Too cautious against a station on this runout."
          }
        ],
        "unopened": true,
        "opponents": 1,
        "suggest": [
          65
        ]
      }
    },
    "short": true
  },
  {
    "id": "SET-MW",
    "title": "BTN faces bet and call on a wet flop",
    "category": "Multiway",
    "depth": 150,
    "hero": "BTN",
    "cards": [
      "8c",
      "8d"
    ],
    "board": [
      "9s",
      "8s",
      "6d",
      "2h",
      "Ad"
    ],
    "villains": {
      "UTG": {
        "type": "TAG regular",
        "cards": [
          "As",
          "Ks"
        ],
        "range": "77+, ATs+, KQs, AQo+",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      },
      "MP": {
        "type": "Loose-passive",
        "cards": [
          "9h",
          "7h"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "UTG",
        "raise",
        12
      ],
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Preflop",
        "BTN",
        "call"
      ],
      [
        "Preflop",
        "SB",
        "fold"
      ],
      [
        "Preflop",
        "BB",
        "fold"
      ],
      [
        "Flop",
        "UTG",
        "bet",
        25
      ],
      [
        "Flop",
        "MP",
        "call"
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "UTG": {
          "callTo": 150
        },
        "MP": {
          "callTo": 60
        }
      },
      "Turn": {
        "UTG": {
          "callAll": true
        },
        "MP": {
          "callTo": 35
        }
      },
      "River": {
        "UTG": {
          "callTo": 55
        },
        "MP": {
          "callTo": 30
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "Middle set. T7 and 75 are made straights; strong spade draws and pair-plus-draws exist. Build a pot before dynamic turns. Raising to $125 leaves $163 at this depth.",
        "ratings": [
          {
            "kind": "raise",
            "grade": 3,
            "why": "Strong value/protection raise with a coherent stack-off plan.",
            "min": 110,
            "max": 145
          },
          {
            "kind": "raise",
            "grade": 2,
            "why": "A reasonable alternative size; weigh calls from worse hands."
          },
          {
            "kind": "call",
            "grade": 1,
            "why": "Allows multiple ranges to realize equity cheaply."
          },
          {
            "kind": "fold",
            "grade": 0,
            "why": "Middle set is far too strong."
          }
        ],
        "facing": true,
        "opponents": 2,
        "callMin": 25,
        "callMax": 25,
        "suggest": [
          90,
          125,
          160
        ]
      },
      "Turn": {
        "note": "Blank turn after a large flop raise. A set remains strong; high SPR alternatives need more analysis.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Commit against draws, overpairs and strong made hands.",
            "pctMin": 0.35,
            "pctMax": 0.85
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value is correct; consider remaining stacks."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Gives a free river to the draw-heavy range."
          }
        ],
        "unopened": true,
        "opponents": 1,
        "potMin": 240
      }
    }
  },
  {
    "id": "NUT-MW",
    "title": "BTN faces a flop c-bet with BB behind",
    "category": "Multiway",
    "depth": 200,
    "hero": "BTN",
    "cards": [
      "9h",
      "8h"
    ],
    "board": [
      "Th",
      "7h",
      "6c",
      "2d",
      "Qh"
    ],
    "villains": {
      "HJ": {
        "type": "TAG regular",
        "cards": [
          "As",
          "Ah"
        ],
        "range": "22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s-65s, ATo+, KJo+, QJo",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      },
      "BB": {
        "type": "Maniac",
        "cards": [
          "Jh",
          "5h"
        ],
        "range": "22+, A2s+, K2s+, Q5s+, J5s+, T6s+, 96s+, 85s+, 74s+, 64s+, 54s, A2o+, K8o+, Q9o+, J9o+, T8o+, 98o, 87o",
        "read": "Raises aggressively and can apply pressure with weak hands and draws."
      }
    },
    "prefix": [
      [
        "Preflop",
        "HJ",
        "raise",
        12
      ],
      [
        "Preflop",
        "BTN",
        "call"
      ],
      [
        "Preflop",
        "BB",
        "call"
      ],
      [
        "Flop",
        "BB",
        "check"
      ],
      [
        "Flop",
        "HJ",
        "bet",
        20
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "BB": {
          "raise": {
            "to": 80,
            "max": 20
          },
          "callAll": true
        },
        "HJ": {
          "callTo": 80
        }
      },
      "Turn": {
        "BB": {
          "bet": {
            "pct": 0.55
          },
          "callAll": true
        },
        "HJ": {
          "callTo": 70
        }
      },
      "River": {
        "BB": {
          "bet": {
            "pct": 0.65
          },
          "callAll": true
        },
        "HJ": {
          "callTo": 0
        }
      }
    },
    "coach": {
      "Flop": [
        {
          "note": "98 is the nut straight (6–7–8–9–T), plus a heart redraw. J8 is not a straight. Let the maniac behind put money in; do not force him out.",
          "ratings": [
            {
              "kind": "call",
              "grade": 3,
              "why": "Flat the c-bet and encourage the maniac to continue or raise."
            },
            {
              "kind": "raise",
              "grade": 2,
              "why": "Direct value is defensible, but may drive out the aggressive BB."
            },
            {
              "kind": "fold",
              "grade": 0,
              "why": "Never fold the current nuts."
            }
          ],
          "facing": true,
          "opponents": 2,
          "callMin": 20,
          "callMax": 20
        },
        {
          "note": "After BB raises and HJ continues, the current nuts and heart redraw still have excellent value. Both ranges have put in more money. Consider a value raise now rather than automatically trapping.",
          "ratings": [
            {
              "kind": "raise",
              "grade": 3,
              "why": "Value raise the nut straight now that the maniac has committed money.",
              "min": 160,
              "max": 300
            },
            {
              "kind": "raise",
              "grade": 2,
              "why": "Still value-oriented; assess the size relative to remaining stacks."
            },
            {
              "kind": "call",
              "grade": 2,
              "why": "Flatting retains HJ and the maniac range; defensible with the redraw."
            },
            {
              "kind": "fold",
              "grade": 0,
              "why": "Do not fold the nut straight here."
            }
          ],
          "facing": true,
          "opponents": 2,
          "callMin": 40,
          "callMax": 100,
          "suggest": [
            200,
            240
          ]
        }
      ],
      "Turn": {
        "note": "2d does not change the nut straight. With a river still to come, extract from worse hands and draws. If the aggressor has a very wide bluff range, calling is also defensible.",
        "ratings": [
          {
            "kind": "raise",
            "grade": 3,
            "why": "Raise for value against a wide aggressive range."
          },
          {
            "kind": "call",
            "grade": 2,
            "why": "Keeps bluffs in and protects your value calls."
          },
          {
            "kind": "fold",
            "grade": 0,
            "why": "Do not fold the nuts."
          }
        ],
        "facing": true,
        "opponents": 1
      },
      "River": {
        "note": "Qh completes hearts. Hero has a Q-high flush, not the nut flush: hands with Ah, Kh or Jh can beat it. Against a maniac, call is often defensible at a moderate price; raising needs worse-flush calling evidence.",
        "ratings": [
          {
            "kind": "call",
            "grade": 3,
            "why": "Call the aggressive player at this price rather than overplaying a non-nut flush."
          },
          {
            "kind": "fold",
            "grade": 1,
            "why": "Potential overfold against a demonstrated maniac at a moderate price."
          },
          {
            "kind": "raise",
            "grade": 1,
            "why": "Risk isolating against higher flushes."
          }
        ],
        "facing": true,
        "opponents": 1,
        "potMax": 1000
      }
    }
  },
  {
    "id": "THIN-QJ",
    "title": "HJ on a paired river",
    "category": "Turn / river",
    "depth": 150,
    "hero": "HJ",
    "cards": [
      "Qs",
      "Js"
    ],
    "board": [
      "Qc",
      "7d",
      "2s",
      "4c",
      "4d"
    ],
    "villains": {
      "CO": {
        "type": "Loose-passive",
        "cards": [
          "Qh",
          "Td"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "BB": {
        "type": "Loose-passive",
        "cards": [
          "8c",
          "7c"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "HJ",
        "raise",
        12
      ],
      [
        "Preflop",
        "CO",
        "call"
      ],
      [
        "Preflop",
        "BB",
        "call"
      ],
      [
        "Flop",
        "BB",
        "check"
      ],
      [
        "Flop",
        "HJ",
        "bet",
        18
      ],
      [
        "Flop",
        "CO",
        "call"
      ],
      [
        "Flop",
        "BB",
        "fold"
      ],
      [
        "Turn",
        "HJ",
        "check"
      ],
      [
        "Turn",
        "CO",
        "check"
      ]
    ],
    "start": "River",
    "plans": {
      "River": {
        "CO": {
          "callTo": 45
        }
      }
    },
    "coach": {
      "River": {
        "note": "After checking turn, target weaker Qx and curious underpairs. Bet $35 into $73; fold to meaningful passive aggression.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Thin value at a price worse hands are willing to pay.",
            "min": 30,
            "max": 40
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet, but this size can change the calling range.",
            "min": 20,
            "max": 55
          },
          {
            "kind": "bet",
            "grade": 1,
            "why": "Size is poorly matched to a thin value target."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Misses a reasonable thin value opportunity."
          }
        ],
        "unopened": true,
        "opponents": 1,
        "suggest": [
          35
        ]
      }
    }
  },
  {
    "id": "AIR-MW",
    "title": "CO faces a multiway bet and call",
    "category": "Multiway",
    "depth": 150,
    "hero": "CO",
    "cards": [
      "As",
      "Qd"
    ],
    "board": [
      "9s",
      "8d",
      "6c",
      "2h",
      "Kh"
    ],
    "villains": {
      "BTN": {
        "type": "TAG regular",
        "cards": [
          "Tc",
          "9c"
        ],
        "range": "22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s-65s, ATo+, KJo+, QJo",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      },
      "BB": {
        "type": "Loose-passive",
        "cards": [
          "8c",
          "7c"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "CO",
        "raise",
        12
      ],
      [
        "Preflop",
        "BTN",
        "call"
      ],
      [
        "Preflop",
        "BB",
        "call"
      ],
      [
        "Flop",
        "BB",
        "check"
      ],
      [
        "Flop",
        "CO",
        "check"
      ],
      [
        "Flop",
        "BTN",
        "bet",
        25
      ],
      [
        "Flop",
        "BB",
        "call"
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "BTN": {
          "callTo": 75
        },
        "BB": {
          "callTo": 50
        }
      },
      "Turn": {
        "BB": {
          "callTo": 45
        },
        "BTN": {
          "bet": {
            "pct": 0.6
          },
          "callTo": 90
        }
      },
      "River": {
        "BTN": {
          "bet": {
            "pct": 0.6
          }
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "Bare overcards with no immediate straight or flush draw. Bet and call on a connected board tighten both ranges.",
        "ratings": [
          {
            "kind": "fold",
            "grade": 3,
            "why": "Standard disciplined fold."
          },
          {
            "kind": "call",
            "grade": 0,
            "why": "Poor equity realization against two ranges."
          },
          {
            "kind": "raise",
            "grade": 0,
            "why": "No compelling blocker or fold-equity argument."
          }
        ],
        "facing": true,
        "opponents": 2,
        "callMin": 25,
        "callMax": 25
      }
    }
  },
  {
    "id": "3B-JJ",
    "title": "CO faces a small flop bet in a 3-bet pot",
    "category": "3-bet pot",
    "depth": 150,
    "hero": "CO",
    "cards": [
      "Jh",
      "Jd"
    ],
    "board": [
      "Qs",
      "8c",
      "4d",
      "2h",
      "7c"
    ],
    "villains": {
      "BTN": {
        "type": "TAG regular",
        "cards": [
          "As",
          "Kd"
        ],
        "range": "88+, AJs+, KQs, A5s-A2s, AQo+",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      }
    },
    "prefix": [
      [
        "Preflop",
        "CO",
        "raise",
        12
      ],
      [
        "Preflop",
        "BTN",
        "raise",
        40
      ],
      [
        "Preflop",
        "CO",
        "call"
      ],
      [
        "Flop",
        "CO",
        "check"
      ],
      [
        "Flop",
        "BTN",
        "bet",
        25
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "BTN": {
          "callTo": 40
        }
      },
      "Turn": {
        "BTN": {
          "callTo": 30
        }
      },
      "River": {
        "BTN": {
          "callTo": 45
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "JJ is an underpair to Q, not an overpair. Small bet can include AK and worse hands. Keep bluffs in.",
        "ratings": [
          {
            "kind": "call",
            "grade": 3,
            "why": "Call at the favorable price; reassess turn."
          },
          {
            "kind": "fold",
            "grade": 1,
            "why": "Too tight facing a small broad c-bet absent a specific read."
          },
          {
            "kind": "raise",
            "grade": 0,
            "why": "Turns useful showdown value into an unnecessary bluff."
          }
        ],
        "facing": true,
        "callMin": 25,
        "callMax": 25
      },
      "Turn": {
        "note": "Blank turn; preserve showdown value against the preflop 3-bettor.",
        "ratings": [
          {
            "kind": "check",
            "grade": 3,
            "why": "Check; allow missed AK and weaker pairs to remain."
          },
          {
            "kind": "bet",
            "grade": 1,
            "why": "Leading risks folding worse and getting called by better."
          }
        ],
        "unopened": true,
        "opponents": 1
      },
      "River": {
        "note": "After a check-through turn, JJ may have some showdown value. Against a tight 3-bet range, a thin lead is not compulsory.",
        "ratings": [
          {
            "kind": "check",
            "grade": 3,
            "why": "Check to realize showdown equity."
          },
          {
            "kind": "bet",
            "grade": 1,
            "why": "Thin value is questionable without a worse-pair calling read."
          }
        ],
        "unopened": true,
        "opponents": 1
      }
    }
  },
  {
    "id": "RIVER-PASSIVE",
    "title": "BTN faces a river shove",
    "category": "Turn / river",
    "depth": 100,
    "hero": "BTN",
    "cards": [
      "Kh",
      "Qh"
    ],
    "board": [
      "Qc",
      "8d",
      "4s",
      "2h",
      "2c"
    ],
    "villains": {
      "MP": {
        "type": "Loose-passive",
        "cards": [
          "8c",
          "8h"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Preflop",
        "BTN",
        "raise",
        12
      ],
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Flop",
        "MP",
        "check"
      ],
      [
        "Flop",
        "BTN",
        "bet",
        15
      ],
      [
        "Flop",
        "MP",
        "call"
      ],
      [
        "Turn",
        "MP",
        "check"
      ],
      [
        "Turn",
        "BTN",
        "bet",
        38
      ],
      [
        "Turn",
        "MP",
        "call"
      ],
      [
        "River",
        "MP",
        "bet",
        135
      ]
    ],
    "start": "River",
    "plans": {},
    "coach": {
      "River": {
        "note": "Passive shove after two check-calls on a paired board. Sets and 2x are plausible; do not invent bluffs to justify a call.",
        "ratings": [
          {
            "kind": "fold",
            "grade": 3,
            "why": "Exploitative fold against this read."
          },
          {
            "kind": "call",
            "grade": 0,
            "why": "The range would need many more bluffs than the read supports."
          }
        ],
        "facing": true,
        "opponents": 1,
        "callMin": 135,
        "callMax": 135
      }
    }
  },
  {
    "id": "SQUEEZE-JJ",
    "title": "BB faces CO isolation raise",
    "category": "Squeeze",
    "depth": 300,
    "hero": "BB",
    "cards": [
      "Js",
      "Jd"
    ],
    "board": [
      "Jc",
      "8h",
      "4d",
      "2c",
      "Qh"
    ],
    "villains": {
      "UTG": {
        "type": "Loose-passive",
        "cards": [
          "7s",
          "7d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "MP": {
        "type": "Loose-passive",
        "cards": [
          "Ac",
          "8c"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "CO": {
        "type": "TAG regular",
        "cards": [
          "Qd",
          "Qs"
        ],
        "range": "22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s-65s, ATo+, KJo+, QJo",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      }
    },
    "prefix": [
      [
        "Preflop",
        "UTG",
        "call"
      ],
      [
        "Preflop",
        "MP",
        "call"
      ],
      [
        "Preflop",
        "CO",
        "raise",
        14
      ]
    ],
    "start": "Preflop",
    "plans": {
      "Preflop": {
        "UTG": {
          "callTo": 55
        },
        "MP": {
          "callTo": 20
        },
        "CO": {
          "callTo": 100
        }
      },
      "Flop": {
        "UTG": {
          "callTo": 30
        },
        "CO": {
          "callTo": 150
        }
      },
      "Turn": {
        "CO": {
          "callTo": 230
        }
      },
      "River": {
        "CO": {
          "raise": {
            "mult": 3,
            "max": 180
          },
          "callAll": true
        }
      }
    },
    "coach": {
      "Preflop": {
        "note": "JJ is ahead of a typical CO isolation range. OOP and two limpers still behind: size near 4x.",
        "ratings": [
          {
            "kind": "raise",
            "grade": 3,
            "why": "Strong squeeze size; charge the limpers.",
            "min": 50,
            "max": 60
          },
          {
            "kind": "raise",
            "grade": 2,
            "why": "A defensible sizing adjustment.",
            "min": 61,
            "max": 75
          },
          {
            "kind": "raise",
            "grade": 1,
            "why": "This size is less suited to the field."
          },
          {
            "kind": "call",
            "grade": 1,
            "why": "Invites calls and loses initiative."
          },
          {
            "kind": "fold",
            "grade": 0,
            "why": "Too tight against a CO isolation range."
          }
        ],
        "facing": true,
        "suggest": [
          50,
          55,
          60
        ]
      },
      "Flop": {
        "note": "Top set. Extract value from overpairs and strong pairs; first to act.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Build value from worse hands.",
            "pctMin": 0.4,
            "pctMax": 0.8
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet; sizing is opponent-dependent."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "A trap can be reasonable if CO reliably bets."
          }
        ],
        "unopened": true
      },
      "Turn": {
        "note": "Top set remains strong. Keep building value.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Continue value betting.",
            "pctMin": 0.45,
            "pctMax": 0.85
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet with less efficient sizing."
          },
          {
            "kind": "check",
            "grade": 1,
            "why": "Risks losing a street."
          }
        ],
        "unopened": true
      }
    }
  },
  {
    "id": "BB-65",
    "title": "BB overlimped pot on a connected flop",
    "category": "Multiway",
    "depth": 400,
    "hero": "BB",
    "cards": [
      "6s",
      "5s"
    ],
    "board": [
      "9s",
      "8d",
      "7c",
      "2h",
      "4d"
    ],
    "villains": {
      "UTG": {
        "type": "Loose-passive",
        "cards": [
          "9h",
          "8h"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      },
      "CO": {
        "type": "Calling station",
        "cards": [
          "Ts",
          "6h"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o, T6o",
        "read": "Calls too wide with pairs and draws; rarely raises as a bluff."
      },
      "SB": {
        "type": "Loose-passive",
        "cards": [
          "Ad",
          "7d"
        ],
        "range": "22-JJ, A2s-AQs, K2s-KQs, Q5s-QJs, J7s-JTs, T7s-T9s, 96s-98s, 85s-87s, 75s-76s, 64s-65s, 54s, A2o-AJo, K9o-KQo, Q9o-QJo, J9o-JTo, T8o-T9o, 98o, 87o",
        "read": "Limp/calls a wide range, tends to play made hands passively, rarely applies big bluff pressure."
      }
    },
    "prefix": [
      [
        "Preflop",
        "UTG",
        "call"
      ],
      [
        "Preflop",
        "CO",
        "call"
      ],
      [
        "Preflop",
        "SB",
        "call"
      ],
      [
        "Preflop",
        "BB",
        "check"
      ],
      [
        "Flop",
        "SB",
        "check"
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "UTG": {
          "callTo": 35
        },
        "CO": {
          "callTo": 70
        },
        "SB": {
          "callTo": 10
        }
      },
      "Turn": {
        "UTG": {
          "callTo": 45
        },
        "CO": {
          "callTo": 90
        },
        "SB": {
          "callTo": 10
        }
      },
      "River": {
        "UTG": {
          "callTo": 30
        },
        "CO": {
          "callAll": true
        },
        "SB": {
          "callTo": 5
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "65 is a made 9-high straight, not a draw. JT makes a J-high straight and T6 a T-high straight. Wide limped ranges contain both worse and better hands.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Lead for value from pairs, two pair and draws; beware large raises.",
            "pctMin": 0.66,
            "pctMax": 1.55
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value bet; consider sizing on a coordinated multiway board."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Checking can be defensible, but passive opponents may check through."
          }
        ],
        "unopened": true,
        "opponents": 3
      },
      "Turn": {
        "note": "2h leaves the made 9-high straight intact. JT and T6 remain higher straights. Value is available but avoid treating this as the nuts.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Value bet a sensible amount into these loose ranges.",
            "pctMin": 0.4,
            "pctMax": 0.8
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Size is defensible; account for the higher straights."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Defensible to control pot size if the continuing ranges are strong."
          }
        ],
        "unopened": true
      },
      "River": {
        "note": "4d does not complete a flush or change the existing higher straights. We can target two pair, sets and worse holdings with a modest bet; very large sizing risks losing these calls.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Measured value bet.",
            "pctMin": 0.25,
            "pctMax": 0.65
          },
          {
            "kind": "bet",
            "grade": 1,
            "why": "A large value bet may isolate against the higher straights."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Defensible given the previous multiway calls."
          }
        ],
        "unopened": true
      }
    }
  },
  {
    "id": "PROBE",
    "title": "BB following a checked-through flop",
    "category": "Single-raised",
    "depth": 500,
    "hero": "BB",
    "cards": [
      "9c",
      "8c"
    ],
    "board": [
      "As",
      "6d",
      "3c",
      "5c",
      "Qd"
    ],
    "villains": {
      "BTN": {
        "type": "TAG regular",
        "cards": [
          "Kh",
          "Qh"
        ],
        "range": "22+, A2s+, K9s+, Q9s+, J9s+, T8s+, 98s-65s, ATo+, KJo+, QJo",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      }
    },
    "prefix": [
      [
        "Preflop",
        "BTN",
        "raise",
        12
      ],
      [
        "Preflop",
        "BB",
        "call"
      ],
      [
        "Flop",
        "BB",
        "check"
      ],
      [
        "Flop",
        "BTN",
        "check"
      ]
    ],
    "start": "Turn",
    "plans": {
      "Turn": {
        "BTN": {
          "callTo": 12
        }
      },
      "River": {
        "BTN": {
          "bet": {
            "pct": 0.66
          },
          "callTo": 35
        }
      }
    },
    "coach": {
      "Turn": {
        "note": "Turn 5c gives a club flush draw; BB has many 74, 42 and two-pair holdings. BTN may check back strong Ax, so probe selectively.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Semi-bluff against missed broadways and some underpairs.",
            "pctMin": 0.5,
            "pctMax": 0.85
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Reasonable probe; sizing affects risk and fold equity."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Defensible realizing equity when check-back range is protected."
          }
        ],
        "unopened": true,
        "opponents": 1
      },
      "River": {
        "note": "Missed clubs; Q improves some checked-back broadways. Do not automatically barrel.",
        "ratings": [
          {
            "kind": "check",
            "grade": 3,
            "why": "Give up or assess a bet; no automatic second barrel."
          },
          {
            "kind": "bet",
            "grade": 1,
            "why": "Requires a specific folding-range read."
          }
        ],
        "unopened": true,
        "opponents": 1
      }
    },
    "short": true
  },
  {
    "id": "3B-AK",
    "title": "SB in a 3-bet pot versus CO",
    "category": "3-bet pot",
    "depth": 200,
    "hero": "SB",
    "cards": [
      "As",
      "Ks"
    ],
    "board": [
      "Kh",
      "9d",
      "4c",
      "2s",
      "7d"
    ],
    "villains": {
      "CO": {
        "type": "TAG regular",
        "cards": [
          "Kc",
          "Qc"
        ],
        "range": "88-QQ, AJs+, KQs, KJs, QJs, JTs, T9s, 98s, AQo+",
        "read": "Position-aware opener; can c-bet missed broadways and give up on later streets."
      }
    },
    "prefix": [
      [
        "Preflop",
        "CO",
        "raise",
        12
      ],
      [
        "Preflop",
        "SB",
        "raise",
        48
      ],
      [
        "Preflop",
        "BB",
        "fold"
      ],
      [
        "Preflop",
        "CO",
        "call"
      ]
    ],
    "start": "Flop",
    "plans": {
      "Flop": {
        "CO": {
          "callTo": 85
        }
      },
      "Turn": {
        "CO": {
          "callTo": 155
        }
      },
      "River": {
        "CO": {
          "callTo": 170
        }
      }
    },
    "coach": {
      "Flop": {
        "note": "Hero has top pair top kicker as the OOP 3-bettor. CO has KQ, KJs and pocket pairs; use a value sizing that retains worse hands.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Moderate value bet against the caller range.",
            "pctMin": 0.25,
            "pctMax": 0.55
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Still a value bet, but sizing may narrow the calling range."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Checking some strong hands is defensible against a capable player."
          }
        ],
        "unopened": true,
        "opponents": 1
      },
      "Turn": {
        "note": "Blank turn. Continue extracting value if Villain calls the flop; avoid assuming every regular calls three large streets.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Value bet a sensible fraction of the pot.",
            "pctMin": 0.4,
            "pctMax": 0.75
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Value is reasonable; sizing is less efficient."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Defensible if the calling range is tight."
          }
        ],
        "unopened": true,
        "opponents": 1
      },
      "River": {
        "note": "River is fairly static. Consider a smaller third street targeting KQ and KJ; this is not an automatic stack-off against a regular.",
        "ratings": [
          {
            "kind": "bet",
            "grade": 3,
            "why": "Moderate value sizing targets worse kings.",
            "pctMin": 0.25,
            "pctMax": 0.55
          },
          {
            "kind": "bet",
            "grade": 2,
            "why": "Potentially defensible, but a large bet may lose calls."
          },
          {
            "kind": "check",
            "grade": 2,
            "why": "Reasonable if prior calls narrow range significantly."
          }
        ],
        "unopened": true,
        "opponents": 1
      }
    }
  }
];
