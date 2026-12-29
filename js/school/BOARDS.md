# Boards: the pictures you can touch
Made by `node test/school_docs.mjs` from the code. Do not edit by hand.

A **spec** is plain JSON. `k` names the kind, the other fields say what is on it. Use it anywhere a `b` is asked for.

```js
import { board, checkSpec, fits } from './js/school/boards.js';
checkSpec({ k: 'tens', n: 8 });            // [] when it is fine, or a list of what is wrong in plain words
const b = board(element, { k: 'tens', n: 8, loose: 5 });
b.set({ k: 'tens', n: 10, b: 2, loose: 3 }); // same kind: every piece slides to its new place
b.set({ k: 'eq', t: '10 + 3 = 13' });       // other kind: swaps
b.flash('ones');                            // make a part jump (part names below)
b.read(); b.state;                          // what is on it now
b.on((state, spec) => {});                  // called after every touch
b.lock(true); b.type('7'); b.type('back'); b.blanks; b.full; b.destroy();
fits(b.read(), { t: 3, o: 8 });             // true when every named part matches. { any: [..] } allows several, null in a list means "do not care"
```

Rules that hold for every kind
1. `cap`: a line under the picture (90 letters at most). `title`: a line above it. Both draw 3/4 as a stacked fraction, 10^3 with a small raised 3, and □ as an empty box.
2. `hands`: leave it out for a picture that is only for show. Give the name of a hands-on way (below), or `true` for the first one, and he can touch it.
3. When two learn steps use the same kind, the second one **moves** out of the first. Keep the kind and change one thing: 3 tens 18 ones to 4 tens 8 ones makes ten cubes fly together into a ten.
4. Steps with `do`: `{ "say": "...", "b": <spec with hands>, "do": { "ask": "Make 38", "want": { "t": 3, "o": 8 } } }`. `want` names only the parts of the state that matter.
5. Colours: blue, orange, green, grape, pink, teal, yellow, red, white, grey, brown.
6. Things: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot.
7. Shapes: triangle, right_triangle, tall_triangle, obtuse_triangle, odd_triangle, square, rectangle, rhombus, trapezoid, parallelogram, kite, quad, pentagon, hexagon, octagon, arrow, ell, circle, oval, semicircle, quarter, heart, open, wavy, cube, box, sphere, cylinder, cone, pyramid, prism, point, line, segment, ray, parallel, perpendicular, crossing, acute, right_angle, obtuse, straight.

Which kind for what
- counting: pic, tens, where, and dots (a quick look)
- sorting and comparing: bins, match
- adding: tens, line, bonds, blocks, column, bar
- place value: blocks, place, chart
- equal groups: groups, array, bar
- fractions: fbar, fcircle, cut, line, array (frac)
- decimals: blocks (dec), place, line
- measuring: ruler, clock, coins, jugs, scale, poly (side lengths)
- the equal sign: balance, eq
- data: graph, table
- shapes: shapes, puzzle, angle, grid, mirror, cubes

## tens
Ten frames. Fast to see 5 and 10. Good for making a ten, adding and taking away to 20, and teen numbers.

Fields
- `n`: how many counters are in the frames, 0 to 40 (needed)
- `b`: how many of those are the second colour (the last ones)
- `loose`: counters waiting under the frame, 0 to 10. Raise n and lower loose by the same number to see them hop in
- `cross`: how many are crossed out (the last ones)
- `frames`: how many frames to show, 1 to 4
- `five`: true for one row of five
- `ghost`: how many empty boxes get a dashed ring after the counters
- `thing`: draw things, not blocks: one of: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot

Hands-on
- `"hands":"make"` tap an empty box to add one, tap a counter to take one out
- `"hands":"fill"` drag or tap the loose counters into the frame
- `"hands":"cross"` tap counters to cross them out

State: { n, loose, cross, left (n minus cross), empty (boxes still free) }. Parts to flash: first (first colour), second, loose, frame.

Examples
- `{"k":"tens","n":8,"loose":5}`
- `{"k":"tens","n":13,"b":5,"cap":"8 + 5 = 13"}`
- `{"k":"tens","n":12,"cross":4}`
- `{"k":"tens","n":0,"frames":1,"hands":"make"}` starts as `{"n":0,"loose":0,"cross":0,"left":0,"empty":10}`

## groups
Equal groups on plates, in bags, nests or hungry monsters. Good for multiplying, sharing, dividing and leftovers.

Fields
- `g`: how many groups, 1 to 12 (needed)
- `s`: how many in every group, 0 to 20
- `each`: a list of how many in each group, when they are not equal
- `left`: leftovers drawn at the bottom
- `pile`: things still waiting on top to be shared, 0 to 40
- `thing`: one of: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot
- `box`: plate, bag, nest, box or monster
- `nums`: true to write the running count (4, 8, 12) next to the groups

Hands-on
- `"hands":"share"` tap or drag things from the pile into the groups, tap one in a group to send it back

State: { each: [..], pile, g, same (true when every group is equal) }. Parts to flash: group, item, pile, left.

Examples
- `{"k":"groups","g":4,"s":3,"thing":"cookie","box":"monster"}`
- `{"k":"groups","g":3,"s":5,"thing":"egg","box":"nest","nums":true}`
- `{"k":"groups","g":4,"s":3,"left":2,"thing":"apple","box":"bag"}`
- `{"k":"groups","g":3,"pile":12,"thing":"cookie","box":"plate","hands":"share"}` starts as `{"each":[0,0,0],"pile":12,"g":3,"same":true}`

## pic
A little scene with things to count, to add or to take away. Up to three kinds of things.

Fields
- `sets`: a list like [{"t":"frog","n":5},{"t":"bug","n":3}], 1 to 3 kinds, 30 things at most (needed). t is one of: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot
- `how`: mix (scattered), rows (each kind in its own row) or ring
- `scene`: none, grass, pond, sky or table
- `cross`: how many are crossed out (the last ones)
- `tapped`: which ones are counted already, a list of places from 0

Hands-on
- `"hands":"count"` tap each one to count it, a number shows on top
- `"hands":"cross"` tap things to cross them out

