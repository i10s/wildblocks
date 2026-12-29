// Made from outline.json by `node test/plan.test.mjs --write`. Edit the json, not this file. (A .js copy because older iPads cannot import json.)
export default [
  {
    "id": "0-01",
    "grade": 0,
    "week": 1,
    "title": "Silly Sock Sort",
    "big": "We can put things together when they are the same in some way.",
    "can": "Sort things by color, size or kind, and say why they go together.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "K.MD.B.3"
    ],
    "needs": [],
    "boards": [
      "cards",
      "graph"
    ],
    "gens": [
      [
        "sortinto",
        {
          "groups": 2,
          "max": 6
        }
      ],
      [
        "sortinto",
        {
          "ask": "oddone",
          "n": 4
        }
      ],
      [
        "sortinto",
        {
          "groups": 3,
          "max": 9
        }
      ],
      [
        "sortinto",
        {
          "ask": "rule",
          "groups": 2
        }
      ]
    ],
    "slips": [
      [
        "switchedRule",
        "Starts sorting by color, then changes to size halfway through."
      ],
      [
        "leftOver",
        "Leaves out the thing that is hard to place instead of making a new group."
      ]
    ],
    "story": "Sort the monster's laundry, toys and snacks, and find the one that does not belong.",
    "life": "Sort a pile of clean socks, then tell someone your sorting rule.",
    "joke": "Why did the sock go to school? It wanted to find its pair.",
    "sprint": null,
    "minutes": 8
  },
  {
    "id": "0-02",
    "grade": 0,
    "week": 2,
    "title": "One Touch, One Number",
    "big": "When we count, each thing gets one touch and one number.",
    "can": "Count up to 5 things, touching each one once.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.B.4",
      "K.CC.B.4.a"
    ],
    "needs": [
      "0-01"
    ],
    "boards": [
      "pic",
      "tens"
    ],
    "gens": [
      [
        "count",
        {
          "max": 3,
          "how": "line"
        }
      ],
      [
        "count",
        {
          "max": 5,
          "how": "line"
        }
      ],
      [
        "count",
        {
          "max": 5,
          "how": "scatter"
        }
      ],
      [
        "countout",
        {
          "max": 5
        }
      ]
    ],
    "slips": [
      [
        "countedTwice",
        "Touches the same thing twice, so the count is too big."
      ],
      [
        "skippedOne",
        "Hops over a thing, so the count is too small."
      ],
      [
        "saidTooFast",
        "Says the numbers faster than the finger moves."
      ]
    ],
    "story": "Count the berries Blip is about to munch, one berry at a time.",
    "life": "Touch and count the spoons in the drawer, up to 5.",
    "joke": "How do you count a cow? With a cow-culator.",
    "sprint": null,
    "minutes": 8
  },
  {
    "id": "0-03",
    "grade": 0,
    "week": 3,
    "title": "The Last Number Wins",
    "big": "The last number you say tells how many there are.",
    "can": "Answer \"how many?\" up to 5, even after the things get moved around.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.B.4",
      "K.CC.B.4.b",
      "K.CC.B.5"
    ],
    "needs": [
      "0-02"
    ],
    "boards": [
      "tens",
      "pic"
    ],
    "gens": [
      [
        "count",
        {
          "max": 5,
          "how": "line"
        }
      ],
      [
        "count",
        {
          "max": 5,
          "how": "circle"
        }
      ],
      [
        "count",
        {
          "ask": "still",
          "max": 5
        }
      ],
      [
        "countout",
        {
          "max": 5
        }
      ]
    ],
    "slips": [
      [
        "recounts",
        "Counts all over again when asked \"so how many?\" instead of saying the last number."
      ],
      [
        "movedMeansMore",
        "Thinks spreading things out makes more of them."
      ],
      [
        "circleForever",
        "Keeps counting around a circle and never stops."
      ]
    ],
    "story": "Snacks get moved to a new plate. Are there still the same number?",
    "life": "Count 5 toys, mix them up, and guess how many before you count again.",
    "joke": "What is a monster's favorite number? Ate.",
    "sprint": [
      "quicklook",
      {
        "max": 3
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-04",
    "grade": 0,
    "week": 4,
    "title": "Zero the Hero",
    "big": "We can write a number to say how many, and zero means none at all.",
    "can": "Read and write 0, 1, 2, 3, 4 and 5 and match each one to a group.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.3",
      "K.CC.B.5"
    ],
    "needs": [
      "0-03"
    ],
    "boards": [
      "pic",
      "eq"
    ],
    "gens": [
      [
        "matchnum",
        {
          "max": 5
        }
      ],
      [
        "count",
        {
          "min": 0,
          "max": 5,
          "how": "line"
        }
      ],
      [
        "writenum",
        {
          "min": 0,
          "max": 5
        }
      ],
      [
        "countout",
        {
          "min": 0,
          "max": 5
        }
      ]
    ],
    "slips": [
      [
        "flippedDigit",
        "Writes a 2, 3 or 5 backwards."
      ],
      [
        "zeroIsOne",
        "Says an empty plate has 1 because there is 1 plate."
      ],
      [
        "mixUp25",
        "Mixes up 2 and 5 because they look alike."
      ]
    ],
    "story": "The monster burped and now the bowl has none. What number is that?",
    "life": "Draw a big number in the air, on the sand or in some flour. Can someone guess it?",
    "joke": "What did 0 say to 8? Nice belt!",
    "sprint": [
      "quicklook",
      {
        "max": 4
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-05",
    "grade": 0,
    "week": 5,
    "title": "Shape Safari",
    "big": "A shape keeps its name even when it is turned, tiny or huge.",
    "can": "Find and name circles, squares, triangles, rectangles and hexagons around the house.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "K.G.A.1",
      "K.G.A.2"
    ],
    "needs": [
      "0-01"
    ],
    "boards": [
      "shapes",
      "puzzle"
    ],
    "gens": [
      [
        "shapename",
        {
          "of": [
            "circle",
            "square",
            "triangle"
          ]
        }
      ],
      [
        "shapename",
        {
          "of": [
            "circle",
            "square",
            "triangle",
            "rectangle",
            "hexagon"
          ],
          "turned": true
        }
      ],
      [
        "shapename",
        {
          "ask": "hunt",
          "max": 5
        }
      ],
      [
        "shapesort",
        {
          "of": [
            "triangle",
            "rectangle",
            "hexagon"
          ]
        }
      ]
    ],
    "slips": [
      [
        "turnedNewShape",
        "Says a square standing on its corner is not a square any more."
      ],
      [
        "skinnyTriangle",
        "Does not believe a long thin triangle is a triangle."
      ],
      [
        "ovalCircle",
        "Calls an oval a circle."
      ]
    ],
    "story": "Blip drew a map with shapes. Find the triangle roof and the circle door.",
    "life": "Go on a shape safari. Find one circle, one rectangle and one triangle in your house.",
    "joke": "What did the triangle say to the circle? You are pointless!",
    "sprint": [
      "quicklook",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-06",
    "grade": 0,
    "week": 6,
    "title": "Where Is Blip?",
    "big": "Little words like above, below and behind tell us where things are.",
    "can": "Use above, below, beside, in front of, behind and next to, and follow directions with them.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "K.G.A.1"
    ],
    "needs": [
      "0-05"
    ],
    "boards": [
      "where",
      "shapes"
    ],
    "gens": [
      [
        "position",
        {
          "words": [
            "above",
            "below",
            "beside"
          ]
        }
      ],
      [
        "position",
        {
          "words": [
            "in front of",
            "behind",
            "next to"
          ]
        }
      ],
      [
        "position",
        {
          "ask": "put",
          "words": [
            "above",
            "below",
            "beside",
            "behind"
          ]
        }
      ]
    ],
    "slips": [
      [
        "swapFrontBehind",
        "Mixes up in front of and behind."
      ],
      [
        "whoseSide",
        "Says where the thing is from his own seat, not next to the thing asked about."
      ]
    ],
    "story": "Blip is hiding again. Is he above the bed, below it, or behind the door?",
    "life": "Play hide the teddy. Give clues with only above, below, beside and behind.",
    "joke": "Where do monsters go when they hide? Somewhere behind the burp.",
    "sprint": [
      "countfrom",
      {
        "to": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "0-07",
    "grade": 0,
    "week": 7,
    "title": "Five and Some More",
    "big": "The numbers 6 to 10 are a full row of five and some more.",
    "can": "Count and count out groups of 6 to 10.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.B.5",
      "K.CC.B.4",
      "K.CC.B.4.a",
      "K.CC.B.4.b"
    ],
    "needs": [
      "0-03"
    ],
    "boards": [
      "tens",
      "pic"
    ],
    "gens": [
      [
        "tenplus",
        {
          "from": 5,
          "min": 6,
          "max": 10
        }
      ],
      [
        "count",
        {
          "min": 6,
          "max": 10,
          "how": "line"
        }
      ],
      [
        "count",
        {
          "min": 6,
          "max": 10,
          "how": "array"
        }
      ],
      [
        "countout",
        {
          "min": 6,
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "lostTrack",
        "Loses his place after 5 and skips or repeats a thing."
      ],
      [
        "startsAtOne",
        "Counts the full row of five again, one by one, every time."
      ],
      [
        "didNotStop",
        "Counts out past the number that was asked for."
      ]
    ],
    "story": "A monster hand has 5 claws. Count one full hand and some more.",
    "life": "Set out 10 crackers in two rows of five. Eat one, then count again.",
    "joke": "Why did the ten frame feel so happy? It was full.",
    "sprint": [
      "quicklook",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-08",
    "grade": 0,
    "week": 8,
    "title": "Number Writing Gym",
    "big": "Every number from 6 to 10 has its own shape we can write.",
    "can": "Read and write 6, 7, 8, 9 and 10 and match each one to a group.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.3",
      "K.CC.B.5"
    ],
    "needs": [
      "0-04",
      "0-07"
    ],
    "boards": [
      "tens",
      "eq"
    ],
    "gens": [
      [
        "matchnum",
        {
          "min": 5,
          "max": 10
        }
      ],
      [
        "count",
        {
          "min": 6,
          "max": 10,
          "how": "line"
        }
      ],
      [
        "writenum",
        {
          "min": 6,
          "max": 10
        }
      ],
      [
        "missnum",
        {
          "to": 10
        }
      ]
    ],
    "slips": [
      [
        "flip69",
        "Mixes up 6 and 9."
      ],
      [
        "tenAsOne",
        "Writes 10 as a 1 and a 0 far apart, or as 01."
      ],
      [
        "flippedDigit",
        "Writes a 7 or 9 backwards."
      ]
    ],
    "story": "Put the right number tag on each jar of monster snacks.",
    "life": "Find the numbers 6, 7, 8, 9 and 10 on boxes, doors or a remote.",
    "joke": "Why was 6 afraid of 7? Because 7, 8, 9!",
    "sprint": [
      "countfrom",
      {
        "to": 20
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-09",
    "grade": 0,
    "week": 9,
    "title": "The One More Staircase",
    "big": "The next number is always just one more.",
    "can": "Say one more and one less than any number to 10, and put numbers in order.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.B.4",
      "K.CC.B.4.c",
      "K.CC.A.2"
    ],
    "needs": [
      "0-07",
      "0-08"
    ],
    "boards": [
      "line",
      "tens"
    ],
    "gens": [
      [
        "moreby",
        {
          "by": 1,
          "max": 5
        }
      ],
      [
        "moreby",
        {
          "by": 1,
          "max": 10
        }
      ],
      [
        "moreby",
        {
          "by": -1,
          "max": 10
        }
      ],
      [
        "order",
        {
          "max": 10,
          "n": 4
        }
      ],
      [
        "countfrom",
        {
          "to": 10
        }
      ]
    ],
    "slips": [
      [
        "countsAll",
        "Starts again at 1 instead of going from the number he already has."
      ],
      [
        "wrongWay",
        "Gives one more when asked for one less."
      ],
      [
        "skipsStep",
        "Jumps two steps on the staircase."
      ]
    ],
    "story": "One more monster gets on the bus. How many are riding now?",
    "life": "Climb the stairs and count each step. Then go down and count backwards.",
    "joke": "What did the first stair say to the next one? Look up to me? No, you are one more!",
    "sprint": [
      "countfrom",
      {
        "to": 20
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-10",
    "grade": 0,
    "week": 10,
    "title": "Long, Short, Tall",
    "big": "Line up the ends to see which one is longer.",
    "can": "Put two things side by side and say which is longer, shorter or taller.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "K.MD.A.1",
      "K.MD.A.2"
    ],
    "needs": [
      "0-01"
    ],
    "boards": [
      "ruler",
      "cards"
    ],
    "gens": [
      [
        "comparethings",
        {
          "by": "length",
          "n": 2,
          "lined": true
        }
      ],
      [
        "comparethings",
        {
          "by": "length",
          "n": 2,
          "lined": false
        }
      ],
      [
        "comparethings",
        {
          "by": "height",
          "n": 2
        }
      ],
      [
        "measurewhat",
        {
          "of": [
            "long",
            "tall",
            "heavy"
          ]
        }
      ]
    ],
    "slips": [
      [
        "endsNotLined",
        "Compares only one end and forgets to line up the other."
      ],
      [
        "curvyShorter",
        "Thinks a curly string is shorter than a straight one that looks longer."
      ],
      [
        "tallIsOld",
        "Says the bigger one is older, not taller."
      ]
    ],
    "story": "Whose scarf is longer, Blip's or the Professor's? Line up the ends.",
    "life": "Find 3 things shorter than your hand and 1 thing longer than your arm.",
    "joke": "Why did the ruler win the race? Every centimeter counted!",
    "sprint": [
      "quicklook",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-11",
    "grade": 0,
    "week": 11,
    "title": "More, Fewer or the Same?",
    "big": "Match things up one to one to see which group has more.",
    "can": "Compare two groups up to 10 and say more, fewer or the same.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.C.6"
    ],
    "needs": [
      "0-07",
      "0-10"
    ],
    "boards": [
      "pic",
      "tens"
    ],
    "gens": [
      [
        "moreless",
        {
          "max": 5,
          "how": "matched"
        }
      ],
      [
        "moreless",
        {
          "max": 10,
          "how": "mixed"
        }
      ],
      [
        "moreless",
        {
          "ask": "makesame",
          "max": 8
        }
      ],
      [
        "moreless",
        {
          "ask": "makemore",
          "max": 8
        }
      ],
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 2,
          "max": 8
        }
      ]
    ],
    "slips": [
      [
        "biggerStuff",
        "Thinks 3 big apples are more than 5 tiny berries."
      ],
      [
        "longerRow",
        "Picks the row that is spread out, not the row with more."
      ],
      [
        "fewerMore",
        "Points to more when asked which has fewer."
      ]
    ],
    "story": "Does every monster get a cupcake, or will one be sad and burp?",
    "life": "Set the table. Are there more forks or more cups? Match them up to check.",
    "joke": "Why do monsters love buffets? There is always s'more.",
    "sprint": [
      "quicklook",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-12",
    "grade": 0,
    "week": 12,
    "title": "Number Showdown",
    "big": "The number that comes later when we count is the bigger number.",
    "can": "Look at two written numbers up to 10 and tell which is bigger.",
    "kind": "new",
    "unit": true,
    "strand": "number",
    "codes": [
      "K.CC.C.7",
      "K.CC.C.6"
    ],
    "needs": [
      "0-08",
      "0-09",
      "0-11"
    ],
    "boards": [
      "line",
      "cards"
    ],
    "gens": [
      [
        "cmp",
        {
          "max": 5,
          "words": true
        }
      ],
      [
        "cmp",
        {
          "max": 10,
          "words": true
        }
      ],
      [
        "order",
        {
          "max": 10,
          "n": 3
        }
      ],
      [
        "between",
        {
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "bigInk",
        "Picks the number that is printed larger on the page."
      ],
      [
        "flip69",
        "Reads 6 as 9, so the answer turns around."
      ],
      [
        "smallerPick",
        "Picks the smaller one when the question says bigger."
      ]
    ],
    "story": "Two monsters race up the number line. Who got farther?",
    "life": "Play Number Showdown with cards: flip two, the bigger number wins both.",
    "joke": "Why was the number line so calm? It knew just where everyone stood.",
    "sprint": [
      "countfrom",
      {
        "to": 30
      }
    ],
    "minutes": 9
  },
  {
    "id": "0-13",
    "grade": 0,
    "week": 13,
    "title": "Quick Eyes",
    "big": "Your eyes can see how many without counting one by one.",
    "can": "See small groups at a glance, and use fives and tens to see bigger ones.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.B.5",
      "K.CC.B.4.b"
    ],
    "needs": [
      "0-07",
      "0-11"
    ],
    "boards": [
      "tens",
      "pic"
    ],
    "gens": [
      [
        "quicklook",
        {
          "max": 5
        }
      ],
      [
        "quicklook",
        {
          "max": 10,
          "how": "frame"
        }
      ],
      [
        "quicklook",
        {
          "max": 10,
          "how": "dice"
        }
      ],
      [
        "maketen",
        {
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "guessWild",
        "Says any number fast instead of looking for a group inside."
      ],
      [
        "emptyBoxes",
        "Counts the empty boxes, not the dots."
      ]
    ],
    "story": "The lights go on for one blink. How many monsters did you see?",
    "life": "Roll a die ten times and shout how many dots as fast as you see them.",
    "joke": "What has lots of dots and never gets sick of them? A die!",
    "sprint": [
      "quicklook",
      {
        "max": 6
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-14",
    "grade": 0,
    "week": 14,
    "title": "Hiding Partners",
    "big": "A number is made of two parts, and there is more than one way to split it.",
    "can": "Break 3, 4 and 5 into two parts in different ways.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.3"
    ],
    "needs": [
      "0-04",
      "0-13"
    ],
    "boards": [
      "bonds",
      "pic"
    ],
    "gens": [
      [
        "bond",
        {
          "min": 3,
          "max": 4
        }
      ],
      [
        "bond",
        {
          "total": 5
        }
      ],
      [
        "bond",
        {
          "how": "hiding",
          "total": 5
        }
      ],
      [
        "allways",
        {
          "total": 5
        }
      ],
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 2,
          "max": 5
        }
      ]
    ],
    "slips": [
      [
        "partIsWhole",
        "Says the whole number when asked for the hidden part."
      ],
      [
        "onlyOneWay",
        "Finds one pair and thinks that is the only pair."
      ],
      [
        "extraOne",
        "The two parts add up to one too many."
      ]
    ],
    "story": "5 monsters play hide and seek. You can see 2. How many are hiding?",
    "life": "Hide some of 5 coins under a cup. Can someone work out how many are hiding?",
    "joke": "Where do numbers hide? Right behind the equal sign.",
    "sprint": [
      "countfrom",
      {
        "to": 30
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-15",
    "grade": 0,
    "week": 15,
    "title": "Putting Together",
    "big": "Adding means putting groups together to see how many in all.",
    "can": "Act out and solve adding stories up to 5.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.1",
      "K.OA.A.2"
    ],
    "needs": [
      "0-14"
    ],
    "boards": [
      "pic",
      "bonds"
    ],
    "gens": [
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join"
          ],
          "max": 5,
          "pic": true
        }
      ],
      [
        "add",
        {
          "max": 5,
          "pic": true
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "part"
          ],
          "max": 5,
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "countedOnePart",
        "Counts only the group that came last."
      ],
      [
        "countedTwice",
        "Counts one thing in both groups."
      ],
      [
        "notTogether",
        "Says both numbers, \"2 and 3\", and does not put them together."
      ]
    ],
    "story": "2 burps, then 3 more burps. How many burps in all? Act it out!",
    "life": "Put 2 toys in a box, then 3 more. Count what is in the box.",
    "joke": "What do you get when you add a monster and a soda? One big burp.",
    "sprint": [
      "quicklook",
      {
        "max": 6
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-16",
    "grade": 0,
    "week": 16,
    "title": "Munch! Taking Away",
    "big": "Taking away means some go away and we see what is left.",
    "can": "Act out and solve take-away stories up to 5.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.1",
      "K.OA.A.2"
    ],
    "needs": [
      "0-15"
    ],
    "boards": [
      "pic",
      "tens"
    ],
    "gens": [
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "takeaway"
          ],
          "max": 5,
          "pic": true
        }
      ],
      [
        "sub",
        {
          "max": 5,
          "pic": true
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "takeaway"
          ],
          "max": 5,
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "saysTaken",
        "Says how many went away, not how many are left."
      ],
      [
        "addsInstead",
        "Puts them together because that is what we did last week."
      ],
      [
        "countsCrossed",
        "Counts the crossed-out ones too."
      ]
    ],
    "story": "The monster had 5 cookies and munched 2. How many are left?",
    "life": "Start with 5 grapes. Eat 2. How many are left? Now eat 1 more.",
    "joke": "Why was the plate empty? The monster did subtraction with his mouth.",
    "sprint": [
      "bond",
      {
        "min": 3,
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-17",
    "grade": 0,
    "week": 17,
    "title": "Plus, Minus, Same As",
    "big": "We can write a story with the signs +, - and =.",
    "can": "Match a story to a number sentence, and add and subtract up to 5.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.1",
      "K.OA.A.5"
    ],
    "needs": [
      "0-15",
      "0-16"
    ],
    "boards": [
      "eq",
      "pic"
    ],
    "gens": [
      [
        "storytoeq",
        {
          "max": 5
        }
      ],
      [
        "add",
        {
          "max": 5
        }
      ],
      [
        "sub",
        {
          "max": 5
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "max": 5,
          "hide": "end"
        }
      ]
    ],
    "slips": [
      [
        "wrongSign",
        "Uses plus for a take-away story."
      ],
      [
        "equalsMeansGo",
        "Thinks = means \"write the answer\" and not \"is the same as\"."
      ],
      [
        "readsAcross",
        "Reads 3 + 2 as thirty-two."
      ]
    ],
    "story": "Choose the number sentence that tells the story of the burping bugs.",
    "life": "Act out 3 + 1 and 4 - 2 with toys for someone in your family.",
    "joke": "What did the plus sign say to the minus sign? You are so negative!",
    "sprint": [
      "add",
      {
        "max": 4
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-18",
    "grade": 0,
    "week": 18,
    "title": "Flat or Solid?",
    "big": "Flat shapes lie on paper, and solid shapes are fat enough to hold.",
    "can": "Tell flat from solid, and name cubes, cones, cylinders and spheres.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "K.G.A.3",
      "K.G.A.2",
      "K.G.A.1"
    ],
    "needs": [
      "0-05"
    ],
    "boards": [
      "shapes",
      "cubes"
    ],
    "gens": [
      [
        "shapesort",
        {
          "by": "solid",
          "max": 6
        }
      ],
      [
        "shapename",
        {
          "of": [
            "cube",
            "sphere"
          ]
        }
      ],
      [
        "shapename",
        {
          "of": [
            "cube",
            "sphere",
            "cone",
            "cylinder"
          ]
        }
      ],
      [
        "shapesort",
        {
          "by": "rolls",
          "max": 4
        }
      ]
    ],
    "slips": [
      [
        "ballCircle",
        "Calls a ball a circle."
      ],
      [
        "cubeSquare",
        "Calls a cube a square because each side looks like one."
      ],
      [
        "cansAreCircles",
        "Looks only at the top of a can and says circle."
      ]
    ],
    "story": "Will it roll or will it stack? Help Blip pack the snack box.",
    "life": "Find a cube, a cylinder and a sphere in the kitchen. Which ones roll?",
    "joke": "Why did the sphere miss school? It just rolled right by.",
    "sprint": [
      "add",
      {
        "max": 5
      }
    ],
    "minutes": 9
  },
  {
    "id": "0-19",
    "grade": 0,
    "week": 19,
    "title": "Past Twenty We Go",
    "big": "After every 9 comes a new ten, and the pattern starts again.",
    "can": "Count out loud to 50, and keep going from any number.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.1",
      "K.CC.A.2"
    ],
    "needs": [
      "0-08",
      "0-09"
    ],
    "boards": [
      "chart",
      "line"
    ],
    "gens": [
      [
        "countfrom",
        {
          "to": 20
        }
      ],
      [
        "countfrom",
        {
          "to": 50
        }
      ],
      [
        "countfrom",
        {
          "min": 25,
          "to": 50
        }
      ],
      [
        "missnum",
        {
          "to": 50
        }
      ]
    ],
    "slips": [
      [
        "twentyTen",
        "Says twenty-nine, twenty-ten."
      ],
      [
        "teenOrTy",
        "Mixes up thirteen and thirty."
      ],
      [
        "startsAtOne",
        "Goes back to 1 instead of counting on from 27."
      ]
    ],
    "story": "The bus counter is stuck on 29. What comes next?",
    "life": "Count 30 hops, 30 claps or 30 steps to the mailbox.",
    "joke": "What comes after twenty-nine burps? A very sleepy monster.",
    "sprint": [
      "sub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-20",
    "grade": 0,
    "week": 20,
    "title": "Partners of 6 and 7",
    "big": "Six and seven can split into two parts in lots of ways.",
    "can": "Find every pair of parts for 6 and for 7.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.3"
    ],
    "needs": [
      "0-14",
      "0-07"
    ],
    "boards": [
      "bonds",
      "tens"
    ],
    "gens": [
      [
        "bond",
        {
          "total": 6
        }
      ],
      [
        "bond",
        {
          "total": 7
        }
      ],
      [
        "bond",
        {
          "how": "hiding",
          "total": 7
        }
      ],
      [
        "allways",
        {
          "total": 6
        }
      ],
      [
        "allways",
        {
          "total": 7
        }
      ]
    ],
    "slips": [
      [
        "extraOne",
        "Counts the last thing in both parts."
      ],
      [
        "partIsWhole",
        "Says 7 when asked for the hidden part of 7."
      ],
      [
        "missedZero",
        "Does not think 0 and 6 is a pair."
      ]
    ],
    "story": "7 socks: some striped, some plain. What could they be?",
    "life": "Shake 6 coins and drop them. How many heads? How many tails? Do it 5 times.",
    "joke": "Why do 3 and 4 hold hands? Together they are 7th heaven.",
    "sprint": [
      "add",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-21",
    "grade": 0,
    "week": 21,
    "title": "Partners of 8 and 9",
    "big": "When one part goes up by one, the other part goes down by one.",
    "can": "Find every pair of parts for 8 and for 9.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.3"
    ],
    "needs": [
      "0-20"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "bond",
        {
          "min": 8,
          "max": 9
        }
      ],
      [
        "bond",
        {
          "how": "hiding",
          "total": 9
        }
      ],
      [
        "allways",
        {
          "total": 8
        }
      ],
      [
        "allways",
        {
          "total": 9
        }
      ],
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 2,
          "max": 9
        }
      ]
    ],
    "slips": [
      [
        "extraOne",
        "One part goes up and he forgets to make the other go down."
      ],
      [
        "guessPart",
        "Guesses the hidden part and does not check that both make the whole."
      ],
      [
        "skipsPair",
        "Lists pairs out of order and misses one."
      ]
    ],
    "story": "9 monsters, two beds. How many ways can they pile in?",
    "life": "Hold up 8 fingers. Now find 3 other ways to show 8.",
    "joke": "What did 9 say when it split up? We will always be part of each other.",
    "sprint": [
      "sub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-22",
    "grade": 0,
    "week": 22,
    "title": "Best Friends of Ten",
    "big": "Every number has one friend that fills it up to ten.",
    "can": "Find the partner that makes 10 for any number 1 to 9.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.4",
      "K.OA.A.3"
    ],
    "needs": [
      "0-13",
      "0-21"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "maketen",
        {
          "pic": true
        }
      ],
      [
        "bond",
        {
          "total": 10
        }
      ],
      [
        "bond",
        {
          "how": "hiding",
          "total": 10
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "max": 10,
          "min": 10,
          "hide": "change"
        }
      ]
    ],
    "slips": [
      [
        "offByOne",
        "Counts the last full box again, so 7 needs 4."
      ],
      [
        "usesFive",
        "Fills up to five and stops."
      ],
      [
        "countsFull",
        "Counts the full boxes when the empty ones were asked for."
      ]
    ],
    "story": "10 seats on the monster coaster. 6 are full. How many more can ride?",
    "life": "Put 10 cups or blocks in a row and knock some down. How many fell? How many stand?",
    "joke": "Why is 10 never lonely? It has nine best friends.",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-23",
    "grade": 0,
    "week": 23,
    "title": "Adding to Ten",
    "big": "Start with one number and count on the rest.",
    "can": "Add any two numbers with a total up to 10.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.2",
      "K.OA.A.1"
    ],
    "needs": [
      "0-15",
      "0-17",
      "0-22"
    ],
    "boards": [
      "tens",
      "line"
    ],
    "gens": [
      [
        "add",
        {
          "max": 7,
          "pic": true
        }
      ],
      [
        "add",
        {
          "max": 10,
          "pic": true
        }
      ],
      [
        "add",
        {
          "max": 10
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "part"
          ],
          "max": 10,
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "countsStart",
        "Counts the first number again, so 6 + 2 comes out as 7."
      ],
      [
        "startsAtOne",
        "Counts everything from 1 each time."
      ],
      [
        "signMix",
        "Takes away because the sign was read too fast."
      ]
    ],
    "story": "6 frogs on a log, 3 more hop on. How many frogs on the log?",
    "life": "Roll two dice and add the dots. Do it ten times. What total comes up most?",
    "joke": "Why did 5 and 5 throw a party? They were a perfect 10.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 8
  },
  {
    "id": "0-24",
    "grade": 0,
    "week": 24,
    "title": "Heavy, Light, Full, Empty",
    "big": "We can compare how heavy things are and how much they hold.",
    "can": "Say which thing is heavier or lighter, and which cup holds more.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "K.MD.A.1",
      "K.MD.A.2"
    ],
    "needs": [
      "0-10"
    ],
    "boards": [
      "scale",
      "jugs"
    ],
    "gens": [
      [
        "comparethings",
        {
          "by": "weight",
          "n": 2
        }
      ],
      [
        "comparethings",
        {
          "by": "holds",
          "n": 2
        }
      ],
      [
        "measurewhat",
        {
          "of": [
            "long",
            "heavy",
            "holds"
          ]
        }
      ],
      [
        "comparethings",
        {
          "n": 3,
          "by": "weight"
        }
      ]
    ],
    "slips": [
      [
        "biggerHeavier",
        "Thinks the bigger thing is always heavier, even a balloon."
      ],
      [
        "tallerHoldsMore",
        "Thinks the tall thin cup always holds more."
      ],
      [
        "scaleUpHeavy",
        "Picks the side that goes up as the heavy side."
      ]
    ],
    "story": "A balloon or a rock? Which one makes the monster's tummy drop?",
    "life": "Hold a shoe in one hand and a sock in the other. Which is heavier? Try 3 more pairs.",
    "joke": "What weighs more, a kilogram of feathers or a kilogram of rocks? They are the same!",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 9
  },
  {
    "id": "0-25",
    "grade": 0,
    "week": 25,
    "title": "Taking Away from Ten",
    "big": "Taking away leaves the other part.",
    "can": "Take away from any number up to 10.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.2",
      "K.OA.A.1"
    ],
    "needs": [
      "0-16",
      "0-22",
      "0-23"
    ],
    "boards": [
      "tens",
      "line"
    ],
    "gens": [
      [
        "sub",
        {
          "max": 7,
          "pic": true
        }
      ],
      [
        "sub",
        {
          "max": 10,
          "pic": true
        }
      ],
      [
        "sub",
        {
          "max": 10
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "takeaway"
          ],
          "max": 10,
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "countsStart",
        "Counts the start number as the first hop back, so 8 - 2 comes out as 7."
      ],
      [
        "saysTaken",
        "Says the number taken, not what is left."
      ],
      [
        "addsInstead",
        "Adds because the minus sign was missed."
      ]
    ],
    "story": "10 bubbles. The monster burped and popped 4. How many are left?",
    "life": "Line up 10 bottles or blocks. Bowl! How many are still standing?",
    "joke": "Why is minus so skinny? It keeps taking away.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 8
  },
  {
    "id": "0-26",
    "grade": 0,
    "week": 26,
    "title": "Story Detective",
    "big": "Ask yourself: are we putting together or taking away?",
    "can": "Listen to a story, choose add or take away, and solve it up to 10.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "K.OA.A.2",
      "K.OA.A.1"
    ],
    "needs": [
      "0-23",
      "0-25"
    ],
    "boards": [
      "pic",
      "bar"
    ],
    "gens": [
      [
        "whichop",
        {
          "max": 10
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "takeaway"
          ],
          "max": 10,
          "pic": true
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "takeaway",
            "part"
          ],
          "max": 10,
          "pic": true
        }
      ],
      [
        "storytoeq",
        {
          "max": 10
        }
      ],
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 2,
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "alwaysAdds",
        "Adds every time because there are two numbers."
      ],
      [
        "wordTrick",
        "Hears \"more\" and adds without thinking about what happened."
      ],
      [
        "saysTaken",
        "Answers with a number from the story."
      ]
    ],
    "story": "Mixed stories: some come, some go, some are red and some are blue.",
    "life": "Tell someone a take-away story at dinner, using real food.",
    "joke": "What does a story detective find at the end? The sum of all clues.",
    "sprint": [
      "sub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-27",
    "grade": 0,
    "week": 27,
    "title": "The Tens Train",
    "big": "Counting by tens gets you to one hundred in ten big hops.",
    "can": "Count to 100 by tens, and see each ten as a full car.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.1"
    ],
    "needs": [
      "0-19",
      "0-13"
    ],
    "boards": [
      "chart",
      "blocks"
    ],
    "gens": [
      [
        "skip",
        {
          "by": 10,
          "to": 50
        }
      ],
      [
        "skip",
        {
          "by": 10,
          "to": 100
        }
      ],
      [
        "place",
        {
          "tens": true,
          "pic": true,
          "max": 100
        }
      ],
      [
        "missnum",
        {
          "by": 10,
          "to": 100
        }
      ]
    ],
    "slips": [
      [
        "tenEleven",
        "Goes 10, 11, 12 instead of 10, 20, 30."
      ],
      [
        "teenOrTy",
        "Says fifteen for fifty."
      ],
      [
        "skipsCar",
        "Hops over a ten, like 40 to 60."
      ]
    ],
    "story": "Each train car holds 10 monsters. 4 cars pull in. How many monsters?",
    "life": "Do 10 jumping jacks, rest, and do 10 more. Can your family get to 100?",
    "joke": "Why did the train count by tens? It was in a hurry to get to 100.",
    "sprint": [
      "skip",
      {
        "by": 10,
        "to": 100
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-28",
    "grade": 0,
    "week": 28,
    "title": "Ten and Some More",
    "big": "The numbers 11 to 19 are one full ten and some more ones.",
    "can": "Build 11 to 15 with a full ten frame and some extra.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.NBT.A.1",
      "K.CC.B.5"
    ],
    "needs": [
      "0-07",
      "0-22",
      "0-27"
    ],
    "boards": [
      "tens",
      "blocks"
    ],
    "gens": [
      [
        "tenplus",
        {
          "min": 11,
          "max": 15,
          "pic": true
        }
      ],
      [
        "countout",
        {
          "min": 11,
          "max": 15
        }
      ],
      [
        "tenplus",
        {
          "min": 11,
          "max": 15
        }
      ],
      [
        "count",
        {
          "min": 11,
          "max": 15,
          "how": "array"
        }
      ]
    ],
    "slips": [
      [
        "recountsTen",
        "Counts the full ten again from 1."
      ],
      [
        "flipTeen",
        "Writes 14 as 41."
      ],
      [
        "extraRowFull",
        "Fills a second row of five and says it is ten."
      ]
    ],
    "story": "One full box of 10 donuts and 3 more. How many donuts?",
    "life": "Count out 13 1-cent coins or beans. Make a group of 10, then see the extras.",
    "joke": "Why was 11 so proud? It had a whole ten and one to spare.",
    "sprint": [
      "add",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-29",
    "grade": 0,
    "week": 29,
    "title": "Teen Machine",
    "big": "In a teen number, the 1 means one whole ten.",
    "can": "Break apart and write 11 to 19, like 17 = 10 + 7, and put numbers to 20 in order.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.NBT.A.1",
      "K.CC.A.3"
    ],
    "needs": [
      "0-28"
    ],
    "boards": [
      "place",
      "tens"
    ],
    "gens": [
      [
        "tenplus",
        {
          "min": 11,
          "max": 19,
          "pic": true
        }
      ],
      [
        "tenplus",
        {
          "min": 11,
          "max": 19
        }
      ],
      [
        "writenum",
        {
          "min": 11,
          "max": 20
        }
      ],
      [
        "order",
        {
          "max": 20,
          "n": 4
        }
      ]
    ],
    "slips": [
      [
        "writesOneOhSeven",
        "Writes 17 as 107, because it is ten and seven."
      ],
      [
        "flipTeen",
        "Writes 16 as 61, because six is said first."
      ],
      [
        "teenOrTy",
        "Hears thirteen and writes 30."
      ]
    ],
    "story": "The teen machine takes a ten and some ones. What number pops out?",
    "life": "Look for numbers from 11 to 19 on houses, books or price tags.",
    "joke": "Why do teen numbers sleep late? They are teens!",
    "sprint": [
      "sub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-30",
    "grade": 0,
    "week": 30,
    "title": "The Cent Shop",
    "big": "One 1-cent coin is one cent, and we count 1-cent coins one by one.",
    "can": "Count out up to 20 1-cent coins to pay for something.",
    "kind": "new",
    "unit": true,
    "strand": "money",
    "codes": [
      "K.CC.B.5",
      "K.CC.A.3"
    ],
    "needs": [
      "0-29"
    ],
    "boards": [
      "coins",
      "tens"
    ],
    "gens": [
      [
        "coins",
        {
          "kinds": [
            "penny"
          ],
          "max": 10
        }
      ],
      [
        "payexact",
        {
          "kinds": [
            "penny"
          ],
          "max": 20
        }
      ],
      [
        "matchnum",
        {
          "tag": true,
          "max": 20
        }
      ],
      [
        "cmp",
        {
          "max": 20,
          "words": true
        }
      ]
    ],
    "slips": [
      [
        "countedTwice",
        "Slides the same 1-cent coin over twice."
      ],
      [
        "didNotStop",
        "Keeps counting after he reaches the price."
      ],
      [
        "bigStack",
        "Thinks a tall messy pile must cost more."
      ]
    ],
    "story": "A mud pie costs 12 cents. Count out the 1-cent coins to buy it.",
    "life": "Open a shop at home. Put price tags up to 20 cents and pay with 1-cent coins or beans.",
    "joke": "Why did the 1-cent coin feel so smart? It had a lot of cents.",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 9
  },
  {
    "id": "0-31",
    "grade": 0,
    "week": 31,
    "title": "The Great Monster Vote",
    "big": "Sort, count and line up to see which has the most.",
    "can": "Sort things into groups, count each group, and put the groups in order by how many.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "K.MD.B.3",
      "K.CC.C.6",
      "K.CC.C.7"
    ],
    "needs": [
      "0-01",
      "0-11"
    ],
    "boards": [
      "graph",
      "cards"
    ],
    "gens": [
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 3,
          "max": 10
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "howmany",
            "most"
          ]
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "order"
          ]
        }
      ],
      [
        "graphmake",
        {
          "kind": "pic",
          "groups": 3,
          "max": 8
        }
      ]
    ],
    "slips": [
      [
        "missedOne",
        "Counts a thing in no group, so the counts do not match."
      ],
      [
        "mostIsFirst",
        "Picks the first group as the most without counting."
      ],
      [
        "fewerMore",
        "Mixes up most and fewest."
      ]
    ],
    "story": "The monsters vote: slime, mud or berries? Which snack wins?",
    "life": "Ask 8 people to pick: cat, dog or fish? Draw a circle for each vote.",
    "joke": "Why did slime win the vote? It really stuck with people.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 8
  },
  {
    "id": "0-32",
    "grade": 0,
    "week": 32,
    "title": "Sides and Corners",
    "big": "Shapes are made of sides and corners, and we can build them with sticks.",
    "can": "Count sides and corners, say how two shapes are alike, and build shapes from sticks and clay.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "K.G.B.4",
      "K.G.B.5"
    ],
    "needs": [
      "0-05",
      "0-18"
    ],
    "boards": [
      "shapes",
      "puzzle"
    ],
    "gens": [
      [
        "sides",
        {
          "of": [
            "triangle",
            "square",
            "rectangle",
            "hexagon"
          ]
        }
      ],
      [
        "shapesort",
        {
          "ask": "alike",
          "n": 2
        }
      ],
      [
        "drawshape",
        {
          "how": "sticks",
          "of": [
            "triangle",
            "square",
            "rectangle"
          ]
        }
      ],
      [
        "shapesort",
        {
          "by": "sides"
        }
      ]
    ],
    "slips": [
      [
        "countsSideTwice",
        "Counts the first side again at the end."
      ],
      [
        "gapShape",
        "Leaves a gap where two sticks should touch."
      ],
      [
        "roundCorner",
        "Says a circle has one side and one corner."
      ]
    ],
    "story": "Blip has 3 sticks and 3 balls of clay. What shape can he make?",
    "life": "Build a triangle and a square with straws or sticks and some clay. Which one wiggles?",
    "joke": "Why did the square win every fight? It knew all the right corners.",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-33",
    "grade": 0,
    "week": 33,
    "title": "Shapes Make Shapes",
    "big": "Little shapes can join up to make a brand new shape.",
    "can": "Join small shapes to make a bigger one, like two triangles into a square.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "K.G.B.6",
      "K.G.B.5"
    ],
    "needs": [
      "0-32"
    ],
    "boards": [
      "puzzle",
      "shapes"
    ],
    "gens": [
      [
        "compose",
        {
          "pieces": 2
        }
      ],
      [
        "compose",
        {
          "pieces": 3
        }
      ],
      [
        "compose",
        {
          "ask": "fill",
          "pieces": 4
        }
      ],
      [
        "drawshape",
        {
          "of": [
            "triangle",
            "square",
            "rectangle"
          ]
        }
      ]
    ],
    "slips": [
      [
        "overlapPieces",
        "Lets the pieces sit on top of each other."
      ],
      [
        "noTurning",
        "Does not think of turning or flipping a piece to make it fit."
      ],
      [
        "gapInside",
        "Leaves a hole in the middle."
      ]
    ],
    "story": "Fix the monster's floor. Which two tiles fill the hole?",
    "life": "Cut a paper square corner to corner. What can you make with the two pieces?",
    "joke": "What did one triangle say to the other? Together we are square.",
    "sprint": [
      "bond",
      {
        "total": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-34",
    "grade": 0,
    "week": 34,
    "title": "One Hundred!",
    "big": "You can start at any number and count all the way to one hundred.",
    "can": "Count to 100 by ones, starting anywhere.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.1",
      "K.CC.A.2"
    ],
    "needs": [
      "0-19",
      "0-27"
    ],
    "boards": [
      "chart",
      "line"
    ],
    "gens": [
      [
        "countfrom",
        {
          "to": 50
        }
      ],
      [
        "countfrom",
        {
          "to": 100
        }
      ],
      [
        "countfrom",
        {
          "min": 58,
          "to": 100
        }
      ],
      [
        "missnum",
        {
          "to": 100
        }
      ]
    ],
    "slips": [
      [
        "decadeTrip",
        "Gets stuck at 39, 49 or 59 and does not know the next ten."
      ],
      [
        "skipsNumber",
        "Leaves out numbers like 55 or 66."
      ],
      [
        "twentyTen",
        "Says sixty-nine, sixty-ten."
      ]
    ],
    "story": "Blip fell asleep counting at 67. Wake him up and keep going to 80.",
    "life": "Fill a jar with 100 beans, beads or shells. Make groups of ten to keep track.",
    "joke": "What did the monster say at one hundred? Burp! That was filling.",
    "sprint": [
      "skip",
      {
        "by": 10,
        "to": 100
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-35",
    "grade": 0,
    "week": 35,
    "title": "Fast Five",
    "big": "Some facts are so friendly that you just know them.",
    "can": "Add and subtract up to 5 quickly, without counting.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.5",
      "K.OA.A.3"
    ],
    "needs": [
      "0-17",
      "0-26"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "add",
        {
          "max": 5
        }
      ],
      [
        "sub",
        {
          "max": 5
        }
      ],
      [
        "addsub",
        {
          "max": 5
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "max": 5,
          "hide": "change"
        }
      ]
    ],
    "slips": [
      [
        "signMix",
        "Adds when the sign says take away."
      ],
      [
        "zeroChanges",
        "Thinks adding 0 changes the number."
      ],
      [
        "countsStart",
        "Counts the start number, so the answer is one off."
      ]
    ],
    "story": "Quick little stories with 5 or fewer, told fast and funny.",
    "life": "Hold up some fingers. Someone else shows how many more make 5. Do ten in a row.",
    "joke": "Why is 5 so handy? It is right there on your hand.",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 8
  },
  {
    "id": "0-36",
    "grade": 0,
    "week": 36,
    "title": "The Monster Party",
    "big": "Show what you know by planning a party with numbers.",
    "can": "Use counting, adding, taking away, sorting and shapes together in one big project.",
    "kind": "project",
    "unit": true,
    "strand": "addsub",
    "codes": [
      "K.CC.B.5",
      "K.OA.A.2",
      "K.OA.A.4",
      "K.NBT.A.1",
      "K.G.A.2"
    ],
    "needs": [
      "0-26",
      "0-29",
      "0-31",
      "0-33",
      "0-35"
    ],
    "boards": [
      "pic",
      "graph"
    ],
    "gens": [
      [
        "countout",
        {
          "max": 20
        }
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "takeaway",
            "part"
          ],
          "max": 10,
          "pic": true
        }
      ],
      [
        "maketen",
        {}
      ],
      [
        "tenplus",
        {
          "min": 11,
          "max": 19
        }
      ],
      [
        "shapename",
        {
          "of": [
            "circle",
            "square",
            "triangle",
            "rectangle",
            "hexagon"
          ],
          "turned": true
        }
      ]
    ],
    "slips": [
      [
        "didNotStop",
        "Counts out past the number on the guest list."
      ],
      [
        "alwaysAdds",
        "Adds in every story, even when snacks get eaten."
      ],
      [
        "flipTeen",
        "Writes 12 as 21 on the shopping list."
      ]
    ],
    "story": "Plan the party: plates for 10 guests, 12 balloons, 5 snacks and 2 eaten early.",
    "life": "Have a real party for your toys. Count the guests, plates and snacks, and draw the plan.",
    "joke": "What do monsters say at the end of a great party? Burp, and thank you for having us!",
    "sprint": [
      "addsub",
      {
        "max": 5
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-01",
    "grade": 1,
    "week": 1,
    "title": "Back to the Treehouse",
    "big": "Numbers to 20 are a ten and some more, and they march in order.",
    "can": "Remember how to count, write, build and compare numbers to 20.",
    "kind": "review",
    "unit": false,
    "strand": "number",
    "codes": [
      "K.CC.A.3",
      "K.CC.C.7",
      "K.NBT.A.1",
      "K.CC.B.5"
    ],
    "needs": [
      "0-29",
      "0-34"
    ],
    "boards": [
      "tens",
      "line"
    ],
    "gens": [
      [
        "count",
        {
          "max": 20,
          "how": "array"
        }
      ],
      [
        "tenplus",
        {
          "min": 11,
          "max": 19
        }
      ],
      [
        "order",
        {
          "max": 20,
          "n": 4
        }
      ],
      [
        "cmp",
        {
          "max": 20,
          "words": true
        }
      ]
    ],
    "slips": [
      [
        "flipTeen",
        "Writes 14 as 41."
      ],
      [
        "recountsTen",
        "Counts a full ten one by one every time."
      ],
      [
        "teenOrTy",
        "Mixes up fifteen and fifty."
      ]
    ],
    "story": "Count the backpacks, lunch boxes and burps on the first day back.",
    "life": "Count out 18 of something. Can you set them up so a friend sees 18 fast?",
    "joke": "Why did the monster eat his homework? The teacher said it was a piece of cake.",
    "sprint": [
      "add",
      {
        "max": 5
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-02",
    "grade": 1,
    "week": 2,
    "title": "Best Friends Again",
    "big": "Two parts make a whole, and some pairs make ten.",
    "can": "Remember the partners of every number to 10, and solve easy stories.",
    "kind": "review",
    "unit": false,
    "strand": "facts",
    "codes": [
      "K.OA.A.3",
      "K.OA.A.4",
      "K.OA.A.2"
    ],
    "needs": [
      "0-22",
      "0-26"
    ],
    "boards": [
      "bonds",
      "tens"
    ],
    "gens": [
      [
        "bond",
        {
          "min": 5,
          "max": 10
        }
      ],
      [
        "maketen",
        {}
      ],
      [
        "story",
        {
          "hide": [
            "end"
          ],
          "kinds": [
            "join",
            "takeaway"
          ],
          "max": 10,
          "pic": true
        }
      ],
      [
        "bond",
        {
          "how": "hiding",
          "min": 6,
          "max": 10
        }
      ],
      [
        "sortinto",
        {
          "ask": "count",
          "groups": 2,
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "offByOne",
        "The partner of 10 is one too big or one too small."
      ],
      [
        "partIsWhole",
        "Says the whole when asked for the missing part."
      ],
      [
        "addsInstead",
        "Adds in a take-away story."
      ]
    ],
    "story": "10 seats on the raft. Some are full. How many are empty?",
    "life": "Play Go Fish for Ten: ask for the card that makes 10 with yours.",
    "joke": "Why are 6 and 4 best friends? They always make ten together.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 9
  },
  {
    "id": "1-03",
    "grade": 1,
    "week": 3,
    "title": "Start Big, Count On",
    "big": "Keep the big number in your head and count on the small one.",
    "can": "Add 1, 2 or 3 by counting on, with totals up to 10.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.C.5",
      "1.OA.C.6",
      "1.OA.A.1"
    ],
    "needs": [
      "1-02",
      "0-23"
    ],
    "boards": [
      "line",
      "tens"
    ],
    "gens": [
      [
        "jump",
        {
          "op": "add",
          "by": "ones",
          "hops": [
            1,
            2,
            3
          ],
          "max": 10
        }
      ],
      [
        "jump",
        {
          "max": 10,
          "op": "add"
        }
      ],
      [
        "add",
        {
          "max": 10
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join"
          ],
          "hide": [
            "end"
          ],
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "countsStart",
        "Says the first number again while counting on, so 6 + 3 comes out as 8."
      ],
      [
        "startsAtOne",
        "Counts both groups from 1."
      ],
      [
        "startsSmall",
        "Starts at the small number, so there is much more to count."
      ]
    ],
    "story": "7 monsters are in the pool and 2 more jump in. Splash! How many now?",
    "life": "Count on as people come to the table. Start with who is already there.",
    "joke": "Why can you count on 2? It never lets you down.",
    "sprint": [
      "add",
      {
        "max": 7
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-04",
    "grade": 1,
    "week": 4,
    "title": "Switcheroo!",
    "big": "You can switch the two numbers around and the total stays the same.",
    "can": "Use 2 + 7 = 7 + 2 to make adding easier.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.B.3",
      "1.OA.C.6"
    ],
    "needs": [
      "1-03"
    ],
    "boards": [
      "bonds",
      "pic"
    ],
    "gens": [
      [
        "flip",
        {
          "op": "add",
          "max": 8
        }
      ],
      [
        "flip",
        {
          "op": "add",
          "max": 10
        }
      ],
      [
        "add",
        {
          "max": 10,
          "smallfirst": true
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "max": 10,
          "hide": "any"
        }
      ]
    ],
    "slips": [
      [
        "switchSubtract",
        "Thinks 5 - 2 and 2 - 5 are the same too."
      ],
      [
        "newProblem",
        "Works out 7 + 2 from the start even after solving 2 + 7."
      ],
      [
        "startsSmall",
        "Counts on the big number instead of switching."
      ]
    ],
    "story": "2 big burps then 6 little ones, or 6 little then 2 big. Same burp total?",
    "life": "Put 3 red and 5 blue blocks in a row. Walk around to the other side. What changed?",
    "joke": "What did 3 + 5 say to 5 + 3? Hey, you look just like me, but backwards!",
    "sprint": [
      "add",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-05",
    "grade": 1,
    "week": 5,
    "title": "Hop Back, Munch Back",
    "big": "Taking away 1, 2 or 3 is hopping back that many times.",
    "can": "Subtract small numbers by counting back, starting from 10 or less.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.C.5",
      "1.OA.C.6",
      "1.OA.A.1"
    ],
    "needs": [
      "1-03",
      "0-25"
    ],
    "boards": [
      "line",
      "tens"
    ],
    "gens": [
      [
        "jump",
        {
          "op": "sub",
          "by": "ones",
          "hops": [
            1,
            2,
            3
          ],
          "max": 10
        }
      ],
      [
        "jump",
        {
          "max": 10,
          "op": "sub"
        }
      ],
      [
        "sub",
        {
          "max": 10
        }
      ],
      [
        "story",
        {
          "kinds": [
            "takeaway"
          ],
          "hide": [
            "end"
          ],
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "countsStart",
        "Counts the start number as the first hop, so 9 - 2 comes out as 8."
      ],
      [
        "hopsForward",
        "Hops the wrong way on the line."
      ],
      [
        "saysTaken",
        "Answers with the number that got munched."
      ]
    ],
    "story": "9 marshmallows. The monster munched 3 of them. How many are safe?",
    "life": "Walk 10 steps forward and 3 back. Which step are you on?",
    "joke": "Why did the number line go to the gym? To work on its hops.",
    "sprint": [
      "sub",
      {
        "max": 7
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-06",
    "grade": 1,
    "week": 6,
    "title": "Shape Rules",
    "big": "Sides and corners make a shape what it is. Color and size do not.",
    "can": "Tell what makes a triangle, square or rectangle, and draw shapes that follow the rule.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "1.G.A.1"
    ],
    "needs": [
      "0-32"
    ],
    "boards": [
      "shapes",
      "puzzle"
    ],
    "gens": [
      [
        "shapename",
        {
          "ask": "isit",
          "of": [
            "triangle",
            "square",
            "rectangle"
          ]
        }
      ],
      [
        "sides",
        {
          "of": [
            "triangle",
            "square",
            "rectangle",
            "hexagon",
            "trapezoid"
          ]
        }
      ],
      [
        "drawshape",
        {
          "of": [
            "triangle",
            "rectangle",
            "hexagon"
          ]
        }
      ],
      [
        "shapeclue",
        {
          "n": 4
        }
      ]
    ],
    "slips": [
      [
        "colorMatters",
        "Sorts by color or size, not by sides."
      ],
      [
        "openShape",
        "Calls a shape with a gap a triangle."
      ],
      [
        "turnedNewShape",
        "Says an upside-down triangle is not a triangle."
      ]
    ],
    "story": "The shape guard only lets in closed shapes with 3 straight sides. Who gets in?",
    "life": "Draw 3 triangles that look as different as they can be. Are they all still triangles?",
    "joke": "Why did the open shape catch a cold? It forgot to close up.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 10
  },
  {
    "id": "1-07",
    "grade": 1,
    "week": 7,
    "title": "The Missing Piece",
    "big": "To subtract, ask what goes with this part to make the whole.",
    "can": "Use adding to subtract, and write the whole fact family.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "1.OA.B.4",
      "1.OA.D.8",
      "1.OA.C.6"
    ],
    "needs": [
      "1-04",
      "1-05"
    ],
    "boards": [
      "bonds",
      "bar"
    ],
    "gens": [
      [
        "missing",
        {
          "op": "add",
          "max": 10,
          "hide": "change"
        }
      ],
      [
        "family",
        {
          "max": 10
        }
      ],
      [
        "missing",
        {
          "op": "sub",
          "max": 10,
          "hide": "change"
        }
      ],
      [
        "sub",
        {
          "max": 10,
          "near": true
        }
      ]
    ],
    "slips": [
      [
        "addsBoth",
        "Sees 6 + ? = 9 and adds to get 15."
      ],
      [
        "wrongWhole",
        "Puts a part where the whole should go, like 3 - 9."
      ],
      [
        "countsStart",
        "Counts up from 6 to 9 but says four because 6 was counted."
      ]
    ],
    "story": "9 monsters came to lunch. 6 have forks. How many still need one?",
    "life": "Hide some of 9 blocks in one hand. Show the rest. How many are hiding?",
    "joke": "What did the puzzle say to the missing piece? I feel whole with you.",
    "sprint": [
      "sub",
      {
        "max": 8
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-08",
    "grade": 1,
    "week": 8,
    "title": "The Same-As Seesaw",
    "big": "The equal sign means both sides are the same amount.",
    "can": "Tell if a number sentence is true or false, and fix it so it balances.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "1.OA.D.7",
      "1.OA.D.8"
    ],
    "needs": [
      "1-04",
      "1-07"
    ],
    "boards": [
      "balance",
      "eq"
    ],
    "gens": [
      [
        "truefalse",
        {
          "max": 7
        }
      ],
      [
        "truefalse",
        {
          "max": 10,
          "both": true
        }
      ],
      [
        "truefalse",
        {
          "ask": "fix",
          "max": 10
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "max": 10,
          "hide": "any",
          "flip": true
        }
      ]
    ],
    "slips": [
      [
        "equalsMeansGo",
        "Thinks = means \"the answer goes here\", so 5 + 2 = ? + 3 gets 7."
      ],
      [
        "backwardsFalse",
        "Says 7 = 4 + 3 is wrong because it is backwards."
      ],
      [
        "addsAll",
        "Adds every number on both sides."
      ]
    ],
    "story": "The seesaw has 5 + 2 on one side. What goes with 3 to make it level?",
    "life": "Make both sides of a hanger or a seesaw balance with the same number of clothespins.",
    "joke": "Why is the equal sign so fair? It never takes sides.",
    "sprint": [
      "addsub",
      {
        "max": 7
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-09",
    "grade": 1,
    "week": 9,
    "title": "Who Got More Votes?",
    "big": "Line two groups up, and the extra ones tell how many more.",
    "can": "Sort votes into up to three groups and find how many more or fewer.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "1.MD.C.4",
      "1.OA.A.1"
    ],
    "needs": [
      "1-07",
      "0-31"
    ],
    "boards": [
      "graph",
      "bar"
    ],
    "gens": [
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 2,
          "max": 10,
          "ask": [
            "howmany",
            "total"
          ]
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ],
      [
        "story",
        {
          "kinds": [
            "compare"
          ],
          "hide": [
            "difference"
          ],
          "max": 10
        }
      ],
      [
        "graphmake",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "saysBigger",
        "Says the bigger number when asked how many more."
      ],
      [
        "addsInstead",
        "Hears the word \"more\" and adds."
      ],
      [
        "notLinedUp",
        "Pictures are not lined up, so the longer row looks like more."
      ]
    ],
    "story": "8 votes for slime soup, 5 for mud pie. How many more for slime?",
    "life": "Ask everyone at home to vote on dinner. Make a picture graph with one face for each vote.",
    "joke": "Why did the graph get invited to every party? It always raises the bar.",
    "sprint": [
      "add",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-10",
    "grade": 1,
    "week": 10,
    "title": "Double Trouble",
    "big": "Doubles are easy to remember, and they help with their neighbors.",
    "can": "Know the doubles to 10 + 10, and use 6 + 6 to solve 6 + 7.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "1.OA.C.6",
      "1.OA.B.3"
    ],
    "needs": [
      "1-04",
      "0-28"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "double",
        {
          "max": 10
        }
      ],
      [
        "double",
        {
          "max": 20
        }
      ],
      [
        "neardouble",
        {
          "max": 11
        }
      ],
      [
        "neardouble",
        {
          "max": 19
        }
      ]
    ],
    "slips": [
      [
        "doubleIsTwoMore",
        "Says double 6 is 8, adding 2 instead of 6."
      ],
      [
        "wrongNeighbor",
        "Uses 6 + 6 for 6 + 7, but takes one away instead of adding one."
      ],
      [
        "forgotTheOne",
        "Stops at the double and forgets the one more."
      ]
    ],
    "story": "The twin monsters each eat 7 pancakes. How many in all? What if one eats 8?",
    "life": "Find doubles around you: 2 shoes, 4 + 4 car windows, 6 + 6 eggs in a carton.",
    "joke": "Why did 8 bring its twin to school? Double the fun.",
    "sprint": [
      "double",
      {
        "max": 20
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-11",
    "grade": 1,
    "week": 11,
    "title": "The Long Lineup",
    "big": "A string can take a length from one place to another.",
    "can": "Put three things in order by length, and compare two things that cannot move by using a third.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "1.MD.A.1"
    ],
    "needs": [
      "0-10",
      "0-12"
    ],
    "boards": [
      "ruler",
      "cards"
    ],
    "gens": [
      [
        "comparethings",
        {
          "by": "length",
          "n": 2,
          "lined": false
        }
      ],
      [
        "comparethings",
        {
          "by": "length",
          "n": 3
        }
      ],
      [
        "comparethings",
        {
          "by": "length",
          "string": true,
          "n": 2
        }
      ],
      [
        "comparethings",
        {
          "by": "height",
          "n": 3
        }
      ]
    ],
    "slips": [
      [
        "endsNotLined",
        "Forgets to line up one end."
      ],
      [
        "middleLost",
        "Orders longest and shortest but puts the middle one in the wrong spot."
      ],
      [
        "noThird",
        "Guesses instead of using the string."
      ]
    ],
    "story": "Is the door wider than the couch? Use Blip's scarf to find out!",
    "life": "Use a string to find out what is longer: the table or your bed.",
    "joke": "Why was the string so smart? It knew the long and short of it.",
    "sprint": [
      "sub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-12",
    "grade": 1,
    "week": 12,
    "title": "Measure With Monsters",
    "big": "To measure, line up same-size units end to end with no gaps.",
    "can": "Measure how long something is by lining up units and counting them.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "1.MD.A.2",
      "1.MD.A.1"
    ],
    "needs": [
      "1-11",
      "0-07"
    ],
    "boards": [
      "ruler",
      "line"
    ],
    "gens": [
      [
        "measureunits",
        {
          "max": 6,
          "gaps": false
        }
      ],
      [
        "measureunits",
        {
          "max": 12,
          "gaps": false
        }
      ],
      [
        "findgap",
        {
          "in": "units",
          "max": 8
        }
      ],
      [
        "lendiff",
        {
          "unit": "blocks",
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "gapsLeft",
        "Leaves gaps, so the number is too small."
      ],
      [
        "unitsOverlap",
        "Lets the units overlap, so the number is too big."
      ],
      [
        "mixedUnits",
        "Uses big clips and small clips together."
      ],
      [
        "countsLines",
        "Counts the lines between the units, not the units."
      ]
    ],
    "story": "Blip says the snake is 5 clips long, but he left gaps. Help him fix it.",
    "life": "Measure your bed with your shoes, heel to toe. Then use a grown-up's shoes. What changed?",
    "joke": "How long is a sleepy caterpillar? About six yawns.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 10
  },
  {
    "id": "1-13",
    "grade": 1,
    "week": 13,
    "title": "Ten in a Bundle",
    "big": "Ten ones can be tied up into one ten.",
    "can": "Bundle ten ones into a ten, and read 11 to 19 as one ten and some ones.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.B.2",
      "1.NBT.B.2.a",
      "1.NBT.B.2.b"
    ],
    "needs": [
      "1-01",
      "0-29"
    ],
    "boards": [
      "blocks",
      "tens"
    ],
    "gens": [
      [
        "bundle",
        {
          "max": 20
        }
      ],
      [
        "tenplus",
        {
          "min": 11,
          "max": 19
        }
      ],
      [
        "place",
        {
          "ask": "tensones",
          "max": 19
        }
      ],
      [
        "add",
        {
          "tenplus": true,
          "max": 19
        }
      ]
    ],
    "slips": [
      [
        "oneIsOne",
        "Says the 1 in 14 means one, not one ten."
      ],
      [
        "flipTeen",
        "Builds 4 tens and 1 one for 14."
      ],
      [
        "twoNamesNotSame",
        "Thinks 1 ten is less than 10 ones because 1 is less than 10."
      ]
    ],
    "story": "Tie up 10 sticks for the monster's campfire. How many bundles? How many extra?",
    "life": "Bundle 10 pencils or straws with a rubber band. Show 16 with one bundle and some extras.",
    "joke": "Why did ten ones move in together? To save on tens.",
    "sprint": [
      "double",
      {
        "max": 20
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-14",
    "grade": 1,
    "week": 14,
    "title": "Nine Wants a Friend",
    "big": "9 needs just one more to be ten, so give it one.",
    "can": "Add 9 and any number by making a ten first.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.C.6",
      "1.OA.B.3"
    ],
    "needs": [
      "1-02",
      "1-13"
    ],
    "boards": [
      "tens",
      "line"
    ],
    "gens": [
      [
        "maketenadd",
        {
          "with": [
            9
          ],
          "max": 19,
          "pic": true
        }
      ],
      [
        "add",
        {
          "tenplus": true,
          "max": 19
        }
      ],
      [
        "maketenadd",
        {
          "with": [
            9
          ],
          "max": 19
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "part"
          ],
          "hide": [
            "end"
          ],
          "max": 19
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Gives one to the 9 but keeps the other number the same, so 9 + 5 comes out as 15."
      ],
      [
        "countsAll",
        "Counts all 14 one at a time."
      ],
      [
        "losesTen",
        "Writes just the ones, so 9 + 4 is 3."
      ]
    ],
    "story": "9 eggs in the carton and 5 on the counter. Fill the carton first. How many eggs?",
    "life": "Use an egg carton with 2 cups cut off. Fill it to 10 with beans, then see what is left.",
    "joke": "Why is 9 always looking for a friend? It only needs one more.",
    "sprint": [
      "maketen",
      {}
    ],
    "minutes": 9
  },
  {
    "id": "1-15",
    "grade": 1,
    "week": 15,
    "title": "Fill the Ten First",
    "big": "Break one number apart to fill a ten, then add what is left.",
    "can": "Add 8, 7 or 6 and another number by filling a ten, up to 20.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.C.6",
      "1.OA.B.3"
    ],
    "needs": [
      "1-14",
      "1-07",
      "1-09"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "maketenadd",
        {
          "with": [
            8
          ],
          "max": 18,
          "pic": true
        }
      ],
      [
        "maketenadd",
        {
          "with": [
            8,
            7
          ],
          "max": 17
        }
      ],
      [
        "maketenadd",
        {
          "with": [
            6,
            7,
            8,
            9
          ],
          "max": 20
        }
      ],
      [
        "add",
        {
          "min": 11,
          "max": 20
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 2,
          "max": 10,
          "ask": [
            "total"
          ]
        }
      ]
    ],
    "slips": [
      [
        "wrongSplit",
        "Breaks the 5 into 2 and 4 and gets one too many."
      ],
      [
        "forgotTen",
        "Fills the ten but adds the whole second number anyway."
      ],
      [
        "doubleSlip",
        "Uses the wrong double, like 7 + 7 for 8 + 5."
      ]
    ],
    "story": "8 monsters on the bus with 10 seats. 6 more get on. How many sit, how many stand?",
    "life": "Play cards: flip two. Say how to fill a ten with them, then the total.",
    "joke": "What did 8 say to 6? Lend me 2 and we will be teen idols.",
    "sprint": [
      "maketenadd",
      {
        "with": [
          9
        ],
        "max": 19
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-16",
    "grade": 1,
    "week": 16,
    "title": "Back Through Ten",
    "big": "To take away from a teen number, stop at ten on the way down.",
    "can": "Subtract from teen numbers in two easy steps, like 14 - 4 - 2.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.C.6",
      "1.OA.C.5"
    ],
    "needs": [
      "1-05",
      "1-13",
      "1-15"
    ],
    "boards": [
      "line",
      "tens"
    ],
    "gens": [
      [
        "sub",
        {
          "fromteen": true,
          "toten": true
        }
      ],
      [
        "jump",
        {
          "max": 18,
          "op": "sub",
          "viaten": true
        }
      ],
      [
        "sub",
        {
          "min": 11,
          "max": 15
        }
      ],
      [
        "sub",
        {
          "min": 11,
          "max": 18
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Does 6 - 4 in 14 - 6 and says 12."
      ],
      [
        "stopsAtTen",
        "Gets to ten and forgets the rest."
      ],
      [
        "countsStart",
        "Counts 14 as the first hop back."
      ]
    ],
    "story": "14 balloons. 6 float away. First 4, then 2 more. How many are left?",
    "life": "Make 15 of something. Take away 7 by going to 10 first.",
    "joke": "Why do teen numbers stop at ten? For a snack, of course.",
    "sprint": [
      "sub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-17",
    "grade": 1,
    "week": 17,
    "title": "Think Plus",
    "big": "Stuck on 13 - 8? Think: 8 and what makes 13?",
    "can": "Subtract up to 20 by thinking of the adding fact.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "1.OA.B.4",
      "1.OA.C.6",
      "1.OA.D.8"
    ],
    "needs": [
      "1-07",
      "1-15",
      "1-16"
    ],
    "boards": [
      "bonds",
      "line"
    ],
    "gens": [
      [
        "family",
        {
          "min": 11,
          "max": 18
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "min": 11,
          "max": 18,
          "hide": "change"
        }
      ],
      [
        "sub",
        {
          "min": 11,
          "max": 18
        }
      ],
      [
        "missing",
        {
          "op": "sub",
          "min": 11,
          "max": 18,
          "hide": "any"
        }
      ]
    ],
    "slips": [
      [
        "addsBoth",
        "Adds the two numbers he sees in 8 + ? = 13."
      ],
      [
        "offByOne",
        "Counts up from 8 but counts the 8 too."
      ],
      [
        "smallFromBig",
        "Turns 13 - 8 into 8 - 3."
      ]
    ],
    "story": "The pack holds 13 snacks and 8 are gone. How many are left to munch?",
    "life": "Tell a grown-up a take-away fact. Ask them for the plus fact that helps.",
    "joke": "Why did minus call plus? It needed a little help to work things out.",
    "sprint": [
      "maketenadd",
      {
        "with": [
          8,
          9
        ],
        "max": 19
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-18",
    "grade": 1,
    "week": 18,
    "title": "Burp O'Clock",
    "big": "The short hand tells the hour, and the long hand on 12 means o'clock.",
    "can": "Tell and write time to the hour on round clocks and number clocks.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "1.MD.B.3"
    ],
    "needs": [
      "0-29"
    ],
    "boards": [
      "clock",
      "cards"
    ],
    "gens": [
      [
        "clock",
        {
          "step": 60
        }
      ],
      [
        "setclock",
        {
          "step": 60
        }
      ],
      [
        "clock",
        {
          "ask": "match",
          "step": 60
        }
      ],
      [
        "elapsed",
        {
          "ask": "end",
          "step": 60
        }
      ]
    ],
    "slips": [
      [
        "swapHands",
        "Reads the long hand as the hour."
      ],
      [
        "twelveMinutes",
        "Reads the long hand on 12 as 12 minutes, so 3:12."
      ],
      [
        "hourOff",
        "Reads the number next to the short hand."
      ]
    ],
    "story": "Snack time is at 3 o'clock. What does the clock look like then?",
    "life": "Draw a clock for when you wake up, eat dinner and go to bed.",
    "joke": "What time is it when a monster sits on your clock? Time to get a new clock!",
    "sprint": [
      "sub",
      {
        "max": 10
      }
    ],
    "minutes": 10
  },
  {
    "id": "1-19",
    "grade": 1,
    "week": 19,
    "title": "Three in a Row",
    "big": "With three numbers, add the friendly pair first.",
    "can": "Add three numbers up to 20 by looking for a ten or a double.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.A.2",
      "1.OA.B.3"
    ],
    "needs": [
      "1-10",
      "1-15",
      "1-09"
    ],
    "boards": [
      "tens",
      "bar"
    ],
    "gens": [
      [
        "addmany",
        {
          "n": 3,
          "max": 12
        }
      ],
      [
        "addmany",
        {
          "n": 3,
          "max": 20,
          "maketen": true
        }
      ],
      [
        "addmany",
        {
          "n": 3,
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "many"
          ],
          "n": 3,
          "hide": [
            "end"
          ],
          "max": 20
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 9,
          "ask": [
            "total"
          ]
        }
      ]
    ],
    "slips": [
      [
        "droppedOne",
        "Adds two of the numbers and forgets the third."
      ],
      [
        "leftToRight",
        "Always adds in order and misses the easy ten."
      ],
      [
        "countedTwice",
        "Uses one number two times."
      ]
    ],
    "story": "6 green, 7 purple and 4 orange monsters pile into one car. How many?",
    "life": "Roll three dice and add them. Find a ten or a double first when you can.",
    "joke": "Why did three numbers go camping? Two for company, one for the burps.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 15
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-20",
    "grade": 1,
    "week": 20,
    "title": "The Missing Number Mystery",
    "big": "Draw the story first, then you can see which number is missing.",
    "can": "Solve stories up to 20 when the start, the change or the end is missing.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.A.1",
      "1.OA.D.8"
    ],
    "needs": [
      "1-08",
      "1-17"
    ],
    "boards": [
      "bar",
      "eq"
    ],
    "gens": [
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway"
          ],
          "hide": [
            "end"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway"
          ],
          "hide": [
            "change"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "part"
          ],
          "hide": [
            "part"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway"
          ],
          "hide": [
            "start"
          ],
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "grabAndAdd",
        "Adds the two numbers in the story without picturing it."
      ],
      [
        "startLost",
        "Thinks the first number told must be the start."
      ],
      [
        "wordTrick",
        "Hears \"gave away\" and subtracts, even when the start is missing."
      ]
    ],
    "story": "Some monsters were in the cave. 6 more came. Now there are 14. How many were there first?",
    "life": "Make up a mystery story about your toys with the first number missing. Can a grown-up solve it?",
    "joke": "What is a detective's favorite number? The unknown one.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-21",
    "grade": 1,
    "week": 21,
    "title": "Counting to 120",
    "big": "The counting pattern keeps right on going past one hundred.",
    "can": "Count, read and write numbers to 120, starting anywhere.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.A.1"
    ],
    "needs": [
      "0-34",
      "1-13"
    ],
    "boards": [
      "chart",
      "line"
    ],
    "gens": [
      [
        "countfrom",
        {
          "to": 100
        }
      ],
      [
        "writenum",
        {
          "min": 20,
          "max": 100
        }
      ],
      [
        "countfrom",
        {
          "min": 90,
          "to": 120
        }
      ],
      [
        "missnum",
        {
          "to": 120
        }
      ]
    ],
    "slips": [
      [
        "hundredTwo",
        "After 100 goes to 200, or writes 1001 for 101."
      ],
      [
        "flipDigits",
        "Writes 53 for thirty-five."
      ],
      [
        "decadeTrip",
        "Goes from 109 to 200."
      ]
    ],
    "story": "The ticket machine is at 98. What are the next five tickets?",
    "life": "Find a book with 120 pages. Open it anywhere, read the page number, then count on ten more.",
    "joke": "What comes after 100 burps? 101 burps, if there is still soda.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-22",
    "grade": 1,
    "week": 22,
    "title": "Tens and Ones",
    "big": "In 47, the 4 means four tens and the 7 means seven ones.",
    "can": "Build and read any number to 99 with tens and ones.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.B.2",
      "1.NBT.B.2.c",
      "1.NBT.A.1"
    ],
    "needs": [
      "1-13",
      "1-21"
    ],
    "boards": [
      "blocks",
      "place"
    ],
    "gens": [
      [
        "place",
        {
          "ask": "tensones",
          "max": 50
        }
      ],
      [
        "place",
        {
          "tens": true,
          "max": 90
        }
      ],
      [
        "place",
        {
          "max": 99
        }
      ],
      [
        "digitvalue",
        {
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "flipDigits",
        "Builds 74 for 47."
      ],
      [
        "digitsAlone",
        "Says 47 is a 4 and a 7, which makes 11."
      ],
      [
        "zeroTrouble",
        "Is not sure what the 0 in 60 is for."
      ]
    ],
    "story": "Berries come in boxes of ten. 5 boxes and 3 loose berries. How many?",
    "life": "Count a big pile of coins or beans by making tens. How many tens? How many extra?",
    "joke": "Why are tens so tall? They are stacked on ten ones.",
    "sprint": [
      "maketenadd",
      {
        "with": [
          7,
          8,
          9
        ],
        "max": 19
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-23",
    "grade": 1,
    "week": 23,
    "title": "Ten-Cent and One-Cent Coins",
    "big": "Ten 1-cent coins can trade for one 10-cent coin, and the money stays the same.",
    "can": "Show a number of cents with 10-cent and 1-cent coins in more than one way.",
    "kind": "new",
    "unit": false,
    "strand": "money",
    "codes": [
      "1.NBT.B.2",
      "1.NBT.B.2.a",
      "1.NBT.B.2.c"
    ],
    "needs": [
      "1-22",
      "0-30"
    ],
    "boards": [
      "coins",
      "blocks"
    ],
    "gens": [
      [
        "coins",
        {
          "kinds": [
            "dime",
            "penny"
          ],
          "max": 50
        }
      ],
      [
        "samenumber",
        {
          "max": 50,
          "trades": 1
        }
      ],
      [
        "payexact",
        {
          "kinds": [
            "dime",
            "penny"
          ],
          "max": 99
        }
      ],
      [
        "samenumber",
        {
          "max": 99,
          "trades": 2
        }
      ]
    ],
    "slips": [
      [
        "dimeIsOne",
        "Counts a 10-cent coin as 1 cent because it is one coin."
      ],
      [
        "smallDime",
        "Thinks a 10-cent coin is worth less than a 1-cent coin because it is smaller."
      ],
      [
        "changedAmount",
        "Trades a 10-cent coin for ten 1-cent coins and thinks there is more money now."
      ]
    ],
    "story": "A slime cone costs 34 cents. Pay with 3 10-cent coins and 4 1-cent coins. Can you pay another way?",
    "life": "Sort a jar of coins. Trade ten 1-cent coins for a 10-cent coin and count it all.",
    "joke": "Why was the 10-cent coin so cool? It hangs out in tens.",
    "sprint": [
      "sub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-24",
    "grade": 1,
    "week": 24,
    "title": "Half Past Burp",
    "big": "At half past, the long hand is halfway around and the short hand is halfway to the next hour.",
    "can": "Tell and write time to the half hour.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "1.MD.B.3"
    ],
    "needs": [
      "1-18"
    ],
    "boards": [
      "clock",
      "line"
    ],
    "gens": [
      [
        "clock",
        {
          "step": 30
        }
      ],
      [
        "setclock",
        {
          "step": 30
        }
      ],
      [
        "clock",
        {
          "ask": "match",
          "step": 30
        }
      ],
      [
        "ampm",
        {
          "ask": "order",
          "step": 30
        }
      ]
    ],
    "slips": [
      [
        "nextHour",
        "Says 4:30 for 3:30 because the short hand is getting close to 4."
      ],
      [
        "sixMinutes",
        "Reads the long hand on 6 as 6 minutes, so 3:06."
      ],
      [
        "swapHands",
        "Mixes up the two hands."
      ]
    ],
    "story": "Soccer starts at half past 4. Show Blip what the clock will look like.",
    "life": "Set a timer for half an hour. Look at the clock before and after. What moved?",
    "joke": "Why did the clock get in trouble? It would not stop tocking.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "1-25",
    "grade": 1,
    "week": 25,
    "title": "The Hungry Monster Mouth",
    "big": "Look at the tens first, and the monster mouth opens toward the bigger number.",
    "can": "Compare numbers to 99 using >, = and <.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.B.3",
      "1.NBT.B.2"
    ],
    "needs": [
      "1-22",
      "0-12"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "cmp",
        {
          "max": 99,
          "pic": true
        }
      ],
      [
        "cmp",
        {
          "max": 99
        }
      ],
      [
        "cmp",
        {
          "max": 99,
          "flipped": true
        }
      ],
      [
        "order",
        {
          "max": 99,
          "n": 3
        }
      ]
    ],
    "slips": [
      [
        "onesFirst",
        "Says 39 is bigger than 51 because 9 is bigger than 5 and 1."
      ],
      [
        "mouthBackwards",
        "Points the mouth at the smaller number."
      ],
      [
        "flipDigits",
        "Reads 46 as 64."
      ]
    ],
    "story": "One cave has 46 berries, the other has 64. Which one should the monster raid?",
    "life": "Find two house numbers or page numbers. Which is bigger? Make the mouth with your arms.",
    "joke": "Why does the monster mouth pick the bigger number? More to burp about.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-26",
    "grade": 1,
    "week": 26,
    "title": "The Ten Elevator",
    "big": "Ten more or ten less changes the tens digit, and the ones stay put.",
    "can": "Say 10 more or 10 less than any 2-digit number without counting.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.C.5",
      "1.NBT.B.2"
    ],
    "needs": [
      "1-22",
      "1-21"
    ],
    "boards": [
      "chart",
      "blocks"
    ],
    "gens": [
      [
        "moreby",
        {
          "by": 10,
          "max": 60,
          "pic": true
        }
      ],
      [
        "moreby",
        {
          "by": 10,
          "max": 99
        }
      ],
      [
        "moreby",
        {
          "by": -10,
          "max": 99
        }
      ],
      [
        "missnum",
        {
          "on": "chartpiece",
          "to": 120
        }
      ]
    ],
    "slips": [
      [
        "changesOnes",
        "Adds 1 to the ones, so 10 more than 34 is 35."
      ],
      [
        "countsTenOnes",
        "Counts ten hops by ones and gets lost."
      ],
      [
        "wrongWay",
        "Goes up when asked for ten less."
      ]
    ],
    "story": "The elevator goes up ten floors at a time. Blip gets on at floor 23. Where is he now?",
    "life": "Think of a number in your house. Say ten more, ten more, ten more, as far as you can.",
    "joke": "Why did 34 ride the elevator? To reach 44 without taking the stairs.",
    "sprint": [
      "double",
      {
        "max": 20
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-27",
    "grade": 1,
    "week": 27,
    "title": "Tens Are Easy",
    "big": "If 3 + 4 is 7, then 3 tens and 4 tens is 7 tens.",
    "can": "Add and subtract tens, like 30 + 40 and 80 - 50.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.NBT.C.6",
      "1.NBT.C.4"
    ],
    "needs": [
      "1-26",
      "1-07"
    ],
    "boards": [
      "blocks",
      "chart"
    ],
    "gens": [
      [
        "add",
        {
          "tens": true,
          "max": 90,
          "pic": true
        }
      ],
      [
        "add",
        {
          "tens": true,
          "max": 100
        }
      ],
      [
        "sub",
        {
          "tens": true,
          "max": 90
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway"
          ],
          "hide": [
            "end"
          ],
          "tens": true,
          "max": 90
        }
      ]
    ],
    "slips": [
      [
        "forgotZero",
        "Says 30 + 40 is 7."
      ],
      [
        "extraZero",
        "Says 30 + 40 is 700."
      ],
      [
        "signMix",
        "Adds when it says take away."
      ]
    ],
    "story": "80 bubbles in the tub. The monster popped 50. How many are left?",
    "life": "Use stacks of 10 coins or blocks. Build 60, then take away 20.",
    "joke": "Why did 30 and 40 get along? They were both good at being round.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-28",
    "grade": 1,
    "week": 28,
    "title": "Fair Shares",
    "big": "Fair shares are equal, and more shares means smaller pieces.",
    "can": "Cut circles and rectangles into 2 or 4 equal shares and call them halves, fourths or quarters.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "1.G.A.3"
    ],
    "needs": [
      "1-06"
    ],
    "boards": [
      "fcircle",
      "fbar"
    ],
    "gens": [
      [
        "equalshares",
        {
          "parts": [
            2
          ]
        }
      ],
      [
        "equalshares",
        {
          "parts": [
            2,
            4
          ]
        }
      ],
      [
        "cutshape",
        {
          "parts": [
            2,
            4
          ]
        }
      ],
      [
        "equalshares",
        {
          "ask": "bigger",
          "parts": [
            2,
            4
          ]
        }
      ]
    ],
    "slips": [
      [
        "anyTwoPieces",
        "Calls any two pieces halves, even when one is bigger."
      ],
      [
        "moreIsBigger",
        "Thinks a fourth is bigger than a half because 4 is bigger than 2."
      ],
      [
        "countsCuts",
        "Counts the cuts, not the pieces."
      ]
    ],
    "story": "Two monsters share a mud pie. Then two more show up. Who gets a bigger slice, before or after?",
    "life": "Cut a sandwich into halves. Cut another into fourths. Which piece is bigger?",
    "joke": "Why did the pizza go to the doctor? It was not feeling whole.",
    "sprint": [
      "maketenadd",
      {
        "with": [
          7,
          8,
          9
        ],
        "max": 19
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-29",
    "grade": 1,
    "week": 29,
    "title": "Tens With Tens, Ones With Ones",
    "big": "Add ones to ones and tens to tens.",
    "can": "Add ones or tens to a 2-digit number, like 43 + 5 and 43 + 20.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.NBT.C.4"
    ],
    "needs": [
      "1-27",
      "1-22",
      "1-03"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "add",
        {
          "digits": [
            2,
            1
          ],
          "max": 99,
          "pic": true,
          "trades": 0
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "tens": true,
          "max": 99
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            1
          ],
          "max": 99,
          "trades": 0
        }
      ],
      [
        "whatchanged",
        {
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "addsToTens",
        "Adds the 5 to the 4 tens, so 43 + 5 is 93."
      ],
      [
        "addsToOnes",
        "Adds the 2 tens to the ones, so 43 + 20 is 45."
      ],
      [
        "flipDigits",
        "Gets 48 but writes 84."
      ]
    ],
    "story": "43 stickers in the book. You earn 5 more. Then you earn 20 more!",
    "life": "Start at your page in a book. Where will you be after 5 more pages? After 20 more?",
    "joke": "Why do tens only sit with tens? They are place-mates.",
    "sprint": [
      "sub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-30",
    "grade": 1,
    "week": 30,
    "title": "Tally Ho!",
    "big": "A tally or a graph lets you see the answer without counting again.",
    "can": "Collect answers in up to three groups with tally marks, and ask and answer questions about them.",
    "kind": "new",
    "unit": true,
    "strand": "data",
    "codes": [
      "1.MD.C.4"
    ],
    "needs": [
      "1-09",
      "1-19"
    ],
    "boards": [
      "graph",
      "table"
    ],
    "gens": [
      [
        "tally",
        {
          "max": 10
        }
      ],
      [
        "tally",
        {
          "groups": 3,
          "max": 10
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "total",
            "more",
            "fewer"
          ]
        }
      ],
      [
        "graphmake",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "fifthMark",
        "Draws a fifth line beside the four instead of across them."
      ],
      [
        "saysBigger",
        "Gives the bigger group when asked how many more."
      ],
      [
        "totalOneGroup",
        "Gives one group when asked how many in all."
      ]
    ],
    "story": "What do monsters ride: bikes, buses or broccoli? Read the chart and answer.",
    "life": "Watch out the window for 10 minutes. Tally cars, dogs and people.",
    "joke": "Why did the tally marks need a ride? One of them was lying down.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 10
  },
  {
    "id": "1-31",
    "grade": 1,
    "week": 31,
    "title": "A Brand New Ten",
    "big": "When the ones reach ten, trade them for a new ten.",
    "can": "Add a 1-digit number to a 2-digit number when the ones make a new ten, like 47 + 6.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.NBT.C.4"
    ],
    "needs": [
      "1-29",
      "1-15"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "add",
        {
          "digits": [
            2,
            1
          ],
          "max": 60,
          "pic": true,
          "trades": 1
        }
      ],
      [
        "maketen",
        {
          "to": "nextten",
          "max": 99
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            1
          ],
          "max": 99,
          "trades": 1
        }
      ],
      [
        "jump",
        {
          "max": 99,
          "op": "add",
          "viaten": true
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Writes the ones and forgets the new ten, so 47 + 6 is 43."
      ],
      [
        "squeezedIn",
        "Writes both digits of the ones, so 47 + 6 is 413."
      ],
      [
        "countsStart",
        "Counts on 6 but starts with 47, so gets 52."
      ]
    ],
    "story": "47 fish in the tank and 6 more swim in. Do we need a new box of ten?",
    "life": "Save something small, like bottle caps. When you have ten, bag them up. How many bags and extras?",
    "joke": "What did 9 ones say when one more came? Ten-hut!",
    "sprint": [
      "maketenadd",
      {
        "with": [
          6,
          7,
          8,
          9
        ],
        "max": 20
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-32",
    "grade": 1,
    "week": 32,
    "title": "How Many More?",
    "big": "Put the two bars side by side, and the gap is how many more.",
    "can": "Solve \"how many more\" and \"how many fewer\" stories up to 20.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.OA.A.1",
      "1.OA.D.8",
      "1.MD.C.4"
    ],
    "needs": [
      "1-09",
      "1-20",
      "1-30"
    ],
    "boards": [
      "bar",
      "line"
    ],
    "gens": [
      [
        "story",
        {
          "kinds": [
            "compare"
          ],
          "hide": [
            "difference"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "compare"
          ],
          "hide": [
            "bigger"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "compare"
          ],
          "hide": [
            "smaller"
          ],
          "max": 20
        }
      ],
      [
        "whichop",
        {
          "max": 20
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 20,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ]
    ],
    "slips": [
      [
        "wordTrick",
        "Hears \"more\" and adds, even when the gap is asked for."
      ],
      [
        "saysBigger",
        "Says how many the bigger one has."
      ],
      [
        "fewerBackwards",
        "Gives the group with fewer the bigger number."
      ]
    ],
    "story": "Zog has 12 teeth. Blip has 7. How many more teeth does Zog have?",
    "life": "Compare two people's socks, books or freckles. How many more does one have?",
    "joke": "Why did the shorter bar look up to the longer one? It wanted to close the gap.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-33",
    "grade": 1,
    "week": 33,
    "title": "Shape Builders",
    "big": "Shapes can be put together to make new shapes, and taken apart again.",
    "can": "Join flat or solid shapes to build a new one, then use it to build something bigger.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "1.G.A.2",
      "1.G.A.1"
    ],
    "needs": [
      "1-06",
      "0-33",
      "0-18"
    ],
    "boards": [
      "puzzle",
      "shapes"
    ],
    "gens": [
      [
        "compose",
        {
          "pieces": 2,
          "from": [
            "triangle",
            "square",
            "trapezoid",
            "halfcircle"
          ]
        }
      ],
      [
        "compose",
        {
          "ask": "fill",
          "pieces": 4
        }
      ],
      [
        "compose",
        {
          "solid": true,
          "pieces": 3
        }
      ],
      [
        "compose",
        {
          "ask": "howmany",
          "pieces": 6
        }
      ]
    ],
    "slips": [
      [
        "gapInside",
        "Leaves a gap or lets pieces overlap."
      ],
      [
        "noTurning",
        "Gives up when the piece does not fit the first way."
      ],
      [
        "hiddenBlock",
        "Forgets the blocks behind the ones he can see."
      ]
    ],
    "story": "Build the monster's castle: two half circles for a door, a cone for the tower.",
    "life": "Build a tower from boxes and cans. What solid shapes did you use?",
    "joke": "What do you call a castle made of shapes? A fort-ress with good sides.",
    "sprint": [
      "double",
      {
        "max": 20
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-34",
    "grade": 1,
    "week": 34,
    "title": "Big Number Buddies",
    "big": "Any two numbers add up tens with tens and ones with ones.",
    "can": "Add two 2-digit numbers up to 100 with blocks and drawings, like 34 + 25 and 38 + 24.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "1.NBT.C.4",
      "1.NBT.B.2"
    ],
    "needs": [
      "1-31"
    ],
    "boards": [
      "blocks",
      "bar"
    ],
    "gens": [
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 79,
          "pic": true,
          "trades": 0
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "trades": 0
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "pic": true,
          "trades": 1
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "part"
          ],
          "hide": [
            "end"
          ],
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Does not add the new ten, so 38 + 24 is 52."
      ],
      [
        "squeezedIn",
        "Writes the ones as two digits, so 38 + 24 is 512."
      ],
      [
        "mixedPlaces",
        "Adds the tens of one number to the ones of the other."
      ]
    ],
    "story": "Two buses of monsters pull up. 34 on one, 25 on the other. How many monsters?",
    "life": "Add the ages of two people in your family with blocks, beans or drawings.",
    "joke": "Why do big numbers make good friends? They always add up.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-35",
    "grade": 1,
    "week": 35,
    "title": "Fact Fireworks",
    "big": "You know so many facts now that they pop into your head.",
    "can": "Add and subtract up to 10 easily, and use a trick for every fact up to 20.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "1.OA.C.6",
      "1.OA.D.7",
      "1.OA.D.8"
    ],
    "needs": [
      "1-08",
      "1-17",
      "1-19"
    ],
    "boards": [
      "eq",
      "bonds"
    ],
    "gens": [
      [
        "addsub",
        {
          "max": 10
        }
      ],
      [
        "truefalse",
        {
          "max": 20,
          "both": true
        }
      ],
      [
        "missing",
        {
          "op": "any",
          "max": 20,
          "hide": "any"
        }
      ],
      [
        "addsub",
        {
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "signMix",
        "Reads the sign too fast."
      ],
      [
        "equalsMeansGo",
        "Puts the total after the equal sign even when more is coming."
      ],
      [
        "countsOnFingers",
        "Counts by ones for a fact he could get from a ten or a double."
      ]
    ],
    "story": "Fast little stories up to 20, a new trick for each.",
    "life": "Teach someone your three best tricks: make a ten, doubles, and think plus.",
    "joke": "Why did the facts light up the sky? They were brilliant.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 9
  },
  {
    "id": "1-36",
    "grade": 1,
    "week": 36,
    "title": "The Monster Olympics",
    "big": "Show what you know by running your own Monster Olympics.",
    "can": "Use tens and ones, stories, measuring, time and graphs together in one big project.",
    "kind": "project",
    "unit": true,
    "strand": "addsub",
    "codes": [
      "1.OA.A.1",
      "1.OA.A.2",
      "1.NBT.B.3",
      "1.NBT.C.4",
      "1.NBT.C.5",
      "1.NBT.C.6",
      "1.MD.A.2",
      "1.MD.C.4"
    ],
    "needs": [
      "1-12",
      "1-24",
      "1-25",
      "1-30",
      "1-32",
      "1-34",
      "1-35"
    ],
    "boards": [
      "bar",
      "graph"
    ],
    "gens": [
      [
        "measureunits",
        {
          "max": 12,
          "gaps": false
        }
      ],
      [
        "addmany",
        {
          "n": 3,
          "max": 20
        }
      ],
      [
        "cmp",
        {
          "max": 99
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "trades": 0
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "total",
            "more",
            "fewer"
          ]
        }
      ]
    ],
    "slips": [
      [
        "grabAndAdd",
        "Adds the numbers without picturing the event."
      ],
      [
        "gapsLeft",
        "Leaves gaps when measuring a jump."
      ],
      [
        "onesFirst",
        "Compares scores by the ones and not the tens."
      ]
    ],
    "story": "Three jumps, two scores, one winner. How far, how many more, and who won?",
    "life": "Hold your own Olympics. Measure 3 jumps with shoes, time a race, and graph the winners.",
    "joke": "Why did the monster win gold? He burped a new record.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-01",
    "grade": 2,
    "week": 1,
    "title": "Facts Warm-Up",
    "big": "You have good tricks for adding: fill a ten, use a double, or flip the order.",
    "can": "Add any two 1-digit numbers, and tell a fast way to do it.",
    "kind": "review",
    "unit": false,
    "strand": "facts",
    "codes": [
      "1.OA.C.6",
      "1.OA.B.3",
      "1.OA.D.7",
      "2.OA.B.2"
    ],
    "needs": [
      "1-15",
      "1-35"
    ],
    "boards": [
      "tens",
      "bonds"
    ],
    "gens": [
      [
        "maketen",
        {}
      ],
      [
        "maketenadd",
        {
          "with": [
            7,
            8,
            9
          ],
          "max": 18
        }
      ],
      [
        "neardouble",
        {
          "max": 19
        }
      ],
      [
        "truefalse",
        {
          "max": 20,
          "both": true
        }
      ],
      [
        "missing",
        {
          "op": "add",
          "min": 11,
          "max": 18,
          "hide": "change"
        }
      ]
    ],
    "slips": [
      [
        "wrongSplit",
        "Breaks the number apart wrong, so the answer is one off."
      ],
      [
        "forgotTen",
        "Fills the ten and adds the whole second number anyway."
      ],
      [
        "equalsMeansGo",
        "Thinks = means \"the answer goes here\" and not \"the same as\"."
      ]
    ],
    "story": "First day stories: 8 monsters came back and 7 are new. How many in all?",
    "life": "Teach someone how to add 9 fast. Give the 9 a friend first!",
    "joke": "Why did the math book look so sad on the first day? It had too many problems.",
    "sprint": [
      "addsub",
      {
        "max": 10
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-02",
    "grade": 2,
    "week": 2,
    "title": "Tens and Ones Tune-Up",
    "big": "Two-digit numbers are tens and ones, and that makes them easy to compare and add.",
    "can": "Remember how to build, compare and add with tens and ones.",
    "kind": "review",
    "unit": false,
    "strand": "number",
    "codes": [
      "1.NBT.B.2",
      "1.NBT.B.3",
      "1.NBT.C.4",
      "1.NBT.C.5"
    ],
    "needs": [
      "1-25",
      "1-34"
    ],
    "boards": [
      "blocks",
      "chart"
    ],
    "gens": [
      [
        "place",
        {
          "ask": "tensones",
          "max": 99
        }
      ],
      [
        "cmp",
        {
          "max": 99
        }
      ],
      [
        "moreby",
        {
          "by": 10,
          "max": 99
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            1
          ],
          "max": 99,
          "pic": true,
          "trades": 1
        }
      ]
    ],
    "slips": [
      [
        "flipDigits",
        "Reads 47 as 74."
      ],
      [
        "onesFirst",
        "Compares the ones before the tens."
      ],
      [
        "forgotTen",
        "Forgets the new ten when the ones go past nine."
      ]
    ],
    "story": "Packs of ten pencils and some loose ones. Who has more, and how many more is ten more?",
    "life": "Guess how many beans are in a handful. Count them by tens to check.",
    "joke": "How do you make seven even? Take away the s.",
    "sprint": [
      "maketenadd",
      {
        "with": [
          9
        ],
        "max": 19
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-03",
    "grade": 2,
    "week": 3,
    "title": "Teen Take-Away",
    "big": "To take away from a teen number, stop at ten or think of the plus fact.",
    "can": "Subtract from numbers up to 20, and use a plus fact to check.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "2.OA.B.2"
    ],
    "needs": [
      "2-01",
      "1-16"
    ],
    "boards": [
      "line",
      "bonds"
    ],
    "gens": [
      [
        "sub",
        {
          "min": 11,
          "max": 14
        }
      ],
      [
        "sub",
        {
          "min": 11,
          "max": 18
        }
      ],
      [
        "family",
        {
          "min": 11,
          "max": 18
        }
      ],
      [
        "missing",
        {
          "op": "sub",
          "min": 11,
          "max": 18,
          "hide": "any"
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Flips the ones, so 15 - 8 comes out as 13."
      ],
      [
        "stopsAtTen",
        "Takes away down to ten and forgets the rest."
      ],
      [
        "countsStart",
        "Counts 15 as the first hop back."
      ]
    ],
    "story": "15 pancakes. The monster burped and 8 were gone. How many are left?",
    "life": "Put 16 small things in a row. Hide some. Can a friend work out how many are hiding?",
    "joke": "Why did 16 give away 9? It wanted to be a lucky 7.",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-04",
    "grade": 2,
    "week": 4,
    "title": "Draw the Story",
    "big": "A bar picture shows what you know and what is missing.",
    "can": "Draw a bar picture for a story and choose add or subtract.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.OA.A.1",
      "2.OA.B.2"
    ],
    "needs": [
      "2-03",
      "1-32",
      "1-30"
    ],
    "boards": [
      "bar",
      "line"
    ],
    "gens": [
      [
        "barpick",
        {
          "kinds": [
            "part",
            "compare"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway",
            "part"
          ],
          "hide": [
            "end",
            "change"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "compare"
          ],
          "hide": [
            "difference",
            "bigger"
          ],
          "max": 20
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway"
          ],
          "hide": [
            "start"
          ],
          "max": 20
        }
      ],
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 3,
          "max": 10,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ]
    ],
    "slips": [
      [
        "grabAndAdd",
        "Adds the two numbers without drawing."
      ],
      [
        "wordTrick",
        "Hears \"more\" and adds, even when the story asks for the gap."
      ],
      [
        "wrongWhole",
        "Puts a part where the whole goes in the bar."
      ]
    ],
    "story": "Stories up to 20 with a missing start, change, end or difference.",
    "life": "Draw a bar picture for something real: your shoes and a grown-up's shoes.",
    "joke": "Why did the bar model get the part in the play? It could really show the whole story.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-05",
    "grade": 2,
    "week": 5,
    "title": "Ten Tens Make a Hundred",
    "big": "Ten tens stack up into one hundred, and a number can have hundreds, tens and ones.",
    "can": "Build numbers to 999 with hundreds, tens and ones, and say what each digit means.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "2.NBT.A.1",
      "2.NBT.A.1.a",
      "2.NBT.A.1.b"
    ],
    "needs": [
      "2-02",
      "1-23"
    ],
    "boards": [
      "blocks",
      "place"
    ],
    "gens": [
      [
        "bundle",
        {
          "max": 200,
          "by": 10
        }
      ],
      [
        "place",
        {
          "max": 399
        }
      ],
      [
        "digitvalue",
        {
          "max": 999
        }
      ],
      [
        "samenumber",
        {
          "max": 300,
          "trades": 1
        }
      ]
    ],
    "slips": [
      [
        "zeroSkipped",
        "Builds 76 when the number is 706."
      ],
      [
        "digitsAlone",
        "Says the 3 in 352 means 3, not 300."
      ],
      [
        "tenTensLost",
        "Leaves 12 tens as 12 tens and does not see the hundred."
      ]
    ],
    "story": "Socks come in boxes of 100, bags of 10 and singles. How many socks?",
    "life": "Make ten piles of ten beans or coins. Look! You made a hundred.",
    "joke": "Why did ten tens throw a party? They were turning one hundred.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-06",
    "grade": 2,
    "week": 6,
    "title": "Shape Detectives",
    "big": "Count the sides and corners, and you will know the shape's name.",
    "can": "Name and draw triangles, quadrilaterals, pentagons and hexagons from clues, and spot a cube.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "2.G.A.1"
    ],
    "needs": [
      "1-06",
      "1-33"
    ],
    "boards": [
      "shapes",
      "puzzle"
    ],
    "gens": [
      [
        "sides",
        {
          "of": [
            "triangle",
            "quadrilateral",
            "pentagon",
            "hexagon"
          ]
        }
      ],
      [
        "shapeclue",
        {
          "clue": "angles",
          "max": 6
        }
      ],
      [
        "drawshape",
        {
          "of": [
            "triangle",
            "quadrilateral",
            "pentagon",
            "hexagon"
          ]
        }
      ],
      [
        "sides",
        {
          "of": [
            "cube"
          ],
          "ask": "faces"
        }
      ]
    ],
    "slips": [
      [
        "onlySquares",
        "Thinks only squares and rectangles are quadrilaterals."
      ],
      [
        "sidesNotAngles",
        "Counts a side twice, so a pentagon gets six."
      ],
      [
        "hiddenFaces",
        "Counts only the faces of the cube he can see."
      ]
    ],
    "story": "Shape robbers left clues: five sides, five angles. Who did it?",
    "life": "Find something with 4 sides that is not a square or a rectangle.",
    "joke": "What is a hexagon's favorite breakfast? Hex-cellent waffles.",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 11
  },
  {
    "id": "2-07",
    "grade": 2,
    "week": 7,
    "title": "Stretch the Number",
    "big": "You can stretch a number out to see what every digit is worth.",
    "can": "Read and write numbers to 1,000 as digits, words and stretched out, like 300 + 40 + 2.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "2.NBT.A.3",
      "2.NBT.A.1"
    ],
    "needs": [
      "2-05"
    ],
    "boards": [
      "place",
      "blocks"
    ],
    "gens": [
      [
        "expand",
        {
          "max": 599
        }
      ],
      [
        "expand",
        {
          "max": 999,
          "zeros": true
        }
      ],
      [
        "numword",
        {
          "max": 1000
        }
      ],
      [
        "place",
        {
          "max": 999
        }
      ]
    ],
    "slips": [
      [
        "writesTheWords",
        "Writes three hundred forty-two as 300402."
      ],
      [
        "zeroSkipped",
        "Writes 58 for five hundred eight."
      ],
      [
        "andTrouble",
        "Leaves out a place, like 300 + 2 for 342."
      ]
    ],
    "story": "Blip wrote a check for 300402 cookies. What did he mean?",
    "life": "Find a 3-digit number at home. Say it stretched out: hundreds, tens and ones.",
    "joke": "Why do numbers do yoga? They love to stretch.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-08",
    "grade": 2,
    "week": 8,
    "title": "Skip, Hop, Count",
    "big": "Counting by 5s, 10s and 100s takes bigger hops with the same pattern.",
    "can": "Skip-count by 5s, 10s and 100s, and count past any hundred up to 1,000.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "2.NBT.A.2"
    ],
    "needs": [
      "2-07",
      "1-23"
    ],
    "boards": [
      "line",
      "chart"
    ],
    "gens": [
      [
        "skip",
        {
          "by": 5,
          "to": 100
        }
      ],
      [
        "skip",
        {
          "by": 10,
          "from": "any",
          "to": 300
        }
      ],
      [
        "skip",
        {
          "by": 100,
          "to": 1000
        }
      ],
      [
        "missnum",
        {
          "by": 1,
          "min": 190,
          "to": 1000
        }
      ],
      [
        "coins",
        {
          "kinds": [
            "dime",
            "nickel"
          ],
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "hundredBump",
        "Goes from 199 to 1000, or from 390 to 3100."
      ],
      [
        "changesHop",
        "Starts by 5s and slips into ones or tens."
      ],
      [
        "startsWrong",
        "Thinks counting by 10 must start at 10, not at 34."
      ]
    ],
    "story": "The monster jumps 5 steps at a time. Will he land on 45? On 47?",
    "life": "Count the fingers of everyone at home by 5s. Then count by 10s.",
    "joke": "Why did the kangaroo love math? It was great at skip counting.",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-09",
    "grade": 2,
    "week": 9,
    "title": "Monster Mouth, Big Bite",
    "big": "To compare big numbers, start with the biggest place.",
    "can": "Compare and order numbers to 1,000 using >, = and <.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "2.NBT.A.4",
      "2.NBT.A.1"
    ],
    "needs": [
      "2-07",
      "1-25"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "cmp",
        {
          "max": 999,
          "pic": true
        }
      ],
      [
        "cmp",
        {
          "max": 999
        }
      ],
      [
        "cmp",
        {
          "max": 999,
          "tricky": true
        }
      ],
      [
        "order",
        {
          "max": 999,
          "n": 3
        }
      ]
    ],
    "slips": [
      [
        "onesFirst",
        "Says 399 is bigger than 412 because it has nines."
      ],
      [
        "zeroTrouble",
        "Says 680 and 608 are the same."
      ],
      [
        "mouthBackwards",
        "Points the mouth at the smaller number."
      ]
    ],
    "story": "Three caves have 412, 399 and 421 cookies. Put them in order for a hungry monster.",
    "life": "Look at three prices or page numbers in the hundreds. Put them in order.",
    "joke": "Why is 999 so nervous? One more and it needs a new place.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-10",
    "grade": 2,
    "week": 10,
    "title": "Ten More, Hundred More",
    "big": "Adding ten or a hundred changes just one place, unless that place is full.",
    "can": "Add or subtract 10 or 100 in your head for numbers up to 900.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "2.NBT.B.8",
      "2.NBT.A.1"
    ],
    "needs": [
      "2-08",
      "1-26"
    ],
    "boards": [
      "place",
      "blocks"
    ],
    "gens": [
      [
        "moreby",
        {
          "by": 10,
          "max": 900
        }
      ],
      [
        "moreby",
        {
          "by": 100,
          "max": 900
        }
      ],
      [
        "moreby",
        {
          "by": -10,
          "max": 900
        }
      ],
      [
        "moreby",
        {
          "by": -100,
          "max": 900
        }
      ],
      [
        "whatchanged",
        {
          "max": 900
        }
      ]
    ],
    "slips": [
      [
        "wrongPlace",
        "Adds 10 to the ones or 100 to the tens."
      ],
      [
        "ninetyBump",
        "Says ten more than 394 is 3104."
      ],
      [
        "changesAll",
        "Changes more than one digit when only one should move."
      ]
    ],
    "story": "A game gives 100 points for a jump and 10 for a burp. What is the score now?",
    "life": "Pick a number like 340. Roll a die: odd is ten more, even is a hundred more. How far in six rolls?",
    "joke": "What did 390 say to ten more? You are pushing me over the edge.",
    "sprint": [
      "skip",
      {
        "by": 5,
        "to": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-11",
    "grade": 2,
    "week": 11,
    "title": "Number Line Leaps",
    "big": "Jump the tens first, then the ones.",
    "can": "Add two 2-digit numbers by jumping on a number line.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.MD.B.6"
    ],
    "needs": [
      "2-02",
      "2-01"
    ],
    "boards": [
      "line",
      "chart"
    ],
    "gens": [
      [
        "jump",
        {
          "max": 99,
          "op": "add",
          "by": "tens"
        }
      ],
      [
        "jump",
        {
          "max": 99,
          "op": "add",
          "by": "tensones"
        }
      ],
      [
        "marknum",
        {
          "max": 100
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "trades": 0
        }
      ]
    ],
    "slips": [
      [
        "tickNotJump",
        "Counts the marks, not the spaces between them."
      ],
      [
        "jumpsTensAsOnes",
        "Jumps 3 for the 30 in 36."
      ],
      [
        "lostSpot",
        "Forgets where the last jump landed."
      ]
    ],
    "story": "Blip hops 34 steps, then 25 more. Where does he land?",
    "life": "Make a number line with tape or chalk. Jump 20 + 13 with your own feet.",
    "joke": "Why are frogs so good at adding? They jump right to the answer.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-12",
    "grade": 2,
    "week": 12,
    "title": "Five-Minute Hops",
    "big": "Every number on the clock is a hop of five minutes for the long hand.",
    "can": "Tell and write time to the nearest five minutes.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "2.MD.C.7",
      "2.NBT.A.2"
    ],
    "needs": [
      "2-08",
      "1-24"
    ],
    "boards": [
      "clock",
      "line"
    ],
    "gens": [
      [
        "clock",
        {
          "step": 15
        }
      ],
      [
        "clock",
        {
          "step": 5
        }
      ],
      [
        "setclock",
        {
          "step": 5
        }
      ],
      [
        "clock",
        {
          "ask": "match",
          "step": 5
        }
      ]
    ],
    "slips": [
      [
        "readsNumber",
        "Reads the long hand on 4 as 4 minutes, so 2:04."
      ],
      [
        "nextHour",
        "Says 3:50 for 2:50 because the short hand is almost at 3."
      ],
      [
        "swapHands",
        "Mixes up the long hand and the short hand."
      ]
    ],
    "story": "The show starts at 4:35. Set the clock so the monsters are not late.",
    "life": "Check a round clock 5 times today. Write each time down.",
    "joke": "What do you call a clock on the moon? A luna-tick.",
    "sprint": [
      "skip",
      {
        "by": 5,
        "to": 60
      }
    ],
    "minutes": 11
  },
  {
    "id": "2-13",
    "grade": 2,
    "week": 13,
    "title": "Trade Up!",
    "big": "Ten ones trade for one ten, so watch for a full ten when you add.",
    "can": "Add 2-digit numbers with blocks and trade ten ones for a ten.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-11",
      "1-34"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "needtrade",
        {
          "op": "add",
          "max": 99
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "pic": true,
          "trades": 1
        }
      ],
      [
        "add",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "trades": "any"
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "part"
          ],
          "hide": [
            "end"
          ],
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Makes the trade but leaves the new ten out, so 38 + 25 is 53."
      ],
      [
        "squeezedIn",
        "Writes both digits of the ones, so 38 + 25 is 513."
      ],
      [
        "tradesAlways",
        "Trades even when there are not ten ones."
      ]
    ],
    "story": "38 gummy worms and 25 more. Do we have enough ones for a new ten?",
    "life": "Add up two piles of small things. Bundle a new ten when you can.",
    "joke": "What did ten ones say to the ten? Trade you!",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-14",
    "grade": 2,
    "week": 14,
    "title": "Stack It Up",
    "big": "Line up the places, add the ones, and write the new ten on top.",
    "can": "Add 2-digit numbers on paper, and say what the little 1 on top means.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-13"
    ],
    "boards": [
      "column",
      "blocks"
    ],
    "gens": [
      [
        "addcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 0
        }
      ],
      [
        "addcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 1
        }
      ],
      [
        "addcol",
        {
          "digits": [
            2,
            1
          ],
          "trades": 1
        }
      ],
      [
        "fixblip",
        {
          "op": "add",
          "digits": [
            2,
            2
          ]
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Does not add the little 1 on top."
      ],
      [
        "notLinedUp",
        "Puts the 7 under the tens in 45 + 7."
      ],
      [
        "addsTensFirst",
        "Starts with the tens, then has to fix them when the ones trade."
      ]
    ],
    "story": "Two teams score 47 and 36. What is the total? Stack it up to see.",
    "life": "Find two prices under 50 euros and add them on paper. Check with coins or blocks.",
    "joke": "Why do numbers stand in columns? It is good for their posture.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-15",
    "grade": 2,
    "week": 15,
    "title": "Four at Once",
    "big": "With lots of numbers, look for ones that make ten, then add the tens.",
    "can": "Add up to four 2-digit numbers.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.6",
      "2.NBT.B.5"
    ],
    "needs": [
      "2-14",
      "1-19"
    ],
    "boards": [
      "bar",
      "column"
    ],
    "gens": [
      [
        "addmany",
        {
          "n": 3,
          "max": 100
        }
      ],
      [
        "addmany",
        {
          "n": 3,
          "max": 150,
          "friendly": true
        }
      ],
      [
        "addmany",
        {
          "n": 4,
          "max": 200
        }
      ],
      [
        "story",
        {
          "kinds": [
            "many"
          ],
          "hide": [
            "end"
          ],
          "n": 4,
          "max": 200
        }
      ],
      [
        "readtable",
        {
          "max": 200
        }
      ]
    ],
    "slips": [
      [
        "droppedOne",
        "Leaves one of the numbers out."
      ],
      [
        "carryTwo",
        "Writes 1 on top when the ones make 23, not 2."
      ],
      [
        "missedTen",
        "Adds in order and misses an easy pair like 7 and 3."
      ]
    ],
    "story": "Four monsters weigh 24, 36, 17 and 43 kilograms. Can they all ride the 125 kilogram lift?",
    "life": "Add up the ages of four people you know. Look for friendly ones first.",
    "joke": "Why did four numbers squeeze into one car? They wanted to add up to a road trip.",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-16",
    "grade": 2,
    "week": 16,
    "title": "Jump Back or Count Up",
    "big": "Subtracting finds the space between two numbers, so you may jump back or count up.",
    "can": "Subtract 2-digit numbers on a number line in two different ways.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.MD.B.6",
      "2.OA.A.1"
    ],
    "needs": [
      "2-11",
      "2-03"
    ],
    "boards": [
      "line",
      "bar"
    ],
    "gens": [
      [
        "jump",
        {
          "max": 99,
          "op": "sub",
          "by": "tensones"
        }
      ],
      [
        "jump",
        {
          "op": "gap",
          "max": 99
        }
      ],
      [
        "sub",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "trades": 0
        }
      ],
      [
        "pickway",
        {
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "countsBothEnds",
        "Counts both ends of the jump, so the gap is one too big."
      ],
      [
        "hopsForward",
        "Jumps ahead when he should jump back."
      ],
      [
        "wrongEnd",
        "Counts up from 0 instead of from the smaller number."
      ]
    ],
    "story": "Zog is at step 62. Blip is at step 58. How far apart are they?",
    "life": "Find out how many years older a grown-up is than you. Count up to get it.",
    "joke": "Why did 62 go back for 58? It did not want to leave a gap.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-17",
    "grade": 2,
    "week": 17,
    "title": "Monster Vote Graphs",
    "big": "A bar graph lets you see who won and by how much.",
    "can": "Draw a picture graph and a bar graph with four groups, and answer how many more.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "2.MD.D.10",
      "2.OA.A.1"
    ],
    "needs": [
      "2-04",
      "1-30"
    ],
    "boards": [
      "graph",
      "bar"
    ],
    "gens": [
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "max": 12,
          "ask": [
            "howmany",
            "total"
          ]
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "max": 12,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ],
      [
        "graphmake",
        {
          "kind": "pic",
          "groups": 4,
          "max": 10
        }
      ],
      [
        "graphmake",
        {
          "kind": "bar",
          "groups": 4,
          "max": 12
        }
      ]
    ],
    "slips": [
      [
        "saysBigger",
        "Gives the taller bar when asked how many more."
      ],
      [
        "readsBetween",
        "Reads the bar one line too high or too low."
      ],
      [
        "wrongGroups",
        "Compares two bars that the question did not ask about."
      ]
    ],
    "story": "Which burp was the best? The judges voted for four burps. Read the graph.",
    "life": "Ask 10 people about their favorite of 4 snacks. Make a bar graph and tell what you found.",
    "joke": "Why was the bar graph so popular? It had high standards.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-18",
    "grade": 2,
    "week": 18,
    "title": "Centimeter by Centimeter",
    "big": "Start at zero and read where the end lands.",
    "can": "Measure things to the nearest centimeter with a ruler, and pick the best tool for the job.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "2.MD.A.1",
      "2.MD.A.3"
    ],
    "needs": [
      "1-12",
      "2-11"
    ],
    "boards": [
      "ruler",
      "line"
    ],
    "gens": [
      [
        "ruler",
        {
          "unit": "inch",
          "max": 6
        }
      ],
      [
        "ruler",
        {
          "unit": "inch",
          "max": 12
        }
      ],
      [
        "ruler",
        {
          "unit": "inch",
          "max": 12,
          "offset": true
        }
      ],
      [
        "pickunit",
        {
          "ask": "tool",
          "tools": [
            "ruler",
            "yardstick",
            "tape"
          ]
        }
      ]
    ],
    "slips": [
      [
        "startsAtOne",
        "Lines up the end with the 1 and not the 0."
      ],
      [
        "readsEndOnly",
        "Reads 7 when the thing goes from 2 to 7."
      ],
      [
        "countsLines",
        "Counts the lines, not the spaces."
      ]
    ],
    "story": "Measure the monster's shoes, spoon and very long noodle.",
    "life": "Measure 5 things with a ruler. Guess first, then check.",
    "joke": "Why did the ruler feel so proud? Every centimeter counted!",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 11
  },
  {
    "id": "2-19",
    "grade": 2,
    "week": 19,
    "title": "Break a Ten",
    "big": "Not enough ones? Break a ten into ten ones, then take away.",
    "can": "Subtract 2-digit numbers with blocks, breaking a ten when needed.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-16",
      "1-23"
    ],
    "boards": [
      "blocks",
      "coins"
    ],
    "gens": [
      [
        "samenumber",
        {
          "max": 99,
          "trades": 1
        }
      ],
      [
        "needtrade",
        {
          "op": "sub",
          "max": 99
        }
      ],
      [
        "sub",
        {
          "digits": [
            2,
            1
          ],
          "max": 99,
          "pic": true,
          "trades": 1
        }
      ],
      [
        "sub",
        {
          "digits": [
            2,
            2
          ],
          "max": 99,
          "pic": true,
          "trades": 1
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Takes the small digit from the big one, so 52 - 27 is 35."
      ],
      [
        "forgotBroken",
        "Breaks a ten but still counts it as a ten."
      ],
      [
        "tenTooMany",
        "Gets ten new ones and forgets the ones that were already there."
      ]
    ],
    "story": "52 cookies in tens and ones. The monster wants 27. Which box must you open?",
    "life": "Use 10-cent and 1-cent coins. Start with 5 10-cent coins and 2 1-cent coins and pay 27 cents. What did you trade?",
    "joke": "Why did the ten break up? It needed some change.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-20",
    "grade": 2,
    "week": 20,
    "title": "Subtract on Paper",
    "big": "Write down the trade: one less ten, ten more ones.",
    "can": "Subtract 2-digit numbers on paper and show the trade.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-19",
      "2-14"
    ],
    "boards": [
      "column",
      "blocks"
    ],
    "gens": [
      [
        "subcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 0
        }
      ],
      [
        "subcol",
        {
          "digits": [
            2,
            1
          ],
          "trades": 1
        }
      ],
      [
        "subcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 1
        }
      ],
      [
        "fixblip",
        {
          "op": "sub",
          "digits": [
            2,
            2
          ]
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Turns the ones around so no trade is needed."
      ],
      [
        "forgotBroken",
        "Does not cross out the ten that was broken."
      ],
      [
        "tradesAlways",
        "Breaks a ten even when there are enough ones."
      ]
    ],
    "story": "63 crayons in the box, 28 are broken. How many still work?",
    "life": "Take a number from 50 to 90 on a sign or a book. Subtract your age. Check with blocks.",
    "joke": "Why was the ten crossed out? It gave its ones away.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-21",
    "grade": 2,
    "week": 21,
    "title": "Zero Has No Ones",
    "big": "When there are zero ones, break a ten first, and check your answer by adding.",
    "can": "Subtract from numbers like 50 and 80, and check any subtraction with adding.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-20"
    ],
    "boards": [
      "blocks",
      "column"
    ],
    "gens": [
      [
        "subcol",
        {
          "digits": [
            2,
            2
          ],
          "zeros": true,
          "trades": 1
        }
      ],
      [
        "check",
        {
          "op": "sub",
          "max": 99
        }
      ],
      [
        "pickway",
        {
          "max": 99
        }
      ],
      [
        "addsub",
        {
          "digits": [
            2,
            2
          ],
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "zeroTakes",
        "Says 0 take away 7 is 7, so 50 - 27 is 37."
      ],
      [
        "zeroStays",
        "Writes 0 in the ones because zero cannot give any."
      ],
      [
        "signMix",
        "Adds when the sign says take away."
      ]
    ],
    "story": "50 balloons at the party and 27 burp-pop. How many are left? Check it!",
    "life": "Have a grown-up tell you their age. Subtract it from 90. Then add to check.",
    "joke": "What did zero say to the ten? Can you spare some change? I have none.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-22",
    "grade": 2,
    "week": 22,
    "title": "Two-Step Tales",
    "big": "Some stories have two things happen, so solve one part, then the next.",
    "can": "Solve two-step stories up to 100.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.OA.A.1"
    ],
    "needs": [
      "2-04",
      "2-21",
      "2-17"
    ],
    "boards": [
      "bar",
      "eq"
    ],
    "gens": [
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway",
            "part"
          ],
          "hide": [
            "any"
          ],
          "max": 100
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "add",
            "add"
          ],
          "max": 50
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "add",
            "sub"
          ],
          "max": 100
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "takeaway",
            "compare"
          ],
          "hide": [
            "start",
            "smaller"
          ],
          "max": 100
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "max": 20,
          "ask": [
            "more",
            "total"
          ]
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOne",
        "Answers after the first step."
      ],
      [
        "usesWrongNumber",
        "Uses the first number again, not the answer from step one."
      ],
      [
        "grabAndAdd",
        "Adds all three numbers."
      ]
    ],
    "story": "36 monsters at the pool. 18 more come. Then 25 go home. How many are still swimming?",
    "life": "Tell a two-step story about your day: something you got, then something you used up.",
    "joke": "Why did the story problem take two steps? The first one was a doozy.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-23",
    "grade": 2,
    "week": 23,
    "title": "Millimeters, cm and Meters",
    "big": "Small units take more to cover the same length.",
    "can": "Measure in centimeters and millimeters, make good guesses, and explain why the numbers differ.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "2.MD.A.1",
      "2.MD.A.2",
      "2.MD.A.3"
    ],
    "needs": [
      "2-18"
    ],
    "boards": [
      "ruler",
      "table"
    ],
    "gens": [
      [
        "ruler",
        {
          "unit": "cm",
          "max": 20
        }
      ],
      [
        "twounits",
        {
          "units": [
            "inch",
            "cm"
          ],
          "max": 10
        }
      ],
      [
        "pickunit",
        {
          "ask": "about",
          "units": [
            "cm",
            "inch",
            "foot",
            "meter"
          ]
        }
      ],
      [
        "pickunit",
        {
          "units": [
            "cm",
            "inch",
            "foot",
            "meter"
          ]
        }
      ]
    ],
    "slips": [
      [
        "biggerNumberLonger",
        "Thinks 10 cm is longer than 1 decimeter because 10 is bigger."
      ],
      [
        "wrongUnit",
        "Says a door is 7 centimeters tall."
      ],
      [
        "startsAtOne",
        "Starts measuring at 1."
      ]
    ],
    "story": "Blip says his worm is 10 and Zog says it is 4. How can both be right?",
    "life": "Measure your hand in centimeters and then in centimeters. Which number is bigger? Why?",
    "joke": "Why did the centimeter join the team? Every little bit counts.",
    "sprint": [
      "add",
      {
        "digits": [
          2,
          2
        ],
        "max": 99,
        "trades": 0
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-24",
    "grade": 2,
    "week": 24,
    "title": "Morning Burps, Night Burps",
    "big": "The clock goes around twice each day: a.m. for morning, p.m. for afternoon and night.",
    "can": "Choose a.m. or p.m. and put a day's times in order.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "2.MD.C.7"
    ],
    "needs": [
      "2-12"
    ],
    "boards": [
      "clock",
      "line"
    ],
    "gens": [
      [
        "ampm",
        {
          "step": 30
        }
      ],
      [
        "clock",
        {
          "step": 5
        }
      ],
      [
        "ampm",
        {
          "ask": "order",
          "step": 5
        }
      ],
      [
        "setclock",
        {
          "step": 5
        }
      ]
    ],
    "slips": [
      [
        "noonMidnight",
        "Mixes up 12 noon and 12 midnight."
      ],
      [
        "nextHour",
        "Reads 7:55 as 8:55."
      ],
      [
        "amIsAfter",
        "Uses a.m. for the afternoon because both start with a."
      ]
    ],
    "story": "The monster eats at 7:30 and burps at 7:30. Which is a.m. and which is p.m.?",
    "life": "Make a poster of your day with six times on it, each marked a.m. or p.m.",
    "joke": "Why should you never tell secrets near a clock? Time will tell.",
    "sprint": [
      "add",
      {
        "max": 20
      }
    ],
    "minutes": 11
  },
  {
    "id": "2-25",
    "grade": 2,
    "week": 25,
    "title": "How Much Longer?",
    "big": "To find how much longer, measure both and subtract.",
    "can": "Find how much longer one thing is than another, and solve stories about length.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "2.MD.A.4",
      "2.MD.B.5",
      "2.MD.B.6",
      "2.MD.A.2"
    ],
    "needs": [
      "2-23",
      "2-21"
    ],
    "boards": [
      "ruler",
      "bar"
    ],
    "gens": [
      [
        "lendiff",
        {
          "unit": "cm",
          "max": 20
        }
      ],
      [
        "lendiff",
        {
          "unit": "inch",
          "max": 12
        }
      ],
      [
        "story",
        {
          "hide": [
            "end",
            "difference"
          ],
          "kinds": [
            "join",
            "compare"
          ],
          "max": 100,
          "about": "length"
        }
      ],
      [
        "story",
        {
          "hide": [
            "any"
          ],
          "kinds": [
            "takeaway",
            "compare"
          ],
          "max": 100,
          "about": "length"
        }
      ],
      [
        "twounits",
        {
          "units": [
            "inch",
            "cm"
          ],
          "max": 10
        }
      ]
    ],
    "slips": [
      [
        "saysLonger",
        "Gives the longer length, not the difference."
      ],
      [
        "addsInstead",
        "Adds the two lengths because the story says longer."
      ],
      [
        "mixedUnits",
        "Compares decimeters with centimeters."
      ]
    ],
    "story": "Zog's tail is 46 centimeters long and Blip's is 28. How much longer is Zog's?",
    "life": "Measure how far you can jump. Try again. How much farther was the best one?",
    "joke": "Why did the noodle win? It beat the others by a long shot.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-26",
    "grade": 2,
    "week": 26,
    "title": "Coin Quest",
    "big": "Start with the coins worth the most and keep counting up.",
    "can": "Count 50c, 20c, 10c, 5c, 2c and 1c coins and write the total with a cents sign.",
    "kind": "new",
    "unit": false,
    "strand": "money",
    "codes": [
      "2.MD.C.8",
      "2.NBT.A.2"
    ],
    "needs": [
      "2-08",
      "1-23"
    ],
    "boards": [
      "coins",
      "chart"
    ],
    "gens": [
      [
        "coins",
        {
          "ask": "name",
          "kinds": [
            "quarter",
            "dime",
            "nickel",
            "penny"
          ]
        }
      ],
      [
        "coins",
        {
          "kinds": [
            "dime",
            "nickel",
            "penny"
          ],
          "max": 50
        }
      ],
      [
        "coins",
        {
          "kinds": [
            "quarter",
            "dime",
            "nickel",
            "penny"
          ],
          "max": 99
        }
      ],
      [
        "payexact",
        {
          "kinds": [
            "quarter",
            "dime",
            "nickel",
            "penny"
          ],
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "countsCoins",
        "Counts how many coins, not how many cents."
      ],
      [
        "nickelBigger",
        "Thinks a 5-cent coin beats a 10-cent coin because it is bigger."
      ],
      [
        "hopStuck",
        "Keeps counting by 20s after the 20-cent coins are used up."
      ]
    ],
    "story": "The burp machine takes 65 cents. Which coins will you drop in?",
    "life": "Take a handful of coins. Put them in order of worth and count them up.",
    "joke": "Why did the 5-cent coin jump in the lake and not the 20-cent coin? The 20-cent coin had more cents.",
    "sprint": [
      "skip",
      {
        "by": 5,
        "to": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-27",
    "grade": 2,
    "week": 27,
    "title": "The Euro Shop",
    "big": "One euro is 100 cents, and money stories are add and subtract stories.",
    "can": "Solve stories with euro notes and coins, using € and ¢ the right way.",
    "kind": "new",
    "unit": false,
    "strand": "money",
    "codes": [
      "2.MD.C.8",
      "2.OA.A.1"
    ],
    "needs": [
      "2-26",
      "2-22"
    ],
    "boards": [
      "coins",
      "bar"
    ],
    "gens": [
      [
        "payexact",
        {
          "total": 100,
          "kinds": [
            "quarter",
            "dime",
            "nickel",
            "penny"
          ]
        }
      ],
      [
        "payexact",
        {
          "kinds": [
            "one",
            "five",
            "ten",
            "twenty"
          ],
          "max": 100
        }
      ],
      [
        "moneystory",
        {
          "unit": "cents",
          "max": 100
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "bothSigns",
        "Writes €45¢ or €0.45¢."
      ],
      [
        "coinsAsDollars",
        "Adds 3 euros and 25 cents and says 28."
      ],
      [
        "changeBackwards",
        "Says what was spent when asked how much is left."
      ]
    ],
    "story": "You have €50. The monster mask costs €28. How much is left for snacks?",
    "life": "Set up a store with price tags under €20. Take turns shopping with pretend bills.",
    "joke": "Where do polar bears keep their money? In a snow bank.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-28",
    "grade": 2,
    "week": 28,
    "title": "Hundreds Join In",
    "big": "Three-digit adding is the same game: ones with ones, tens with tens, hundreds with hundreds.",
    "can": "Add numbers up to 1,000 with blocks and by stretching them out, with one trade.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.7",
      "2.NBT.B.9",
      "2.NBT.A.3"
    ],
    "needs": [
      "2-07",
      "2-10",
      "2-13"
    ],
    "boards": [
      "blocks",
      "place"
    ],
    "gens": [
      [
        "expand",
        {
          "max": 999,
          "zeros": true
        }
      ],
      [
        "add",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 0,
          "pic": true
        }
      ],
      [
        "add",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 1,
          "pic": true
        }
      ],
      [
        "whatchanged",
        {
          "max": 900
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Drops the new ten or the new hundred."
      ],
      [
        "mixedPlaces",
        "Adds the 3 tens in 30 to the hundreds or the ones."
      ],
      [
        "tenTensLost",
        "Leaves 12 tens in the tens place and does not trade them for a hundred."
      ]
    ],
    "story": "245 fans came Friday and 130 came Saturday. How many fans in all?",
    "life": "Make two 3-digit numbers with drawings: big squares, sticks and dots. Add them up.",
    "joke": "Why did 100 invite the tens over? It had room for ten more.",
    "sprint": [
      "add",
      {
        "digits": [
          2,
          2
        ],
        "max": 99,
        "trades": 1
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-29",
    "grade": 2,
    "week": 29,
    "title": "Stack the Hundreds",
    "big": "On paper, write every trade on top of the next place.",
    "can": "Add 3-digit numbers on paper, even with two trades, and check with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.7",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-28",
      "2-14"
    ],
    "boards": [
      "column",
      "blocks"
    ],
    "gens": [
      [
        "addcol",
        {
          "digits": [
            3,
            2
          ],
          "trades": 1
        }
      ],
      [
        "addcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 1
        }
      ],
      [
        "addcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2
        }
      ],
      [
        "fixblip",
        {
          "op": "add",
          "digits": [
            3,
            3
          ]
        }
      ]
    ],
    "slips": [
      [
        "notLinedUp",
        "Lines up 245 + 30 on the left side."
      ],
      [
        "squeezedIn",
        "Writes two digits in one place."
      ],
      [
        "forgotTen",
        "Makes the first trade but forgets the second one."
      ]
    ],
    "story": "278 marbles in one jar and 156 in the other. How many marbles in all?",
    "life": "Add the pages of two thick books. Check it with a grown-up.",
    "joke": "Why did 278 wear a tall hat? It needed somewhere to keep its trades.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-30",
    "grade": 2,
    "week": 30,
    "title": "Fair Pizza",
    "big": "Halves, thirds and fourths are equal shares, even when they look different.",
    "can": "Cut circles and rectangles into 2, 3 or 4 equal shares and name them.",
    "kind": "new",
    "unit": true,
    "strand": "fractions",
    "codes": [
      "2.G.A.3"
    ],
    "needs": [
      "1-28",
      "2-06"
    ],
    "boards": [
      "fcircle",
      "fbar"
    ],
    "gens": [
      [
        "equalshares",
        {
          "parts": [
            2,
            3,
            4
          ]
        }
      ],
      [
        "cutshape",
        {
          "parts": [
            2,
            3,
            4
          ]
        }
      ],
      [
        "equalshares",
        {
          "ask": "name",
          "parts": [
            2,
            3,
            4
          ]
        }
      ],
      [
        "equalshares",
        {
          "ask": "same",
          "parts": [
            2,
            4
          ]
        }
      ]
    ],
    "slips": [
      [
        "anyPieces",
        "Calls any three pieces thirds."
      ],
      [
        "looksDifferent",
        "Says two fourths are not equal because one is a triangle and one is a square."
      ],
      [
        "moreIsBigger",
        "Thinks a third is smaller than a fourth."
      ]
    ],
    "story": "3 monsters, 1 pizza, and nobody wants a tiny piece. Cut it fair.",
    "life": "Fold one paper into fourths two ways. Are the pieces the same size? How could you show it?",
    "joke": "Why did the pizza go to school? It wanted to be a little sharper.",
    "sprint": [
      "sub",
      {
        "digits": [
          2,
          2
        ],
        "max": 99,
        "trades": 0
      }
    ],
    "minutes": 11
  },
  {
    "id": "2-31",
    "grade": 2,
    "week": 31,
    "title": "Break a Hundred",
    "big": "If there are not enough tens, break a hundred into ten tens.",
    "can": "Subtract numbers up to 1,000, breaking a ten or a hundred.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.7",
      "2.NBT.B.9"
    ],
    "needs": [
      "2-21",
      "2-28"
    ],
    "boards": [
      "blocks",
      "column"
    ],
    "gens": [
      [
        "sub",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 0,
          "pic": true
        }
      ],
      [
        "sub",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 1,
          "pic": true
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 1
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            2
          ],
          "trades": 1
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Turns a place around to dodge the trade."
      ],
      [
        "forgotBroken",
        "Forgets to make the hundreds one less."
      ],
      [
        "wrongPlace",
        "Breaks a hundred right into ones."
      ]
    ],
    "story": "435 bubbles in the tub. 162 pop. How many are still floating?",
    "life": "Find how many pages are left in a long book. Subtract the page you are on.",
    "joke": "Why did the hundred break? It could not take any more.",
    "sprint": [
      "sub",
      {
        "min": 11,
        "max": 18
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-32",
    "grade": 2,
    "week": 32,
    "title": "Tricky Zeros, Clever Ways",
    "big": "You may choose the way that fits the numbers: trade, count up, or use a friendly number.",
    "can": "Subtract from numbers like 400 and 305, and tell why your way works.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.7",
      "2.NBT.B.9",
      "2.NBT.B.8"
    ],
    "needs": [
      "2-31",
      "2-16"
    ],
    "boards": [
      "line",
      "blocks"
    ],
    "gens": [
      [
        "sub",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 2,
          "pic": true
        }
      ],
      [
        "jump",
        {
          "op": "gap",
          "min": 100,
          "max": 999
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2,
          "zeros": true
        }
      ],
      [
        "pickway",
        {
          "max": 999
        }
      ]
    ],
    "slips": [
      [
        "zeroTakes",
        "Says 0 take away 8 is 8."
      ],
      [
        "skipsZero",
        "Breaks the hundred for the ones and leaves the tens at 0."
      ],
      [
        "longWay",
        "Trades twice for 400 - 398 instead of counting up 2."
      ]
    ],
    "story": "The jar had 400 beans. Blip counted 398. Do we need to trade, or is there a quick way?",
    "life": "Take 200 minus your street number or a page number. Try it two ways.",
    "joke": "Why did nobody ask zero for help? It had nothing to give.",
    "sprint": [
      "add",
      {
        "digits": [
          2,
          2
        ],
        "max": 99,
        "trades": 1
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-33",
    "grade": 2,
    "week": 33,
    "title": "Worms on the Line",
    "big": "A line plot stacks one mark for each thing you measured.",
    "can": "Measure several things and show the lengths on a line plot.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "2.MD.D.9",
      "2.MD.A.1"
    ],
    "needs": [
      "2-18",
      "2-17"
    ],
    "boards": [
      "graph",
      "ruler"
    ],
    "gens": [
      [
        "ruler",
        {
          "unit": "inch",
          "max": 10
        }
      ],
      [
        "lineplotread",
        {
          "step": 1,
          "max": 12,
          "ask": [
            "howmany",
            "most"
          ]
        }
      ],
      [
        "lineplotmake",
        {
          "step": 1,
          "max": 12,
          "n": 8
        }
      ],
      [
        "lineplotread",
        {
          "step": 1,
          "max": 12,
          "ask": [
            "more",
            "difference"
          ]
        }
      ]
    ],
    "slips": [
      [
        "marksAreLength",
        "Thinks 3 marks above 5 means 3 centimeters."
      ],
      [
        "skipsEmpty",
        "Leaves an empty length off the line."
      ],
      [
        "oneMarkForTwo",
        "Makes one mark when two worms are the same length."
      ]
    ],
    "story": "Eight worms got measured for tiny pants. Which size do we need the most of?",
    "life": "Measure 8 pencils or spoons to the nearest centimeter. Make a line plot with X marks.",
    "joke": "Why did the worm bring a ruler? To see how much he grew!",
    "sprint": [
      "sub",
      {
        "digits": [
          2,
          2
        ],
        "max": 99,
        "trades": 1
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-34",
    "grade": 2,
    "week": 34,
    "title": "Odd One Out",
    "big": "Pair them up: if everyone has a buddy it is even, if one is left it is odd.",
    "can": "Tell if a number up to 20 is odd or even, and write an even number as a double.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "2.OA.C.3",
      "2.OA.B.2"
    ],
    "needs": [
      "2-01"
    ],
    "boards": [
      "tens",
      "pic"
    ],
    "gens": [
      [
        "oddeven",
        {
          "max": 10,
          "pic": true
        }
      ],
      [
        "oddeven",
        {
          "max": 20
        }
      ],
      [
        "double",
        {
          "ask": "evenas",
          "max": 20
        }
      ],
      [
        "skip",
        {
          "by": 2,
          "to": 20
        }
      ]
    ],
    "slips": [
      [
        "middleOut",
        "Thinks 14 is odd because 1 is odd."
      ],
      [
        "zeroOdd",
        "Thinks 10 or 20 is not even because it ends in 0."
      ],
      [
        "bigIsEven",
        "Thinks big numbers are even and small ones are odd."
      ]
    ],
    "story": "The monsters pair up for a three-legged race. Does everyone have a buddy?",
    "life": "Count your socks, stairs or crayons. Odd or even? Pair them up to prove it.",
    "joke": "Why did seven eat alone? It was the odd one out.",
    "sprint": [
      "double",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-35",
    "grade": 2,
    "week": 35,
    "title": "Rows of Cookies",
    "big": "Equal rows let you add the same number again and again.",
    "can": "Find how many are in rows and columns by adding equal rows, and split a rectangle into squares.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "2.OA.C.4",
      "2.G.A.2"
    ],
    "needs": [
      "2-34",
      "2-08"
    ],
    "boards": [
      "array",
      "groups"
    ],
    "gens": [
      [
        "arrayadd",
        {
          "ask": "rowscols",
          "rows": 5,
          "cols": 5
        }
      ],
      [
        "arrayadd",
        {
          "rows": 4,
          "cols": 5
        }
      ],
      [
        "arrayadd",
        {
          "how": "tiles",
          "rows": 4,
          "cols": 5
        }
      ],
      [
        "arrayadd",
        {
          "rows": 5,
          "cols": 5
        }
      ]
    ],
    "slips": [
      [
        "rowColumn",
        "Mixes up rows and columns."
      ],
      [
        "unequalRows",
        "Draws rows that do not have the same number."
      ],
      [
        "addsRowsCols",
        "Adds 3 rows and 4 columns and says 7."
      ]
    ],
    "story": "4 rows of 5 cookies on the tray. How many before the monster gets there?",
    "life": "Find something in rows at home: eggs, tiles, muffins. Write it as adding equal rows.",
    "joke": "Why did the cookies sit in rows? They were a tray full of order.",
    "sprint": [
      "skip",
      {
        "by": 2,
        "to": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "2-36",
    "grade": 2,
    "week": 36,
    "title": "Build Monster Town",
    "big": "Show what you know by planning a whole town with numbers.",
    "can": "Use big numbers, money, measuring, time and graphs together in one project.",
    "kind": "project",
    "unit": true,
    "strand": "addsub",
    "codes": [
      "2.OA.A.1",
      "2.NBT.A.4",
      "2.NBT.B.5",
      "2.NBT.B.6",
      "2.NBT.B.7",
      "2.MD.A.4",
      "2.MD.B.5",
      "2.MD.C.8",
      "2.MD.D.10"
    ],
    "needs": [
      "2-09",
      "2-25",
      "2-27",
      "2-30",
      "2-32",
      "2-33",
      "2-35"
    ],
    "boards": [
      "bar",
      "graph"
    ],
    "gens": [
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "add",
            "sub"
          ],
          "max": 100
        }
      ],
      [
        "cmp",
        {
          "max": 999
        }
      ],
      [
        "sub",
        {
          "digits": [
            3,
            3
          ],
          "max": 999,
          "trades": 1
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 100
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "max": 20,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOne",
        "Solves one step and calls it done."
      ],
      [
        "smallFromBig",
        "Dodges the trade when subtracting."
      ],
      [
        "saysBigger",
        "Gives the bigger number when asked how many more."
      ]
    ],
    "story": "The town has €100, 385 monsters and one very long bridge. Plan it, buy it and build it.",
    "life": "Build a town from boxes. Measure two streets, price three shops and vote on a name.",
    "joke": "Why did the monsters love their new town? It was built to scale, and so were they.",
    "sprint": [
      "addsub",
      {
        "digits": [
          2,
          2
        ],
        "max": 99
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-01",
    "grade": 3,
    "week": 1,
    "title": "Trade Like a Pro",
    "big": "You already know how to trade tens and ones when you add and subtract.",
    "can": "Remember how to add and subtract up to 100, and a little beyond, with trading.",
    "kind": "review",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "2.NBT.B.5",
      "2.NBT.B.7",
      "2.OA.B.2"
    ],
    "needs": [
      "2-14",
      "2-21",
      "2-31",
      "2-27"
    ],
    "boards": [
      "blocks",
      "column"
    ],
    "gens": [
      [
        "addsub",
        {
          "max": 20
        }
      ],
      [
        "addcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 1
        }
      ],
      [
        "subcol",
        {
          "digits": [
            2,
            2
          ],
          "trades": 1
        }
      ],
      [
        "sub",
        {
          "digits": [
            3,
            3
          ],
          "max": 500,
          "trades": 1,
          "pic": true
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Turns the digits around so no trade is needed."
      ],
      [
        "forgotTen",
        "Leaves out the new ten."
      ],
      [
        "signMix",
        "Adds when the sign says take away."
      ]
    ],
    "story": "Summer stories: how many shells you found, how many the monster ate.",
    "life": "Add up something from your summer: books, swims or ice creams.",
    "joke": "Why was the math teacher tan? She spent all summer doing sums in the sun.",
    "sprint": [
      "addsub",
      {
        "max": 20
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-02",
    "grade": 3,
    "week": 2,
    "title": "Rows, Hops and Pairs",
    "big": "Equal rows and equal hops are the start of multiplying.",
    "can": "Remember skip-counting, odd and even, and adding equal rows.",
    "kind": "review",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "2.OA.C.4",
      "2.OA.C.3",
      "2.NBT.A.2",
      "2.G.A.2"
    ],
    "needs": [
      "2-34",
      "2-35",
      "2-08"
    ],
    "boards": [
      "array",
      "line"
    ],
    "gens": [
      [
        "skip",
        {
          "by": 5,
          "to": 100
        }
      ],
      [
        "skip",
        {
          "by": 2,
          "to": 40
        }
      ],
      [
        "arrayadd",
        {
          "rows": 5,
          "cols": 5
        }
      ],
      [
        "oddeven",
        {
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "rowColumn",
        "Mixes up rows and columns."
      ],
      [
        "addsRowsCols",
        "Adds 4 rows and 5 columns and gets 9."
      ],
      [
        "changesHop",
        "Loses the size of the hop partway through."
      ]
    ],
    "story": "Muffin trays, bus seats and pairs of slippers. How many in all?",
    "life": "Find three things at home that come in equal rows. Count each by hops.",
    "joke": "Why did the rows of corn listen so well? They were all ears.",
    "sprint": [
      "skip",
      {
        "by": 5,
        "to": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-03",
    "grade": 3,
    "week": 3,
    "title": "Bags of the Same",
    "big": "3 x 4 means 3 groups with 4 in each group.",
    "can": "Say what a multiplying sentence means, and build it with equal groups.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.OA.A.1",
      "3.OA.A.3"
    ],
    "needs": [
      "3-02"
    ],
    "boards": [
      "groups",
      "bar"
    ],
    "gens": [
      [
        "groups",
        {
          "g": 5,
          "s": 5,
          "pic": true
        }
      ],
      [
        "groups",
        {
          "ask": "sentence",
          "g": 6,
          "s": 5
        }
      ],
      [
        "groups",
        {
          "ask": "equal",
          "g": 5
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups"
          ],
          "hide": [
            "total"
          ],
          "max": 50
        }
      ]
    ],
    "slips": [
      [
        "addsFactors",
        "Says 3 x 4 is 7."
      ],
      [
        "groupsSwap",
        "Draws 4 groups of 3 when the story is 3 groups of 4."
      ],
      [
        "unequalGroups",
        "Makes groups that do not all have the same number."
      ]
    ],
    "story": "3 monsters each hold 4 bags of mud. How many bags?",
    "life": "Find equal groups at home: wheels on cars, legs on chairs. Say it as groups of.",
    "joke": "Why do monsters love multiplying? The snacks add up faster.",
    "sprint": [
      "mul",
      {
        "tables": [
          2
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-04",
    "grade": 3,
    "week": 4,
    "title": "Flip the Rows",
    "big": "Turn an array on its side and the total stays the same.",
    "can": "Show multiplying with rows and columns, and use 3 x 5 = 5 x 3.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.OA.A.1",
      "3.OA.B.5"
    ],
    "needs": [
      "3-03",
      "1-04"
    ],
    "boards": [
      "array",
      "groups"
    ],
    "gens": [
      [
        "arrayadd",
        {
          "ask": "rowscols",
          "rows": 6,
          "cols": 6
        }
      ],
      [
        "flip",
        {
          "op": "mul",
          "max": 6
        }
      ],
      [
        "mul",
        {
          "tables": [
            2,
            5
          ],
          "max": 50,
          "pic": true
        }
      ],
      [
        "missing",
        {
          "op": "mul",
          "tables": [
            2,
            5
          ],
          "hide": "factor"
        }
      ]
    ],
    "slips": [
      [
        "rowColumn",
        "Mixes up which number is rows."
      ],
      [
        "missedRow",
        "Skips a row when counting."
      ],
      [
        "newProblem",
        "Works out 5 x 3 from the start after solving 3 x 5."
      ]
    ],
    "story": "The monster band stands in 3 rows of 5. Now they turn. How many rows? How many monsters?",
    "life": "Lay out 12 coins in rows. How many different arrays can you make?",
    "joke": "What did 3 x 5 say to 5 x 3? We should stick together. We always agree.",
    "sprint": [
      "mul",
      {
        "tables": [
          2
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-05",
    "grade": 3,
    "week": 5,
    "title": "Easy Eats: 2, 5, 10",
    "big": "The 2s, 5s and 10s have patterns that do the work for you, and so do 0 and 1.",
    "can": "Know the 2, 5 and 10 times tables, and multiply by 0 and 1.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.D.9"
    ],
    "needs": [
      "3-04",
      "2-08",
      "2-26"
    ],
    "boards": [
      "chart",
      "array"
    ],
    "gens": [
      [
        "mul",
        {
          "tables": [
            2
          ],
          "max": 20
        }
      ],
      [
        "mul",
        {
          "tables": [
            5,
            10
          ]
        }
      ],
      [
        "mul",
        {
          "tables": [
            0,
            1
          ]
        }
      ],
      [
        "tablepattern",
        {
          "tables": [
            2,
            5,
            10
          ]
        }
      ],
      [
        "coins",
        {
          "kinds": [
            "nickel",
            "dime"
          ],
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "timesZero",
        "Says 6 x 0 is 6."
      ],
      [
        "timesOne",
        "Says 6 x 1 is 7."
      ],
      [
        "hopOff",
        "Skip-counts one hop too many or too few."
      ]
    ],
    "story": "Each monster has 10 toes. How many toes in the bath with 6 monsters?",
    "life": "Count 5-cent coins by 5s and 10-cent coins by 10s. How much are 7 5-cent coins? 7 10-cent coins?",
    "joke": "What do you get when you multiply a monster by zero? A very quiet lunch.",
    "sprint": [
      "mul",
      {
        "tables": [
          2,
          5
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-06",
    "grade": 3,
    "week": 6,
    "title": "The Four-Sided Family",
    "big": "All four-sided shapes are quadrilaterals, and some belong to more than one club.",
    "can": "Sort squares, rectangles and rhombuses, and draw four-sided shapes that are none of these.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "3.G.A.1"
    ],
    "needs": [
      "2-06"
    ],
    "boards": [
      "shapes",
      "cards"
    ],
    "gens": [
      [
        "shapesort",
        {
          "of": [
            "square",
            "rectangle",
            "rhombus",
            "other"
          ]
        }
      ],
      [
        "shapeclue",
        {
          "of": [
            "quads"
          ],
          "n": 4
        }
      ],
      [
        "drawshape",
        {
          "of": [
            "rhombus",
            "rectangle",
            "otherquad"
          ]
        }
      ],
      [
        "alwaystrue",
        {
          "topic": "quads"
        }
      ]
    ],
    "slips": [
      [
        "squareNotRectangle",
        "Says a square cannot be a rectangle."
      ],
      [
        "tiltedDiamond",
        "Calls any tilted square a diamond, not a square."
      ],
      [
        "onlySquares",
        "Thinks a lopsided four-sided shape has no name."
      ]
    ],
    "story": "The rectangle club has one rule: four square corners. Can the square come in?",
    "life": "Hunt for four-sided shapes at home. Can you find one with no square corners?",
    "joke": "Why was the rhombus late? It leaned the wrong way.",
    "sprint": [
      "mul",
      {
        "tables": [
          2,
          5,
          10
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-07",
    "grade": 3,
    "week": 7,
    "title": "One for You, One for Me",
    "big": "Dividing can mean sharing out fairly until everyone has the same.",
    "can": "Share a number into equal groups and say how many each one gets.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.OA.A.2",
      "3.OA.A.3"
    ],
    "needs": [
      "3-03"
    ],
    "boards": [
      "groups",
      "bar"
    ],
    "gens": [
      [
        "share",
        {
          "max": 20,
          "pic": true
        }
      ],
      [
        "share",
        {
          "max": 40
        }
      ],
      [
        "divmeaning",
        {
          "kind": "share",
          "max": 40
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups"
          ],
          "hide": [
            "each"
          ],
          "max": 40
        }
      ]
    ],
    "slips": [
      [
        "unfairShare",
        "Gives some groups more than others."
      ],
      [
        "saysGroups",
        "Says how many friends there are, not how many each one gets."
      ],
      [
        "divideFlip",
        "Writes 4 ÷ 20 for 20 shared by 4."
      ]
    ],
    "story": "20 cookies and 4 monsters. How many does each one get to burp about?",
    "life": "Share a snack fairly between people at home. Write it as a divide sentence.",
    "joke": "Why was the divide sign so popular? It was always willing to share.",
    "sprint": [
      "mul",
      {
        "tables": [
          5,
          10
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-08",
    "grade": 3,
    "week": 8,
    "title": "How Many Bags?",
    "big": "Dividing can also mean making groups of the same size and counting the groups.",
    "can": "Find how many equal groups fit, and use multiplying to divide.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.OA.A.2",
      "3.OA.B.6"
    ],
    "needs": [
      "3-07",
      "3-05"
    ],
    "boards": [
      "line",
      "groups"
    ],
    "gens": [
      [
        "share",
        {
          "ask": "groups",
          "max": 30,
          "pic": true
        }
      ],
      [
        "divmeaning",
        {
          "kind": "any",
          "max": 50
        }
      ],
      [
        "family",
        {
          "op": "mul",
          "tables": [
            2,
            5,
            10
          ]
        }
      ],
      [
        "div",
        {
          "tables": [
            2,
            5,
            10
          ]
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "length"
          ],
          "hide": [
            "groups"
          ],
          "max": 50
        }
      ]
    ],
    "slips": [
      [
        "countsItems",
        "Gives the number in each bag, not the number of bags."
      ],
      [
        "oneHopOff",
        "Counts the starting spot as a hop."
      ],
      [
        "subtractsInstead",
        "Does 30 - 5 for 30 ÷ 5."
      ]
    ],
    "story": "30 gummy eyes go in bags of 5. How many bags do we need?",
    "life": "Put 24 things into groups of 4, then into groups of 6. What do you notice?",
    "joke": "How many monsters does it take to fill a bag? Depends how wiggly they are.",
    "sprint": [
      "div",
      {
        "tables": [
          2,
          5
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-09",
    "grade": 3,
    "week": 9,
    "title": "Triple Treat, Double Double",
    "big": "Use a fact you know: 3s are a double and one more group, and 4s are a double of a double.",
    "can": "Know the 3 and 4 times tables.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.B.5"
    ],
    "needs": [
      "3-05",
      "1-10"
    ],
    "boards": [
      "array",
      "groups"
    ],
    "gens": [
      [
        "mul",
        {
          "tables": [
            3
          ],
          "pic": true
        }
      ],
      [
        "mul",
        {
          "tables": [
            4
          ],
          "pic": true
        }
      ],
      [
        "mul",
        {
          "tables": [
            3,
            4
          ]
        }
      ],
      [
        "doubledouble",
        {
          "max": 40
        }
      ]
    ],
    "slips": [
      [
        "addsNotGroup",
        "Adds 3 more ones, not one more group."
      ],
      [
        "doubledOnce",
        "Doubles once for a 4s fact and stops."
      ],
      [
        "nextDoor",
        "Gives the fact next door, like 24 for 4 x 7."
      ]
    ],
    "story": "7 monsters on tricycles. How many wheels? What if they were cars?",
    "life": "Count chair legs or car wheels at home by 4s. Count tripod or clover parts by 3s.",
    "joke": "What is a double double? Two burps, twice.",
    "sprint": [
      "mul",
      {
        "tables": [
          2,
          5,
          10
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-10",
    "grade": 3,
    "week": 10,
    "title": "Who Is Missing?",
    "big": "Multiplying and dividing are partners, so one fact helps you find the missing number.",
    "can": "Find the missing number in sentences like 8 x ? = 40 and ? ÷ 3 = 6.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "3.OA.A.4",
      "3.OA.B.6",
      "3.OA.C.7"
    ],
    "needs": [
      "3-08",
      "3-09",
      "1-20"
    ],
    "boards": [
      "eq",
      "array"
    ],
    "gens": [
      [
        "family",
        {
          "op": "mul",
          "tables": [
            2,
            3,
            4,
            5,
            10
          ]
        }
      ],
      [
        "missing",
        {
          "op": "mul",
          "tables": [
            2,
            3,
            4,
            5,
            10
          ],
          "hide": "factor"
        }
      ],
      [
        "missing",
        {
          "op": "div",
          "tables": [
            2,
            3,
            4,
            5,
            10
          ],
          "hide": "any"
        }
      ],
      [
        "div",
        {
          "tables": [
            3,
            4
          ]
        }
      ]
    ],
    "slips": [
      [
        "multipliesShown",
        "Does 8 x 40 for 8 x ? = 40."
      ],
      [
        "startOfDivide",
        "Says ? ÷ 3 = 6 is 2, because 6 ÷ 3 is 2."
      ],
      [
        "addsUpTo",
        "Says 32, because 8 and 32 make 40."
      ]
    ],
    "story": "Some cookies were shared by 3 monsters. Each got 6. How many cookies were there?",
    "life": "Make fact triangles on paper: total on top, two factors below. Cover one and guess.",
    "joke": "Why did the missing number feel important? Everybody was looking for it.",
    "sprint": [
      "mul",
      {
        "tables": [
          3
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-11",
    "grade": 3,
    "week": 11,
    "title": "Multiply or Divide?",
    "big": "Ask what you know: the groups, how many in each, or the total.",
    "can": "Solve multiplying and dividing stories with a picture and a number sentence.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.OA.A.3",
      "3.OA.A.4"
    ],
    "needs": [
      "3-10",
      "2-04"
    ],
    "boards": [
      "bar",
      "groups"
    ],
    "gens": [
      [
        "whichop",
        {
          "ops": [
            "mul",
            "div"
          ],
          "max": 50
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups",
            "array"
          ],
          "hide": [
            "total"
          ],
          "max": 50
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups",
            "array"
          ],
          "hide": [
            "each",
            "groups"
          ],
          "max": 50
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups",
            "array",
            "length"
          ],
          "hide": [
            "any"
          ],
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "grabAndMultiply",
        "Multiplies the two numbers no matter what the story says."
      ],
      [
        "addsFactors",
        "Adds instead of multiplying."
      ],
      [
        "saysGroups",
        "Answers with the wrong part, like the number of groups."
      ]
    ],
    "story": "28 monsters ride a coaster with 4 in each car. How many cars? What if there were 9 cars?",
    "life": "Tell one times story and one sharing story about your kitchen.",
    "joke": "Why did the word problem go to the dentist? It needed a good bridge between steps.",
    "sprint": [
      "mul",
      {
        "tables": [
          4
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-12",
    "grade": 3,
    "week": 12,
    "title": "Minute by Minute",
    "big": "Each little mark on the clock is one minute.",
    "can": "Tell and write time to the exact minute.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "3.MD.A.1"
    ],
    "needs": [
      "2-12",
      "2-24"
    ],
    "boards": [
      "clock",
      "line"
    ],
    "gens": [
      [
        "clock",
        {
          "step": 5
        }
      ],
      [
        "clock",
        {
          "step": 1
        }
      ],
      [
        "setclock",
        {
          "step": 1
        }
      ],
      [
        "clock",
        {
          "ask": "match",
          "step": 1
        }
      ]
    ],
    "slips": [
      [
        "nextHour",
        "Says 8:47 for 7:47."
      ],
      [
        "offByMark",
        "Counts from the wrong number and lands a minute off."
      ],
      [
        "readsNumber",
        "Reads the long hand near 8 as 8 minutes."
      ]
    ],
    "story": "The burp contest starts at 6:43. Set the clock and do not be late.",
    "life": "Write down the exact time you start and stop three things today.",
    "joke": "Why did the monster throw a clock out the window? He wanted to see time fly.",
    "sprint": [
      "mul",
      {
        "tables": [
          3,
          4
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-13",
    "grade": 3,
    "week": 13,
    "title": "Round It Up, Round It Down",
    "big": "Rounding asks which friendly number is closest.",
    "can": "Round numbers to the nearest 10 and the nearest 100.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "3.NBT.A.1"
    ],
    "needs": [
      "2-09",
      "2-11"
    ],
    "boards": [
      "line",
      "place"
    ],
    "gens": [
      [
        "round",
        {
          "to": 10,
          "max": 99,
          "pic": true
        }
      ],
      [
        "round",
        {
          "to": 10,
          "max": 999
        }
      ],
      [
        "round",
        {
          "to": 100,
          "max": 999
        }
      ],
      [
        "roundback",
        {
          "to": 10,
          "max": 99
        }
      ]
    ],
    "slips": [
      [
        "roundsWrongPlace",
        "Rounds 347 to 350 when asked for the nearest hundred."
      ],
      [
        "alwaysUp",
        "Rounds up every time."
      ],
      [
        "justChops",
        "Turns the last digits into zeros, so 68 becomes 60."
      ]
    ],
    "story": "There are 387 jelly beans. About how many hundred is that?",
    "life": "Look at five price tags or page numbers. Round each to the nearest ten.",
    "joke": "Why is 0 the best at rounding? It is already round.",
    "sprint": [
      "mul",
      {
        "tables": [
          2,
          3,
          4,
          5
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-14",
    "grade": 3,
    "week": 14,
    "title": "Add It All to 1,000",
    "big": "Guess about how much first, then add one place at a time.",
    "can": "Add 3-digit numbers easily on paper, and use rounding to check.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "3.NBT.A.2",
      "3.NBT.A.1"
    ],
    "needs": [
      "3-01",
      "3-13",
      "2-29"
    ],
    "boards": [
      "column",
      "blocks"
    ],
    "gens": [
      [
        "estimate",
        {
          "op": "add",
          "max": 1000,
          "to": 100
        }
      ],
      [
        "addcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 1
        }
      ],
      [
        "addcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2
        }
      ],
      [
        "story",
        {
          "kinds": [
            "join",
            "part"
          ],
          "hide": [
            "end"
          ],
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "forgotTen",
        "Forgets a trade when there are two in a row."
      ],
      [
        "notLinedUp",
        "Lines up numbers on the left."
      ],
      [
        "noCheck",
        "Squeezes two digits in a place, gets 31,410 for 285 + 165, and does not notice."
      ]
    ],
    "story": "285 fans on one side, 467 on the other. About how many? Exactly how many?",
    "life": "Add the pages in two books. Guess first by rounding.",
    "joke": "Why did the hundreds sit in front? They like to lead.",
    "sprint": [
      "div",
      {
        "tables": [
          2,
          3,
          5,
          10
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-15",
    "grade": 3,
    "week": 15,
    "title": "Take It Down from 1,000",
    "big": "Trade when you need to, and check by adding back.",
    "can": "Subtract 3-digit numbers easily, even with zeros, and check with adding.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "3.NBT.A.2",
      "3.NBT.A.1"
    ],
    "needs": [
      "3-14",
      "2-32"
    ],
    "boards": [
      "column",
      "line"
    ],
    "gens": [
      [
        "estimate",
        {
          "op": "sub",
          "max": 1000,
          "to": 100
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 1
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2,
          "zeros": true
        }
      ],
      [
        "check",
        {
          "op": "sub",
          "max": 1000
        }
      ],
      [
        "readtable",
        {
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Takes the top digit from the bottom one."
      ],
      [
        "skipsZero",
        "Trades past a zero and leaves it as 0 or 10, not 9."
      ],
      [
        "signMix",
        "Adds when it says subtract."
      ]
    ],
    "story": "The jar had 603 beans. The monster munched 248. How many are left?",
    "life": "Find how many years ago your home, school or town was built. Subtract to find out.",
    "joke": "Why did 603 feel light? The monster took a big bite out of the middle.",
    "sprint": [
      "mul",
      {
        "tables": [
          3,
          4
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-16",
    "grade": 3,
    "week": 16,
    "title": "Nifty Nines",
    "big": "9 groups are 10 groups with one group taken away.",
    "can": "Know the 9 times table by starting from the tens.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.B.5",
      "3.OA.D.9"
    ],
    "needs": [
      "3-09",
      "3-05"
    ],
    "boards": [
      "array",
      "chart"
    ],
    "gens": [
      [
        "splitarray",
        {
          "tables": [
            9
          ],
          "from": 10,
          "max": 90
        }
      ],
      [
        "mul",
        {
          "tables": [
            9
          ],
          "pic": true
        }
      ],
      [
        "mul",
        {
          "tables": [
            9
          ]
        }
      ],
      [
        "div",
        {
          "tables": [
            9
          ]
        }
      ],
      [
        "tablepattern",
        {
          "tables": [
            9
          ]
        }
      ]
    ],
    "slips": [
      [
        "minusOne",
        "Does 10 x 7 minus 1, not minus 7."
      ],
      [
        "digitFlip",
        "Writes 36 for 9 x 7 or 63 for 9 x 4."
      ],
      [
        "nextDoor",
        "Gives the fact next door, like 45 for 9 x 6."
      ]
    ],
    "story": "9 monsters each want 10 cookies, but each gets one less. How many cookies?",
    "life": "Do the nines trick on your fingers: fold one down and read the answer. Show a friend.",
    "joke": "Why is 9 so good at tricks? It has ten up its sleeve, less one.",
    "sprint": [
      "mul",
      {
        "tables": [
          3,
          4
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-17",
    "grade": 3,
    "week": 17,
    "title": "Break It Apart: 6s",
    "big": "Break a hard fact into two easy facts you know, then add them.",
    "can": "Know the 6 times table by using 5s and one more group.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.B.5",
      "3.OA.C.7"
    ],
    "needs": [
      "3-16"
    ],
    "boards": [
      "array",
      "eq"
    ],
    "gens": [
      [
        "splitarray",
        {
          "tables": [
            6
          ],
          "by": 5
        }
      ],
      [
        "mul",
        {
          "tables": [
            6
          ],
          "pic": true
        }
      ],
      [
        "mul",
        {
          "tables": [
            6
          ]
        }
      ],
      [
        "div",
        {
          "tables": [
            6
          ]
        }
      ]
    ],
    "slips": [
      [
        "splitBoth",
        "Breaks both numbers, so 6 x 7 turns into 5 x 5 and 1 x 2."
      ],
      [
        "addsOneNotGroup",
        "Adds 1, not one more group."
      ],
      [
        "nextDoor",
        "Gives 36 or 48 for 6 x 7."
      ]
    ],
    "story": "6 vans with 7 monsters each. Do 5 vans first, then one more.",
    "life": "Lay out 6 rows of 7 things. Slide a stick between row 5 and row 6. What two facts do you see?",
    "joke": "Why did 6 x 7 split up? They needed some space, but they got back together at 42.",
    "sprint": [
      "mul",
      {
        "tables": [
          9
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-18",
    "grade": 3,
    "week": 18,
    "title": "One Picture, Many Monsters",
    "big": "On some graphs, one picture or one box stands for more than one.",
    "can": "Draw and read graphs with a scale of 2, 5 or 10, and solve how many more in two steps.",
    "kind": "new",
    "unit": true,
    "strand": "data",
    "codes": [
      "3.MD.B.3",
      "3.OA.D.9"
    ],
    "needs": [
      "2-17",
      "3-05"
    ],
    "boards": [
      "graph",
      "table"
    ],
    "gens": [
      [
        "graphread",
        {
          "kind": "pic",
          "groups": 4,
          "scale": [
            2,
            5,
            10
          ],
          "max": 100,
          "ask": [
            "howmany"
          ]
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "scale": [
            2,
            5,
            10
          ],
          "max": 100,
          "ask": [
            "more",
            "fewer"
          ]
        }
      ],
      [
        "graphmake",
        {
          "kind": "bar",
          "groups": 5,
          "scale": [
            2,
            5,
            10
          ],
          "max": 100
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 5,
          "scale": [
            2,
            5,
            10
          ],
          "max": 100,
          "ask": [
            "twostep"
          ]
        }
      ]
    ],
    "slips": [
      [
        "ignoresKey",
        "Counts pictures as one each."
      ],
      [
        "halfPicture",
        "Counts half a picture as one whole one."
      ],
      [
        "betweenLines",
        "Reads a bar between 20 and 30 as 21."
      ]
    ],
    "story": "Each burger picture means 5 burgers. How many more did Zog sell than Blip?",
    "life": "Count the cars, trees or dogs on your street. Make a graph where each box means 2.",
    "joke": "Why did one picture work so hard? It was standing in for ten.",
    "sprint": [
      "mul",
      {
        "tables": [
          6
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-19",
    "grade": 3,
    "week": 19,
    "title": "The Last Three",
    "big": "You know almost every fact now, so only 7 x 7, 7 x 8 and 8 x 8 are new.",
    "can": "Know the 7 and 8 times tables, and explain patterns in the times tables.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.B.5",
      "3.OA.D.9"
    ],
    "needs": [
      "3-17"
    ],
    "boards": [
      "array",
      "eq"
    ],
    "gens": [
      [
        "splitarray",
        {
          "tables": [
            7,
            8
          ],
          "by": 5
        }
      ],
      [
        "doubledouble",
        {
          "max": 64
        }
      ],
      [
        "mul",
        {
          "tables": [
            7,
            8
          ]
        }
      ],
      [
        "div",
        {
          "tables": [
            7,
            8
          ]
        }
      ],
      [
        "tablepattern",
        {
          "tables": [
            2,
            4,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "nextDoor",
        "Gives 54 for 7 x 8 because it is close by."
      ],
      [
        "splitBoth",
        "Breaks both numbers and loses some of the array."
      ],
      [
        "patternNoWhy",
        "Sees that every 4s answer is even but cannot say why."
      ]
    ],
    "story": "8 octopus monsters each wear 7 silly hats. How many hats?",
    "life": "Say 5, 6, 7, 8 on the stairs: 56 = 7 x 8. Teach it to someone.",
    "joke": "What are the four best numbers in a row? 5, 6, 7, 8! 56 is 7 times 8.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          9
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-20",
    "grade": 3,
    "week": 20,
    "title": "Cover the Floor",
    "big": "Area is how many same-size squares it takes to cover a flat shape.",
    "can": "Find the area of a shape by covering it with unit squares and counting.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "3.MD.C.5",
      "3.MD.C.5.a",
      "3.MD.C.5.b",
      "3.MD.C.6"
    ],
    "needs": [
      "2-35",
      "1-12",
      "3-06"
    ],
    "boards": [
      "array",
      "grid"
    ],
    "gens": [
      [
        "areacount",
        {
          "max": 12
        }
      ],
      [
        "areacount",
        {
          "max": 30,
          "shape": "any"
        }
      ],
      [
        "findgap",
        {
          "in": "tiles",
          "max": 12
        }
      ],
      [
        "areacount",
        {
          "ask": "draw",
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "gapsLeft",
        "Leaves gaps or overlaps between the squares."
      ],
      [
        "countsAround",
        "Counts the squares along the edge only."
      ],
      [
        "halfAsOne",
        "Counts a half square as a whole one."
      ]
    ],
    "story": "How many square mats cover the monster's bedroom floor?",
    "life": "Cover a book with sticky notes, no gaps. What is its area in sticky notes?",
    "joke": "Why was the floor so proud? It had everything covered.",
    "sprint": [
      "mul",
      {
        "tables": [
          7,
          8
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-21",
    "grade": 3,
    "week": 21,
    "title": "Rows Times Columns",
    "big": "You can multiply the sides of a rectangle to find its area fast.",
    "can": "Find the area of a rectangle by multiplying, and explain why it works.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "3.MD.C.7",
      "3.MD.C.7.a",
      "3.MD.C.7.b",
      "3.MD.C.6"
    ],
    "needs": [
      "3-20",
      "3-17"
    ],
    "boards": [
      "array",
      "eq"
    ],
    "gens": [
      [
        "arearect",
        {
          "max": 30,
          "tiled": true
        }
      ],
      [
        "arearect",
        {
          "max": 100,
          "tiled": false
        }
      ],
      [
        "arearect",
        {
          "hide": "side",
          "max": 100
        }
      ],
      [
        "arearect",
        {
          "story": true,
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "addsSides",
        "Adds 6 + 4 and does not multiply."
      ],
      [
        "addsAllAround",
        "Adds all four sides."
      ],
      [
        "wrongUnits",
        "Writes meters, not square meters."
      ]
    ],
    "story": "The garden is 6 meters by 4 meters. How many square meters of mud can we roll in?",
    "life": "Find the area of a rug or a table in squares you make from paper.",
    "joke": "Why do rectangles do well at school? They know all their times.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-22",
    "grade": 3,
    "week": 22,
    "title": "Slice the Rectangle",
    "big": "Cut a big rectangle into two smaller ones, find each area, and add.",
    "can": "Split a rectangle to make multiplying easier, and find the area of an L shape.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "3.MD.C.7.c",
      "3.MD.C.7.d",
      "3.OA.B.5"
    ],
    "needs": [
      "3-21",
      "3-17"
    ],
    "boards": [
      "array",
      "bonds"
    ],
    "gens": [
      [
        "splitarray",
        {
          "tables": [
            6,
            7,
            8,
            9
          ],
          "by": 5
        }
      ],
      [
        "splitarray",
        {
          "tables": [
            6,
            7,
            8,
            9
          ],
          "area": true,
          "max": 100
        }
      ],
      [
        "arealshape",
        {
          "max": 60
        }
      ],
      [
        "arealshape",
        {
          "max": 100,
          "missing": true
        }
      ]
    ],
    "slips": [
      [
        "splitBoth",
        "Cuts both sides and forgets two of the pieces."
      ],
      [
        "countsTwice",
        "Counts the corner of the L shape in both rectangles."
      ],
      [
        "wrongSide",
        "Uses the whole side when only part of it belongs to that piece."
      ]
    ],
    "story": "The monster house has an L-shaped floor. How much carpet do we need?",
    "life": "Draw your bedroom as rectangles. Which is the biggest piece?",
    "joke": "Why did the rectangle feel split? It was in two places at once.",
    "sprint": [
      "div",
      {
        "tables": [
          3,
          4,
          6
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-23",
    "grade": 3,
    "week": 23,
    "title": "One Fair Piece",
    "big": "Cut a whole into equal parts, and one part is a unit fraction.",
    "can": "Name one equal part of a whole, like 1/4, and know that more parts means smaller parts.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.1",
      "3.G.A.2"
    ],
    "needs": [
      "2-30"
    ],
    "boards": [
      "fcircle",
      "fbar"
    ],
    "gens": [
      [
        "equalshares",
        {
          "parts": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fname",
        {
          "tops": "unit",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "cutshape",
        {
          "parts": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fcmp",
        {
          "same": "top",
          "tops": "unit",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "anyPieces",
        "Calls a piece 1/4 when the four pieces are not equal."
      ],
      [
        "moreIsBigger",
        "Thinks 1/8 is bigger than 1/4 because 8 is bigger than 4."
      ],
      [
        "partToPart",
        "Writes 1/3 for 1 piece shaded and 3 not shaded."
      ]
    ],
    "story": "Would you rather have 1/3 of the pizza or 1/8? The monster picked the big number. Oops!",
    "life": "Fold paper strips into 2, 4 and 8 equal parts. Color one part of each and compare.",
    "joke": "Why did 1/8 look so small? It was sharing with seven others.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-24",
    "grade": 3,
    "week": 24,
    "title": "Fence It In",
    "big": "Perimeter is the trip all the way around the edge.",
    "can": "Find the distance around a shape, find a missing side, and see that same area can mean a different perimeter.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "3.MD.D.8",
      "3.MD.C.5"
    ],
    "needs": [
      "3-21",
      "2-25"
    ],
    "boards": [
      "array",
      "line"
    ],
    "gens": [
      [
        "perimeter",
        {
          "sides": 4,
          "max": 40
        }
      ],
      [
        "perimeter",
        {
          "sides": 6,
          "max": 60
        }
      ],
      [
        "perimeter",
        {
          "hide": "side",
          "max": 60
        }
      ],
      [
        "samearea",
        {
          "area": [
            12,
            16,
            24
          ]
        }
      ]
    ],
    "slips": [
      [
        "areaMix",
        "Multiplies to find the way around."
      ],
      [
        "twoSidesOnly",
        "Adds only the two sides that have numbers."
      ],
      [
        "countsSquares",
        "Counts the squares along the edge, not the edge itself."
      ]
    ],
    "story": "How much fence keeps the baby monsters in the yard?",
    "life": "Walk around the edge of a room and count your steps. What is the perimeter in steps?",
    "joke": "Why did the fence go around twice? It lost track of where it started.",
    "sprint": [
      "addcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 1
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-25",
    "grade": 3,
    "week": 25,
    "title": "More Than One Piece",
    "big": "The bottom number tells the size of the piece, and the top number tells how many pieces.",
    "can": "Read, write and build fractions like 3/4, and even 5/4.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.1",
      "3.G.A.2"
    ],
    "needs": [
      "3-23"
    ],
    "boards": [
      "fbar",
      "fcircle"
    ],
    "gens": [
      [
        "fname",
        {
          "tops": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fname",
        {
          "ask": "build",
          "tops": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fname",
        {
          "ask": "count",
          "dens": [
            3,
            4,
            6,
            8
          ],
          "past1": true
        }
      ],
      [
        "fname",
        {
          "ask": "left",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "topBottomSwap",
        "Writes 4/3 for 3 of 4 pieces."
      ],
      [
        "partToPart",
        "Writes 3/1 for 3 shaded and 1 not."
      ],
      [
        "newWhole",
        "Calls 5/4 \"5/8\" because two circles were used."
      ]
    ],
    "story": "The monster ate 3 of 8 slices. What part did he eat? What part is left?",
    "life": "Look at a pizza, a window or a chocolate bar. What fraction is one part? Three parts?",
    "joke": "Why was 3/4 so cheerful? Its glass was more than half full.",
    "sprint": [
      "div",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-26",
    "grade": 3,
    "week": 26,
    "title": "Fractions Live on the Line",
    "big": "A fraction is a number, and it has its own exact spot on the number line.",
    "can": "Cut the space from 0 to 1 into equal parts and place fractions there.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.2",
      "3.NF.A.2.a",
      "3.NF.A.2.b"
    ],
    "needs": [
      "3-25",
      "2-11"
    ],
    "boards": [
      "line",
      "fbar"
    ],
    "gens": [
      [
        "fline",
        {
          "tops": "unit",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "to": 1
        }
      ],
      [
        "fline",
        {
          "tops": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "to": 1
        }
      ],
      [
        "fline",
        {
          "ask": "cut",
          "to": 1,
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fline",
        {
          "ask": "read",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "to": 1
        }
      ]
    ],
    "slips": [
      [
        "countsMarks",
        "Counts the marks, not the spaces, so 4 spaces become fifths."
      ],
      [
        "startsAtOne",
        "Counts 0 as the first hop."
      ],
      [
        "uneven",
        "Makes parts that are not the same size."
      ]
    ],
    "story": "The path from the cave to the lake is 1 kilometer. Blip burped at 3/4. Where was that?",
    "life": "Fold a string into fourths and lay it from 0 to 1 on the floor. Stand on 3/4.",
    "joke": "Where do fractions live? On a line, between two whole neighbors.",
    "sprint": [
      "mul",
      {
        "tables": [
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-27",
    "grade": 3,
    "week": 27,
    "title": "Past One Whole",
    "big": "Keep hopping after 1, because fractions do not stop there.",
    "can": "Place fractions bigger than 1 on a line, and write whole numbers as fractions, like 3 = 3/1 = 12/4.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.2.b",
      "3.NF.A.3.c",
      "3.NF.A.3"
    ],
    "needs": [
      "3-26"
    ],
    "boards": [
      "line",
      "fcircle"
    ],
    "gens": [
      [
        "fline",
        {
          "tops": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "to": 3
        }
      ],
      [
        "wholeasf",
        {
          "dens": [
            1,
            2,
            3,
            4,
            6,
            8
          ],
          "max": 4
        }
      ],
      [
        "fline",
        {
          "ask": "read",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "to": 3
        }
      ],
      [
        "wholeasf",
        {
          "ask": "isit",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "max": 4
        }
      ]
    ],
    "slips": [
      [
        "allUnderOne",
        "Thinks every fraction is less than 1."
      ],
      [
        "startsOver",
        "Starts counting again at 1, so 5/4 is called 1/4."
      ],
      [
        "wholeOverSame",
        "Says 3 = 3/3."
      ]
    ],
    "story": "Each lap is cut into fourths. Zog ran 9 fourths. How many whole laps is that?",
    "life": "Drink water in half-cup pours. How many halves fill 3 cups?",
    "joke": "Why did 5/4 get a big plate? One whole was not enough.",
    "sprint": [
      "subcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 1
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-28",
    "grade": 3,
    "week": 28,
    "title": "Two Steps, Any Sign",
    "big": "Work out what must come first, use a letter for the mystery number, and check that it makes sense.",
    "can": "Solve two-step stories with adding, subtracting, multiplying, dividing and money.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "3.OA.D.8",
      "3.OA.A.3"
    ],
    "needs": [
      "3-11",
      "3-15",
      "2-22",
      "2-27"
    ],
    "boards": [
      "bar",
      "eq"
    ],
    "gens": [
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "mul",
            "add"
          ],
          "max": 100
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "mul",
            "sub"
          ],
          "max": 100
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "div",
            "add"
          ],
          "max": 100
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "letter": true,
          "max": 100
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 100,
          "steps": 2
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOne",
        "Gives the answer to the first step."
      ],
      [
        "leftToRight",
        "Does 3 + 2 x 5 as 25."
      ],
      [
        "noCheck",
        "Does not notice an answer that is much too big."
      ]
    ],
    "story": "4 packs of 6 juice boxes, then the monster drank 5. How many are left?",
    "life": "Plan a snack for a group: packs, how many in each, and how many extra.",
    "joke": "Why did the monster do the story in two steps? He had to stop for a burp.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-29",
    "grade": 3,
    "week": 29,
    "title": "Same Size, New Name",
    "big": "Two fractions can have different numbers and still be the same amount.",
    "can": "Find equal fractions like 1/2 = 2/4 = 4/8, and show why with a picture.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.3",
      "3.NF.A.3.a",
      "3.NF.A.3.b"
    ],
    "needs": [
      "3-26",
      "3-25"
    ],
    "boards": [
      "fbar",
      "line"
    ],
    "gens": [
      [
        "fequiv",
        {
          "dens": [
            2,
            4,
            8
          ],
          "pic": true
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "pic": true
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fequiv",
        {
          "on": "line",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "addsSame",
        "Adds the same number to top and bottom, so 1/2 = 2/3."
      ],
      [
        "differentWholes",
        "Compares pieces from wholes of different sizes."
      ],
      [
        "biggerNumbers",
        "Thinks 4/8 is more than 1/2 because the numbers are bigger."
      ]
    ],
    "story": "Blip has 1/2 of a pie. Zog has 2/4 of the same kind of pie. Who has more?",
    "life": "Fold a paper in half. Color one half. Fold it again. What fraction is colored now?",
    "joke": "Why did 1/2 and 2/4 wear the same shirt? They are equals.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-30",
    "grade": 3,
    "week": 30,
    "title": "How Long Did It Take?",
    "big": "Hop along a time line from the start to the end to see how long it took.",
    "can": "Find how many minutes pass, and solve stories about start and end times.",
    "kind": "new",
    "unit": true,
    "strand": "time",
    "codes": [
      "3.MD.A.1"
    ],
    "needs": [
      "3-12",
      "3-15"
    ],
    "boards": [
      "line",
      "clock"
    ],
    "gens": [
      [
        "elapsed",
        {
          "max": 30,
          "crosshour": false
        }
      ],
      [
        "elapsed",
        {
          "max": 60,
          "crosshour": true
        }
      ],
      [
        "elapsed",
        {
          "ask": "end",
          "max": 60
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "time"
          ],
          "hide": [
            "start",
            "end",
            "length"
          ],
          "max": 90
        }
      ]
    ],
    "slips": [
      [
        "timeLikeHundred",
        "Subtracts times as if an hour had 100 minutes."
      ],
      [
        "countsStart",
        "Counts the start minute as 1."
      ],
      [
        "nextHour",
        "Loses track of the hour when the hop goes past 12."
      ]
    ],
    "story": "The movie starts at 3:45 and lasts 40 minutes. When does the monster wake up?",
    "life": "Time how long dinner takes. Write the start, the end and the minutes.",
    "joke": "Why did the monster eat the clock? It was time-consuming.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "3-31",
    "grade": 3,
    "week": 31,
    "title": "Which Piece Is Bigger?",
    "big": "Same bottom, count the pieces. Same top, look at the size of the pieces.",
    "can": "Compare fractions with the same bottom or the same top, using >, = and <.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "3.NF.A.3",
      "3.NF.A.3.d"
    ],
    "needs": [
      "3-29",
      "3-23"
    ],
    "boards": [
      "fbar",
      "line"
    ],
    "gens": [
      [
        "fcmp",
        {
          "same": "bottom",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "pic": true
        }
      ],
      [
        "fcmp",
        {
          "same": "top",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ],
          "pic": true
        }
      ],
      [
        "fcmp",
        {
          "same": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ],
      [
        "fcmp",
        {
          "ask": "samewhole",
          "dens": [
            2,
            3,
            4
          ]
        }
      ]
    ],
    "slips": [
      [
        "moreIsBigger",
        "Says 3/8 is more than 3/4 because 8 is more than 4."
      ],
      [
        "differentWholes",
        "Forgets that both wholes must be the same size."
      ],
      [
        "mouthBackwards",
        "Points the mouth at the smaller fraction."
      ]
    ],
    "story": "Would you take 3/4 of a donut or 3/8 of the same donut?",
    "life": "Fill two same-size glasses, one 1/3 full and one 1/4 full. Which has more?",
    "joke": "Why did the monster choose 3/4? He had a taste for bigger pieces.",
    "sprint": [
      "addcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 2
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-32",
    "grade": 3,
    "week": 32,
    "title": "Tens Times Tables",
    "big": "4 x 60 is 4 groups of 6 tens, which is 24 tens.",
    "can": "Multiply a 1-digit number by any tens, like 7 x 80.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "3.NBT.A.3",
      "3.OA.B.5",
      "3.OA.D.8"
    ],
    "needs": [
      "3-19",
      "3-28",
      "1-27"
    ],
    "boards": [
      "blocks",
      "array"
    ],
    "gens": [
      [
        "multens",
        {
          "max": 300,
          "pic": true
        }
      ],
      [
        "multens",
        {
          "max": 810
        }
      ],
      [
        "multens",
        {
          "ask": "howmanytens",
          "max": 400
        }
      ],
      [
        "mulmany",
        {
          "n": 3,
          "max": 300
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups"
          ],
          "hide": [
            "total"
          ],
          "tens": true,
          "max": 800
        }
      ]
    ],
    "slips": [
      [
        "forgotZero",
        "Says 4 x 60 is 24."
      ],
      [
        "extraZero",
        "Says 5 x 60 is 3,000."
      ],
      [
        "addsTens",
        "Adds 4 + 60."
      ]
    ],
    "story": "A monster bus has 40 seats. 6 buses come and 15 seats stay empty. How many monsters ride?",
    "life": "There are 60 minutes in an hour. How many minutes do you sleep in one night?",
    "joke": "Why did 6 bring a zero to the party? To be ten times more fun.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-33",
    "grade": 3,
    "week": 33,
    "title": "Grams, Kilos and Liters",
    "big": "We weigh with grams and kilograms, and we fill with liters.",
    "can": "Read a scale and a jug, pick a sensible unit, and solve one-step stories with them.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "3.MD.A.2",
      "3.OA.A.3"
    ],
    "needs": [
      "2-23",
      "3-11",
      "0-24"
    ],
    "boards": [
      "scale",
      "jugs"
    ],
    "gens": [
      [
        "pickunit",
        {
          "units": [
            "gram",
            "kilogram",
            "liter"
          ]
        }
      ],
      [
        "readscale",
        {
          "unit": "g",
          "max": 1000,
          "step": 50
        }
      ],
      [
        "readscale",
        {
          "unit": "liter",
          "max": 10
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "weight",
            "liquid"
          ],
          "ops": [
            "add",
            "sub",
            "mul",
            "div"
          ],
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "wrongUnit",
        "Says a paper clip weighs 1 kilogram."
      ],
      [
        "readsBetween",
        "Reads the line below when the needle is between numbers."
      ],
      [
        "biggerHeavier",
        "Thinks a big pillow must weigh more than a small rock."
      ]
    ],
    "story": "Each bowl of slime weighs 200 grams. How heavy are 4 bowls?",
    "life": "Find food at home with grams or liters on the label. Which is heaviest?",
    "joke": "Why do monsters weigh snacks in kilos? Grams are just crumbs.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-34",
    "grade": 3,
    "week": 34,
    "title": "Half and Quarter Centimeters",
    "big": "The small marks between centimeters are halves and quarters of an centimeter.",
    "can": "Measure to the nearest quarter cm and show the lengths on a line plot.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "3.MD.B.4",
      "3.NF.A.2"
    ],
    "needs": [
      "3-27",
      "2-33"
    ],
    "boards": [
      "ruler",
      "graph"
    ],
    "gens": [
      [
        "ruler",
        {
          "unit": "inch",
          "step": "1/2",
          "max": 6
        }
      ],
      [
        "ruler",
        {
          "unit": "inch",
          "step": "1/4",
          "max": 6
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/4",
          "max": 6,
          "ask": [
            "howmany",
            "most"
          ]
        }
      ],
      [
        "lineplotmake",
        {
          "step": "1/4",
          "max": 6,
          "n": 8
        }
      ]
    ],
    "slips": [
      [
        "marksAsTenths",
        "Reads 2 and 1 mark as 2.1."
      ],
      [
        "startsAtOne",
        "Starts measuring at 1 and not at 0."
      ],
      [
        "marksAreLength",
        "Thinks 3 marks over a spot means 3 centimeters."
      ]
    ],
    "story": "Measure the bugs for their new helmets. Which size do we need most?",
    "life": "Measure 8 leaves, crayons or fingers to the quarter cm and make a line plot.",
    "joke": "Why did the bug love the ruler? It made him feel longer by a quarter.",
    "sprint": [
      "subcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 2,
        "zeros": true
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-35",
    "grade": 3,
    "week": 35,
    "title": "Times Table Champion",
    "big": "Knowing your facts by heart leaves your brain free for the fun part.",
    "can": "Know all the times tables to 9 x 9 by heart, and use them to divide.",
    "kind": "new",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.A.4",
      "3.OA.D.9"
    ],
    "needs": [
      "3-19",
      "3-10"
    ],
    "boards": [
      "eq",
      "chart"
    ],
    "gens": [
      [
        "mul",
        {
          "max": 100
        }
      ],
      [
        "div",
        {
          "max": 100
        }
      ],
      [
        "missing",
        {
          "op": "any",
          "tables": [
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ],
          "hide": "any"
        }
      ],
      [
        "tablepattern",
        {
          "tables": [
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9
          ]
        }
      ]
    ],
    "slips": [
      [
        "nextDoor",
        "Gives the fact next door."
      ],
      [
        "mixFacts",
        "Mixes up 6 x 9 and 7 x 8."
      ],
      [
        "multipliesShown",
        "Multiplies when the sign says divide."
      ]
    ],
    "story": "A string of quick stories, each one solved with a fact by heart.",
    "life": "Make cards for your five hardest facts. Put one on every door you walk through.",
    "joke": "What is a times table's favorite snack? Pi, but only whole ones.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 10
  },
  {
    "id": "3-36",
    "grade": 3,
    "week": 36,
    "title": "Design a Monster Zoo",
    "big": "Show what you know by planning a zoo with area, fences and food.",
    "can": "Use multiplying, area, perimeter, fractions, time and graphs together in one project.",
    "kind": "project",
    "unit": true,
    "strand": "measure",
    "codes": [
      "3.OA.D.8",
      "3.OA.A.3",
      "3.MD.C.7",
      "3.MD.D.8",
      "3.MD.A.1",
      "3.MD.A.2",
      "3.MD.B.3",
      "3.NF.A.1"
    ],
    "needs": [
      "3-18",
      "3-22",
      "3-28",
      "3-24",
      "3-31",
      "3-30",
      "3-33",
      "3-35"
    ],
    "boards": [
      "array",
      "bar"
    ],
    "gens": [
      [
        "arearect",
        {
          "max": 100
        }
      ],
      [
        "samearea",
        {
          "area": [
            12,
            24,
            36
          ]
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "mul",
            "add"
          ],
          "max": 100
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "weight",
            "liquid"
          ],
          "ops": [
            "mul",
            "div"
          ],
          "max": 100
        }
      ],
      [
        "fcmp",
        {
          "same": "any",
          "dens": [
            2,
            3,
            4,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "areaMix",
        "Mixes up space inside and distance around."
      ],
      [
        "stopsAtOne",
        "Answers after the first step."
      ],
      [
        "ignoresKey",
        "Forgets that one picture means more than one."
      ]
    ],
    "story": "Each pen needs 24 square meters. What shapes can it be, and which needs the least fence?",
    "life": "Draw your zoo on squared paper. Label the area and perimeter of every pen.",
    "joke": "Why did the monster zoo close early? The animals were too well fed to roar, so they burped.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-01",
    "grade": 4,
    "week": 1,
    "title": "Facts Are Back",
    "big": "Your times tables are the tools for everything we do this year.",
    "can": "Remember times tables, dividing facts and breaking a hard fact into easy ones.",
    "kind": "review",
    "unit": false,
    "strand": "facts",
    "codes": [
      "3.OA.C.7",
      "3.OA.B.5",
      "3.OA.B.6"
    ],
    "needs": [
      "3-35",
      "3-32"
    ],
    "boards": [
      "array",
      "chart"
    ],
    "gens": [
      [
        "mul",
        {
          "tables": [
            3,
            4,
            6
          ]
        }
      ],
      [
        "mul",
        {
          "tables": [
            7,
            8,
            9
          ]
        }
      ],
      [
        "div",
        {
          "max": 100
        }
      ],
      [
        "multens",
        {
          "max": 810
        }
      ]
    ],
    "slips": [
      [
        "nextDoor",
        "Gives the fact next door."
      ],
      [
        "multipliesShown",
        "Multiplies when the sign says divide."
      ],
      [
        "splitBoth",
        "Breaks both numbers and loses a piece."
      ]
    ],
    "story": "First day stories: rows of desks, packs of pens and shared snacks.",
    "life": "Find your five slowest facts. Make a silly rhyme for each one.",
    "joke": "Why is a math book such a good friend? You can always count on it.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-02",
    "grade": 4,
    "week": 2,
    "title": "Round, Add, Take Away",
    "big": "Guess first by rounding, then work it out, then check.",
    "can": "Remember how to round, add and subtract up to 1,000, and solve two-step stories.",
    "kind": "review",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "3.NBT.A.1",
      "3.NBT.A.2",
      "3.OA.D.8"
    ],
    "needs": [
      "3-14",
      "3-15",
      "3-28"
    ],
    "boards": [
      "column",
      "line"
    ],
    "gens": [
      [
        "round",
        {
          "to": 100,
          "max": 999
        }
      ],
      [
        "addcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2
        }
      ],
      [
        "subcol",
        {
          "digits": [
            3,
            3
          ],
          "trades": 2,
          "zeros": true
        }
      ],
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "mul",
            "add"
          ],
          "max": 100
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "skipsZero",
        "Trades past a zero the wrong way."
      ],
      [
        "roundsWrongPlace",
        "Rounds to tens when asked for hundreds."
      ],
      [
        "stopsAtOne",
        "Answers after the first step."
      ]
    ],
    "story": "Two-step stories about a summer trip, tickets and snacks.",
    "life": "Guess the total of a grocery receipt by rounding. Then check.",
    "joke": "Why did the estimate relax? It was close enough.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-03",
    "grade": 4,
    "week": 3,
    "title": "Ten Times Bigger",
    "big": "Move one place to the left, and a digit is worth ten times as much.",
    "can": "Say how many times bigger a digit is in one place than in another, up to a million.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "4.NBT.A.1"
    ],
    "needs": [
      "4-02",
      "2-05",
      "3-32"
    ],
    "boards": [
      "place",
      "blocks"
    ],
    "gens": [
      [
        "digitvalue",
        {
          "max": 9999
        }
      ],
      [
        "tentimes",
        {
          "max": 10000,
          "pic": true
        }
      ],
      [
        "tentimes",
        {
          "max": 1000000
        }
      ],
      [
        "bundle",
        {
          "max": 10000,
          "by": 1000
        }
      ]
    ],
    "slips": [
      [
        "addsTen",
        "Says 10 more and not 10 times as much."
      ],
      [
        "digitsAlone",
        "Says the 4 in 4,000 is worth 4."
      ],
      [
        "placeOff",
        "Moves two places and still says ten times."
      ]
    ],
    "story": "1 box holds 1,000 marbles. How many fit in 10 boxes? In a room with 10 stacks like that?",
    "life": "One minute is 60 seconds. What takes about 1,000 seconds? Test a guess.",
    "joke": "Why did the digit move left? It wanted to be worth more.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-04",
    "grade": 4,
    "week": 4,
    "title": "Numbers as Big as a Million",
    "big": "Big numbers are read in groups of three, with a comma between the groups.",
    "can": "Read, write, stretch out and compare numbers up to one million.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "4.NBT.A.2",
      "4.NBT.A.1"
    ],
    "needs": [
      "4-03",
      "2-09"
    ],
    "boards": [
      "place",
      "cards"
    ],
    "gens": [
      [
        "numword",
        {
          "max": 99999
        }
      ],
      [
        "expand",
        {
          "max": 999999,
          "zeros": true
        }
      ],
      [
        "cmp",
        {
          "max": 999999,
          "tricky": true
        }
      ],
      [
        "order",
        {
          "max": 999999,
          "n": 4
        }
      ]
    ],
    "slips": [
      [
        "zeroSkipped",
        "Writes 4,52 or 452 for four thousand fifty-two."
      ],
      [
        "writesTheWords",
        "Writes 300,000,42 for three hundred thousand forty-two."
      ],
      [
        "longerLooksBig",
        "Compares the first digits without checking how many places there are."
      ]
    ],
    "story": "Which monster city is bigger, 408,215 or 480,125? Read both out loud.",
    "life": "Look up how many people live in your town and one more. Read them out loud and compare.",
    "joke": "What do you say to a million? One comma at a time.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-05",
    "grade": 4,
    "week": 5,
    "title": "Round to Any Place",
    "big": "Find the two friendly numbers on each side, then pick the closer one.",
    "can": "Round big numbers to any place, and use that to make a good guess.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "4.NBT.A.3",
      "4.NBT.A.2"
    ],
    "needs": [
      "4-04",
      "3-13"
    ],
    "boards": [
      "line",
      "place"
    ],
    "gens": [
      [
        "round",
        {
          "to": 1000,
          "max": 9999,
          "pic": true
        }
      ],
      [
        "round",
        {
          "to": "any",
          "max": 99999
        }
      ],
      [
        "round",
        {
          "to": "any",
          "max": 999999
        }
      ],
      [
        "roundback",
        {
          "to": 1000,
          "max": 99999
        }
      ]
    ],
    "slips": [
      [
        "roundsWrongPlace",
        "Rounds to the wrong place."
      ],
      [
        "justChops",
        "Turns digits to zero without looking at the next digit."
      ],
      [
        "roundsInSteps",
        "Rounds 4,449 to 4,450, then 4,500, then 5,000."
      ]
    ],
    "story": "46,872 fans came to the burp-off. About how many thousand?",
    "life": "Find three big numbers in the news or a book. Round each one two ways.",
    "joke": "Why was 49 so tense? One more and it would be over the hill.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-06",
    "grade": 4,
    "week": 6,
    "title": "Lines, Rays and Corners",
    "big": "Lines can cross, meet square, or never meet at all, and where they meet they make an angle.",
    "can": "Draw and spot points, lines, rays, parallel and perpendicular lines, and right, acute (sharp) and obtuse (wide) angles.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "4.G.A.1"
    ],
    "needs": [
      "3-06",
      "2-06"
    ],
    "boards": [
      "shapes",
      "angle"
    ],
    "gens": [
      [
        "lines",
        {
          "of": [
            "point",
            "line",
            "segment",
            "ray"
          ]
        }
      ],
      [
        "lines",
        {
          "ask": "pair",
          "of": [
            "parallel",
            "perpendicular",
            "crossing"
          ]
        }
      ],
      [
        "angletype",
        {
          "of": [
            "right",
            "acute",
            "obtuse"
          ]
        }
      ],
      [
        "lines",
        {
          "ask": "draw",
          "of": [
            "parallel",
            "perpendicular",
            "ray",
            "acute",
            "obtuse"
          ]
        }
      ]
    ],
    "slips": [
      [
        "longSidesBig",
        "Thinks longer sides make a bigger angle."
      ],
      [
        "notLongEnough",
        "Says two lines are parallel just because they have not crossed yet."
      ],
      [
        "tiltedRight",
        "Does not see a square corner when it is turned."
      ]
    ],
    "story": "Two train tracks, a street corner and a slide. Which lines are which?",
    "life": "Make a square corner by folding paper twice. Hunt for right angles with it.",
    "joke": "Why were the parallel lines sad? They had so much in common, but they never met.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "4-07",
    "grade": 4,
    "week": 7,
    "title": "Big Adding",
    "big": "Adding big numbers is the same trade game with more places.",
    "can": "Add numbers up to a million with the column method, and check with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "4.NBT.B.4",
      "4.NBT.A.3"
    ],
    "needs": [
      "4-05",
      "3-14"
    ],
    "boards": [
      "column",
      "place"
    ],
    "gens": [
      [
        "addcol",
        {
          "digits": [
            4,
            3
          ],
          "trades": 1
        }
      ],
      [
        "addcol",
        {
          "digits": [
            4,
            4
          ],
          "trades": 2
        }
      ],
      [
        "addcol",
        {
          "digits": [
            5,
            4
          ],
          "trades": 3
        }
      ],
      [
        "addcol",
        {
          "digits": [
            6,
            6
          ],
          "trades": "any"
        }
      ],
      [
        "readtable",
        {
          "max": 999999
        }
      ]
    ],
    "slips": [
      [
        "notLinedUp",
        "Lines up numbers of different length on the left."
      ],
      [
        "forgotTen",
        "Loses a trade in a long string of them."
      ],
      [
        "noCheck",
        "Does not notice an answer that is way off the guess."
      ]
    ],
    "story": "28,465 people on Saturday and 9,780 on Sunday. How many altogether?",
    "life": "Add the number of people in two towns near you.",
    "joke": "Why did the big numbers hire a coach? To help them line up.",
    "sprint": [
      "addcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 2
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-08",
    "grade": 4,
    "week": 8,
    "title": "Big Take-Away",
    "big": "Trade from the next place that has some, and check by adding back.",
    "can": "Subtract numbers up to a million, even with lots of zeros.",
    "kind": "new",
    "unit": false,
    "strand": "addsub",
    "codes": [
      "4.NBT.B.4"
    ],
    "needs": [
      "4-07",
      "3-15"
    ],
    "boards": [
      "column",
      "line"
    ],
    "gens": [
      [
        "subcol",
        {
          "digits": [
            4,
            3
          ],
          "trades": 1
        }
      ],
      [
        "subcol",
        {
          "digits": [
            4,
            4
          ],
          "trades": 2
        }
      ],
      [
        "subcol",
        {
          "digits": [
            5,
            5
          ],
          "trades": 3,
          "zeros": true
        }
      ],
      [
        "check",
        {
          "op": "sub",
          "max": 100000
        }
      ],
      [
        "moneystory",
        {
          "unit": "dollars",
          "max": 10000
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Takes the top digit from the bottom one."
      ],
      [
        "skipsZero",
        "Trades across zeros and forgets to leave nines behind."
      ],
      [
        "signMix",
        "Adds in the middle of a long subtraction."
      ]
    ],
    "story": "The monster had 50,000 crumbs and swept up 18,264. How many are left?",
    "life": "How many years ago was something famous built? Find three dates and subtract.",
    "joke": "Why did 1,000 look so empty? All those zeros and nothing to eat.",
    "sprint": [
      "subcol",
      {
        "digits": [
          3,
          3
        ],
        "trades": 1
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-09",
    "grade": 4,
    "week": 9,
    "title": "Factor Family Reunion",
    "big": "Factors are the numbers that make a perfect rectangle, and a prime has only one skinny one.",
    "can": "Find all factor pairs of a number to 100, find multiples, and tell prime from composite.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.OA.B.4"
    ],
    "needs": [
      "4-01",
      "3-04"
    ],
    "boards": [
      "array",
      "table"
    ],
    "gens": [
      [
        "factorpairs",
        {
          "max": 36,
          "pic": true
        }
      ],
      [
        "factorpairs",
        {
          "max": 100
        }
      ],
      [
        "ismultiple",
        {
          "max": 100
        }
      ],
      [
        "prime",
        {
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "missesPair",
        "Stops too soon and misses a pair like 4 x 9."
      ],
      [
        "oneIsPrime",
        "Calls 1 a prime number."
      ],
      [
        "oddIsPrime",
        "Thinks every odd number is prime, even 9 and 21."
      ],
      [
        "factorMultiple",
        "Mixes up factors and multiples."
      ]
    ],
    "story": "24 cupcakes need to go in equal rows. What are all the ways?",
    "life": "Take 24 small things and make every rectangle you can. Now try 23.",
    "joke": "Why was 7 so lonely at the party? It only knew 1 and itself.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-10",
    "grade": 4,
    "week": 10,
    "title": "Split It and Multiply",
    "big": "Break the big number into tens and ones, multiply each part, then add.",
    "can": "Multiply a 2-digit number by a 1-digit number with a box picture.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.5"
    ],
    "needs": [
      "4-03",
      "3-22",
      "3-32"
    ],
    "boards": [
      "array",
      "blocks"
    ],
    "gens": [
      [
        "multens",
        {
          "max": 4000,
          "hundreds": true
        }
      ],
      [
        "areamodel",
        {
          "digits": [
            2,
            1
          ],
          "pic": true
        }
      ],
      [
        "areamodel",
        {
          "digits": [
            2,
            1
          ]
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups",
            "array"
          ],
          "hide": [
            "total"
          ],
          "max": 900
        }
      ]
    ],
    "slips": [
      [
        "tensAsOnes",
        "Multiplies 6 x 3 and not 6 x 30."
      ],
      [
        "droppedPart",
        "Multiplies the tens and forgets the ones."
      ],
      [
        "addsParts",
        "Adds the sides of the box and does not multiply."
      ]
    ],
    "story": "6 buses with 34 monsters each. How many monsters? Split it: 30 and 4.",
    "life": "Find how many days are in 7 months of 31 days. Split 31 into 30 and 1.",
    "joke": "Why did 34 split up before the show? 30 and 4 each had their own part.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-11",
    "grade": 4,
    "week": 11,
    "title": "Bigger Boxes",
    "big": "Three and four digit numbers split into parts the very same way.",
    "can": "Multiply a number with up to 4 digits by a 1-digit number, and check with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.5",
      "4.NBT.A.3"
    ],
    "needs": [
      "4-10",
      "4-05"
    ],
    "boards": [
      "array",
      "column"
    ],
    "gens": [
      [
        "areamodel",
        {
          "digits": [
            3,
            1
          ]
        }
      ],
      [
        "estimate",
        {
          "op": "mul",
          "digits": [
            3,
            1
          ]
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            3,
            1
          ]
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            4,
            1
          ],
          "zeros": true
        }
      ]
    ],
    "slips": [
      [
        "carryFirst",
        "Adds the traded number before multiplying."
      ],
      [
        "zeroMiddle",
        "Skips the 0 in 4,052 and squeezes the places together."
      ],
      [
        "noCheck",
        "Does not notice an answer that is ten times too small."
      ]
    ],
    "story": "Each day 1,250 monsters visit the burp museum. How many in 6 days?",
    "life": "How many hours are in a year? Try 365 x 24 in parts, or 365 x 8 first.",
    "joke": "Why did the big number need a box? It was moving its parts.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-12",
    "grade": 4,
    "week": 12,
    "title": "Follow the Rule",
    "big": "A rule makes a pattern, and the pattern can hide surprises.",
    "can": "Make a number or shape pattern from a rule, and explain something new he sees in it.",
    "kind": "new",
    "unit": true,
    "strand": "algebra",
    "codes": [
      "4.OA.C.5"
    ],
    "needs": [
      "3-19",
      "2-34"
    ],
    "boards": [
      "table",
      "chart"
    ],
    "gens": [
      [
        "pattern",
        {
          "rule": "add",
          "max": 100
        }
      ],
      [
        "pattern",
        {
          "rule": "mul",
          "max": 1000
        }
      ],
      [
        "pattern",
        {
          "shapes": true,
          "n": 6
        }
      ],
      [
        "pattern",
        {
          "rule": "add",
          "ask": "notice",
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "startSkipped",
        "Uses the rule before writing the first number."
      ],
      [
        "ruleSwitch",
        "Adds 3, then adds 4, because the last gap looked bigger."
      ],
      [
        "patternNoWhy",
        "Sees odd, even, odd, even but does not wonder why."
      ]
    ],
    "story": "The monster burps 1 time on Monday, and 3 more each day. What happens by Friday?",
    "life": "Make a pattern with stones or blocks. Can someone tell the rule and what comes tenth?",
    "joke": "Why was the pattern so easy to follow? It kept repeating itself, repeating itself.",
    "sprint": [
      "addcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 2
      }
    ],
    "minutes": 12
  },
  {
    "id": "4-13",
    "grade": 4,
    "week": 13,
    "title": "Four Little Boxes",
    "big": "Two 2-digit numbers make four parts: tens by tens, tens by ones, ones by tens and ones by ones.",
    "can": "Multiply two 2-digit numbers with a four-part box.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.5"
    ],
    "needs": [
      "4-11"
    ],
    "boards": [
      "array",
      "eq"
    ],
    "gens": [
      [
        "multens",
        {
          "max": 8100,
          "tensbytens": true
        }
      ],
      [
        "areamodel",
        {
          "digits": [
            2,
            2
          ],
          "pic": true
        }
      ],
      [
        "areamodel",
        {
          "digits": [
            2,
            2
          ]
        }
      ],
      [
        "fixblip",
        {
          "op": "mul",
          "digits": [
            2,
            2
          ]
        }
      ]
    ],
    "slips": [
      [
        "onlyTwoParts",
        "Does 20 x 30 and 4 x 6 and stops there."
      ],
      [
        "tensByTens",
        "Says 20 x 30 is 60."
      ],
      [
        "addsWrong",
        "Lines up the four parts wrong when adding."
      ]
    ],
    "story": "A field has 24 rows of 36 pumpkins. How many pumpkins for the monster?",
    "life": "Draw a rectangle on squared paper, 13 by 14. Color its four parts.",
    "joke": "Why did 24 x 36 rent four rooms? One for each part.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-14",
    "grade": 4,
    "week": 14,
    "title": "Partial Products on Paper",
    "big": "Write the four parts in a list and add them up.",
    "can": "Multiply two 2-digit numbers on paper and explain where each part comes from.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.5",
      "4.OA.A.3"
    ],
    "needs": [
      "4-13",
      "4-07"
    ],
    "boards": [
      "column",
      "array"
    ],
    "gens": [
      [
        "estimate",
        {
          "op": "mul",
          "digits": [
            2,
            2
          ]
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            2,
            2
          ],
          "how": "partials",
          "ask": "rows"
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            2,
            2
          ],
          "how": "partials"
        }
      ],
      [
        "storymul",
        {
          "kinds": [
            "groups",
            "array"
          ],
          "hide": [
            "total"
          ],
          "max": 9000
        }
      ]
    ],
    "slips": [
      [
        "onlyTwoParts",
        "Leaves out the two cross parts."
      ],
      [
        "missingZero",
        "Writes 6 for 2 tens x 3 and not 60."
      ],
      [
        "noCheck",
        "Does not compare the answer with the guess."
      ]
    ],
    "story": "27 boxes with 48 crayons in each. About how many? Exactly how many?",
    "life": "Find how many squares are on a tiled wall or floor. Count one row and one column only.",
    "joke": "Why are partial products so fair? Everybody gets a line.",
    "sprint": [
      "subcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 2
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-15",
    "grade": 4,
    "week": 15,
    "title": "Times as Many",
    "big": "\"4 times as many\" means 4 copies, but \"4 more\" means just add 4.",
    "can": "Solve \"times as many\" stories, and tell them apart from \"how many more\" stories.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "4.OA.A.1",
      "4.OA.A.2"
    ],
    "needs": [
      "4-01",
      "3-11",
      "3-18"
    ],
    "boards": [
      "bar",
      "groups"
    ],
    "gens": [
      [
        "timesas",
        {
          "ask": "sentence",
          "max": 50
        }
      ],
      [
        "timesas",
        {
          "hide": [
            "bigger"
          ],
          "max": 100
        }
      ],
      [
        "timesas",
        {
          "hide": [
            "smaller",
            "times"
          ],
          "max": 100
        }
      ],
      [
        "whichop",
        {
          "ops": [
            "times",
            "more"
          ],
          "max": 60
        }
      ],
      [
        "graphread",
        {
          "kind": "bar",
          "groups": 4,
          "scale": [
            2,
            5,
            10
          ],
          "max": 100,
          "ask": [
            "times",
            "more"
          ]
        }
      ]
    ],
    "slips": [
      [
        "addsTimes",
        "Adds 4 for 4 times as many."
      ],
      [
        "multipliesShown",
        "Multiplies when the big number is already given."
      ],
      [
        "flipsWho",
        "Makes the wrong one bigger."
      ]
    ],
    "story": "Zog eats 6 tacos. The Professor eats 4 times as many. How many does he eat?",
    "life": "Find something 3 times as long as your shoe. Find something 10 times as long.",
    "joke": "Why did the monster order 3 times as many fries? He was feeling multi-hungry.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-16",
    "grade": 4,
    "week": 16,
    "title": "What to Do With Leftovers",
    "big": "Sometimes sharing leaves a few extra, and the story tells you what to do with them.",
    "can": "Divide with a remainder and decide what the leftover means.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.6",
      "4.OA.A.3"
    ],
    "needs": [
      "4-01",
      "3-08"
    ],
    "boards": [
      "groups",
      "bar"
    ],
    "gens": [
      [
        "divrem",
        {
          "max": 50,
          "pic": true
        }
      ],
      [
        "divrem",
        {
          "max": 100
        }
      ],
      [
        "remaindermeans",
        {
          "max": 100
        }
      ],
      [
        "divrem",
        {
          "story": true,
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "leftoverTooBig",
        "Leaves 7 over when dividing by 5."
      ],
      [
        "ignoresLeftover",
        "Drops the leftover monsters and leaves them at home."
      ],
      [
        "leftoverAnswer",
        "Gives the remainder as the answer to every story."
      ]
    ],
    "story": "27 monsters, 5 in each boat. How many boats so that nobody is left behind?",
    "life": "Deal a deck of 52 cards to 3 people, then 5 people. How many are left over each time?",
    "joke": "What do you call leftovers after dividing? A midnight snack.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-17",
    "grade": 4,
    "week": 17,
    "title": "Long Division, Step by Step",
    "big": "Share the biggest place first, trade what is left, and keep sharing.",
    "can": "Divide 2-digit and 3-digit numbers by 1 digit, and check by multiplying.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.6"
    ],
    "needs": [
      "4-16",
      "4-10"
    ],
    "boards": [
      "blocks",
      "column"
    ],
    "gens": [
      [
        "longdiv",
        {
          "digits": [
            2,
            1
          ],
          "how": "share",
          "pic": true
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            2,
            1
          ],
          "pic": true
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            2,
            1
          ],
          "rem": true
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            3,
            1
          ],
          "rem": true
        }
      ]
    ],
    "slips": [
      [
        "onesFirst",
        "Starts sharing with the ones."
      ],
      [
        "forgotBringDown",
        "Forgets to bring down the next digit."
      ],
      [
        "leftoverTooBig",
        "Stops while there is still enough left to share again."
      ]
    ],
    "story": "84 stickers shared by 3 monsters. Give out the tens, trade, then the ones.",
    "life": "Share 75 1-cent coins or beans fairly among 4 bowls. Do it by tens first.",
    "joke": "Why does long division take its time? It has a lot to share.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-18",
    "grade": 4,
    "week": 18,
    "title": "Room to Roam",
    "big": "Two rules save you the counting: area is length times width, perimeter is twice the two sides added.",
    "can": "Use the area and perimeter rules for rectangles, and find a missing side.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "4.MD.A.3"
    ],
    "needs": [
      "3-24",
      "3-21",
      "4-10"
    ],
    "boards": [
      "array",
      "eq"
    ],
    "gens": [
      [
        "arearect",
        {
          "max": 400
        }
      ],
      [
        "perimeter",
        {
          "sides": 4,
          "rule": true,
          "max": 200
        }
      ],
      [
        "arearect",
        {
          "hide": "side",
          "max": 300,
          "longer": true
        }
      ],
      [
        "areaorperim",
        {
          "max": 400
        }
      ]
    ],
    "slips": [
      [
        "areaMix",
        "Uses the area rule when the story wants a fence."
      ],
      [
        "halfWay",
        "Adds length and width once and forgets to double."
      ],
      [
        "wrongUnits",
        "Writes meters for area or square meters for perimeter."
      ]
    ],
    "story": "The playground is 96 square meters and 8 meters wide. How long is it?",
    "life": "Measure a room. How much carpet would it need? How much string to go around it?",
    "joke": "Why did the rectangle get a bigger room? It needed more area.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "4-19",
    "grade": 4,
    "week": 19,
    "title": "Four-Digit Sharing",
    "big": "The same steps work for long numbers, and a zero holds the place when there is nothing to share.",
    "can": "Divide up to 4 digits by 1 digit, with zeros in the answer, and check it.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.6"
    ],
    "needs": [
      "4-17",
      "4-11"
    ],
    "boards": [
      "column",
      "array"
    ],
    "gens": [
      [
        "estimate",
        {
          "op": "div",
          "digits": [
            4,
            1
          ]
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            3,
            1
          ],
          "zeros": true
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            4,
            1
          ],
          "rem": true
        }
      ],
      [
        "check",
        {
          "op": "div",
          "max": 9999
        }
      ]
    ],
    "slips": [
      [
        "zeroDropped",
        "Writes 24 for 612 ÷ 3 = 204."
      ],
      [
        "forgotBringDown",
        "Loses track of which digit is next."
      ],
      [
        "noCheck",
        "Does not multiply back to check."
      ]
    ],
    "story": "2,436 jelly beans go in 6 jars. How many in each jar?",
    "life": "How many weeks are in 365 days? How many days are left over?",
    "joke": "Why did the zero stand in the middle? Someone had to hold the place.",
    "sprint": [
      "subcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 3,
        "zeros": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-20",
    "grade": 4,
    "week": 20,
    "title": "Story Boss",
    "big": "Break a long story into little questions, and use a letter for the mystery number.",
    "can": "Solve stories with several steps and any operation, and check that the answer makes sense.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "4.OA.A.3",
      "4.OA.A.2"
    ],
    "needs": [
      "4-15",
      "4-14",
      "4-19",
      "3-28"
    ],
    "boards": [
      "bar",
      "eq"
    ],
    "gens": [
      [
        "steps",
        {
          "n": 2,
          "ops": [
            "any",
            "any"
          ],
          "max": 1000
        }
      ],
      [
        "steps",
        {
          "n": 3,
          "ops": [
            "any"
          ],
          "max": 1000
        }
      ],
      [
        "divrem",
        {
          "story": true,
          "max": 500
        }
      ],
      [
        "exprwrite",
        {
          "story": true,
          "max": 1000
        }
      ],
      [
        "readtable",
        {
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOne",
        "Answers one of the small questions, not the last one."
      ],
      [
        "grabAndAdd",
        "Uses every number in the story, even the extra one."
      ],
      [
        "noCheck",
        "Does not ask if the answer makes sense."
      ]
    ],
    "story": "3 boxes of 48 donuts, 19 get eaten, and 5 caves share the rest. What happens?",
    "life": "Plan a real trip or party with at least three steps of math. Write the steps down.",
    "joke": "How do you eat a giant word problem? One bite at a time. Burp!",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-21",
    "grade": 4,
    "week": 21,
    "title": "Many Names for One Amount",
    "big": "Cut every piece the same way, and you get more, smaller pieces but the same amount.",
    "can": "Make equal fractions by multiplying or dividing the top and bottom by the same number, and show why.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.A.1"
    ],
    "needs": [
      "3-29",
      "4-01"
    ],
    "boards": [
      "fbar",
      "array"
    ],
    "gens": [
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "pic": true
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "hide": "top"
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "hide": "any"
        }
      ],
      [
        "fequiv",
        {
          "ask": "simplest",
          "dens": [
            4,
            6,
            8,
            10,
            12,
            100
          ]
        }
      ]
    ],
    "slips": [
      [
        "addsSame",
        "Adds the same number to top and bottom."
      ],
      [
        "onlyBottom",
        "Changes the bottom and leaves the top alone."
      ],
      [
        "biggerNumbers",
        "Thinks 6/8 is more than 3/4."
      ]
    ],
    "story": "A pan of brownies is cut in 4. Blip cuts each piece in 3. What does 3/4 look like now?",
    "life": "Cut a sandwich in fourths, then cut each piece in half. Rename 3/4 of it.",
    "joke": "Why does 1/2 have so many names? It is hiding from its homework.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-22",
    "grade": 4,
    "week": 22,
    "title": "Fraction Face-Off",
    "big": "Compare with a landmark like 1/2, or cut both wholes into the same size pieces.",
    "can": "Compare any two fractions, and explain how he knows.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.A.2",
      "4.NF.A.1"
    ],
    "needs": [
      "4-21",
      "3-31"
    ],
    "boards": [
      "line",
      "fbar"
    ],
    "gens": [
      [
        "fcmp",
        {
          "same": "none",
          "ask": "half",
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ],
      [
        "fcmp",
        {
          "same": "none",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "how": "landmark"
        }
      ],
      [
        "fcmp",
        {
          "same": "none",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "how": "samebottom"
        }
      ],
      [
        "forder",
        {
          "n": 3,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ]
    ],
    "slips": [
      [
        "biggerNumbers",
        "Picks the fraction with the bigger numbers."
      ],
      [
        "samePiecesLeft",
        "Says 3/4 and 5/6 are equal because each is missing one piece."
      ],
      [
        "differentWholes",
        "Compares half a small pizza with half a big one."
      ]
    ],
    "story": "Zog ran 5/8 of the track. Blip ran 2/3. Who is closer to the finish?",
    "life": "Fill two same-size cups, one 2/3 full and one 3/5 full. Predict which is higher first.",
    "joke": "Why did 1/2 become a judge? Everyone measures up to it.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-23",
    "grade": 4,
    "week": 23,
    "title": "Build It from Little Pieces",
    "big": "5/8 is just five 1/8 pieces, so adding fractions means counting pieces of the same size.",
    "can": "Add and subtract fractions with the same bottom number, and split a fraction into parts in different ways.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.B.3",
      "4.NF.B.3.a",
      "4.NF.B.3.b",
      "4.NF.B.3.d"
    ],
    "needs": [
      "3-25",
      "4-21"
    ],
    "boards": [
      "fbar",
      "line"
    ],
    "gens": [
      [
        "fdecomp",
        {
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "pic": true
        }
      ],
      [
        "fsub",
        {
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "add",
            "sub"
          ],
          "same": true,
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ]
    ],
    "slips": [
      [
        "addsBottoms",
        "Adds the bottoms too, so 2/8 + 3/8 comes out as 5/16."
      ],
      [
        "wholeLost",
        "Does 1 - 3/8 and does not see 1 as 8/8."
      ],
      [
        "subtractsBottoms",
        "Subtracts the bottoms and gets 0 on the bottom."
      ]
    ],
    "story": "Blip ate 2/8 of the pizza and Zog ate 3/8. How much is gone? How much is left?",
    "life": "Pour 1/4 cup of water, then 2/4 cup more. How full is the cup now?",
    "joke": "Why do eighths make such good teammates? They are all the same size.",
    "sprint": [
      "addcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 3
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-24",
    "grade": 4,
    "week": 24,
    "title": "Big Units, Little Units",
    "big": "One big unit holds many little ones, so multiply to switch from big to little.",
    "can": "Change meters to centimeters, hours to minutes, kilograms to grams and more, and make a table of them.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "4.MD.A.1",
      "4.OA.A.1"
    ],
    "needs": [
      "2-23",
      "3-33",
      "4-15"
    ],
    "boards": [
      "table",
      "bar"
    ],
    "gens": [
      [
        "pickunit",
        {
          "units": [
            "km",
            "m",
            "cm",
            "kg",
            "g",
            "lb",
            "oz",
            "l",
            "ml",
            "hr",
            "min",
            "sec"
          ]
        }
      ],
      [
        "convert",
        {
          "dir": "smaller",
          "pairs": [
            "ft-in",
            "hr-min",
            "min-sec"
          ],
          "max": 12
        }
      ],
      [
        "convert",
        {
          "ask": "table",
          "dir": "smaller",
          "pairs": [
            "ft-in",
            "kg-g",
            "lb-oz",
            "l-ml"
          ],
          "max": 10
        }
      ],
      [
        "convert",
        {
          "dir": "smaller",
          "pairs": [
            "km-m",
            "m-cm",
            "kg-g",
            "l-ml",
            "lb-oz"
          ],
          "max": 20
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "time"
          ],
          "convert": true,
          "max": 600
        }
      ]
    ],
    "slips": [
      [
        "dividesInstead",
        "Divides because the new unit is smaller."
      ],
      [
        "tenOfAll",
        "Thinks there are 10 or 100 of everything, like 100 minutes in an hour."
      ],
      [
        "wrongUnit",
        "Picks kilometers for a pencil."
      ]
    ],
    "story": "A 4 decimeter snake wants a sweater measured in centimeters. How long should it be?",
    "life": "How old are you in months? How many minutes until bedtime?",
    "joke": "Why did the meter invite 100 centimeters? It wanted a big party!",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "4-25",
    "grade": 4,
    "week": 25,
    "title": "Whole and a Bit",
    "big": "11/4 and 2 3/4 are two names for the same spot on the line.",
    "can": "Change fractions bigger than 1 into mixed numbers and back again.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.B.3.b",
      "4.NF.B.3"
    ],
    "needs": [
      "4-23",
      "3-27"
    ],
    "boards": [
      "fcircle",
      "line"
    ],
    "gens": [
      [
        "fdecomp",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "past1": true,
          "pic": true
        }
      ],
      [
        "fmixed",
        {
          "to": "mixed",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "max": 5
        }
      ],
      [
        "fmixed",
        {
          "to": "pieces",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "max": 5
        }
      ],
      [
        "fline",
        {
          "tops": "any",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "to": 5,
          "mixed": true
        }
      ]
    ],
    "slips": [
      [
        "sticksTogether",
        "Turns 2 3/4 into 23/4."
      ],
      [
        "addsWholeToTop",
        "Adds 2 + 3 for 2 3/4 and gets 5/4."
      ],
      [
        "wrongBottom",
        "Changes the bottom number when switching names."
      ]
    ],
    "story": "11 quarter sandwiches are on the tray. How many whole sandwiches, and what is left?",
    "life": "Cut 3 pieces of toast into fourths. Say how many fourths you see, then eat 5/4 of them.",
    "joke": "What do you call a number with a bit extra? Mixed, and proud of it.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-26",
    "grade": 4,
    "week": 26,
    "title": "Mixed Number Mash",
    "big": "Add wholes with wholes and pieces with pieces, and trade when pieces make a whole.",
    "can": "Add and subtract mixed numbers with the same bottom number, and solve stories with them.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.B.3.c",
      "4.NF.B.3.d"
    ],
    "needs": [
      "4-25",
      "2-19"
    ],
    "boards": [
      "fbar",
      "fcircle"
    ],
    "gens": [
      [
        "fadd",
        {
          "mixed": true,
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8
          ],
          "trade": false,
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "mixed": true,
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "trade": true
        }
      ],
      [
        "fsub",
        {
          "mixed": true,
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8
          ],
          "trade": false
        }
      ],
      [
        "fsub",
        {
          "mixed": true,
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "trade": true
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Turns the pieces around so no trade is needed."
      ],
      [
        "tradesTen",
        "Trades 1 whole for 10 pieces and not for 4 fourths."
      ],
      [
        "addsBottoms",
        "Adds the bottoms."
      ]
    ],
    "story": "The recipe takes 2 3/4 cups of mud and 1 2/4 cups of slime. How much goo is that?",
    "life": "Measure two people's strings to the quarter cm. Add them, then find the difference.",
    "joke": "Why did the mixed number go to the party? It was the whole package and then some.",
    "sprint": [
      "addcol",
      {
        "digits": [
          5,
          4
        ],
        "trades": 3
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-27",
    "grade": 4,
    "week": 27,
    "title": "Copies of a Piece",
    "big": "3 x 2/5 means 3 copies of 2/5, and that is 6 pieces of size 1/5.",
    "can": "Multiply a fraction by a whole number with pictures and hops.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.B.4",
      "4.NF.B.4.a",
      "4.NF.B.4.b"
    ],
    "needs": [
      "4-23",
      "3-03"
    ],
    "boards": [
      "line",
      "fbar"
    ],
    "gens": [
      [
        "fmulwhole",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "tops": "unit",
          "pic": true
        }
      ],
      [
        "fmulwhole",
        {
          "ask": "unitcopies",
          "dens": [
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "fmulwhole",
        {
          "dens": [
            3,
            4,
            5,
            6,
            8
          ],
          "max": 10,
          "pic": true
        }
      ],
      [
        "fmulwhole",
        {
          "dens": [
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "max": 12
        }
      ]
    ],
    "slips": [
      [
        "multipliesBoth",
        "Multiplies top and bottom, so 3 x 2/5 comes out as 6/15."
      ],
      [
        "addsWhole",
        "Adds the whole number to the top."
      ],
      [
        "sticksTogether",
        "Reads 3 x 2/5 as 3 2/5."
      ]
    ],
    "story": "Each monster drinks 2/5 of a jug. How much for 3 monsters?",
    "life": "Use a 1/4 cup scoop. How many scoops make 3 copies of 3/4 cup?",
    "joke": "Why did the fraction use a copy machine? It wanted to be more than one whole.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-28",
    "grade": 4,
    "week": 28,
    "title": "Recipes for a Crowd",
    "big": "Before you solve, ask which two whole numbers the answer sits between.",
    "can": "Solve stories that multiply a fraction by a whole number, and say if the answer makes sense.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "4.NF.B.4.c",
      "4.NF.B.4"
    ],
    "needs": [
      "4-27",
      "4-25"
    ],
    "boards": [
      "bar",
      "fcircle"
    ],
    "gens": [
      [
        "fbetween",
        {
          "dens": [
            2,
            3,
            4,
            5,
            8
          ],
          "max": 10
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "mul"
          ],
          "whole": true,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "fmulwhole",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "max": 12,
          "mixed": true
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "mul",
            "add",
            "sub"
          ],
          "whole": true,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "liquid",
            "weight"
          ],
          "fractions": true,
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "addsInstead",
        "Adds the fraction and the whole number."
      ],
      [
        "multipliesBoth",
        "Multiplies the bottom too, so the answer is too small."
      ],
      [
        "noCheck",
        "Gives an answer smaller than one share."
      ]
    ],
    "story": "Each monster eats 3/8 of a kilogram of worms. How much for 5 monsters? Between which whole numbers?",
    "life": "Find a recipe with a fraction in it. How much would you need to make it 4 times?",
    "joke": "Why did the chef love fractions? She could always scoop up more.",
    "sprint": [
      "subcol",
      {
        "digits": [
          5,
          5
        ],
        "trades": 3,
        "zeros": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-29",
    "grade": 4,
    "week": 29,
    "title": "Tenths and Hundredths",
    "big": "A dot after the ones opens the door to tenths and hundredths.",
    "can": "Write tenths and hundredths as fractions and decimals, and rename 3/10 as 30/100.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "4.NF.C.5",
      "4.NF.C.6"
    ],
    "needs": [
      "4-21",
      "4-03",
      "2-27"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "decfrac",
        {
          "places": 1,
          "pic": true
        }
      ],
      [
        "decfrac",
        {
          "places": 2,
          "pic": true
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            10,
            100
          ],
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "like": false,
          "dens": [
            10,
            100
          ],
          "pic": true
        }
      ]
    ],
    "slips": [
      [
        "twelveTenths",
        "Writes 0.12 for twelve tenths, when it is 1.2."
      ],
      [
        "zeroMissing",
        "Writes 0.7 for 7/100."
      ],
      [
        "addsBottoms",
        "Adds 3/10 + 4/100 and gets 7/110."
      ]
    ],
    "story": "A euro is cut into 100 1-cent coins. What part of a euro is 3 10-cent coins and 4 1-cent coins?",
    "life": "Find three prices or food labels with a dot in them. Say each one as tenths and hundredths.",
    "joke": "What is the point of decimals? The dot, of course.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-30",
    "grade": 4,
    "week": 30,
    "title": "Mirror, Mirror",
    "big": "Sort shapes by what is hiding in them: parallel sides, square corners and mirror lines.",
    "can": "Sort shapes by their sides and angles, spot right triangles, and draw lines of symmetry.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "4.G.A.2",
      "4.G.A.3"
    ],
    "needs": [
      "4-06",
      "3-06"
    ],
    "boards": [
      "shapes",
      "grid"
    ],
    "gens": [
      [
        "symmetry",
        {
          "ask": "isline"
        }
      ],
      [
        "symmetry",
        {
          "ask": "draw"
        }
      ],
      [
        "symmetry",
        {
          "ask": "finish"
        }
      ],
      [
        "shapesort",
        {
          "by": [
            "parallel",
            "perpendicular",
            "right",
            "acute",
            "obtuse"
          ]
        }
      ]
    ],
    "slips": [
      [
        "diagonalMirror",
        "Thinks the corner-to-corner line of a long rectangle is a mirror line."
      ],
      [
        "oneMirrorOnly",
        "Finds one mirror line in a square and stops."
      ],
      [
        "tiltedRight",
        "Misses a right triangle that is turned."
      ]
    ],
    "story": "The mask maker drew half a monster face. Finish the other half.",
    "life": "Fold and cut a paper shape so both halves match. Can you make one with two mirror lines?",
    "joke": "Why did the butterfly win at geometry? It was good on both sides.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "4-31",
    "grade": 4,
    "week": 31,
    "title": "Dot Duel",
    "big": "Compare tenths first, because one tenth is as much as ten hundredths.",
    "can": "Compare decimals to hundredths, place them on a line, and link them to money.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "4.NF.C.7",
      "4.NF.C.6",
      "4.NF.C.5"
    ],
    "needs": [
      "4-29",
      "4-22"
    ],
    "boards": [
      "line",
      "place"
    ],
    "gens": [
      [
        "marknum",
        {
          "dp": 1,
          "max": 2
        }
      ],
      [
        "marknum",
        {
          "dp": 2,
          "max": 1
        }
      ],
      [
        "cmp",
        {
          "dp": 2,
          "pic": true
        }
      ],
      [
        "cmp",
        {
          "dp": 2,
          "mixedlength": true
        }
      ]
    ],
    "slips": [
      [
        "longerIsBigger",
        "Says 0.35 is more than 0.4 because 35 is more than 4."
      ],
      [
        "shorterIsBigger",
        "Says 0.4 is more than 0.75 because tenths are bigger than hundredths."
      ],
      [
        "differentWholes",
        "Forgets both wholes must be the same size."
      ]
    ],
    "story": "Blip jumped 0.4 meters and Zog jumped 0.35 meters. Who jumped farther?",
    "life": "Compare prices per item on two tags at a store or online. Which costs less?",
    "joke": "Why did 0.4 beat 0.35? It got right to the point.",
    "sprint": [
      "addcol",
      {
        "digits": [
          5,
          5
        ],
        "trades": 3
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-32",
    "grade": 4,
    "week": 32,
    "title": "Bug Lengths, Bit by Bit",
    "big": "A line plot of fractions lets you add, subtract and compare what you measured.",
    "can": "Make a line plot with halves, fourths and eighths, and solve problems from it.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "4.MD.B.4",
      "4.NF.B.3.d"
    ],
    "needs": [
      "3-34",
      "4-26",
      "4-22"
    ],
    "boards": [
      "graph",
      "line"
    ],
    "gens": [
      [
        "lineplotread",
        {
          "step": "1/4",
          "max": 5,
          "ask": [
            "howmany",
            "most"
          ]
        }
      ],
      [
        "lineplotmake",
        {
          "step": "1/8",
          "max": 3,
          "n": 10
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/8",
          "max": 5,
          "ask": [
            "difference"
          ]
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/8",
          "max": 5,
          "ask": [
            "total"
          ]
        }
      ]
    ],
    "slips": [
      [
        "marksAreLength",
        "Thinks the X marks tell the length."
      ],
      [
        "unevenLine",
        "Puts 1/4, 1/2 and 1/8 at the same spacing."
      ],
      [
        "onceEach",
        "Adds each length once, even when there are three marks on it."
      ]
    ],
    "story": "The bug collection runs from 2/8 cm to 1 7/8 centimeters. How much longer is the biggest bug?",
    "life": "Measure 10 leaves, nails or noodles to the nearest 1/8 cm. Make a line plot.",
    "joke": "Why did the bugs line up? They heard there was a plot.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-33",
    "grade": 4,
    "week": 33,
    "title": "Turn, Turn, Turn",
    "big": "An angle is a turn, and one full turn is 360 tiny degrees.",
    "can": "Measure and draw angles in degrees with a protractor.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "4.MD.C.5",
      "4.MD.C.5.a",
      "4.MD.C.5.b",
      "4.MD.C.6"
    ],
    "needs": [
      "4-06",
      "4-23"
    ],
    "boards": [
      "angle",
      "clock"
    ],
    "gens": [
      [
        "turnpart",
        {
          "of": 360,
          "parts": [
            2,
            3,
            4,
            6,
            8,
            12
          ]
        }
      ],
      [
        "measureangle",
        {
          "ask": "about",
          "step": 10
        }
      ],
      [
        "measureangle",
        {
          "step": 5
        }
      ],
      [
        "measureangle",
        {
          "ask": "draw",
          "step": 5
        }
      ]
    ],
    "slips": [
      [
        "wrongScale",
        "Reads 130 and not 50 because the tool has two rows of numbers."
      ],
      [
        "longSidesBig",
        "Thinks longer sides make a bigger angle."
      ],
      [
        "notOnCorner",
        "Does not put the middle of the tool on the corner."
      ]
    ],
    "story": "The monster door opens 90 degrees, then gets stuck at 45. Show both.",
    "life": "Use a clock face. How many degrees does the long hand turn in 15 minutes? In 5 minutes?",
    "joke": "Why did the angle go to college? It wanted 360 degrees.",
    "sprint": [
      "subcol",
      {
        "digits": [
          5,
          5
        ],
        "trades": 3,
        "zeros": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-34",
    "grade": 4,
    "week": 34,
    "title": "Angle Puzzles",
    "big": "Little angles that fit together add up to the big one.",
    "can": "Add and subtract angles to find a missing one.",
    "kind": "new",
    "unit": false,
    "strand": "geometry",
    "codes": [
      "4.MD.C.7"
    ],
    "needs": [
      "4-33",
      "4-20"
    ],
    "boards": [
      "angle",
      "bar"
    ],
    "gens": [
      [
        "angleadd",
        {
          "parts": 2,
          "total": 90
        }
      ],
      [
        "angleadd",
        {
          "parts": 2,
          "total": 180
        }
      ],
      [
        "angleadd",
        {
          "parts": 3,
          "total": 180
        }
      ],
      [
        "angleadd",
        {
          "story": true,
          "max": 360
        }
      ]
    ],
    "slips": [
      [
        "usesWrongTotal",
        "Uses 180 when the corner is only 90."
      ],
      [
        "addsInstead",
        "Adds the parts he can see when asked for the missing one."
      ],
      [
        "guessByEye",
        "Guesses from the drawing and does not use the numbers."
      ]
    ],
    "story": "A pizza slice is 60 degrees. The monster takes a 25 degree bite. What is left?",
    "life": "Fold a square corner into two angles. Measure one and work out the other.",
    "joke": "Why is the right angle always sure of itself? It is never wrong.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-35",
    "grade": 4,
    "week": 35,
    "title": "Trips, Money and Milk",
    "big": "Real life mixes units, so make the units match before you do the math.",
    "can": "Solve stories about distance, time, liquid, weight and money, with easy fractions and decimals.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "4.MD.A.2",
      "4.MD.A.1"
    ],
    "needs": [
      "4-24",
      "4-20",
      "4-31",
      "3-30"
    ],
    "boards": [
      "line",
      "bar"
    ],
    "gens": [
      [
        "measurestory",
        {
          "of": [
            "time",
            "length"
          ],
          "convert": false,
          "max": 1000
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "length",
            "weight",
            "liquid"
          ],
          "convert": true,
          "max": 1000
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 100
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "time",
            "length",
            "weight",
            "liquid",
            "money"
          ],
          "convert": true,
          "fractions": true,
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "mixedUnits",
        "Adds 2 meters and 5 centimeters and says 7."
      ],
      [
        "timeLikeHundred",
        "Treats an hour as 100 minutes."
      ],
      [
        "dotLost",
        "Lines up money wrong and loses the dot."
      ]
    ],
    "story": "Milk is €2.50 and mud is €1.25. Blip has €5. How much is left after shopping?",
    "life": "Plan a real snack run or a walk. Work out the cost or the time before you go.",
    "joke": "Why did the monster bring a ruler to the store? He wanted to see how far his money goes.",
    "sprint": [
      "subcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 2
      }
    ],
    "minutes": 11
  },
  {
    "id": "4-36",
    "grade": 4,
    "week": 36,
    "title": "Monster Theme Park",
    "big": "Show what you know by designing a whole theme park with numbers.",
    "can": "Use big numbers, fractions, decimals, angles and long stories together in one project.",
    "kind": "project",
    "unit": true,
    "strand": "algebra",
    "codes": [
      "4.OA.A.3",
      "4.NBT.B.4",
      "4.NBT.B.5",
      "4.NBT.B.6",
      "4.NF.A.2",
      "4.NF.C.7",
      "4.MD.A.3",
      "4.MD.C.6",
      "4.G.A.3"
    ],
    "needs": [
      "4-18",
      "4-20",
      "4-22",
      "4-26",
      "4-28",
      "4-30",
      "4-31",
      "4-34",
      "4-35"
    ],
    "boards": [
      "grid",
      "bar"
    ],
    "gens": [
      [
        "steps",
        {
          "n": 3,
          "ops": [
            "any"
          ],
          "max": 10000
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            2,
            2
          ],
          "how": "any"
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            4,
            1
          ],
          "rem": true
        }
      ],
      [
        "fcmp",
        {
          "same": "none",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ],
      [
        "measureangle",
        {
          "step": 5
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOne",
        "Answers the first small question and stops."
      ],
      [
        "ignoresLeftover",
        "Leaves the extra riders behind."
      ],
      [
        "areaMix",
        "Mixes up the land inside and the fence around."
      ]
    ],
    "story": "1,250 guests, rides with 24 seats and a slide at 40 degrees. Can the park open on time?",
    "life": "Draw a map of your park. Give every ride a size, a price and an angle.",
    "joke": "Why did the roller coaster love math? It had plenty of ups, downs and right angles.",
    "sprint": [
      "subcol",
      {
        "digits": [
          5,
          5
        ],
        "trades": 3,
        "zeros": true
      }
    ],
    "minutes": 12
  },
  {
    "id": "5-01",
    "grade": 5,
    "week": 1,
    "title": "The Big Warm-Up",
    "big": "Big problems break into small parts, and pieces of the same size add up.",
    "can": "Remember multiplying with parts, long division, equal fractions and adding pieces of the same size.",
    "kind": "review",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "4.NBT.B.5",
      "4.NBT.B.6",
      "4.OA.A.3",
      "4.NF.A.1",
      "4.NF.A.2",
      "4.NF.B.3",
      "4.NF.B.4"
    ],
    "needs": [
      "4-14",
      "4-19",
      "4-21",
      "4-22",
      "4-26",
      "4-27"
    ],
    "boards": [
      "array",
      "fbar"
    ],
    "gens": [
      [
        "areamodel",
        {
          "digits": [
            2,
            2
          ]
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            3,
            1
          ],
          "rem": true
        }
      ],
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "hide": "any"
        }
      ],
      [
        "fcmp",
        {
          "same": "none",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ]
        }
      ],
      [
        "fadd",
        {
          "mixed": true,
          "like": true,
          "dens": [
            3,
            4,
            5,
            6,
            8
          ],
          "trade": true
        }
      ]
    ],
    "slips": [
      [
        "onlyTwoParts",
        "Leaves out the two cross parts."
      ],
      [
        "forgotBringDown",
        "Loses the next digit in long division."
      ],
      [
        "addsBottoms",
        "Adds the bottoms."
      ]
    ],
    "story": "Crates of cheese, shared snacks and half-eaten cheese bars for the first week back.",
    "life": "Work out how many hours of summer break you had.",
    "joke": "Why was the multiplication table so tired? It had been set for everybody.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-02",
    "grade": 5,
    "week": 2,
    "title": "Do This First",
    "big": "Parentheses say: do this part first.",
    "can": "Work out expressions with parentheses and brackets, and turn words into an expression.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "5.OA.A.1",
      "5.OA.A.2"
    ],
    "needs": [
      "4-20",
      "3-28"
    ],
    "boards": [
      "eq",
      "bar"
    ],
    "gens": [
      [
        "expr",
        {
          "depth": 1,
          "max": 100
        }
      ],
      [
        "expr",
        {
          "depth": 2,
          "max": 200
        }
      ],
      [
        "exprwrite",
        {
          "ops": 2
        }
      ],
      [
        "expr",
        {
          "ask": "compare",
          "max": 20000
        }
      ]
    ],
    "slips": [
      [
        "leftToRight",
        "Works left to right and ignores the parentheses."
      ],
      [
        "wordsInOrder",
        "Writes 2 x 8 + 7 for \"add 8 and 7, then double it\"."
      ],
      [
        "mustSolve",
        "Thinks he must work out 3 x (921 + 58) to see it is 3 times as big."
      ]
    ],
    "story": "4 monsters each get 2 hats and 3 socks. Is it 4 x 2 + 3, or 4 x (2 + 3)?",
    "life": "Write a secret number sentence with parentheses about your family. Can someone read it?",
    "joke": "Why do numbers hug inside parentheses? They like to go first together.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          2,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-03",
    "grade": 5,
    "week": 3,
    "title": "Ten Times Up, One Tenth Down",
    "big": "Every place is ten times the place on its right and one tenth of the place on its left.",
    "can": "Explain how much a digit is worth in any place, from millions to hundredths.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "5.NBT.A.1"
    ],
    "needs": [
      "4-03",
      "4-29"
    ],
    "boards": [
      "place",
      "blocks"
    ],
    "gens": [
      [
        "tentimes",
        {
          "max": 1000000
        }
      ],
      [
        "tentimes",
        {
          "down": true,
          "max": 10000,
          "dp": 2
        }
      ],
      [
        "digitvalue",
        {
          "max": 1000,
          "dp": 2
        }
      ],
      [
        "tentimes",
        {
          "max": 1000,
          "dp": 2
        }
      ]
    ],
    "slips": [
      [
        "dotIsMirror",
        "Looks for a oneths place because the places mirror around the dot."
      ],
      [
        "wrongWay",
        "Says one tenth of 40 is 400."
      ],
      [
        "addsTen",
        "Says ten more, not ten times as much."
      ]
    ],
    "story": "A magic mirror makes things ten times bigger. The other side makes them one tenth as big.",
    "life": "Find something ten times as long as your hand, and something one tenth as long.",
    "joke": "Why did the 5 slide to the right? It wanted to lose a little weight.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-04",
    "grade": 5,
    "week": 4,
    "title": "Teeny Tiny Thousandths",
    "big": "Cut a hundredth into ten slices and you get thousandths.",
    "can": "Read, write and stretch out decimals to thousandths.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.A.3",
      "5.NBT.A.3.a",
      "5.NBT.A.1"
    ],
    "needs": [
      "5-03"
    ],
    "boards": [
      "blocks",
      "place"
    ],
    "gens": [
      [
        "place",
        {
          "dp": 2
        }
      ],
      [
        "place",
        {
          "dp": 3
        }
      ],
      [
        "expand",
        {
          "dp": 3,
          "max": 1000
        }
      ],
      [
        "numword",
        {
          "dp": 3
        }
      ]
    ],
    "slips": [
      [
        "zeroMissing",
        "Writes 0.42 for forty-two thousandths."
      ],
      [
        "wrongName",
        "Names the place by the first digit, so 0.047 is four hundredths."
      ],
      [
        "thousandsMix",
        "Mixes up thousands and thousandths."
      ]
    ],
    "story": "A bug's burp lasts 0.047 seconds. Say that number like a scientist.",
    "life": "Look for numbers with three places after the dot: gas prices, sports times, food labels.",
    "joke": "What did the thousandth say to the hundredth? You are ten times cooler than me.",
    "sprint": [
      "subcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 2,
        "zeros": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-05",
    "grade": 5,
    "week": 5,
    "title": "Close Race",
    "big": "Line up the places and compare from the left, one place at a time.",
    "can": "Compare and order decimals to thousandths.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.A.3",
      "5.NBT.A.3.b"
    ],
    "needs": [
      "5-04",
      "4-31"
    ],
    "boards": [
      "line",
      "place"
    ],
    "gens": [
      [
        "cmp",
        {
          "dp": 3,
          "pic": true
        }
      ],
      [
        "cmp",
        {
          "dp": 3,
          "mixedlength": true
        }
      ],
      [
        "order",
        {
          "dp": 3,
          "n": 4
        }
      ],
      [
        "between",
        {
          "dp": 3
        }
      ]
    ],
    "slips": [
      [
        "longerIsBigger",
        "Says 0.345 is more than 0.4 because it is longer."
      ],
      [
        "shorterIsBigger",
        "Says 0.3 is more than 0.452 because tenths are bigger."
      ],
      [
        "zeroIsLess",
        "Thinks 0.50 and 0.5 are different."
      ]
    ],
    "story": "The monster race ends at 9.58, 9.6 and 9.585 seconds. Who won? The smallest time!",
    "life": "Look up times or scores from a real race. Put the top five in order.",
    "joke": "Why did 0.5 and 0.50 get mixed up at the party? They wore the same value.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-06",
    "grade": 5,
    "week": 6,
    "title": "Round the Dot",
    "big": "Find the two friendly decimals on each side, then pick the closer one.",
    "can": "Round decimals to the nearest whole, tenth or hundredth.",
    "kind": "new",
    "unit": true,
    "strand": "decimals",
    "codes": [
      "5.NBT.A.4",
      "5.NBT.A.3"
    ],
    "needs": [
      "5-05",
      "4-05"
    ],
    "boards": [
      "line",
      "blocks"
    ],
    "gens": [
      [
        "round",
        {
          "to": 1,
          "dp": 2,
          "pic": true
        }
      ],
      [
        "round",
        {
          "to": 0.1,
          "dp": 2,
          "pic": true
        }
      ],
      [
        "round",
        {
          "to": 0.01,
          "dp": 3
        }
      ],
      [
        "round",
        {
          "to": "any",
          "dp": 2,
          "story": true,
          "max": 100
        }
      ]
    ],
    "slips": [
      [
        "roundsWrongPlace",
        "Mixes up tenths and tens."
      ],
      [
        "roundsInSteps",
        "Rounds 2.349 to 2.35, then to 2.4."
      ],
      [
        "nineTrouble",
        "Gets stuck when 3.97 goes up to 4.0."
      ]
    ],
    "story": "The bill for mud shakes is €7.86. About how many euros? About how many 10-cent coins?",
    "life": "Round every price on a receipt to the nearest euro. How close is the total?",
    "joke": "Why did 9.5 get a round of applause? It made it to 10.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "5-07",
    "grade": 5,
    "week": 7,
    "title": "Slide by Tens",
    "big": "Times ten slides every digit one place left, and divided by ten slides them one place right.",
    "can": "Multiply and divide by 10, 100 and 1,000, and read powers of ten like 10³.",
    "kind": "new",
    "unit": false,
    "strand": "number",
    "codes": [
      "5.NBT.A.2",
      "5.NBT.A.1"
    ],
    "needs": [
      "5-03",
      "5-04"
    ],
    "boards": [
      "place",
      "table"
    ],
    "gens": [
      [
        "pow10",
        {
          "ops": [
            "mul"
          ],
          "whole": true,
          "max": 1000000
        }
      ],
      [
        "pow10",
        {
          "ask": "exponent",
          "whole": true,
          "max": 1000000,
          "ops": [
            "mul"
          ]
        }
      ],
      [
        "pow10",
        {
          "ops": [
            "mul"
          ],
          "dp": 3
        }
      ],
      [
        "pow10",
        {
          "ops": [
            "mul",
            "div"
          ],
          "dp": 3
        }
      ]
    ],
    "slips": [
      [
        "addsZero",
        "Writes 3.40 for 3.4 x 10."
      ],
      [
        "expoTimes",
        "Says 10³ is 30."
      ],
      [
        "wrongWay",
        "Slides right when it should be left."
      ]
    ],
    "story": "One sip is 0.35 liters. How much for 10 monsters? 100? 1,000?",
    "life": "Find the weight of one grain, one coin or one paper by weighing 100 and dividing.",
    "joke": "Why did 10 lift weights? It wanted more power.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-08",
    "grade": 5,
    "week": 8,
    "title": "Line Up the Dots",
    "big": "Add and subtract the same places, tenths with tenths and hundredths with hundredths.",
    "can": "Add and subtract decimals to hundredths, and check with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.B.7",
      "5.NBT.A.4"
    ],
    "needs": [
      "5-04",
      "5-06",
      "4-08",
      "4-31"
    ],
    "boards": [
      "column",
      "blocks"
    ],
    "gens": [
      [
        "decadd",
        {
          "dp": 1,
          "pic": true
        }
      ],
      [
        "decadd",
        {
          "dp": 2
        }
      ],
      [
        "decsub",
        {
          "dp": 2
        }
      ],
      [
        "decsub",
        {
          "dp": 2,
          "uneven": true
        }
      ],
      [
        "readtable",
        {
          "max": 100,
          "dp": 2
        }
      ]
    ],
    "slips": [
      [
        "notLinedUp",
        "Lines up the last digits, so 4.5 + 0.25 is 0.70."
      ],
      [
        "missingPlace",
        "Does 6 - 2.35 and just brings down the 35."
      ],
      [
        "twelveTenths",
        "Adds 0.7 + 0.5 and gets 0.12."
      ]
    ],
    "story": "Blip jumped 1.45 meters, then 1.6 meters. How far in all? How much better was the second jump?",
    "life": "Add up a small shopping list. Then work out the change from 20 euros.",
    "joke": "Why do decimals line up so neatly? They follow the dots.",
    "sprint": [
      "subcol",
      {
        "digits": [
          4,
          4
        ],
        "trades": 3,
        "zeros": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-09",
    "grade": 5,
    "week": 9,
    "title": "The Two-Row Way",
    "big": "The short way to multiply uses two rows: one for the ones and one for the tens.",
    "can": "Multiply by a 2-digit number with the standard column method, and say what each row means.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "5.NBT.B.5"
    ],
    "needs": [
      "5-01",
      "4-14"
    ],
    "boards": [
      "column",
      "array"
    ],
    "gens": [
      [
        "estimate",
        {
          "op": "mul",
          "digits": [
            2,
            2
          ]
        }
      ],
      [
        "mulcol",
        {
          "ask": "rows",
          "digits": [
            2,
            2
          ]
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            2,
            2
          ],
          "how": "standard"
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            3,
            2
          ],
          "how": "standard"
        }
      ]
    ],
    "slips": [
      [
        "missingZero",
        "Forgets that the second row is tens, so the row is ten times too small."
      ],
      [
        "carryMix",
        "Uses the little trade numbers from row one again in row two."
      ],
      [
        "carryFirst",
        "Adds the traded number before multiplying."
      ]
    ],
    "story": "36 rows with 48 seats each for the burp opera. How many tickets?",
    "life": "Work out how many minutes are in a day: 24 x 60. Then in a week.",
    "joke": "Why did the second row bring a zero? To save a place for the tens.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-10",
    "grade": 5,
    "week": 10,
    "title": "Multiply Anything",
    "big": "More digits means more rows, but the steps never change.",
    "can": "Multiply bigger whole numbers easily, and catch wrong answers with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "5.NBT.B.5"
    ],
    "needs": [
      "5-09"
    ],
    "boards": [
      "column",
      "place"
    ],
    "gens": [
      [
        "mulcol",
        {
          "digits": [
            3,
            2
          ],
          "how": "standard"
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            3,
            2
          ],
          "how": "standard",
          "zeros": true
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            4,
            2
          ],
          "how": "standard"
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            3,
            3
          ],
          "how": "standard"
        }
      ]
    ],
    "slips": [
      [
        "missingZero",
        "Starts a row in the wrong place."
      ],
      [
        "zeroMiddle",
        "Skips a zero inside a number like 305."
      ],
      [
        "noCheck",
        "Does not see an answer that is ten times too big."
      ]
    ],
    "story": "A theater sells 1,250 tickets at 24 euros each. How much money is that?",
    "life": "Count the bricks or tiles in one row and one column of a big wall. Multiply.",
    "joke": "Why did the big numbers multiply so fast? They were in standard shape.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-11",
    "grade": 5,
    "week": 11,
    "title": "Guess, Then Divide",
    "big": "Dividing by a number like 21 starts with a good guess using a friendly number.",
    "can": "Divide by a 2-digit number with friendly guesses and a picture.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "5.NBT.B.6"
    ],
    "needs": [
      "5-10",
      "4-19"
    ],
    "boards": [
      "array",
      "bar"
    ],
    "gens": [
      [
        "div",
        {
          "tens": true,
          "max": 900
        }
      ],
      [
        "estimate",
        {
          "op": "div",
          "digits": [
            3,
            2
          ]
        }
      ],
      [
        "longdiv",
        {
          "how": "area",
          "digits": [
            3,
            2
          ],
          "pic": true
        }
      ],
      [
        "longdiv",
        {
          "how": "chunks",
          "digits": [
            3,
            2
          ]
        }
      ]
    ],
    "slips": [
      [
        "guessTooBig",
        "Picks too big a number and has no way to go back."
      ],
      [
        "leftoverTooBig",
        "Leaves 25 over when dividing by 21."
      ],
      [
        "roundsWrong",
        "Uses 30 for 21."
      ]
    ],
    "story": "252 monsters ride in vans that hold 21. How many vans?",
    "life": "Divide the pages of a long book by the pages you read each day. When will you finish?",
    "joke": "Why did 21 make such good friends with 20? It is close enough.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-12",
    "grade": 5,
    "week": 12,
    "title": "Pack the Box",
    "big": "Volume is how many same-size cubes it takes to fill a solid shape.",
    "can": "Find volume by packing and counting unit cubes.",
    "kind": "new",
    "unit": true,
    "strand": "measure",
    "codes": [
      "5.MD.C.3",
      "5.MD.C.3.a",
      "5.MD.C.3.b",
      "5.MD.C.4"
    ],
    "needs": [
      "3-20",
      "0-18"
    ],
    "boards": [
      "cubes",
      "array"
    ],
    "gens": [
      [
        "cubecount",
        {
          "max": 24
        }
      ],
      [
        "cubecount",
        {
          "layers": true,
          "max": 60
        }
      ],
      [
        "findgap",
        {
          "in": "cubes",
          "max": 24
        }
      ],
      [
        "cubecount",
        {
          "ask": "build",
          "max": 36
        }
      ]
    ],
    "slips": [
      [
        "onlySeen",
        "Counts only the cubes he can see."
      ],
      [
        "countsFaces",
        "Counts the squares on the outside."
      ],
      [
        "cornerTwice",
        "Counts the corner cubes more than once."
      ]
    ],
    "story": "The monster's lunch box is packed with cubes of cheese. How many fit?",
    "life": "Fill a small box with sugar cubes or blocks. Guess first, then count by layers.",
    "joke": "Why was the cube so good at packing? It thinks inside the box.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 12
  },
  {
    "id": "5-13",
    "grade": 5,
    "week": 13,
    "title": "Length, Width, Height",
    "big": "Multiply the bottom layer by the number of layers.",
    "can": "Find the volume of a box with length x width x height, or bottom area x height.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "5.MD.C.5",
      "5.MD.C.5.a",
      "5.MD.C.5.b",
      "5.MD.C.4"
    ],
    "needs": [
      "5-12",
      "4-18"
    ],
    "boards": [
      "cubes",
      "table"
    ],
    "gens": [
      [
        "volbox",
        {
          "max": 100,
          "pic": true
        }
      ],
      [
        "volbox",
        {
          "from": "base",
          "max": 300
        }
      ],
      [
        "volbox",
        {
          "hide": "side",
          "max": 200
        }
      ],
      [
        "volbox",
        {
          "story": true,
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "addsSides",
        "Adds the three sides."
      ],
      [
        "areaOnly",
        "Multiplies two sides and forgets the height."
      ],
      [
        "wrongUnits",
        "Writes square meters, not cubic meters."
      ]
    ],
    "story": "A tank is 5 meters long, 3 meters wide and 2 meters high. How much water for the baby whale toy?",
    "life": "Measure a cereal box in whole centimeters. About how many cubic centimeters is it?",
    "joke": "Why did the box win the talent show? It had real depth.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          2,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-14",
    "grade": 5,
    "week": 14,
    "title": "Long Division, Big Boss",
    "big": "Guess, multiply, subtract, bring down, and do it again.",
    "can": "Divide up to 4 digits by 2 digits, and check by multiplying.",
    "kind": "new",
    "unit": false,
    "strand": "muldiv",
    "codes": [
      "5.NBT.B.6"
    ],
    "needs": [
      "5-11"
    ],
    "boards": [
      "column",
      "table"
    ],
    "gens": [
      [
        "longdiv",
        {
          "digits": [
            3,
            2
          ]
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            4,
            2
          ]
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            4,
            2
          ],
          "rem": true,
          "zeros": true
        }
      ],
      [
        "divrem",
        {
          "story": true,
          "max": 9999,
          "by": 2
        }
      ]
    ],
    "slips": [
      [
        "zeroDropped",
        "Forgets the zero in the answer when nothing can be shared."
      ],
      [
        "forgotBringDown",
        "Brings down two digits at once."
      ],
      [
        "noCheck",
        "Does not multiply back to check."
      ]
    ],
    "story": "4,368 crayons go into boxes of 24. How many boxes?",
    "life": "How many days old are you? How many weeks is that? How many 28-day months?",
    "joke": "Why is long division like a good burp? It takes a few steps and then you feel better.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-15",
    "grade": 5,
    "week": 15,
    "title": "Same-Size Pieces, Please",
    "big": "You can only add or take away pieces of the same size, so cut them to match first.",
    "can": "Add and subtract fractions with different bottom numbers.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.A.1"
    ],
    "needs": [
      "5-01",
      "4-09"
    ],
    "boards": [
      "fbar",
      "array"
    ],
    "gens": [
      [
        "fequiv",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "ask": "pair",
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "like": false,
          "dens": [
            2,
            4,
            8
          ],
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      [
        "fsub",
        {
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "fadd",
        {
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "past1": true
        }
      ]
    ],
    "slips": [
      [
        "addsBottoms",
        "Adds tops and bottoms, so 1/2 + 1/3 comes out as 2/5."
      ],
      [
        "onlyBottom",
        "Changes the bottom number and leaves the top alone."
      ],
      [
        "multipliedAlways",
        "Uses a huge bottom number and gets lost in it."
      ]
    ],
    "story": "Half a pizza and a third of a pizza. Cut them to match, then count the slices.",
    "life": "Pour 1/2 cup and 1/3 cup of water together. How full is it? Check with math.",
    "joke": "Why could 1/2 and 1/3 not dance together? They had different steps. Sixths helped.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-16",
    "grade": 5,
    "week": 16,
    "title": "Mixed Number Trade-Up",
    "big": "Match the pieces, add or take away, and trade a whole when you need to.",
    "can": "Add and subtract mixed numbers with different bottom numbers.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.A.1"
    ],
    "needs": [
      "5-15",
      "4-26"
    ],
    "boards": [
      "fbar",
      "line"
    ],
    "gens": [
      [
        "fadd",
        {
          "mixed": true,
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "trade": false,
          "pic": true
        }
      ],
      [
        "fadd",
        {
          "mixed": true,
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "trade": true
        }
      ],
      [
        "fsub",
        {
          "mixed": true,
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "trade": false
        }
      ],
      [
        "fsub",
        {
          "mixed": true,
          "like": false,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "trade": true
        }
      ]
    ],
    "slips": [
      [
        "smallFromBig",
        "Turns the fractions around to dodge the trade."
      ],
      [
        "tradesTen",
        "Trades a whole for 10 pieces and not for the bottom number."
      ],
      [
        "forgotBroken",
        "Breaks a whole but forgets there is one less."
      ]
    ],
    "story": "3 1/4 jugs of goo, and the monster drank 1 2/3. How much is left?",
    "life": "Measure two shoelaces to the quarter and eighth centimeter. How much longer is one?",
    "joke": "Why did the whole number break? It was asked for a few more pieces.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-17",
    "grade": 5,
    "week": 17,
    "title": "Does That Make Sense?",
    "big": "Use 0, 1/2 and 1 to guess first, and you will catch silly answers.",
    "can": "Solve fraction stories with adding and subtracting, and check them with a guess.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.A.2"
    ],
    "needs": [
      "5-16",
      "4-22",
      "4-32"
    ],
    "boards": [
      "bar",
      "line"
    ],
    "gens": [
      [
        "fguess",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            12
          ]
        }
      ],
      [
        "fguess",
        {
          "ask": "silly",
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "add",
            "sub"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "add",
            "sub"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "mixed": true,
          "steps": 2
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/8",
          "max": 3,
          "ask": [
            "difference"
          ]
        }
      ]
    ],
    "slips": [
      [
        "addsBottoms",
        "Says 2/5 + 1/2 is 3/7, which is less than the half he started with."
      ],
      [
        "noCheck",
        "Does not notice a total smaller than one of its parts."
      ],
      [
        "grabAndAdd",
        "Adds when the story asks how much more."
      ]
    ],
    "story": "Blip says 2/5 + 1/2 = 3/7. But 3/7 is less than a half! What went wrong?",
    "life": "Mix a drink or some paint with fraction parts. Guess the total before you measure.",
    "joke": "Why was 1/2 such a good judge? It never went too far either way.",
    "sprint": [
      "mul",
      {
        "tables": [
          6,
          7,
          8,
          9
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-18",
    "grade": 5,
    "week": 18,
    "title": "Treasure Grid",
    "big": "Go across first, then up. One dot tells two facts at once.",
    "can": "Find, name and plot points on a grid, and say what a point means in a story.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "5.G.A.1",
      "5.G.A.2"
    ],
    "needs": [
      "3-26",
      "4-06"
    ],
    "boards": [
      "grid",
      "table"
    ],
    "gens": [
      [
        "plot",
        {
          "max": 5
        }
      ],
      [
        "readpoint",
        {
          "max": 10
        }
      ],
      [
        "readpoint",
        {
          "story": true,
          "max": 20
        }
      ],
      [
        "tableplot",
        {
          "max": 20
        }
      ]
    ],
    "slips": [
      [
        "swapsXY",
        "Goes up first and then across."
      ],
      [
        "startsAtOne",
        "Starts counting at 1 and not at the corner, zero."
      ],
      [
        "badScale",
        "Reads each line as 1 when each line is 2 or 5."
      ]
    ],
    "story": "The treasure is buried at (4, 7). Dig in the right spot, or you will find old socks.",
    "life": "Make a map of your room on squared paper. Hide a toy and give its two numbers.",
    "joke": "Why did the point get lost? It went up before it went across.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          2,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 12
  },
  {
    "id": "5-19",
    "grade": 5,
    "week": 19,
    "title": "Share 3 Pies with 4 Friends",
    "big": "A fraction is a dividing problem: 3 ÷ 4 is 3/4.",
    "can": "Solve sharing stories where the answer is a fraction or a mixed number.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.3"
    ],
    "needs": [
      "4-16",
      "4-25",
      "3-07"
    ],
    "boards": [
      "fcircle",
      "bar"
    ],
    "gens": [
      [
        "fasdivide",
        {
          "max": 10,
          "pic": true
        }
      ],
      [
        "fasdivide",
        {
          "max": 20
        }
      ],
      [
        "fasdivide",
        {
          "mixed": true,
          "max": 60
        }
      ],
      [
        "fasdivide",
        {
          "mixed": true,
          "story": true,
          "max": 60
        }
      ]
    ],
    "slips": [
      [
        "divideFlip",
        "Says 3 ÷ 4 is 4/3."
      ],
      [
        "cannotShare",
        "Says 3 cannot be shared by 4 because it is too small."
      ],
      [
        "leftoverAnswer",
        "Says 13 ÷ 4 is 3 with 1 left and does not split the last one."
      ]
    ],
    "story": "3 mud pies and 4 monsters. Cut them so everybody gets the same.",
    "life": "Share 3 crackers or tortillas fairly among 4 plates. What fraction does each get?",
    "joke": "Why did the last pie not get left over? The monsters split it. Then they split.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-20",
    "grade": 5,
    "week": 20,
    "title": "A Part of the Pack",
    "big": "2/3 of 12 means cut 12 into 3 equal parts and take 2 of them.",
    "can": "Find a fraction of a whole number, even when the answer is a fraction.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.4",
      "5.NF.B.4.a"
    ],
    "needs": [
      "5-19",
      "4-28"
    ],
    "boards": [
      "groups",
      "bar"
    ],
    "gens": [
      [
        "fof",
        {
          "set": true,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "max": 40,
          "pic": true
        }
      ],
      [
        "fof",
        {
          "set": true,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "max": 60
        }
      ],
      [
        "fof",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "max": 12
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "mul"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "stopsAtOnePart",
        "Finds 1/3 of 12 and stops, when it asks for 2/3."
      ],
      [
        "divideByTop",
        "Divides by the top number and multiplies by the bottom."
      ],
      [
        "addsInstead",
        "Adds the fraction to the whole number."
      ]
    ],
    "story": "2/3 of the 24 monsters wear hats. How many hats is that?",
    "life": "Find 3/4 of the forks in the drawer or 2/3 of the stairs.",
    "joke": "Why did 2/3 of the class laugh? The other third was still doing the math.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          3,
          1
        ],
        "rem": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-21",
    "grade": 5,
    "week": 21,
    "title": "A Piece of a Piece",
    "big": "Half of a third is a smaller piece, and you can see it by cutting both ways.",
    "can": "Multiply a fraction by a fraction, and show it as part of a rectangle.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.4",
      "5.NF.B.4.a",
      "5.NF.B.4.b"
    ],
    "needs": [
      "5-20",
      "3-21"
    ],
    "boards": [
      "array",
      "fbar"
    ],
    "gens": [
      [
        "fmul",
        {
          "area": true,
          "dens": [
            2,
            3,
            4
          ],
          "pic": true
        }
      ],
      [
        "fmul",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6
          ],
          "tops": "unit"
        }
      ],
      [
        "fmul",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ]
        }
      ],
      [
        "fmul",
        {
          "area": true,
          "ask": "tile",
          "dens": [
            2,
            3,
            4,
            5
          ]
        }
      ]
    ],
    "slips": [
      [
        "needsSameBottom",
        "Changes the bottoms to match first, as if adding."
      ],
      [
        "multiplyGrows",
        "Does not trust an answer that is smaller than both numbers."
      ],
      [
        "countsColored",
        "Uses all the shaded parts, not just the double-shaded ones."
      ]
    ],
    "story": "3/4 of the garden is mud, and 2/3 of the mud has worms. What part is wormy mud?",
    "life": "Fold a paper in thirds one way and in half the other way. What is each box?",
    "joke": "Why did half of a third eat so little? It was only a sixth hungry.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-22",
    "grade": 5,
    "week": 22,
    "title": "Grow It, Shrink It",
    "big": "Times more than 1 makes it grow, times less than 1 makes it shrink, and times 1 leaves it alone.",
    "can": "Tell if an answer will be bigger or smaller without working it out.",
    "kind": "new",
    "unit": false,
    "strand": "algebra",
    "codes": [
      "5.NF.B.5",
      "5.NF.B.5.a",
      "5.NF.B.5.b",
      "5.OA.A.2"
    ],
    "needs": [
      "5-21",
      "5-02",
      "4-21"
    ],
    "boards": [
      "line",
      "fbar"
    ],
    "gens": [
      [
        "growshrink",
        {
          "dens": [
            2,
            3,
            4,
            5,
            8
          ],
          "pic": true
        }
      ],
      [
        "growshrink",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "big": true
        }
      ],
      [
        "growshrink",
        {
          "ask": "order",
          "n": 3
        }
      ],
      [
        "growshrink",
        {
          "by": 1,
          "dens": [
            2,
            3,
            4,
            5
          ]
        }
      ]
    ],
    "slips": [
      [
        "multiplyGrows",
        "Says multiplying always makes a number bigger."
      ],
      [
        "topOverOne",
        "Thinks 4/4 makes a number bigger because 4 is big."
      ],
      [
        "mustSolve",
        "Works it all out when he could just look."
      ]
    ],
    "story": "The shrink ray is set to 3/4 and the grow ray to 5/4. What happens to Blip?",
    "life": "Draw a stick monster. Draw it again at half size and at one and a half size.",
    "joke": "Why was 3/4 a bad zoo keeper? Everything it touched got smaller.",
    "sprint": [
      "div",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-23",
    "grade": 5,
    "week": 23,
    "title": "Tiny Shares",
    "big": "Sharing a small piece makes even smaller pieces.",
    "can": "Divide a unit fraction by a whole number, like 1/3 ÷ 4.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.7",
      "5.NF.B.7.a"
    ],
    "needs": [
      "5-19",
      "5-21"
    ],
    "boards": [
      "fbar",
      "fcircle"
    ],
    "gens": [
      [
        "fdivwhole",
        {
          "dens": [
            2,
            3,
            4
          ],
          "by": [
            2,
            3,
            4
          ],
          "pic": true
        }
      ],
      [
        "fdivwhole",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6
          ],
          "by": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      [
        "fdivwhole",
        {
          "ask": "check",
          "dens": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "divwhole"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6
          ]
        }
      ]
    ],
    "slips": [
      [
        "dividesBottom",
        "Divides the bottom, so 1/4 ÷ 2 comes out as 1/2."
      ],
      [
        "flipsAnswer",
        "Gives 4/3 for 1/3 ÷ 4."
      ],
      [
        "flipsOrder",
        "Works out 4 ÷ 1/3 when it asks for 1/3 ÷ 4."
      ]
    ],
    "story": "1/2 kilogram of chocolate, 3 monsters. How much does each one get?",
    "life": "Fold a paper in half. Share that half into 3 equal parts. What part of the whole is one?",
    "joke": "How do you share a third of a cookie with four friends? Very carefully.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          4,
          1
        ],
        "rem": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-24",
    "grade": 5,
    "week": 24,
    "title": "The Shape Family Tree",
    "big": "If something is true for a whole family of shapes, it is true for every shape inside it.",
    "can": "Sort flat shapes into a family tree and explain where each belongs.",
    "kind": "new",
    "unit": true,
    "strand": "geometry",
    "codes": [
      "5.G.B.3",
      "5.G.B.4"
    ],
    "needs": [
      "4-30",
      "3-06"
    ],
    "boards": [
      "shapes",
      "cards"
    ],
    "gens": [
      [
        "shapeclue",
        {
          "of": [
            "quads"
          ],
          "n": 5
        }
      ],
      [
        "alwaystrue",
        {
          "topic": "quads"
        }
      ],
      [
        "shapesort",
        {
          "by": "family",
          "n": 6
        }
      ],
      [
        "alwaystrue",
        {
          "topic": "all"
        }
      ]
    ],
    "slips": [
      [
        "squareNotRectangle",
        "Says a square is not a rectangle."
      ],
      [
        "worksBackwards",
        "Thinks every rectangle must be a square."
      ],
      [
        "looksOnly",
        "Sorts by how it looks and not by the rule."
      ]
    ],
    "story": "Is every square invited to the rhombus party? Is every rhombus invited to the square party?",
    "life": "Make a family tree of vehicles, pets or snacks. Then make one for four-sided shapes.",
    "joke": "Why did the square go to so many parties? It was in everybody's family.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          4,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 12
  },
  {
    "id": "5-25",
    "grade": 5,
    "week": 25,
    "title": "How Many Fit?",
    "big": "4 ÷ 1/5 asks how many fifths fit inside 4.",
    "can": "Divide a whole number by a unit fraction, and solve stories with both kinds of dividing.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.7",
      "5.NF.B.7.b",
      "5.NF.B.7.c"
    ],
    "needs": [
      "5-23",
      "3-08"
    ],
    "boards": [
      "line",
      "fbar"
    ],
    "gens": [
      [
        "wholedivf",
        {
          "dens": [
            2,
            3,
            4,
            5
          ],
          "max": 6,
          "pic": true
        }
      ],
      [
        "wholedivf",
        {
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8,
            10
          ],
          "max": 12
        }
      ],
      [
        "whichop",
        {
          "ops": [
            "divwhole",
            "wholediv"
          ],
          "dens": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "divwhole",
            "wholediv"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ]
    ],
    "slips": [
      [
        "divideShrinks",
        "Thinks dividing always makes a smaller number."
      ],
      [
        "flipsOrder",
        "Divides the wrong way around."
      ],
      [
        "multipliesInstead",
        "Finds 1/5 of 4 and does not count how many fifths fit."
      ]
    ],
    "story": "2 cups of raisins, with 1/3 cup in each bag. How many bags?",
    "life": "How many 1/4 cup scoops fill a 2 cup jar? Guess, do it, then write it.",
    "joke": "Why did 4 ÷ 1/5 get so big? All its little pieces showed up.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-26",
    "grade": 5,
    "week": 26,
    "title": "Decimal Times",
    "big": "Tenths times tenths makes hundredths, so guess the size before you place the dot.",
    "can": "Multiply a decimal by a whole number and tenths by tenths, and explain where the dot goes.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.B.7",
      "5.NBT.A.2"
    ],
    "needs": [
      "5-08",
      "5-10",
      "5-21",
      "4-35"
    ],
    "boards": [
      "array",
      "blocks"
    ],
    "gens": [
      [
        "decmul",
        {
          "kind": "whole",
          "dp": 1,
          "pic": true
        }
      ],
      [
        "decmul",
        {
          "kind": "whole",
          "dp": 2
        }
      ],
      [
        "decmul",
        {
          "kind": "tenths",
          "dp": 1,
          "pic": true
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 100,
          "ops": [
            "mul"
          ]
        }
      ]
    ],
    "slips": [
      [
        "dotsLineUp",
        "Lines up the dots as if adding."
      ],
      [
        "tenthsTimesTenths",
        "Says 0.3 x 0.2 is 0.6."
      ],
      [
        "multiplyGrows",
        "Expects 0.5 x 8 to be more than 8."
      ]
    ],
    "story": "Goo costs €2.40 a kilogram. How much for 3 kilograms? For half a kilogram?",
    "life": "Find the price of one thing and work out the cost of 4, then of 2 and a half.",
    "joke": "Why did the dot move over? It was making room for hundredths.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-27",
    "grade": 5,
    "week": 27,
    "title": "Dots on Both Sides",
    "big": "Multiply like whole numbers, then let a smart guess place the dot.",
    "can": "Multiply two decimals like 4.1 x 2.9 on paper and put the dot in the right spot.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.B.7",
      "5.NBT.B.5"
    ],
    "needs": [
      "5-26",
      "5-10",
      "5-06"
    ],
    "boards": [
      "column",
      "array"
    ],
    "gens": [
      [
        "decmul",
        {
          "ask": "placedot",
          "dp": 2
        }
      ],
      [
        "decmul",
        {
          "kind": "tenths",
          "dp": 2
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            2,
            2
          ],
          "how": "standard"
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 200,
          "ops": [
            "mul"
          ]
        }
      ]
    ],
    "slips": [
      [
        "dotByLooks",
        "Puts the dot where it looks nice, without a guess."
      ],
      [
        "countsOneDot",
        "Counts the digits behind only one of the dots."
      ],
      [
        "zeroDropped",
        "Reads 0.420 as more than 0.42."
      ]
    ],
    "story": "A cave wall is 4.1 meters by 2.9 meters. How much burp-green paint does Gloopzilla need?",
    "life": "Measure a table in meters, like 1.5 by 0.8. Guess how much it covers, then multiply.",
    "joke": "What did the dot say to the big number? Scoot over, that is my seat!",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-28",
    "grade": 5,
    "week": 28,
    "title": "Decimal Shares",
    "big": "Share the wholes, trade them for tenths, and keep sharing.",
    "can": "Share a decimal between 2 to 9, trading wholes for tenths and tenths for hundredths.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.B.7"
    ],
    "needs": [
      "5-26",
      "5-14"
    ],
    "boards": [
      "blocks",
      "line"
    ],
    "gens": [
      [
        "decdiv",
        {
          "kind": "bywhole",
          "dp": 1,
          "pic": true
        }
      ],
      [
        "decdiv",
        {
          "kind": "bywhole",
          "dp": 2
        }
      ],
      [
        "longdiv",
        {
          "digits": [
            4,
            1
          ]
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 100,
          "ops": [
            "div"
          ]
        }
      ]
    ],
    "slips": [
      [
        "dotLost",
        "Forgets to put the dot in the answer."
      ],
      [
        "stopsAtWholes",
        "Stops when the wholes are shared, and drops the rest."
      ],
      [
        "zeroDropped",
        "Writes 2.5 for 2.05."
      ]
    ],
    "story": "4 monsters split a €9.40 bill. How much does each one pay?",
    "life": "Find the price of one item in a pack: divide the pack price by how many.",
    "joke": "Why did the euro split so nicely? It had a lot of common cents.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          3,
          2
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-29",
    "grade": 5,
    "week": 29,
    "title": "How Many Dimes Fit?",
    "big": "Dividing by a small decimal asks how many fit, so count both numbers in tenths or hundredths.",
    "can": "Divide by tenths and hundredths by counting both numbers in the same small unit.",
    "kind": "new",
    "unit": false,
    "strand": "decimals",
    "codes": [
      "5.NBT.B.7"
    ],
    "needs": [
      "5-28",
      "5-25"
    ],
    "boards": [
      "line",
      "table"
    ],
    "gens": [
      [
        "decdiv",
        {
          "kind": "bytenths",
          "dp": 1,
          "pic": true
        }
      ],
      [
        "decdiv",
        {
          "kind": "any",
          "dp": 2
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 200,
          "ops": [
            "div"
          ]
        }
      ]
    ],
    "slips": [
      [
        "divideShrinks",
        "Thinks 6 ÷ 0.5 must be less than 6."
      ],
      [
        "oneDotOnly",
        "Moves the dot in one number and not in the other."
      ]
    ],
    "story": "Meatballs cost €0.30 each and Blip has €1.20. How many can he buy?",
    "life": "Stack 10-cent coins to make €1.50. How many is that? Try it again with 5-cent coins.",
    "joke": "Why do 10-cent coins make such good friends? They always fit in.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          3,
          2
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-30",
    "grade": 5,
    "week": 30,
    "title": "Two Rules, One Graph",
    "big": "Two patterns that start together can be linked, and a graph shows the link.",
    "can": "Make two patterns from two rules, find how they are linked, and graph the pairs.",
    "kind": "new",
    "unit": true,
    "strand": "algebra",
    "codes": [
      "5.OA.B.3",
      "5.G.A.2"
    ],
    "needs": [
      "4-12",
      "5-18"
    ],
    "boards": [
      "table",
      "grid"
    ],
    "gens": [
      [
        "twopatterns",
        {
          "max": 60
        }
      ],
      [
        "twopatterns",
        {
          "ask": "link",
          "max": 60
        }
      ],
      [
        "twopatterns",
        {
          "max": 60,
          "graph": true
        }
      ],
      [
        "twopatterns",
        {
          "ask": "later",
          "max": 200
        }
      ]
    ],
    "slips": [
      [
        "looksDownOnly",
        "Sees each pattern but not how the two go together."
      ],
      [
        "swapsXY",
        "Writes the pairs backwards."
      ],
      [
        "linkIsAdd",
        "Says \"it is 3 more\" when it is 2 times as much each time."
      ]
    ],
    "story": "Blip saves 3 coins a day, Zog saves 6. What do you notice every single day?",
    "life": "Make a table of legs and wheels for 1 to 6 dogs and cars. Graph it. What do you see?",
    "joke": "Why did the two patterns dance so well? They kept in step.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          4,
          2
        ],
        "rem": true
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-31",
    "grade": 5,
    "week": 31,
    "title": "Mixed Number Feast",
    "big": "Turn a mixed number into pieces, or split the rectangle into parts, then multiply.",
    "can": "Solve real problems that multiply mixed numbers, and find areas with fraction sides.",
    "kind": "new",
    "unit": false,
    "strand": "fractions",
    "codes": [
      "5.NF.B.6",
      "5.NF.B.4.b",
      "5.NF.B.5"
    ],
    "needs": [
      "5-21",
      "5-22",
      "4-25"
    ],
    "boards": [
      "array",
      "bar"
    ],
    "gens": [
      [
        "fmul",
        {
          "mixed": true,
          "dens": [
            2,
            3,
            4,
            5
          ],
          "one": true
        }
      ],
      [
        "fmul",
        {
          "mixed": true,
          "dens": [
            2,
            3,
            4,
            5
          ]
        }
      ],
      [
        "fmul",
        {
          "mixed": true,
          "area": true,
          "dens": [
            2,
            3,
            4
          ]
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "mul"
          ],
          "mixed": true,
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ]
        }
      ],
      [
        "growshrink",
        {
          "dens": [
            2,
            3,
            4,
            5
          ]
        }
      ]
    ],
    "slips": [
      [
        "onlyTwoParts",
        "Multiplies wholes by wholes and pieces by pieces, and misses the cross parts."
      ],
      [
        "multiplyGrows",
        "Expects every product to be bigger."
      ],
      [
        "sticksTogether",
        "Turns 2 1/2 into 21/2."
      ]
    ],
    "story": "One batch needs 1 1/2 cups of slime. How much for 2 1/2 batches?",
    "life": "Make a recipe one and a half times as big. Write the new amounts.",
    "joke": "Why did 1 1/2 bring a friend to dinner? To go halves on the bill.",
    "sprint": [
      "mul",
      {
        "max": 100
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-32",
    "grade": 5,
    "week": 32,
    "title": "Switch the Unit",
    "big": "Going to a smaller unit you multiply, and going to a bigger unit you divide.",
    "can": "Change units both ways, like 5 cm into 0.05 m, and solve longer problems with them.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "5.MD.A.1",
      "5.NBT.A.2"
    ],
    "needs": [
      "5-07",
      "4-24",
      "5-28"
    ],
    "boards": [
      "table",
      "line"
    ],
    "gens": [
      [
        "convert",
        {
          "dir": "smaller",
          "pairs": [
            "m-cm",
            "kg-g",
            "ft-in",
            "hr-min"
          ],
          "max": 100
        }
      ],
      [
        "convert",
        {
          "dir": "bigger",
          "pairs": [
            "cm-m",
            "g-kg",
            "ml-l"
          ],
          "dp": 3
        }
      ],
      [
        "convert",
        {
          "dir": "any",
          "pairs": [
            "ft-yd",
            "in-ft",
            "oz-lb",
            "min-hr",
            "cup-gal"
          ],
          "max": 200
        }
      ],
      [
        "measurestory",
        {
          "of": [
            "length",
            "weight",
            "liquid",
            "time"
          ],
          "convert": true,
          "steps": 2,
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "wrongWay",
        "Multiplies when going to a bigger unit."
      ],
      [
        "tenOfAll",
        "Uses 100 for everything, even centimeters and minutes."
      ],
      [
        "timeLikeHundred",
        "Writes 1 hour 30 minutes as 1.30 hours."
      ]
    ],
    "story": "The whale toy is 350 cm long and the box is 3.2 meters. Will it fit?",
    "life": "Find your height in centimeters, then in feet and centimeters, then in centimeters and meters.",
    "joke": "Why did the centimeter feel small? It was only a hundredth of the team.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-33",
    "grade": 5,
    "week": 33,
    "title": "Even It Out",
    "big": "If you pour everything together and share it evenly, everybody gets the same amount.",
    "can": "Make a line plot with fractions, and use it to find totals and fair shares.",
    "kind": "new",
    "unit": false,
    "strand": "data",
    "codes": [
      "5.MD.B.2",
      "5.NF.A.2",
      "5.NF.B.3"
    ],
    "needs": [
      "4-32",
      "5-17",
      "5-19"
    ],
    "boards": [
      "graph",
      "jugs"
    ],
    "gens": [
      [
        "lineplotmake",
        {
          "step": "1/8",
          "max": 2,
          "n": 10
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/8",
          "max": 3,
          "ask": [
            "total"
          ]
        }
      ],
      [
        "lineplotread",
        {
          "step": "1/8",
          "max": 3,
          "ask": [
            "difference",
            "copies"
          ]
        }
      ],
      [
        "evenout",
        {
          "step": "1/8",
          "max": 2,
          "n": 5
        }
      ]
    ],
    "slips": [
      [
        "onceEach",
        "Adds each amount once, even when there are three marks on it."
      ],
      [
        "middleSpot",
        "Picks the middle of the line, not the fair share."
      ],
      [
        "unevenLine",
        "Spaces halves, fourths and eighths all the same."
      ]
    ],
    "story": "Five cups of goo have different amounts. Pour them level. How much is in each cup now?",
    "life": "Fill 4 glasses to different heights. Make them level. Can you work it out first?",
    "joke": "Why did the cups get along? They evened things out.",
    "sprint": [
      "longdiv",
      {
        "digits": [
          4,
          2
        ]
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-34",
    "grade": 5,
    "week": 34,
    "title": "Two Boxes, One Castle",
    "big": "Cut a strange solid into boxes, find each volume, and add.",
    "can": "Find the volume of an L-shaped solid made from two boxes.",
    "kind": "new",
    "unit": false,
    "strand": "measure",
    "codes": [
      "5.MD.C.5.c",
      "5.MD.C.5",
      "5.MD.C.5.b",
      "5.MD.C.3"
    ],
    "needs": [
      "5-13",
      "3-22"
    ],
    "boards": [
      "cubes",
      "eq"
    ],
    "gens": [
      [
        "volbox",
        {
          "max": 300
        }
      ],
      [
        "volparts",
        {
          "max": 200,
          "pic": true
        }
      ],
      [
        "volparts",
        {
          "max": 500
        }
      ],
      [
        "volparts",
        {
          "story": true,
          "max": 1000
        }
      ]
    ],
    "slips": [
      [
        "countsTwice",
        "Counts the shared corner in both boxes."
      ],
      [
        "wrongSide",
        "Uses the whole length for both parts."
      ],
      [
        "multipliesParts",
        "Multiplies the two volumes together."
      ]
    ],
    "story": "The castle is a tall tower on a wide base. How many blocks of stone do we need?",
    "life": "Build a two-part castle from blocks or boxes. Work out its volume, then count.",
    "joke": "Why did the two boxes move in together? More room for everybody.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          4,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-35",
    "grade": 5,
    "week": 35,
    "title": "Run a Snack Shop",
    "big": "Money math is decimal math: what comes in, take away what goes out.",
    "can": "Use all four operations with money to plan costs, prices and what is left over.",
    "kind": "new",
    "unit": false,
    "strand": "money",
    "codes": [
      "5.NBT.B.7",
      "5.OA.A.1",
      "5.NBT.B.5"
    ],
    "needs": [
      "5-02",
      "5-28",
      "5-10"
    ],
    "boards": [
      "coins",
      "table"
    ],
    "gens": [
      [
        "moneystory",
        {
          "unit": "both",
          "max": 200,
          "ops": [
            "add",
            "sub"
          ]
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 500,
          "ops": [
            "mul"
          ]
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "max": 500,
          "ops": [
            "div"
          ]
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "steps": 3,
          "max": 500
        }
      ]
    ],
    "slips": [
      [
        "dotLost",
        "Turns €3.05 into €3.50 or €35."
      ],
      [
        "forgotCost",
        "Counts all the money that came in as money he keeps."
      ],
      [
        "signMix",
        "Subtracts when more came in."
      ]
    ],
    "story": "Mud pies cost 85 cents to make and sell for €2.25. What do you keep if you sell 40?",
    "life": "Plan a real lemonade or snack stand: cost, price, and what you keep.",
    "joke": "Why did the monster open a snack shop? He was already the best customer.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          3,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 11
  },
  {
    "id": "5-36",
    "grade": 5,
    "week": 36,
    "title": "Build a Monster Island",
    "big": "Show what you know by planning an island with everything you learned.",
    "can": "Use fractions, decimals, volume, grids and long problems together in one project.",
    "kind": "project",
    "unit": true,
    "strand": "algebra",
    "codes": [
      "5.NBT.B.5",
      "5.NBT.B.6",
      "5.NBT.B.7",
      "5.NF.A.2",
      "5.NF.B.6",
      "5.NF.B.7.c",
      "5.MD.A.1",
      "5.MD.C.5.b",
      "5.G.A.2"
    ],
    "needs": [
      "5-14",
      "5-17",
      "5-31",
      "5-25",
      "5-24",
      "5-32",
      "5-33",
      "5-34",
      "5-30",
      "5-35"
    ],
    "boards": [
      "grid",
      "cubes"
    ],
    "gens": [
      [
        "plot",
        {
          "max": 10
        }
      ],
      [
        "volparts",
        {
          "story": true,
          "max": 1000
        }
      ],
      [
        "fstory",
        {
          "ops": [
            "add",
            "sub",
            "mul"
          ],
          "dens": [
            2,
            3,
            4,
            5,
            6,
            8
          ],
          "mixed": true
        }
      ],
      [
        "moneystory",
        {
          "unit": "both",
          "steps": 3,
          "max": 1000
        }
      ],
      [
        "mulcol",
        {
          "digits": [
            4,
            2
          ],
          "how": "standard"
        }
      ]
    ],
    "slips": [
      [
        "swapsXY",
        "Plots the lighthouse in the ocean by going up first."
      ],
      [
        "noCheck",
        "Does not guess first, so a silly answer slips by."
      ],
      [
        "wrongUnits",
        "Mixes square and cubic units."
      ]
    ],
    "story": "Map the island, fill the pool, feed 1,250 monsters and stay under budget.",
    "life": "Draw your island on squared paper, build one part from boxes, and give a grown-up the tour.",
    "joke": "What do you call a monster who finished six years of math? Doctor Burp.",
    "sprint": [
      "mulcol",
      {
        "digits": [
          4,
          2
        ],
        "how": "standard"
      }
    ],
    "minutes": 12
  }
];