State: { count (how many tapped), cross, left }. Parts to flash: the thing name, like frog.

Examples
- `{"k":"pic","sets":[{"t":"frog","n":5},{"t":"bug","n":3}],"scene":"pond"}`
- `{"k":"pic","sets":[{"t":"cookie","n":7}],"how":"rows","cross":2}`
- `{"k":"pic","sets":[{"t":"whale","n":6}],"scene":"pond","hands":"count"}` starts as `{"count":0,"cross":0,"left":6}`

## chart
The number chart, ten in a row. Good for counting, ten more and ten less, skip counting, multiples and patterns.

Fields
- `from`: first number, 0 to 911
- `to`: last number, up to 100 numbers
- `mark`: numbers to colour, a list
- `mark2`: numbers to colour in a second colour, a list
- `hide`: numbers shown as ?, a list
- `ring`: one number with a ring around it

Hands-on
- `"hands":"mark"` tap numbers to colour them

State: { mark: [..in order] }. Parts to flash: n5 is the box of number 5.

Examples
- `{"k":"chart","from":1,"to":100,"mark":[5,10,15,20,25,30]}`
- `{"k":"chart","from":41,"to":70,"ring":45,"mark":[55],"hide":[55]}`
- `{"k":"chart","from":1,"to":50,"hands":"mark"}` starts as `{"mark":[]}`

## cards
Cards to put in order or to sort into bins. A card is a number, a fraction like 3/4, a short word, or a thing from the picture list.

Fields
- `list`: the cards, 2 to 10 short texts (needed)
- `mode`: order or sort
- `bins`: for sort: 2 to 4 bin names
- `put`: for sort: which bin each card is in, -1 for none. For order: the places from left to right as card numbers from 0, null when empty
- `ends`: for order: words under the first and last place, like ["smallest","biggest"]
- `color`: colour of the cards
- `len`: for order: how long each card is, a list of 1 to 12. Draws a tail of that many blocks under the name

Hands-on
- `"hands":"move"` drag the cards, or tap a card to send it to the next free place

State: order: { order: [texts from left to right, null when empty], done }. sort: { bins: { name: [texts in ABC order] }, done }. Parts to flash: card, slot, bin.

Examples
- `{"k":"cards","mode":"order","list":["45","54","40","51"],"put":[2,0,3,1],"ends":["smallest","biggest"]}`
- `{"k":"cards","mode":"sort","list":["3","8","5","12","7"],"bins":["odd","even"],"hands":"move"}` starts as `{"bins":{"odd":[],"even":[]},"done":false}`

## blocks
Base-ten food blocks: cubes, sticks of ten, flats of a hundred and big cubes of a thousand. Change 3 tens 12 ones to 4 tens 2 ones and the ten cubes fly together. With dec they show tenths and hundredths.

Fields
- `n`: the number to show, split into places for you
- `h`: hundreds, 0 to 19 (use h, t, o when you want 12 ones)
- `t`: tens, 0 to 19
- `o`: ones, 0 to 19
- `th`: thousands, 0 to 9
- `rows`: two numbers to add, like [38, 27], one above the other
- `sign`: with rows: the sign between them, + (normal), none, ?, <, > or =
- `dec`: 0 (normal), 1 (cube is a tenth), 2 (flat is one whole, stick a tenth, cube a hundredth) or 3
- `cross`: blocks crossed out, like {"t":1,"o":3}
- `places`: how many columns to show, 1 to 4
- `taken`: how much was taken away, used by take

Hands-on
- `"hands":"build"` buttons add a hundred, a ten or a one, tap a block to put it back. 10 of a kind can be traded
- `"hands":"trade"` tap a ten to break it into ones, tap the trade button to swap ten ones for a ten
- `"hands":"take"` tap blocks to feed them to the monster, the break button opens a ten
- `"hands":"sign"` with rows: tap <, > or = to put it between the two numbers

State: { th, h, t, o, total, taken, sign }. Parts to flash: ones, tens, hundreds, thousands.

Examples
- `{"k":"blocks","t":3,"o":8}`
- `{"k":"blocks","rows":[38,27]}`
- `{"k":"blocks","n":352}`
- `{"k":"blocks","dec":2,"n":1.35}`
- `{"k":"blocks","n":2146}`
- `{"k":"blocks","t":4,"o":12,"cross":{"t":2,"o":7}}`
- `{"k":"blocks","t":0,"o":0,"places":2,"hands":"build"}` starts as `{"th":0,"h":0,"t":0,"o":0,"total":0,"taken":0,"sign":null}`

## place
The place value chart, from millions down to thousandths, with a digit in every column. Change 45 to 450 and the digits slide one place to the left.

Fields
- `n`: the number to show, up to 9999999 and down to 0.001
- `dec`: how many decimal places to show, 0 to 3
- `cols`: how many places before the point to show, 1 to 7
- `chips`: true to show counters in every column
- `parts`: true to show the stretched-out form, like 300 + 50 + 2
- `hi`: column to light up: 0 is ones, 1 is tens, 2 is hundreds, -1 is tenths
- `hide`: columns shown as ?, same numbers as hi, a list
- `tray`: digit cards to drag, 2 to 7 digits
- `put`: digits already placed from the left, null for empty

Hands-on
- `"hands":"chips"` tap a column to add a counter, tap the minus to take one out
- `"hands":"cards"` drag digit cards from the tray into the columns

State: { n (null until every column is full), digits }. Parts to flash: digit, chip, card.

Examples
- `{"k":"place","n":352,"parts":true}`
- `{"k":"place","n":4.07,"dec":2,"hi":-2}`
- `{"k":"place","n":243,"chips":true}`
- `{"k":"place","n":482615,"hi":4}`
- `{"k":"place","cols":3,"tray":[3,7,1],"hands":"cards"}` starts as `{"digits":[null,null,null],"n":null}`

## bonds
A number bond: one whole and two or three parts. Use null for the missing one.

Fields
- `whole`: the whole, a number or null (needed)
- `parts`: 2 or 3 parts, numbers or null (needed)
- `dots`: true to show things inside the circles instead of numerals
- `thing`: what the dots are: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot

Hands-on
- `"hands":"fill"` type the missing numbers
- `"hands":"split"` tap or drag the things from one part to the other

State: { whole, parts }. Parts to flash: whole, part, dot.

Examples
- `{"k":"bonds","whole":10,"parts":[7,null]}`
- `{"k":"bonds","whole":8,"parts":[5,3],"dots":true,"thing":"cookie"}`
- `{"k":"bonds","whole":7,"parts":[7,0],"thing":"bug","hands":"split"}` starts as `{"whole":7,"parts":[7,0]}`

## eq
Number sentences. □ is an empty box. Fractions like 3/4 are drawn stacked, and a box can be the top or the bottom: □/8.

Fields
- `t`: one line, words split by spaces, like "8 + □ = 13"
- `lines`: or 2 to 5 lines, a list
- `tiles`: tiles to drag into the boxes, like ["<",">","="]
- `hi`: words to colour, counted from 0 on the first line, a list
- `wide`: true for wider boxes (big answers)

Hands-on
- `"hands":"fill"` type into the boxes
- `"hands":"tiles"` drag or tap tiles into the boxes

State: { fill: [what is in every box, null when empty] }. Parts to flash: word, box, tile.

Examples
- `{"k":"eq","t":"8 + □ = 13"}`
- `{"k":"eq","lines":["38 + 27","30 + 20 = 50","8 + 7 = 15","50 + 15 = 65"]}`
- `{"k":"eq","t":"1/2 = □/8","hands":"fill"}` starts as `{"fill":[null]}`
- `{"k":"eq","t":"46 □ 64","tiles":["<",">","="],"hands":"tiles"}` starts as `{"fill":[null]}`

## column
Sums written the grown-up way: adding, taking away, multiplying and long division, one small step at a time. step says how many boxes are already filled in, in the order a child fills them (ones first, then the little carried ten).

Fields
- `op`: + - x or / (needed)
- `a`: top number, or the number to divide (needed). Up to 7 digits, + and - also take decimals
- `b`: bottom number, or the number to divide by (needed)
- `c`: a third number to add
- `partial`: for x: true gives every little product a row of its own (30 × 40, 30 × 6 ...), then adds them
- `step`: how many boxes are filled in already: a number, or "all" (the normal way), 0 shows only the question

Hands-on
- `"hands":"fill"` type every step, the next box lights up

State: { fill, right (true when every box is right), wrong (place of the first wrong box, or -1), done }. Parts to flash: top, bottom, res, carry, swap, num.

Examples
- `{"k":"column","op":"+","a":38,"b":27}`
- `{"k":"column","op":"-","a":402,"b":156}`
- `{"k":"column","op":"x","a":47,"b":6}`
- `{"k":"column","op":"x","a":34,"b":26}`
- `{"k":"column","op":"x","a":34,"b":26,"partial":true}`
- `{"k":"column","op":"/","a":875,"b":4}`
- `{"k":"column","op":"+","a":38,"b":27,"hands":"fill"}` starts as `{"wrong":-1,"done":false,"right":false,"fill":[null,null,null]}`

## table
A table with a top row. null is a missing number.

Fields
- `head`: the top row, 2 to 8 short texts
- `rows`: 1 to 7 rows with the same number of cells: numbers, short texts, things or null (needed)
- `hi`: cells to light up, a list of [row, column] from 0

Hands-on
- `"hands":"fill"` type the missing cells

State: { fill }. Parts to flash: cell, box.

Examples
- `{"k":"table","head":["bugs","legs"],"rows":[[1,6],[2,12],[3,18],[4,null]]}`
- `{"k":"table","head":["in","out"],"rows":[[2,7],[5,10],[8,null]],"hands":"fill"}` starts as `{"fill":[null]}`

## word
One big new word or number with a short meaning under it. Also a plain card for a joke or a rule.

Fields
- `big`: the word, 28 letters at most (needed)
- `small`: what it means, 90 letters at most
- `thing`: a little picture: cookie, apple, gem, star, fish, frog, ...
- `color`: colour of the word

State: {}. Parts to flash: big, small.

Examples
- `{"k":"word","big":"trade","small":"swap ten ones for one ten","thing":"gem"}`

## line
A number line with ticks, hops and a pin. It can count in ones, tens, fractions (den), decimals or clock time.

Fields
- `from`: left end (needed)
- `to`: right end (needed)
- `step`: space between ticks, normal is 1 (or 1/den)
- `den`: cut every whole into this many parts and write fractions, 2 to 12
- `label`: write a number at every how many ticks, 0 for none
- `as`: num, frac or time (then numbers are minutes: 150 is 2:30)
- `improper`: true writes 5/4 and not 1 1/4
- `marks`: dots on the line, a list like [{"v":7,"t":"start","c":"blue"}] or just [7, 12]
- `hops`: curved jumps, a list of [from, to] or [from, to, "+10"]
- `hide`: numbers shown as ?, a list
- `pin`: where the pin is
- `snap`: how far the pin jumps when he drags it, normal is one tick
- `tools`: hop buttons for hands hop, like [10, 1, -1]
- `pinText`: a word on the pin

Hands-on
- `"hands":"pin"` drag the pin along the line
- `"hands":"hop"` tap the hop buttons to jump along from the pin

State: { at (where the pin is), hops: [sizes] }. Parts to flash: hop, mark, pin, tick, num.

Examples
- `{"k":"line","from":0,"to":20,"label":5,"marks":[8],"hops":[[8,10],[10,13]]}`
- `{"k":"line","from":0,"to":2,"den":4,"marks":[{"v":1.25,"c":"pink"}]}`
- `{"k":"line","from":0,"to":1,"step":0.1,"label":5,"marks":[0.7]}`
- `{"k":"line","from":150,"to":210,"step":5,"label":3,"as":"time","hops":[[155,180,"25 min"]]}`
- `{"k":"line","from":0,"to":100,"step":10,"label":1,"pin":0,"snap":5,"hands":"pin"}` starts as `{"at":0,"hops":[]}`

## ruler
Something to measure on a ruler, in centimeters, millimeters, meters, or with little blocks laid end to end.

Fields
- `unit`: cm, mm, m, dm or block (needed)
- `len`: how long the ruler is, 3 to 30
- `size`: how long the thing is (needed)
- `from`: where the thing starts, normal is 0
- `thing`: what is measured: worm, pencil, crayon, snake, ribbon, tongue, bar
- `thing2`: a second thing above it, to compare
- `size2`: how long the second thing is
- `sub`: small ticks in every unit: 1, 2, 4, 8 or 10
- `flag`: where the flag stands
- `laid`: for block: how many blocks are laid down
- `name`: a word written on the thing
- `gap`: for block: true leaves silly gaps (a mistake to spot)

Hands-on
- `"hands":"flag"` drag the flag to where the thing ends
- `"hands":"draw"` drag to make the thing longer or shorter
- `"hands":"lay"` tap to lay down one more block

State: { at (flag), size, laid }. Parts to flash: thing, thing2, ruler, block, flag.

Examples
- `{"k":"ruler","unit":"cm","len":8,"size":5,"thing":"worm"}`
- `{"k":"ruler","unit":"cm","len":15,"size":11,"thing":"pencil","size2":7,"thing2":"crayon"}`
- `{"k":"ruler","unit":"cm","len":6,"sub":4,"size":3.25,"thing":"ribbon"}`
- `{"k":"ruler","unit":"block","len":10,"size":6,"laid":6,"thing":"snake"}`
- `{"k":"ruler","unit":"cm","len":12,"size":9,"thing":"tongue","flag":0,"hands":"flag"}` starts as `{"at":0,"size":9,"laid":0}`

## grid
A coordinate grid (first across, then up) with points, lines between them, and names.

Fields
- `max`: how far both ways it goes, 5 to 12, normal is 10
- `maxX`: how far across, when it is different
- `maxY`: how far up, when it is different
- `step`: what one square is worth on the up line, normal 1
- `stepX`: what one square is worth going across
- `pts`: points, a list like [{"x":3,"y":5,"t":"A","thing":"gem"}]
- `path`: true joins the points in order, "shape" also closes it
- `x`: name of the line going across
- `y`: name of the line going up
- `walk`: true draws arrows from 0 across and then up to the last point

Hands-on
- `"hands":"point"` tap the grid to put a point, tap it again to take it away
- `"hands":"move"` tap to put the one point
- `"hands":"fill"` type how far across and how far up the point is

State: { x, y (the last point), pts: [[x, y], ..], all: ["x,y", ..] in ABC order }. Parts to flash: pt, path, walk.

Examples
- `{"k":"grid","max":8,"pts":[{"x":3,"y":5,"t":"gem","thing":"gem"}],"walk":true}`
- `{"k":"grid","max":10,"pts":[{"x":2,"y":2},{"x":8,"y":2},{"x":8,"y":6},{"x":2,"y":6}],"path":"shape"}`
- `{"k":"grid","max":6,"hands":"move"}` starts as `{"x":null,"y":null,"pts":[],"all":[]}`

## bar
Bar models, the picture that shows which way a word problem goes. parts: a whole and its parts. compare: two or three bars side by side with the difference. equal: equal parts. times: one is so many times as long.

Fields
- `type`: parts, compare, equal or times (needed)
- `total`: the whole: a number, "?" or null for an empty spot. Leave it out for no total
- `parts`: for parts: 2 to 5 numbers, "?" or null
- `names`: names under the parts, a list
- `rows`: for compare and times: [{"n":"Blip","v":5},{"n":"Zuzu","v":8}]. For times add x: how many times as long
- `diff`: for compare: the difference, a number, "?" or null
- `big`: for compare: which row is longer (0 or 1) when a number is not known
- `each`: for equal: how much one part is
- `g`: for equal: how many parts, 2 to 12
- `gword`: for equal: what the parts are called, like "bags"
- `sizes`: real sizes for drawing when the numbers are hidden, a list
- `chips`: for hands fit: the cards to drag, like [8, 5, "?"]
- `max`: for hands draw: the longest bar
- `ghide`: for equal and hands fit: true hides how many parts
- `gv`: used by the board itself

Hands-on
- `"hands":"fit"` drag the number cards to where they belong
- `"hands":"fill"` type the numbers that are null
- `"hands":"draw"` drag the end of every bar to make it the right length

State: { total, parts, rows: [values], diff, each, g }. Parts to flash: total, part, row, diff, chip.

Examples
- `{"k":"bar","type":"parts","total":"?","parts":[38,27],"names":["red slime","blue slime"]}`
- `{"k":"bar","type":"compare","rows":[{"n":"Blip","v":5},{"n":"Zuzu","v":12}],"diff":"?"}`
- `{"k":"bar","type":"equal","total":24,"each":"?","g":4,"gword":"bags"}`
- `{"k":"bar","type":"times","rows":[{"n":"worm","v":6},{"n":"snake","v":"?","x":4}]}`
- `{"k":"bar","type":"parts","total":null,"parts":[null,null],"chips":[8,5,"?"],"hands":"fit"}` starts as `{"total":null,"parts":[null,null],"sorted":["null","null"]}`

## fbar
Fraction bars stacked on top of each other, all with the same size whole, so fractions can be compared, matched, added and taken away.

Fields
- `bars`: 1 to 5 bars, like [{"n":3,"d":4}]. n shaded parts out of d. More: c colour, t a label, segs [2,1] to show 2 parts and 1 part in two colours, cross how many shaded parts are crossed out, of how many wholes to draw
- `nolab`: true hides the fraction next to the bars
- `dash`: true draws a line down from the end of the first bar, to compare

Hands-on
- `"hands":"shade"` tap the parts of the last bar to colour them
- `"hands":"cut"` the plus and minus buttons cut the last bar into more or fewer parts
- `"hands":"both"` cut it, then colour it

State: { n, d (of the last bar), bars: [{n, d}] }. Parts to flash: b0 is the first bar, b1 the second.

Examples
- `{"k":"fbar","bars":[{"n":3,"d":4},{"n":5,"d":8}]}`
- `{"k":"fbar","bars":[{"n":3,"d":5,"segs":[2,1]}]}`
- `{"k":"fbar","bars":[{"n":7,"d":4}]}`
- `{"k":"fbar","bars":[{"n":0,"d":1}],"hands":"both"}` starts as `{"n":0,"d":1,"bars":[{"n":0,"d":1}]}`

## fcircle
Fraction circles, or pizzas, cut into equal parts. Good for halves, thirds, fourths and mixed numbers.

Fields
- `list`: 1 to 4 circles, like [{"n":3,"d":4}] (needed). c is a colour
- `pizza`: true draws them as pizzas
- `nolab`: true hides the fraction under them
- `uneven`: true cuts the parts badly, not equal (a mistake to spot)

Hands-on
- `"hands":"shade"` tap the parts to colour them
- `"hands":"both"` cut it into parts, then colour them

State: { n, d (all shaded parts, all the same size), list }. Parts to flash: c0 is the first circle.

Examples
- `{"k":"fcircle","list":[{"n":3,"d":4}]}`
- `{"k":"fcircle","pizza":true,"list":[{"n":4,"d":4},{"n":3,"d":4}]}`
- `{"k":"fcircle","list":[{"n":0,"d":6}],"hands":"shade"}` starts as `{"n":0,"d":6,"list":[{"n":0,"d":6}]}`

## array
Rows and columns. dots: things in rows. tiles: square tiles for area. area: a box cut into parts for multiplying big numbers (partial products). frac: one whole cut both ways, for a fraction of a fraction.

Fields
- `as`: dots (normal), tiles, area or frac
- `r`: rows, 1 to 12 (tiles to 20)
- `c`: columns, 1 to 12 (tiles to 20)
- `thing`: for dots: cookie, apple, gem, star, fish, frog, bunny, egg, ...
- `shown`: how many rows are out so far
- `nums`: true writes the running total after each row
- `cutc`: draw a cut after this many columns
- `cutr`: draw a cut after this many rows
- `sides`: words on the top side and the left side, like ["6 ft","4 ft"]
- `rects`: for tiles: 1 to 3 boxes [x, y, wide, tall] that make one shape, for L shapes. With tags up to 9 boxes, for shapes that grow
- `tags`: with rects: names under the shapes, a list like [[1, "shape 1"]], the first number is how many squares from the left
- `mark`: with tags: numbers of the boxes that are blue, from 0
- `blankin`: for tiles: true hides the tiles inside, only the outline
- `rows`: for area: the parts of the left number, like [20, 4] or [2, "1/2"]. For frac: [shaded, parts]
- `cols`: for area: the parts of the top number, like [30, 6] or [3, "1/4"]. For frac: [shaded, parts]
- `prods`: for area: what is written in the boxes, a list of rows, null for empty, leave out for the right products
- `hide`: for area: true shows ? in every box
- `max`: for hands size: the most rows and columns, 10 or 12

Hands-on
- `"hands":"size"` drag the corner to choose rows and columns
- `"hands":"cut"` drag the cut line
- `"hands":"fill"` for area: type the product of every box

State: { r, c, total, cutc }. Parts to flash: row0 is the first row, cut, box.

Examples
- `{"k":"array","r":3,"c":5,"thing":"star"}`
- `{"k":"array","as":"tiles","r":4,"c":7,"sides":["7 ft","4 ft"]}`
- `{"k":"array","as":"area","rows":[20,4],"cols":[30,6]}`
- `{"k":"array","as":"frac","rows":[2,3],"cols":[3,4]}`
- `{"k":"array","as":"tiles","rects":[[0,0,6,2],[0,2,3,3]]}`
- `{"k":"array","r":7,"c":8,"cutc":5,"nums":true}`
- `{"k":"array","as":"tiles","r":1,"c":1,"hands":"size"}` starts as `{"r":1,"c":1,"total":1,"cutc":0}`

## clock
A round clock with two hands. The hour hand moves along by itself when the minutes change, like a real one.

Fields
- `h`: hour, 1 to 12 (needed)
- `m`: minutes, 0 to 59 (needed)
- `dig`: true shows the time in numbers too, "?" shows ?:??
- `five`: true writes 5, 10, 15 around the outside
- `snap`: how many minutes the hand jumps when he drags it: 1, 5, 15, 30 or 60
- `arc`: colour the way from one minute to another, like [0, 25]
- `to`: a second time in light colours, like {"h":4,"m":15}
- `ap`: am or pm, written next to the numbers

Hands-on
- `"hands":"set"` drag the hands

State: { h, m }. Parts to flash: hour, minute, digital.

Examples
- `{"k":"clock","h":3,"m":30,"dig":true}`
- `{"k":"clock","h":7,"m":25,"five":true,"arc":[0,25]}`
- `{"k":"clock","h":12,"m":0,"snap":5,"five":true,"hands":"set"}` starts as `{"h":12,"m":0}`

## coins
Euro coins and notes: 1c, 2c, 5c, 10c, 20c, 50c, €1, €2, and euro notes.

Fields
- `h`: 50-cent coins
- `q`: 20-cent coins
- `d`: 10-cent coins
- `n`: 5-cent coins
- `c2`: 2-cent coins
- `p`: 1-cent coins
- `b1`: 1-euro coins
- `b2`: 2-euro coins
- `b5`: 5-euro notes
- `b10`: 10-euro notes
- `b20`: 20-euro notes
- `b50`: 50-euro notes
- `b100`: 100-euro notes
- `val`: true writes 20¢ on the coins
- `sum`: true writes how much it is all together
- `tray`: for hands pay: what he can take, like ["q","d","n","p"]

Hands-on
- `"hands":"pay"` tap money in the tray to put it down, tap it on the table to take it back

State: { cents, count, q, d, n, p, ... }. Parts to flash: q, d, n, p, b1, b5 ... and tray.

Examples
- `{"k":"coins","q":2,"d":1,"n":1,"p":3}`
- `{"k":"coins","b5":1,"b1":2,"q":3,"val":true,"sum":true}`
- `{"k":"coins","tray":["q","d","n","p"],"hands":"pay"}` starts as `{"cents":0,"count":0,"b100":0,"b50":0,"b20":0,"b10":0,"b5":0,"b2":0,"b1":0,"h":0,"q":0,"d":0,"n":0,"c2":0,"p":0}`

## jugs
Jugs with marks on the side and coloured drink inside. Good for reading a scale, liters and milliliters.

Fields
- `list`: 1 to 4 jugs, like [{"max":10,"at":6,"step":1,"t":"slime juice"}] (needed). step: space between marks, label: a number at every how many marks, c: colour, den: 3 writes the marks as thirds (then step is 1/3)
- `unit`: L, mL, or any short word

Hands-on
- `"hands":"pour"` drag the drink up or down

State: { at: [how full every jug is] }. Parts to flash: j0 is the first jug.

Examples
- `{"k":"jugs","unit":"L","list":[{"max":10,"at":6},{"max":10,"at":3,"c":"pink"}]}`
- `{"k":"jugs","unit":"mL","list":[{"max":500,"at":0,"step":100}],"hands":"pour"}` starts as `{"at":[0]}`

## scale
A kitchen scale with a needle. Good for grams and kilograms.

Fields
- `max`: the biggest number, 4 to 2000 (needed)
- `at`: where the needle points (needed)
- `step`: space between marks
- `label`: a number at every how many marks
- `unit`: g or kg
- `thing`: what is on it: cookie, apple, gem, star, fish, frog, bunny, egg, ...
- `n`: how many of them, 1 to 5
- `hide`: true hides the number under the needle

Hands-on
- `"hands":"set"` drag the needle

State: { at }. Parts to flash: needle, load.

Examples
- `{"k":"scale","max":10,"at":4,"unit":"kg","thing":"pig"}`
- `{"k":"scale","max":20,"at":0,"unit":"kg","hands":"set"}` starts as `{"at":0}`

## balance
A balance with two pans. It tips to the heavier side by itself. Good for the equal sign and for finding a mystery number.

Fields
- `left`: what is in the left pan: numbers, or "?" for the mystery box, 6 at most (needed)
- `right`: what is in the right pan (needed)
- `x`: how much the mystery box really weighs, so the balance knows how to tip
- `tray`: for hands even: number blocks he can use
- `side`: for hands even: left or right, the pan he fills
- `flat`: true never tips

Hands-on
- `"hands":"even"` tap or drag number blocks into a pan until it is level

State: { left, right, even }. Parts to flash: left, right, tray.

Examples
- `{"k":"balance","left":[8,5],"right":["?",3],"x":10}`
- `{"k":"balance","left":[12],"right":[7],"tray":[1,2,3,5],"hands":"even"}` starts as `{"left":12,"right":7,"even":false,"put":[]}`

## graph
Bar graphs, picture graphs, tally charts and line plots.

Fields
- `type`: bar, pict, tally or plot (needed)
- `cats`: names of the groups, 2 to 6 short words
- `vals`: how many in every group
- `scale`: bar: what one line is worth. pict: what one picture is worth
- `max`: top of the bar graph
- `thing`: for pict: cookie, apple, gem, star, fish, frog, ...
- `from`: for plot: first number on the line
- `to`: for plot: last number on the line
- `den`: for plot: cut every whole into 2, 4 or 8
- `pts`: for plot: every measured thing, a list like [1, 1.5, 1.5, 2]
- `y`: a word for the side
- `x`: words under the line
- `hi`: the bar to light up, from 0

Hands-on
- `"hands":"set"` drag the bars, tap to add pictures or dots

State: { vals } or, for plot, { pts in order }. Parts to flash: bar, dot, cat.

Examples
- `{"k":"graph","type":"bar","cats":["frogs","bugs","fish"],"vals":[4,7,2]}`
- `{"k":"graph","type":"pict","cats":["Blip","Zuzu"],"vals":[6,10],"scale":2,"thing":"cookie"}`
- `{"k":"graph","type":"plot","from":1,"to":3,"den":4,"pts":[1.25,1.5,1.5,2,2.75],"x":"worm length in cm"}`
- `{"k":"graph","type":"tally","cats":["red","blue"],"vals":[7,4]}`
- `{"k":"graph","type":"bar","cats":["cats","dogs","pigs"],"vals":[0,0,0],"max":10,"hands":"set"}` starts as `{"vals":[0,0,0]}`

## shapes
Shapes to name, compare, pick, sort or fold. Flat shapes, solid shapes, and lines and angles.

Fields
- `list`: 1 to 8 shapes, like [{"s":"square"},{"s":"triangle","r":20}] (needed). s is one of: triangle, right_triangle, tall_triangle, obtuse_triangle, odd_triangle, square, rectangle, rhombus, trapezoid, parallelogram, kite, quad, pentagon, hexagon, octagon, arrow, ell, circle, oval, semicircle, quarter, heart, open, wavy, cube, box, sphere, cylinder, cone, pyramid, prism, point, line, segment, ray, parallel, perpendicular, crossing, acute, right_angle, obtuse, straight. More: r turn in degrees, size 0.5 to 1.2, c colour, t a word under it
- `mark`: sides (numbers the sides), corners (dots), right (square corner marks) or sym (all the fold lines)
- `bins`: for hands sort: 2 or 3 bin names
- `put`: which bin each shape is in, -1 for none
- `on`: which shapes are picked, a list of places from 0
- `fold`: for hands fold: where the fold line points, in degrees

Hands-on
- `"hands":"pick"` tap the shapes that fit, tap again to undo
- `"hands":"sort"` drag shapes into the bins
- `"hands":"fold"` turn the fold line of the first shape

State: { on: [picked places, in order], put, bins, fold, folds (true when the line is a line of symmetry) }. Parts to flash: s0 is the first shape.

Examples
- `{"k":"shapes","list":[{"s":"triangle"},{"s":"square"},{"s":"circle"},{"s":"hexagon"}]}`
- `{"k":"shapes","list":[{"s":"pentagon"}],"mark":"sides"}`
- `{"k":"shapes","list":[{"s":"cube","t":"cube"},{"s":"cone","t":"cone"},{"s":"cylinder","t":"cylinder"},{"s":"sphere","t":"sphere"}]}`
- `{"k":"shapes","list":[{"s":"parallel"},{"s":"perpendicular"},{"s":"ray"},{"s":"obtuse"}]}`
- `{"k":"shapes","list":[{"s":"rectangle"}],"mark":"sym"}`
- `{"k":"shapes","list":[{"s":"rhombus"}],"hands":"fold"}` starts as `{"on":[],"put":[-1],"done":false,"fold":20,"folds":false}`
- `{"k":"shapes","list":[{"s":"triangle"},{"s":"square"},{"s":"odd_triangle","r":20},{"s":"open"}],"hands":"pick"}` starts as `{"on":[],"put":[-1,-1,-1,-1],"done":false,"fold":20,"folds":false}`

## puzzle
Shape puzzles: put small shapes together to make a bigger one.

Fields
- `make`: what to make: house, rectangle, big_square, square, hexagon, triangle, trapezoid, rhombus, fish, rocket, circle (needed)
- `placed`: which pieces are in place already, a list of places from 0, "all" for the finished picture

Hands-on
- `"hands":"build"` drag the pieces onto the shadow, or tap a piece

State: { placed (how many), done }. Parts to flash: p0 is the first piece.

Examples
- `{"k":"puzzle","make":"house","placed":"all"}`
- `{"k":"puzzle","make":"rectangle","placed":"all"}`
- `{"k":"puzzle","make":"big_square","placed":"all"}`
- `{"k":"puzzle","make":"square","placed":"all"}`
- `{"k":"puzzle","make":"hexagon","placed":"all"}`
- `{"k":"puzzle","make":"triangle","placed":"all"}`
- `{"k":"puzzle","make":"hexagon","hands":"build"}` starts as `{"placed":0,"done":false}`

## angle
An angle, with or without a protractor. Two or three angles next to each other can be added.

Fields
- `deg`: how wide it opens, 0 to 180 (needed, or parts)
- `pro`: true shows the protractor
- `lab`: true writes the degrees, "?" writes ?
- `parts`: angles side by side, like [30, 45], null for the unknown one
- `whole`: the real sizes when a part is null, a list
- `square`: true marks a right angle with a square corner

Hands-on
- `"hands":"set"` drag the arm

State: { deg }. Parts to flash: arm, arc, pro.

Examples
- `{"k":"angle","deg":60,"pro":true,"lab":true}`
- `{"k":"angle","deg":90,"square":true}`
- `{"k":"angle","parts":[30,null],"whole":[30,60]}`
- `{"k":"angle","deg":20,"pro":true,"hands":"set"}` starts as `{"deg":20}`

## cubes
A box built from unit cubes, layer by layer. For volume.

Fields
- `l`: how long, 1 to 10 (needed)
- `w`: how wide, 1 to 10 (needed)
- `h`: how tall, 1 to 10 (needed)
- `shown`: how many layers are filled so far
- `lab`: true writes the three sizes
- `unit`: cm, in, ft or m
- `add`: a second box next to it on the right, like {"l":2,"w":3,"h":1}
- `open`: true shows the glass box around it

Hands-on
- `"hands":"build"` buttons make the box longer, wider or taller

State: { l, w, h, vol }. Parts to flash: L0 is the bottom layer.

Examples
- `{"k":"cubes","l":4,"w":3,"h":2,"lab":true}`
- `{"k":"cubes","l":3,"w":2,"h":4,"shown":1,"open":true}`
- `{"k":"cubes","l":3,"w":3,"h":3,"add":{"l":2,"w":3,"h":1}}`
- `{"k":"cubes","l":1,"w":1,"h":1,"hands":"build"}` starts as `{"l":1,"w":1,"h":1,"vol":1}`

## where
One thing and a box. Is it above, below, beside, in, on, behind or in front?

Fields
- `a`: the thing: cookie, apple, gem, star, fish, frog, bunny, egg, ...
- `rel`: where it is: above, below, beside, in, on, behind, front

Hands-on
- `"hands":"put"` drag the thing to where it should go

State: { rel }. Parts to flash: thing, box.

Examples
- `{"k":"where","a":"frog","rel":"above"}`
- `{"k":"where","a":"cat","rel":"behind"}`
- `{"k":"where","a":"cat","rel":"in"}`
- `{"k":"where","a":"cat","rel":"front"}`
- `{"k":"where","a":"frog","hands":"put"}` starts as `{"rel":null}`

## bins
Real things to sort into bins by color, size or kind. Good for sorting, counting each kind, and finding the one that does not belong.

Fields
- `list`: 2 to 10 things, like [{"t":"sock","c":"red","size":"big"}] (needed). t is one of: cookie, apple, gem, star, fish, frog, bunny, egg, donut, sock, banana, ball, bug, monster, shell, flower, cupcake, pizza, whale, leaf, chick, acorn, balloon, hat, key, worm, rock, cloud, heart, button, block, pig, cat, dog, mouse, spider, slime, rocket, book, crayon, marble, sandwich, carrot. c recolors: sock, button, balloon, hat, block, monster, heart, star, flower, slime, fish, bug, shell, key, leaf, egg, donut, gem, crayon, marble. size: big or small
- `bins`: 2 or 3 bins, like [{"n":"red","c":"red"},{"n":"blue","c":"blue"}]. The picture on the bin: c a color, t a thing, or size big or small
- `put`: which bin each thing is in, -1 for none
- `on`: which things are picked, a list of places from 0
- `count`: true writes how many are in every bin

Hands-on
- `"hands":"sort"` drag things into the bins, or tap them to hop from bin to bin
- `"hands":"pick"` tap the things that fit, tap again to undo

State: { put: [bin of every thing], on: [picked places, in order], in: { name: how many }, done }. Parts to flash: bin, item.

Examples
- `{"k":"bins","list":[{"t":"sock","c":"red"},{"t":"sock","c":"blue"},{"t":"sock","c":"red"},{"t":"sock","c":"yellow"}]}`
- `{"k":"bins","list":[{"t":"button","c":"red"},{"t":"button","c":"blue"},{"t":"button","c":"red"},{"t":"button","c":"red"},{"t":"button","c":"blue"}],"bins":[{"n":"red","c":"red"},{"n":"blue","c":"blue"}],"put":[0,1,0,0,1],"count":true}`
- `{"k":"bins","list":[{"t":"hat","size":"big"},{"t":"hat","size":"big"},{"t":"hat","size":"small"},{"t":"hat","size":"big"}],"hands":"pick"}` starts as `{"put":[-1,-1,-1,-1],"on":[],"in":{},"done":false}`
- `{"k":"bins","list":[{"t":"monster","size":"big"},{"t":"monster","size":"small"},{"t":"monster","size":"small"},{"t":"monster","size":"big"}],"bins":[{"n":"big","size":"big"},{"n":"small","size":"small"}],"hands":"sort"}` starts as `{"put":[-1,-1,-1,-1],"on":[],"in":{"big":0,"small":0},"done":false}`

## match
Two rows of things matched up one with one, so he can see who has extra. Good for more, fewer, the same, and how many more.

Fields
- `a`: the top row, like {"t":"frog","n":5} (needed), 0 to 10
- `b`: the bottom row, like {"t":"hat","n":3} (needed), 0 to 10
- `lines`: false hides the matching lines
- `ring`: true puts a dashed ring around the extra ones

Hands-on
- `"hands":"even"` the plus button adds one to the bottom row, tap one in the bottom row to take it away

State: { a, b (how many), same, extra }. Parts to flash: top, bottom, line.

Examples
- `{"k":"match","a":{"t":"frog","n":5},"b":{"t":"hat","n":3}}`
- `{"k":"match","a":{"t":"dog","n":7},"b":{"t":"sock","n":4},"ring":true}`
- `{"k":"match","a":{"t":"monster","n":6},"b":{"t":"cookie","n":2},"hands":"even"}` starts as `{"a":6,"b":2,"same":false,"extra":4}`

## dots
Dots for a quick look: like on dice, or in rows of five. With peek a sleepy monster covers them again and again, so he sees the amount and does not count.

Fields
- `parts`: 1 to 3 groups of dots, 0 to 10 in each, like [4] or [5, 2] (needed)
- `how`: dice (up to 6 in a group) or row (rows of five)
- `peek`: true: the monster hides them, peeks, and hides them again
- `nums`: true writes how many under each group

State: { n, parts }. Parts to flash: dot, card.

Examples
- `{"k":"dots","parts":[5]}`
- `{"k":"dots","parts":[4,3],"nums":true}`
- `{"k":"dots","parts":[8],"how":"row"}`
- `{"k":"dots","parts":[5],"peek":true}`

## cut
The same brownie or poster cut in different ways: rows, columns, corner to corner, or badly. Shows that equal parts can have different shapes.

Fields
- `list`: 1 to 6 pieces of food to cut, like [{"r":2,"c":2}] (needed). r rows and c columns, or how: x (4 triangles), corner (2 triangles), uneven (c bad parts). n parts are colored, or cols: whole columns that are colored. t a word under it
- `square`: true for squares, else long rectangles
- `on`: which ones are picked, a list of places from 0

Hands-on
- `"hands":"cut"` the buttons cut the first one into more or fewer rows and columns
- `"hands":"pick"` tap the ones that fit, tap again to undo

State: { on: [picked places, in order], r, c, parts (of the first one) }. Parts to flash: w0 is the first one.

Examples
- `{"k":"cut","list":[{"r":1,"c":4,"n":1},{"r":2,"c":2,"n":1},{"how":"x","n":1}]}`
- `{"k":"cut","list":[{"r":1,"c":2},{"how":"corner"},{"how":"uneven","c":2}],"square":true,"hands":"pick"}` starts as `{"on":[],"r":1,"c":2,"parts":2}`
- `{"k":"cut","list":[{"r":1,"c":1}],"hands":"cut"}` starts as `{"on":[],"r":1,"c":1,"parts":1}`

## mirror
Half a picture made of squares, with a mirror line in the middle. He paints the other half.

Fields
- `w`: how many squares wide one half is, 2 to 6 (needed)
- `h`: how many squares tall, 2 to 6 (needed)
- `cells`: the colored squares on the left half, a list of [across, down] from 0 (needed)
- `paint`: the colored squares on the right half. Across keeps counting: the first one past the mirror is w
- `hint`: true shows where the missing squares go

Hands-on
- `"hands":"paint"` tap squares on the right half to paint them, tap again to undo

State: { sym (true when both halves match), n (squares painted on the right), right: "2,0 2,1" }. Parts to flash: left, right, mirror.

Examples
- `{"k":"mirror","w":3,"h":4,"cells":[[2,0],[1,1],[2,1],[0,2],[1,2],[2,2],[2,3]],"paint":[[3,0],[3,1],[4,1]]}`
- `{"k":"mirror","w":3,"h":3,"cells":[[2,0],[1,1],[2,1],[2,2]],"hint":true}`
- `{"k":"mirror","w":3,"h":3,"cells":[[2,0],[1,1],[2,1],[0,2]],"hands":"paint"}` starts as `{"sym":false,"n":0,"right":""}`

## poly
A shape with straight sides that are really as long as the numbers say. Good for walking all the way around (perimeter).

Fields
- `sides`: 3 to 6 side lengths, a list (needed). The longest must be shorter than all the others together
- `unit`: a short word after every number, like ft
- `hide`: which side shows ?, counted from 0
- `walk`: how many sides are walked already, drawn thick

State: { around }. Parts to flash: shape, side.

Examples
- `{"k":"poly","sides":[5,4,6,3],"unit":"ft"}`
- `{"k":"poly","sides":[3,4,5],"unit":"m","walk":2}`
- `{"k":"poly","sides":[4,6,5,3,7],"hide":2}`
