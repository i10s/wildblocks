# Problem makers
Made by `node test/school_docs.mjs` from the code. Do not edit by hand. 286 makers.

In a week file a problem is `[name, args]`, for example `['add_2d', { max: 100, regroup: true }]`. Leave args out for the normal version: `['clock_read']`.
Wrap any maker with `blip` (find Blip's mistake): `['blip', { of: 'add_2d', args: { regroup: true } }]`. `explain` asks why something works: `['explain', { of: 'trade' }]`.

Any maker takes `terms: true` (also inside the args of a blip): its help lines say numerator and denominator, not top and bottom. The weeks use it from 5-15 on.

How he answers: **num** types a number, a fraction, a time or money. **fill** types into the picture. **build, mark, set, sort, order** touch the picture. **pick** taps a choice (keep these under 3 in 10). **blip** and **explain** teach Blip.

Names of slips (use these in a week's `why`, each with `for`: the makers that line is true for): across-up, added, added-not-times, added-sides, area-perimeter, bigger-bottom, coin-count, coin-mixup, count-white, counted-start, digit-only, each-off, extra-number, extra-ten, extra-zero, flip-digits, flip-frac, forgot-ten, half-around, half-only, hands-swapped, hour-early, ignored-left, kept-ten, left-to-right, lined-up-wrong, longer-is-bigger, look-alike, minute-as-number, missed-one, next-by-one, no-round, not-equal, not-from-zero, not-simplest, not-this, off-by-one, off-by-ten, one-group-less, one-group-more, one-layer, one-step, other-side, parts-only, point-slide, read-scale, rounded-wrong, same-number, small-from-big, step-too-far, subtracted, times-first, top-only, tops-and-bottoms, unit-mix, used-total, whole-lost, wrong-place, wrong-row, wrong-sign, wrong-way

Quick list: `count_things` `count_touch` `count_out` `write_frame` `count_next` `one_more` `skip_count` `chart_find` `chart_mark` `hear_num` `compare_groups` `compare_nums` `compare_sign` `order_nums` `odd_even` `even_double` `sort_nums` `line_find` `line_read` `how_far` `teen_build` `tens_ones` `build_num` `digit_value` `ten_times` `num_words` `expanded` `make_digits` `round_num` `power_ten` `power_exp` `dec_words` `round_back` `estimate` `add_pic` `sub_pic` `add_fact` `sub_fact` `make_ten` `doubles` `add_three` `add_flip` `fact_family` `sub_as_add` `missing` `bond_missing` `split_num` `eq_true` `balance_it` `balance_eq` `add_tens` `sub_tens` `add_2d1d` `sub_2d1d` `add_2d` `sub_2d` `add_trade` `sub_feed` `hop_add` `hop_two` `add_many` `comp_add` `add_big` `sub_big` `column_add` `column_sub` `equal_groups` `share_out` `share_fact` `group_fact` `array_total` `array_build` `array_add` `mul_fact` `div_fact` `mul_missing` `mul_flip` `mul_split` `mul_assoc` `mul_zero_one` `fact_family_mul` `mul_tens` `mul_big` `mul_area` `column_mul` `div_big` `column_div` `div_tens` `factor_pair` `factors_all` `factor_which` `multiple_which` `prime_which` `rule_next` `io_table` `two_rules` `letter_eq` `order_ops` `write_expr` `expr_compare` `times_as_many` `square_fact` `equal_parts` `part_words` `parts_in_whole` `story_shares` `frac_name` `frac_shade` `frac_set` `frac_equiv` `frac_equiv_build` `frac_simplify` `frac_whole` `frac_split` `frac_add` `frac_sub` `frac_add_unlike` `frac_sub_unlike` `mixed_to_improper` `improper_to_mixed` `mixed_add` `mixed_sub` `frac_times_whole` `frac_of` `frac_times_frac` `mixed_mul` `frac_area` `frac_scale` `frac_as_div` `unit_div` `estimate_frac` `tenths_hundredths` `dec_frac` `dec_blocks` `dec_build` `dec_add` `dec_sub` `dec_mul` `dec_div` `longer` `heavier` `holds_more` `what_tool` `order_len` `len_chain` `measure_blocks` `lay_blocks` `ruler_read` `ruler_flag` `ruler_draw` `len_diff` `unit_size` `len_guess` `clock_read` `clock_set` `time_words` `am_pm` `time_later` `time_between` `coin_name` `money_count` `money_make` `pay_price` `money_change` `jug_read` `jug_pour` `scale_read` `scale_set` `best_unit` `convert` `convert_table` `area_count` `area_rect` `area_build` `area_ell` `perimeter` `side_missing` `fence_twin` `fence_gap` `area_or_perimeter` `volume_count` `volume_box` `volume_build` `volume_two` `volume_missing` `angle_read` `angle_set` `angle_kind` `angle_missing` `angle_turn` `money_fewest` `jug_math` `area_split` `shape_name` `shape_sides` `shape_pick` `shape_sort` `shape_puzzle` `puzzle_count` `where_is` `where_put` `solid_faces` `lines_name` `lines_pick` `right_angles` `sym_count` `sym_fold` `quad_family` `partition` `grid_read` `grid_put` `grid_story` `flat_solid` `graph_read` `graph_make` `sort_count` `plot_read` `plot_make` `plot_total` `plot_share` `story_join` `story_leave` `story_parts` `story_compare` `story_three` `story_two` `story_groups` `story_array` `story_times` `story_left` `story_multi` `story_length` `story_money` `story_measure` `story_area` `story_volume` `story_frac` `story_frac_mul` `story_frac_div` `story_dec` `story_time` `story_fit` `sort_things` `bins_count` `odd_one` `make_same` `match_more` `quick_look` `compare_blocks` `fill_ten` `pick_op` `shape_riddle` `line_riddle` `cut_ways` `cut_pick` `mirror_half` `story_ten_more` `story_place` `story_many` `story_round` `story_ten_times` `story_frac_part` `story_pieces` `story_crumbs` `story_frac_compare` `story_frac_same` `story_mixed` `story_mixed_mul` `story_angle` `story_letter` `story_profit` `story_pairs` `story_hops` `story_who` `story_sticks` `shape_repeat` `shape_grow` `rule_hidden` `story_steps` `story_units` `story_divide` `story_factors` `story_rule` `blip` `spot` `explain`

## Counting, comparing and number lines

### count_things
Count the things in a picture and type how many. (num) K.CC.B.4 K.CC.B.5
- max: most things, up to 20
- min: fewest
- how: mix (scattered), rows or ring
- examples:
  - `{"max":5}` How many cookies? **3**
  - `{"max":10}` How many bunnies? **7**
  - `{"max":20,"min":11,"how":"rows"}` How many mice? **15**

### count_touch
Tap every thing once to count it. A number lands on each. (build) K.CC.B.4
- max: most things
- min: fewest
- examples:
  - `{"max":8}` Tap every cookie one time.

### count_out
Put exactly that many blocks into the ten frame. (build) K.CC.B.5 K.NBT.A.1
- max: biggest number, up to 20
- min: smallest
- examples:
  - `{"max":10}` Put in 6 blocks.
  - `{"max":19,"min":11}` Put in 16 blocks.

### write_frame
See a ten frame and type how many, without counting them one by one. (num) K.CC.A.3 K.CC.B.5 K.NBT.A.1
- max: biggest number, up to 20
- min: smallest
- examples:
  - `{"max":10}` How many blocks? **5**
  - `{"max":20,"min":11}` How many blocks? **17**

### count_next
What number comes next (or before)? (num) K.CC.A.1 K.CC.A.2 1.NBT.A.1 2.NBT.A.2
- max: biggest number
- min: smallest
- step: counting by 1, 2, 5, 10, 25 or 100
- back: true counts backwards
- cross: true always walks past a new ten or hundred
- middle: true hides the one in the middle
- any: true starts anywhere, like 7, 17, 27 when counting by 10
- examples:
  - `{"max":20}` 9, 10, 11, ? **12**
  - `{"max":120,"min":80,"cross":true}` 108, 109, 110, ? **111**
  - `{"step":10,"max":100}` 30, 40, 50, ? **60**
  - `{"step":100,"max":1000}` 400, 500, 600, ? **700**
  - `{"max":20,"back":true}` 15, 14, 13, ? **12**
  - `{"step":5,"max":1000,"min":100}` 950, 955, 960, ? **965**
  - `{"max":50,"middle":true}` 40, ?, 42, 43 **41**
  - `{"step":10,"max":99,"any":true}` 9, 19, 29, ? **39**

### one_more
One more, one less, ten more, ten less, a hundred more or less. (num) K.CC.B.4 1.NBT.C.5 2.NBT.B.8
- by: 1, 10 or 100
- max: biggest number
- min: smallest
- dir: more, less or both
- examples:
  - `{"by":1,"max":10}` What is 1 less than 6? **5**
  - `{"by":10,"max":99,"min":11}` What is 10 less than 23? **13**
  - `{"by":100,"max":900,"min":100}` What is 100 more than 413? **513**
  - `{"by":10,"max":120,"dir":"less","min":20}` What is 10 less than 71? **61**

### skip_count
Fill in the missing numbers when you skip count. (fill) 2.NBT.A.2 3.OA.C.7
- step: the jump, 2 to 12, 25, 50 or 100
- max: biggest number
- holes: how many are missing, 1 to 3
- any: true does not start at zero
- examples:
  - `{"step":5,"max":50}` Count by 5s. Fill in the holes.
  - `{"step":10,"max":300,"any":true}` Count by 10s. Fill in the holes.
  - `{"step":3,"max":36}` Count by 3s. Fill in the holes.

### chart_find
One number is missing on the hundred chart. (num) K.CC.A.1 1.NBT.A.1
- from: first number
- to: last number, 20 to 50 numbers look best
- examples:
  - `{"from":1,"to":50}` Which number is hiding? **27**
  - `{"from":71,"to":120}` Which number is hiding? **102**

### chart_mark
Color every number you say when you skip count, on the hundred chart. (mark) 2.NBT.A.2 3.OA.D.9 4.OA.B.4 2.OA.C.3
- step: the jump
- to: last number on the chart, up to 60
- word: multiples says "multiples of", else "count by"
- examples:
  - `{"step":5,"to":50}` Count by 5s. Color every number you say.
  - `{"step":10,"to":60}` Count by 10s. Color every number you say.
  - `{"step":7,"to":50,"word":"multiples"}` Color all the multiples of 7.

### hear_num
Hear a number and type it. Nothing is printed. (num) K.CC.A.3 1.NBT.A.1 2.NBT.A.3
- max: biggest
- min: smallest
- teen: true picks 13 to 19 and 30, 40, 50 lookalikes
- examples:
  - `{"max":20}` Type the number you hear. **10**
  - `{"max":100,"min":21}` Type the number you hear. **71**
  - `{"teen":true}` Type the number you hear. **19**
  - `{"max":999,"min":101}` Type the number you hear. **560**

### compare_groups
Two rows of things. Who has more, who has fewer, or is it the same? (pick) K.CC.C.6
- max: most in a row, up to 10
- want: more, fewer or same (any when left out)
- examples:
  - `{"max":6}` Which group has fewer?
  - `{"max":10,"want":"fewer"}` Which group has fewer?

### compare_nums
Tap the biggest or the smallest number. (pick) K.CC.C.7 1.NBT.B.3 2.NBT.A.4 4.NBT.A.2
- max: biggest number
- min: smallest
- n: how many cards, 2 to 4
- want: biggest or smallest
- examples:
  - `{"max":10,"n":2}` Which number is bigger?
  - `{"max":100,"min":10,"n":3}` Which number is biggest?
  - `{"max":9999,"min":1000,"n":3}` Which number is biggest?

### compare_sign
Drag <, > or = between two numbers, decimals or fractions. (build) 1.NBT.B.3 2.NBT.A.4 3.NF.A.3 4.NBT.A.2 4.NF.A.2 4.NF.C.7 5.NBT.A.3
- kind: int, dec or frac
- max: biggest number
- min: smallest
- places: for dec: 1, 2 or 3 digits after the dot
- dens: for frac: bottoms to use, like [2,4,8]
- same: for frac: "top" or "bottom" makes those the same
- examples:
  - `{"max":99,"min":10}` Which sign goes in the box?
  - `{"max":999,"min":100}` Which sign goes in the box?
  - `{"kind":"dec","places":2}` Which sign goes in the box?
  - `{"kind":"frac","same":"top","dens":[2,3,4,6,8]}` Which sign goes in the box?
  - `{"kind":"frac","dens":[2,3,4,6,12]}` Which sign goes in the box?

### order_nums
Put number cards in order from smallest to biggest. (order) K.CC.C.7 1.NBT.B.3 2.NBT.A.4 3.NF.A.3 4.NF.A.2 5.NBT.A.3
- kind: int, dec or frac
- max: biggest number
- min: smallest
- n: how many cards, 3 to 5
- dens: for frac: the bottoms
- places: for dec: 1, 2 or 3 digits after the dot. With 3 the lengths are mixed, like 0.4 and 0.345
- examples:
  - `{"max":20,"n":3}` Put them in order, smallest first.
  - `{"max":999,"min":100,"n":4}` Put them in order, smallest first.
  - `{"kind":"dec","n":4}` Put them in order, smallest first.
  - `{"kind":"dec","n":4,"places":3}` Put them in order, smallest first.
  - `{"kind":"frac","dens":[2,3,4,6,8],"n":3}` Put them in order, smallest first.

### odd_even
Is it odd or even? Pair them up. (pick) 2.OA.C.3
- max: biggest number, 20 shows a picture
- min: smallest
- examples:
  - `{"max":20,"min":3}` Is 12 odd or even?
  - `{"max":99,"min":21}` Is 70 odd or even?

### even_double
Write an even number as two equal parts. (fill) 2.OA.C.3
- max: biggest even number
- examples:
  - `{"max":20}` Same number in both boxes!

### sort_nums
Sort number cards into two bins. (sort) 2.OA.C.3 4.OA.B.4 1.NBT.B.3
- by: odd (odd or even), size (less or more than a number), prime (prime or not), factor (factor of a number or not)
- max: biggest number
- of: for factor and size: the number
- examples:
  - `{"by":"odd","max":30}` Sort the cards.
  - `{"by":"size","of":50,"max":99}` Sort the cards.
  - `{"by":"prime","max":30}` Sort the cards.
  - `{"by":"factor","of":24}` Sort the cards.

### line_find
Drag the pin to the number on the number line. (mark) 2.MD.B.6 3.NF.A.2 4.NF.C.6 2.NBT.A.2
- from: left end
- to: right end
- step: space between ticks
- den: fractions: parts in a whole
- label: a number at every how many ticks
- improper: true asks for 5/4 and not 1 1/4
- examples:
  - `{"to":20,"label":5}` Put the pin on 10.
  - `{"to":100,"step":5,"label":10}` Put the pin on 60.
  - `{"den":4}` Put the pin on 2/4.
  - `{"den":3,"to":2}` Put the pin on 1 1/3.
  - `{"step":0.1,"to":1,"label":5}` Put the pin on 0.7.
  - `{"to":1000,"step":50,"label":10}` Put the pin on 950.

### line_read
What number is at the dot on the number line? (num) 2.MD.B.6 3.NF.A.2 4.NF.C.6
- from: left end
- to: right end
- step: space between ticks
- den: fractions: parts in a whole
- label: a number at every how many ticks
- improper: true wants 5/4 and not 1 1/4
- examples:
  - `{"to":20,"label":5}` What number is at the dot? **11**
  - `{"to":100,"step":10,"label":5}` What number is at the dot? **60**
  - `{"den":6}` What number is at the dot? **3/6**
  - `{"step":0.1,"to":1,"label":10}` What number is at the dot? **0.5**
  - `{"from":200,"to":300,"step":10,"label":5}` What number is at the dot? **270**

### how_far
How far is it from one number to another on the number line? (num) 2.MD.B.6 2.MD.A.4
- max: right end
- examples:
  - `{"max":20}` Wobble hops from 6 to 14. How far is that? **8**
  - `{"max":100}` Gloop hops from 35 to 50. How far is that? **15**

### make_same
Add or take away until both rows have the same number. (build) K.CC.C.6 K.OA.A.1 1.OA.D.7
- max: most in a row, up to 9
- more: true: always add, false: always take some away
- examples:
  - `{"max":6}` Make both rows the same.
  - `{"max":9,"more":false}` Make both rows the same.

### match_more
Two rows matched one with one. How many more, or how many fewer? (num) K.CC.C.6 1.OA.A.1 1.MD.C.4
- max: most in a row, up to 10
- want: more or fewer
- lines: false: no matching lines
- examples:
  - `{"max":6}` How many fewer cats than pigs? **1**
  - `{"max":10,"want":"fewer"}` How many fewer mice than cats? **5**

### quick_look
A sleepy monster hides the dots and lets him peek for two seconds. How many? Good for seeing amounts without counting. (num) K.CC.B.4 K.CC.B.5 K.OA.A.5 1.OA.C.6
- max: most dots, up to 10 (12 for two)
- min: fewest
- how: dice, row (rows of five) or two (two groups to put together)
- examples:
  - `{"max":5}` How many dots? **3**
  - `{"max":10,"min":6,"how":"row"}` How many dots? **9**
  - `{"max":10,"how":"two"}` How many dots? **6**

### compare_blocks
Two numbers in blocks. Tap <, > or = between them. (build) 1.NBT.B.3 2.NBT.A.4
- max: biggest number, up to 999
- min: smallest
- flip: true: often the same digits turned around, like 34 and 43
- examples:
  - `{"max":99,"min":11}` Which sign goes between them?
  - `{"max":999,"min":101}` Which sign goes between them?

## Place value and rounding

### teen_build
A teen number is ten ones and some more. (num) K.NBT.A.1 1.NBT.B.2
- form: eq (14 = 10 + ?), count (see it) or both
- examples:
  - `{"form":"eq"}` 15 = 10 + ? **5**
  - `{"form":"count"}` What number is this? **16**

### tens_ones
How many tens and ones (and hundreds)? Read the blocks or fill in the words. (num, fill) 1.NBT.B.2 2.NBT.A.1
- max: biggest number, up to 999
- min: smallest
- form: read (blocks to number), split (number to tens and ones), join (words to number) or tens (how many tens in all)
- examples:
  - `{"max":99,"form":"read"}` What number is this? **56**
  - `{"max":99,"form":"split"}` 67 is how many tens and ones?
  - `{"max":999,"min":101,"form":"join"}` 4 hundreds, 8 tens and 9 ones make what number? **489**
  - `{"max":999,"min":101,"form":"read"}` What number is this? **769**

### build_num
Build the number with hundreds, tens and ones. (build) 1.NBT.B.2 2.NBT.A.1 K.NBT.A.1
- max: biggest number, up to 999
- min: smallest
- short: true asks for as few blocks as he can
- examples:
  - `{"max":99}` Build 56.
  - `{"max":999,"min":101}` Build 668.

### digit_value
How much is this digit worth in the number? (num) 2.NBT.A.1 4.NBT.A.1 5.NBT.A.1 5.NBT.A.3
- max: biggest number
- min: smallest
- dec: digits after the dot, 0 to 3
- examples:
  - `{"max":999,"min":100}` In 576, how much is the 5 worth? **500**
  - `{"max":999999,"min":10000}` In 346,287, how much is the 8 worth? **80**
  - `{"max":99,"dec":2}` In 28.76, how much is the 7 worth? **0.7**

### ten_times
One place to the left is ten times as much, one place to the right is a tenth. (num) 4.NBT.A.1 5.NBT.A.1
- form: times (how many times as much) or tenth
- max: biggest number
- examples:
  - `{"form":"times"}` 60,000 is how many times as much as 6,000? **10**
  - `{"form":"tenth"}` What is 1/10 of 70,000? **7000**

### num_words
Read a number in words and type it. (num) 2.NBT.A.3 4.NBT.A.2 5.NBT.A.3
- max: biggest number
- min: smallest
- dec: digits after the dot, 0 to 3
- examples:
  - `{"max":999,"min":100}` five hundred sixty **560**
  - `{"max":999999,"min":1000}` six hundred thirty-one thousand seven hundred sixty-three **631763**
  - `{"max":9,"dec":2}` three and eighty-nine hundredths **3.89**

### expanded
The stretched-out form: 300 + 40 + 6. (num) 2.NBT.A.3 4.NBT.A.2 1.NBT.B.2 5.NBT.A.3
- max: biggest number
- min: smallest
- form: join (add it up), missing (one part is missing) or times (4 × 10 + 3 × (1/10), with dec)
- dec: digits after the dot
- examples:
  - `{"max":99,"form":"join"}` 50 + 6 = ? **56**
  - `{"max":999,"min":100,"form":"missing"}` 668 = ? + 60 + 8 **600**
  - `{"max":99999,"min":1000}` 40,000 + 3,000 + 700 + 90 + 6 = ? **43796**
  - `{"max":9,"dec":2}` 6.69 = ? + 0.6 + 0.09 **6**
  - `{"max":99,"dec":2,"form":"times"}` 7 × 10 + 7 × 1 + 4 × (1/100) = ? **77.04**

### make_digits
Use digit cards to make the biggest or the smallest number. (build) 2.NBT.A.1 2.NBT.A.4 4.NBT.A.2
- n: how many digits, 2 to 5
- want: biggest or smallest
- examples:
  - `{"n":3}` Make the biggest number you can.
  - `{"n":4,"want":"smallest"}` Make the smallest number you can.

### round_num
Round to the nearest ten, hundred, thousand, whole number or tenth. (num) 3.NBT.A.1 4.NBT.A.3 5.NBT.A.4
- to: 10, 100, 1000, 10000, 100000, 1 or 0.1 or 0.01
- max: biggest number
- min: smallest
- examples:
  - `{"to":10,"max":99}` Round 56 to the nearest ten. **60**
  - `{"to":100,"max":999,"min":100}` Round 668 to the nearest hundred. **700**
  - `{"to":1000,"max":99999,"min":1000}` Round 43,796 to the nearest thousand. **44000**
  - `{"to":0.1,"max":9}` Round 4.66 to the nearest tenth. **4.7**
  - `{"to":1,"max":20}` Round 13.8 to the nearest whole number. **14**

### power_ten
Multiply or divide by 10, 100 or 1,000. The digits slide. (num) 5.NBT.A.2 4.NBT.A.1 3.NBT.A.3
- op: x or /
- max: biggest power, 10, 100 or 1000
- dec: digits after the dot in the start number, 0 to 2
- examples:
  - `{"op":"x","max":100}` 535 × 100 = ? **53500**
  - `{"op":"x","max":1000,"dec":2}` 1.53 × 100 = ? **153**
  - `{"op":"/","max":100,"dec":1}` 45.3 ÷ 10 = ? **4.53**

### power_exp
Powers of ten with the little raised number: 10^3 is 1,000. The ^ is drawn as a small number up high. (num) 5.NBT.A.2
- form: value (10^3 = ?), times (4 × 10^3), over (45,000 ÷ 10^3), count (1,000 is 10 to which power?) or any
- max: biggest little number, up to 6
- dec: digits after the dot in the start number, 0 to 2
- examples:
  - `{"form":"value"}` 10^4 = ? **10000**
  - `{"form":"times"}` 16 × 10^3 = ? **16000**
  - `{"form":"times","dec":2,"max":3}` 4.48 × 10^2 = ? **448**
  - `{"form":"over","max":3}` 74,000 ÷ 10^3 = ? **74**
  - `{"form":"count"}` 100,000 = 10 to which power? **5**

### dec_words
Read a decimal out loud: 0.047 is 47 ... what? Drag the word: tenths, hundredths or thousandths. (build) 5.NBT.A.3 4.NF.C.6
- places: 1, 2 or 3 digits after the dot (left out: mixed)
- whole: true: also something in front of the dot, like 3.07
- examples:
  - `{}` How do we say it? Pick the last word.
  - `{"places":3}` How do we say it? Pick the last word.
  - `{"places":2,"whole":true}` How do we say it? Pick the last word.

### round_back
Rounding backwards: which numbers round to 40? (sort, num) 3.NBT.A.1 4.NBT.A.3
- to: 10, 100 or 1000
- max: biggest number
- form: small (the smallest one), big (the biggest one), sort (cards in two bins) or any
- examples:
  - `{"form":"sort"}` Which ten is each number closest to?
  - `{"form":"small"}` What is the smallest whole number that rounds to 70? (nearest ten) **65**
  - `{"to":100,"max":999,"form":"big"}` What is the biggest whole number that rounds to 500? (nearest hundred) **549**

### estimate
About how much? Round first, then add, take away, multiply or divide. (pick) 3.OA.D.8 4.OA.A.3 2.MD.A.3
- op: +, -, x or /
- to: for + and -: round to 10 or 100
- max: biggest number
- digits: for x: [2,1], [2,2] or [3,1]. For /: [3,1] or [4,1]
- examples:
  - `{"op":"+","to":100,"max":900}` About how much is 509 + 524?
  - `{"op":"-","to":10,"max":99}` About how much is 88 − 22?
  - `{"op":"x","digits":[2,2]}` About how much is 49 × 39?
  - `{"op":"/","digits":[3,1]}` About how much is 421 ÷ 6?

## Adding and taking away

### add_pic
Two groups of things in a picture. How many in all? (num) K.OA.A.1 K.OA.A.5 1.OA.C.5
- max: biggest answer, up to 20
- examples:
  - `{"max":5}` 2 + 2 = ? **4**
  - `{"max":10}` 1 + 6 = ? **7**

### sub_pic
Some things are crossed out. How many are left? (num) K.OA.A.1 K.OA.A.5 1.OA.C.5
- max: biggest number to start with
- examples:
  - `{"max":5}` 4 − 3 = ? **1**
  - `{"max":10}` 7 − 2 = ? **5**

### add_fact
An adding fact. Good for sprints too. (num) K.OA.A.5 1.OA.C.6 2.OA.B.2
- max: biggest answer
- min: smallest answer
- past10: true: only facts that go past ten
- plus: only facts with this number
- examples:
  - `{"max":5}` 0 + 3 = ? **3**
  - `{"max":10}` 6 + 1 = ? **7**
  - `{"max":20,"past10":true}` 5 + 9 = ? **14**
  - `{"max":20}` 5 + 8 = ? **13**

### sub_fact
A taking-away fact. (num) K.OA.A.5 1.OA.C.6 2.OA.B.2
- max: biggest number to start with
- past10: true: only facts that go back past ten
- minus: only facts that take away this number
- examples:
  - `{"max":5}` 3 − 3 = ? **0**
  - `{"max":10}` 7 − 1 = ? **6**
  - `{"max":20,"past10":true}` 11 − 5 = ? **6**

### make_ten
What goes with it to make ten (or 5, 20, 100)? (num) K.OA.A.4 1.OA.C.6
- to: 10, 5, 20 or 100
- form: blank first, last or any
- examples:
  - `{}` 5 + ? = 10 **5**
  - `{"to":20}` ? + 12 = 20 **8**
  - `{"to":100}` 50 + ? = 100 **50**

### doubles
Doubles, and doubles plus one. (num) 1.OA.C.6 2.OA.B.2
- max: biggest number to double
- near: true: doubles plus one
- examples:
  - `{"max":10}` 6 + 6 = ? **12**
  - `{"max":9,"near":true}` 7 + 8 = ? **15**

### add_three
Three small numbers. Look for two that make ten. (num) 1.OA.A.2 1.OA.B.3 2.OA.B.2
- max: biggest answer
- ten: true: two of them always make ten
- examples:
  - `{"max":20,"ten":true}` 5 + 5 + 5 = ? **15**
  - `{"max":20}` 7 + 6 + 2 = ? **15**

### add_flip
Turn-around facts: 3 + 8 is the same as 8 + 3. (num) 1.OA.B.3
- max: biggest answer
- examples:
  - `{"max":20}` 8 + 5 = 5 + ? **8**

### fact_family
Use an adding fact to solve a taking-away one. (num) 1.OA.B.4 1.OA.C.6
- max: biggest number
- examples:
  - `{"max":10}` 1 + 6 = 7. So 7 − 6 = ? **1**
  - `{"max":20}` 7 + 2 = 9. So 9 − 2 = ? **7**

### sub_as_add
Think of taking away as finding the missing part. (num) 1.OA.B.4 2.OA.B.2 1.OA.C.6
- max: biggest number
- examples:
  - `{"max":20}` 13 − 7 = ? **6**

### missing
Find the missing number in an adding or taking-away sentence. (num) 1.OA.D.8 1.OA.C.6 2.NBT.B.5 1.OA.B.4
- op: + or - or any
- max: biggest number
- spot: first, second or any: where the blank is
- examples:
  - `{"op":"+","max":20}` 7 + ? = 13 **6**
  - `{"op":"-","max":20,"spot":"second"}` 15 − ? = 12 **3**
  - `{"op":"-","max":20,"spot":"first"}` ? − 5 = 7 **12**
  - `{"op":"+","max":100}` 50 + ? = 66 **16**

### bond_missing
A number bond with one part missing. Type it. (num) K.OA.A.3 1.OA.C.6 K.OA.A.4
- max: biggest whole
- whole: always this whole
- examples:
  - `{"max":10}` 7 is 4 and ? **3**
  - `{"whole":7}` 7 is 4 and ? **3**

### split_num
Split a group into two parts, by touching. (build) K.OA.A.3
- max: biggest whole, up to 12
- examples:
  - `{"max":10}` Put 4 in the pink circle.

### eq_true
Is this number sentence true or false? (pick) 1.OA.D.7
- max: biggest number
- examples:
  - `{"max":10}` 8 = 7
  - `{"max":20}` 15 = 12 + 2

### balance_it
Put number blocks in the pan until the balance is level. (build) 1.OA.D.7 1.OA.D.8
- max: biggest side
- examples:
  - `{"max":10}` Make both sides the same.
  - `{"max":20}` Make both sides the same.

### balance_eq
What is hiding in the mystery box so both sides are equal? (num) 1.OA.D.8 1.OA.D.7 1.OA.B.3
- max: biggest side
- examples:
  - `{"max":20}` 7 + 7 = ? + 8 **6**
  - `{"max":100}` 11 + 65 = ? + 57 **19**

### add_tens
Add tens: 30 + 40, or 34 + 20. (num) 1.NBT.C.4 2.NBT.B.5 1.NBT.C.5
- max: biggest answer
- plain: true: only whole tens like 30 + 40
- examples:
  - `{"max":100,"plain":true}` 30 + 50 = ? **80**
  - `{"max":99}` 16 + 50 = ? **66**

### sub_tens
Take away tens: 70 − 30, or 74 − 30. (num) 1.NBT.C.6 2.NBT.B.5
- max: biggest number to start with
- plain: true: only whole tens
- examples:
  - `{"max":90,"plain":true}` 60 − 30 = ? **30**
  - `{"max":99}` 77 − 10 = ? **67**

### add_2d1d
Two digits plus one digit. (num) 1.NBT.C.4 2.NBT.B.5
- max: biggest answer
- regroup: true makes a new ten, false never does
- examples:
  - `{"max":99,"regroup":false}` 64 + 5 = ? **69**
  - `{"max":99,"regroup":true}` 77 + 4 = ? **81**

### sub_2d1d
Two digits take away one digit. (num) 2.NBT.B.5 1.NBT.C.6
- max: biggest number
- regroup: true breaks a ten, false never does
- examples:
  - `{"max":99,"regroup":true}` 61 − 5 = ? **56**
  - `{"max":99,"regroup":false}` 47 − 1 = ? **46**

### add_2d
Two digits plus two digits. (num) 2.NBT.B.5 1.NBT.C.4 2.NBT.B.9
- max: biggest answer
- regroup: true makes a new ten, false never does, any mixes
- examples:
  - `{"max":99,"regroup":false}` 17 + 52 = ? **69**
  - `{"max":100,"regroup":true}` 37 + 43 = ? **80**
  - `{"max":180,"regroup":"any"}` 79 + 82 = ? **161**

### sub_2d
Two digits take away two digits. (num) 2.NBT.B.5 2.NBT.B.9
- max: biggest number
- regroup: true breaks a ten, false never does, any mixes
- examples:
  - `{"max":99,"regroup":false}` 69 − 60 = ? **9**
  - `{"max":99,"regroup":true}` 70 − 23 = ? **47**

### add_trade
Add with blocks: he trades ten ones for a ten with his own fingers and types the sum. (num) 2.NBT.B.5 2.NBT.B.7 2.NBT.B.9
- max: biggest answer
- examples:
  - `{"max":99}` 35 + 59 = ? **94**

### sub_feed
Take away with blocks: he feeds them to the monster, breaks a ten when he needs more ones, and types what is left. (num) 2.NBT.B.5 2.NBT.B.7 2.NBT.B.9
- max: biggest number
- regroup: true always needs a broken ten
- examples:
  - `{"max":60,"regroup":true}` 41 − 26 = ? **15**
  - `{"max":60,"regroup":false}` 46 − 15 = ? **31**

### hop_add
Hop along the number line with tens and ones to add or take away, and type where you land. (num) 2.MD.B.6 2.NBT.B.5 2.NBT.B.9
- op: + or -
- max: biggest number, up to 100
- examples:
  - `{"op":"+","max":100}` 43 + 29 = ? **72**
  - `{"op":"-","max":100}` 83 − 24 = ? **59**

### hop_two
A story with two trips on the number line. Hop both, then type where it ends. (num) 2.OA.A.1 2.MD.B.6
- max: biggest number, up to 100
- examples:
  - `{"max":100}` Pip sits on spot 81. A bee! Pip hops back 13. The bee is gone, so Pip hops forward 21. Which spot is that? **89**

### add_many
Add three or four two-digit numbers. (num) 2.NBT.B.6
- n: how many numbers, 3 or 4
- max: biggest answer
- examples:
  - `{"n":3,"max":150}` 36 + 34 + 40 = ? **110**
  - `{"n":4,"max":200}` 30 + 19 + 47 + 41 = ? **137**

### comp_add
Make it friendly: 38 + 27 is the same as 40 + ? (num) 2.NBT.B.5 3.NBT.A.2 2.NBT.B.9
- max: biggest answer
- examples:
  - `{"max":100}` 38 + 53 = 40 + ? **51**

### add_big
Add numbers with three or more digits. Type the answer. (num) 2.NBT.B.7 3.NBT.A.2 4.NBT.B.4
- digits: how many digits, 3 to 6
- max: biggest answer
- regroup: false: never trades
- trades: exactly how many trades: 0, 1, 2 or more
- spot: where the first trade is: ones, tens or hundreds
- short: true: the second number has one digit less, like 245 + 30
- examples:
  - `{"digits":3,"max":1000}` 181 + 650 = ? **831**
  - `{"digits":3,"max":1000,"regroup":false}` 353 + 625 = ? **978**
  - `{"digits":3,"max":999,"trades":1,"spot":"tens"}` 362 + 450 = ? **812**
  - `{"digits":5}` 56,521 + 56,402 = ? **112923**

### sub_big
Take away with three or more digits. Type the answer. (num) 2.NBT.B.7 3.NBT.A.2 4.NBT.B.4
- digits: how many digits, 3 to 6
- regroup: false: never trades
- zeros: true: the top number has zeros, like 402
- trades: exactly how many trades: 0, 1, 2 or more
- spot: where the first trade is: ones, tens or hundreds
- short: true: the second number has one digit less, like 345 − 62
- examples:
  - `{"digits":3}` 635 − 588 = ? **47**
  - `{"digits":3,"zeros":true}` 601 − 77 = ? **524**
  - `{"digits":3,"regroup":false}` 494 − 362 = ? **132**
  - `{"digits":3,"trades":1,"spot":"tens"}` 635 − 350 = ? **285**
  - `{"digits":5}` 85,154 − 82,540 = ? **2614**

### column_add
Add in columns: fill in every step, the little traded tens too. (fill) 3.NBT.A.2 4.NBT.B.4 2.NBT.B.7
- digits: how many digits, 2 to 5
- max: biggest answer
- dec: digits after the dot, 0 to 2
- trades: exactly how many trades: 0, 1, 2 or more
- spot: where the first trade is: ones, tens or hundreds
- examples:
  - `{"digits":2,"max":99}` 18 + 58. Fill in every box.
  - `{"digits":3}` 779 + 455. Fill in every box.
  - `{"digits":3,"max":999,"trades":2}` 197 + 705. Fill in every box.
  - `{"digits":3,"dec":2}` 8.41 + 5.89. Fill in every box.

### column_sub
Take away in columns: fill in every step, broken tens too. (fill) 3.NBT.A.2 4.NBT.B.4 2.NBT.B.7
- digits: how many digits, 2 to 5
- zeros: true: zeros on top, like 80 or 402
- dec: digits after the dot, 0 to 2
- max: biggest top number
- trades: exactly how many trades: 0, 1, 2 or more
- spot: where the first trade is: ones, tens or hundreds
- examples:
  - `{"digits":2}` 86 − 58. Fill in every box.
  - `{"digits":2,"zeros":true}` 60 − 23. Fill in every box.
  - `{"digits":3}` 884 − 417. Fill in every box.
  - `{"digits":3,"zeros":true}` 801 − 589. Fill in every box.
  - `{"digits":3,"trades":1,"spot":"tens"}` 619 − 485. Fill in every box.

### fill_ten
Add past ten with a ten frame: he drags loose blocks in until the ten is full, sees what is left, and types the sum. (num) 1.OA.C.6 K.OA.A.4 2.OA.B.2
- max: biggest answer, 11 to 18
- big: biggest number in the frame at the start, 9
- examples:
  - `{"max":18}` 8 + 6 = ? **14**

### pick_op
Read a story and choose the sign: plus or minus, times or divided by. No working out. (build) 1.OA.A.1 K.OA.A.2 2.OA.A.1 3.OA.A.3 4.OA.A.2
- ops: +- (normal), x/ or all
- max: biggest number
- examples:
  - `{"max":10}` Noodle puts 8 socks in the washing machine. It is hungry! It eats 4 of them. How many socks come out? Which sign do we need?
  - `{"max":100}` Noodle's monster book has 60 pages. Noodle has read 27 pages. How many pages are still to go? Which sign do we need?
  - `{"ops":"x/","max":50}` 6 monsters burp 4 times each. How many burps? Which sign do we need?
  - `{"ops":"all","max":60}` 8 monsters each eat 6 sandwiches. How many sandwiches do they eat? Which sign do we need?

## Multiplying and dividing

### equal_groups
See equal groups. How many in all? (num) 3.OA.A.1 2.OA.C.4 3.OA.A.3
- g: most groups, up to 10
- s: most in a group, up to 10
- times: true writes it as 4 × 3
- form: total (words) or times (4 × 3), same as times
- examples:
  - `{"g":4,"s":5}` 3 boxes with 4 each. How many carrots? **12**
  - `{"g":6,"s":6,"times":true}` 5 × 2 = ? **10**

### share_out
Share a pile so everyone gets the same, by touching. (build) 3.OA.A.2 2.OA.C.4
- n: most things, up to 30
- g: most groups, up to 6
- sign: true writes 12 ÷ 3 = 4 at the end (grade 3 and up)
- examples:
  - `{"n":12,"g":4}` Share 10 carrots fairly.
  - `{"n":24,"g":6}` Share 15 gems fairly.

### share_fact
Share a number of things between groups. How many in each? (num) 3.OA.A.2 3.OA.A.3
- max: most things
- t: how many groups can be, a list
- examples:
  - `{"max":30}` 12 carrots, 2 plates. How many on each? **6**
  - `{"max":81}` 21 gems, 7 plates. How many on each? **3**

### group_fact
Pack a number of things into groups of one size. How many groups? (num) 3.OA.A.2 3.OA.A.3
- max: most things
- t: how many go in a group, a list
- examples:
  - `{"max":30}` 12 carrots, 2 in a bag. How many bags? **6**
  - `{"max":81}` 21 gems, 7 in a bag. How many bags? **3**

### array_total
Rows and columns. How many in all? (num) 2.OA.C.4 3.OA.A.1 3.OA.A.3
- r: most rows
- c: most columns
- times: true writes 3 × 4 at the end (grade 3 and up), else 4 + 4 + 4
- examples:
  - `{"r":5,"c":5}` 4 rows of 4. How many carrots? **16**
  - `{"r":9,"c":9,"times":true}` 7 rows of 3. How many gems? **21**

### array_build
Drag the corner to make the right rows and columns. (build) 2.OA.C.4 3.OA.A.1 2.G.A.2
- max: most rows and columns, up to 10
- r: exact rows
- c: exact columns
- examples:
  - `{"max":5}` Make 4 rows of 4.
  - `{"max":10}` Make 7 rows of 3.

### array_add
Write rows as adding (and as times). (fill) 2.OA.C.4 3.OA.A.1
- r: most rows, up to 5
- c: most columns, up to 6
- times: true also asks for 3 × 5
- examples:
  - `{"r":4,"c":5}` Fill in the boxes.
  - `{"r":5,"c":6,"times":true}` Fill in the boxes.

### mul_fact
A times table fact. Good for sprints. (num) 3.OA.C.7 3.OA.A.1 4.OA.A.1
- t: tables to use, like [2,5,10]
- max: biggest other number, normal 10
- examples:
  - `{"t":[2,5,10]}` 6 × 5 = ? **30**
  - `{"t":[6,7,8,9]}` 2 × 8 = ? **16**
  - `{}` 5 × 5 = ? **25**

### div_fact
A dividing fact. (num) 3.OA.C.7 3.OA.A.2 3.OA.B.6
- t: divide by these
- max: biggest answer, normal 10
- examples:
  - `{"t":[2,5,10]}` 30 ÷ 5 = ? **6**
  - `{"t":[6,7,8,9]}` 16 ÷ 8 = ? **2**

### mul_missing
Find the missing number in a times or dividing sentence. (num) 3.OA.A.4 3.OA.B.6 3.OA.C.7
- t: tables to use
- op: x, / or any
- max: biggest other number
- examples:
  - `{"op":"x"}` ? × 6 = 36 **6**
  - `{"op":"/"}` ? ÷ 7 = 3 **21**
  - `{"op":"any","t":[3,4]}` 3 × ? = 18 **6**

### mul_flip
Turn it around: 3 × 8 is the same as 8 × 3. (num) 3.OA.B.5
- max: biggest number
- examples:
  - `{"max":9}` 8 × 6 = 6 × ? **8**

### mul_split
Break one table fact into two easy ones. (fill) 3.OA.B.5 3.MD.C.7 3.OA.C.7
- t: tables to use
- at: where to cut, normal 5
- examples:
  - `{"t":[6,7,8]}` Break it apart: 7 × 6

### mul_assoc
Three numbers to multiply. Do the easy pair first. (num) 3.OA.B.5
- max: biggest single number
- examples:
  - `{"max":5}` 2 × 4 × 4 = ? **32**

### mul_zero_one
Times zero and times one. (num) 3.OA.C.7 3.OA.B.5 3.OA.D.9
- examples:
  - `{}` 6 × 1 = ? **6**

### fact_family_mul
Use a times fact to solve a dividing one. (num) 3.OA.B.6 3.OA.C.7
- t: tables to use
- examples:
  - `{"t":[3,4,6]}` 4 × 6 = 24. So 24 ÷ 4 = ? **6**

### mul_tens
One digit times tens, hundreds or thousands. (num) 3.NBT.A.3 4.NBT.B.5
- max: biggest round number: 90, 900 or 9000
- by: biggest one-digit number
- both: true: both numbers are tens, like 30 × 40
- examples:
  - `{"max":90}` 6 × 60 = ? **360**
  - `{"max":9000}` 3 × 800 = ? **2400**
  - `{"both":true}` 50 × 50 = ? **2500**

### mul_big
Bigger multiplying. Type the answer. (num) 4.NBT.B.5 5.NBT.B.5
- digits: how many digits, like [2,1], [4,1], [2,2] or [3,2]
- max: biggest answer
- examples:
  - `{"digits":[2,1]}` 56 × 6 = ? **336**
  - `{"digits":[2,2]}` 67 × 23 = ? **1541**
  - `{"digits":[4,1]}` 4,891 × 6 = ? **29346**
  - `{"digits":[3,2]}` 559 × 11 = ? **6149**

### mul_area
Fill in the little boxes of an area model. (fill) 4.NBT.B.5 3.OA.B.5 5.NBT.B.5
- digits: like [2,1], [3,1] or [2,2]
- examples:
  - `{"digits":[2,1]}` 56 × 6. Fill in every box.
  - `{"digits":[2,2]}` 67 × 23. Fill in every box.

### column_mul
Multiply in columns: fill in every step. (fill) 4.NBT.B.5 5.NBT.B.5
- digits: like [2,1], [3,1], [4,1] or [2,2]
- partial: true: every little product gets its own row, like 30 × 40 and 30 × 6, and then he adds them
- examples:
  - `{"digits":[2,1]}` 56 × 6. Fill in every box.
  - `{"digits":[3,1]}` 668 × 4. Fill in every box.
  - `{"digits":[2,2]}` 36 × 45. Fill in every box.
  - `{"digits":[2,2],"partial":true}` 56 × 77. One row for every little product.

### div_big
Bigger dividing, with or without leftovers. (num, fill) 4.NBT.B.6 5.NBT.B.6 4.OA.A.3
- digits: like [2,1], [3,1], [4,1] or [4,2]
- rem: true: there are leftovers, he fills in both numbers
- examples:
  - `{"digits":[2,1]}` 54 ÷ 6 = ? **9**
  - `{"digits":[2,1],"rem":true}` 41 ÷ 5
  - `{"digits":[4,1]}` 4,475 ÷ 5 = ? **895**
  - `{"digits":[4,2]}` 7,440 ÷ 30 = ? **248**

### column_div
Long division: fill in every step. (fill) 4.NBT.B.6 5.NBT.B.6
- digits: like [2,1], [3,1], [4,1] or [3,2]
- examples:
  - `{"digits":[2,1]}` 65 ÷ 6. Fill in every box.
  - `{"digits":[3,1]}` 668 ÷ 3. Fill in every box.

### div_tens
Dividing with tens and hundreds: 2,400 ÷ 6 or 1,200 ÷ 30. (num) 5.NBT.B.6 4.NBT.B.6 3.NBT.A.3
- both: true: divide by tens too
- max: biggest answer: 90 or 900
- examples:
  - `{}` 3,600 ÷ 6 = ? **600**
  - `{"both":true}` 21,000 ÷ 70 = ? **300**

### factor_pair
Find the partner: 24 = 3 × ? (num) 4.OA.B.4 3.OA.B.6
- max: biggest number, up to 100
- examples:
  - `{"max":40}` 14 = 2 × ? **7**
  - `{"max":100}` 21 = 7 × ? **3**

### factors_all
Fill in every factor pair of a number. (fill) 4.OA.B.4
- max: biggest number, up to 100
- both: true: only the first pair has a start, he finds both numbers of the others
- examples:
  - `{"max":36}` Find every factor pair of 16.
  - `{"max":100,"both":true}` 66 has 4 factor pairs. Find them all. Does 2 fit? Does 3 fit? Keep going up.

### factor_which
Which one is a factor? (pick) 4.OA.B.4
- max: biggest number
- examples:
  - `{"max":60}` Which is a factor of 35?

### multiple_which
Which one is a multiple? (pick) 4.OA.B.4
- t: numbers to use
- max: biggest choice
- examples:
  - `{}` Which is a multiple of 6?

### prime_which
Is this number prime or not (composite)? (pick) 4.OA.B.4
- max: biggest number, up to 100
- examples:
  - `{"max":30}` Is 26 prime or composite?
  - `{"max":100}` Is 16 prime or composite?

### rule_next
Follow the rule. What comes next? (num) 4.OA.C.5 3.OA.D.9
- op: +, - or x
- max: biggest jump
- find: next, or rule (what is the jump?)
- examples:
  - `{"op":"+"}` Add 8: 11, 19, 27, 35, ? **43**
  - `{"op":"x"}` Times 3: 1, 3, 9, 27, ? **81**
  - `{"op":"-","find":"rule"}` 56, 49, 42, 35. Every time, take away what? **7**

### io_table
A machine changes every number the same way. Fill in the table. (fill) 3.OA.D.9 4.OA.C.5 4.MD.A.1
- op: +, - or x
- max: biggest number in the rule
- examples:
  - `{"op":"+"}` What does the machine do? Fill in the table.
  - `{"op":"x"}` What does the machine do? Fill in the table.

### two_rules
Two rules side by side. Fill in both and see how they go together. (fill, num, mark) 5.OA.B.3
- max: biggest jump
- ask: fill (normal), link (how many times is the right side the left side) or graph (put the pairs on a grid)
- examples:
  - `{}` Left: add 3. Right: add 9.
  - `{"ask":"link"}` Left adds 1. Right adds 4. The right number is always how many times the left number? **4**
  - `{"ask":"graph"}` Both start at 0. Left adds 1, right adds 2. Work out the first 4 pairs and tap their points.

### letter_eq
A letter stands for a number: 3 × 4 + n = 20. What is n? (num) 3.OA.D.8 4.OA.A.3 3.OA.A.4
- max: biggest number
- steps: 1 or 2 (normal)
- op: +, - or x: the last sign (left out: mixed)
- examples:
  - `{"max":50}` 6 × 7 − p = 7. What is p? **35**
  - `{"max":100}` 3 × 8 − p = 15. What is p? **9**
  - `{"steps":1,"max":60}` 20 ÷ b = 4. What is b? **5**

### order_ops
Several steps in one line. Parentheses first, then × and ÷, then + and −. (num) 5.OA.A.1 3.OA.D.8
- level: 1 (no parentheses), 2 (parentheses), 3 (two of them) or 4 (parentheses inside brackets)
- examples:
  - `{"level":1}` 6 + 6 × 5 = ? **36**
  - `{"level":2}` (7 + 3) × 5 = ? **50**
  - `{"level":3}` (7 − 5) × (3 + 3) = ? **12**
  - `{"level":4}` 4 × {9 + 8 − (6 + 1)} = ? **40**

### write_expr
Turn the words into a line of numbers and signs: tap the right one, or build it from cards. (pick, order) 5.OA.A.2
- level: 1: add and multiply, 2: all kinds
- form: build: he makes it himself from cards. Normal: he picks the right one
- examples:
  - `{}` Take 6 from 14, then double it.
  - `{"form":"build"}` Take 8 away from 11, then multiply by 5. Build it with the cards.

### expr_compare
How many times as big? No working out needed. (num) 5.OA.A.2 5.NF.B.5
- examples:
  - `{}` 4 × (572 + 641) is how many times as big as 572 + 641? **4**

### times_as_many
Times as many: 35 is 5 times as many as 7. (num) 4.OA.A.1 4.OA.A.2
- max: biggest number
- find: big, small or times
- form: same as find
- examples:
  - `{"max":50}` 36 is 6 times as many as what? **6**
  - `{"find":"times"}` 21 is how many times as many as 7? **3**

### square_fact
A number times itself: 7 × 7. (num) 3.OA.C.7
- max: biggest number, normal 10
- examples:
  - `{}` 6 × 6 = ? **36**

## Fractions

### equal_parts
Which one is cut into fair, equal parts? (pick) 1.G.A.3 2.G.A.3 3.G.A.2
- d: how many parts, a list
- examples:
  - `{"d":[2,4]}` Which one is cut into 4 equal parts?
  - `{"d":[3,6]}` Which one is cut into 6 equal parts?

### part_words
Color a half, a third, a fourth (or two thirds). (build) 1.G.A.3 2.G.A.3
- d: how many parts, a list of 2, 3, 4
- more: true asks for more than one part
- examples:
  - `{"d":[2,4]}` Color one fourth.
  - `{"d":[2,3,4],"more":true}` Color one third.

### parts_in_whole
How many halves, thirds or fourths make a whole (or two wholes)? (num) 1.G.A.3 2.G.A.3 3.NF.A.3
- d: how many parts, a list
- wholes: most wholes
- examples:
  - `{"d":[2,3,4]}` How many thirds make one whole? **3**
  - `{"d":[2,3,4,6,8],"wholes":3}` How many sixths make one whole? **6**

### story_shares
Fair shares in a story: what is one share called, how much is left, whose pieces are bigger, how many monsters get a piece? (pick, num) 1.G.A.3 2.G.A.3
- d: how many shares, a list of 2, 3, 4
- ask: name, left, bigger, feed or any
- examples:
  - `{"d":[2,4],"ask":"name"}` Grumbo and 1 friend share one giant cookie. Everybody gets the same. How much of the giant cookie does Grumbo get?
  - `{"ask":"left"}` A pizza is cut into thirds. Tilly eats one third. How much of the pizza is left?
  - `{"ask":"bigger"}` Blip cuts a mud pie into halves. Noodle cuts a mud pie that is just as big into fourths. Who has the bigger pieces?
  - `{"ask":"feed"}` Fizz has 2 pizzas and cuts both into halves. Every monster gets one piece. How many monsters get a piece? **4**

### frac_name
What fraction is colored? Type it. (num) 3.NF.A.1 3.G.A.2 2.G.A.3
- d: bottoms to use, a list
- pic: bar, circle or pizza
- max: 1, or 2 for more than one whole
- unit: true: just one part is colored
- examples:
  - `{"d":[2,3,4],"pic":"circle"}` What fraction is colored? **2/3**
  - `{"d":[6,8],"pic":"bar"}` What fraction is colored? **2/8**
  - `{"d":[4],"max":2}` What fraction is colored? **6/4**
  - `{"unit":true}` What fraction is colored? **1/4**

### frac_shade
Color the fraction. With cut, he cuts the bar first. (build) 3.NF.A.1 3.G.A.2 2.G.A.3
- d: bottoms to use, a list
- cut: true: he makes the parts too
- max: 1, or 2 for more than one whole
- examples:
  - `{"d":[3,4,6]}` Show 2/4.
  - `{"d":[3,4,6],"cut":true}` Show 1/4.

### frac_set
What fraction of a group of things? (num) 3.NF.A.1 4.NF.B.4
- max: most things, up to 12
- d: group sizes to use, like [4, 6, 8]
- examples:
  - `{"max":8}` What fraction are frogs? **3/6**

### frac_equiv
Fill in the box to make the same size: 1/2 = □/8. (fill) 3.NF.A.3 4.NF.A.1 5.NF.B.5
- d: first bottoms, a list
- max: biggest bottom, up to 100
- hide: top, bottom or any
- examples:
  - `{"d":[2,3,4],"max":8}` Same size! What goes in the box?
  - `{"max":24}` Same size! What goes in the box?
  - `{"d":[10],"max":100}` Same size! What goes in the box?

### frac_equiv_build
Color the second bar so it is just as long as the first. (build) 3.NF.A.3 4.NF.A.1
- d: first bottoms
- max: biggest bottom, up to 16
- examples:
  - `{"d":[2,3,4],"max":12}` Make the second bar just as long.

### frac_simplify
Say it with the smallest numbers. (num) 4.NF.A.1 5.NF.B.5
- max: biggest bottom
- examples:
  - `{"max":24}` Write 16/20 with the smallest numbers. **4/5**

### frac_whole
Whole numbers and fractions: 3 = □/4, or 8/4 = ? (fill, num) 3.NF.A.3 4.NF.B.3 5.NF.B.3
- d: bottoms
- form: to (3 = □/4) or from (8/4 = ?)
- examples:
  - `{"form":"to"}` How many fourths are in 3 wholes?
  - `{"form":"from"}` 4/4 = ? **1**

### frac_split
Break a fraction into two: 5/8 = 2/8 + □/8. With max 2 it is more than a whole: 1 3/8 = 8/8 + □/8. (fill) 4.NF.B.3
- d: bottoms
- max: 1, or 2 to go past one whole
- examples:
  - `{"d":[4,5,6,8]}` Break it into two parts.
  - `{"max":2}` Break it into a whole and some more.

### frac_add
Add fractions with the same bottom. (num) 4.NF.B.3
- d: bottoms
- max: 1, or 2 to go past one whole
- simplest: true: wants the smallest numbers
- examples:
  - `{"d":[4,5,8]}` 2/5 + 2/5 = ? **4/5**
  - `{"max":2}` 6/8 + 4/8 = ? **10/8**
  - `{"simplest":true,"d":[6,8,10,12]}` 2/12 + 2/12 = ? **1/3**

### frac_sub
Take away fractions with the same bottom. (num) 4.NF.B.3
- d: bottoms
- max: 1, or 2 to start past one whole
- simplest: true: wants the smallest numbers
- examples:
  - `{"d":[4,5,8]}` 4/5 − 2/5 = ? **2/5**
  - `{"max":2}` 3/8 − 2/8 = ? **1/8**

### frac_add_unlike
Add fractions with different bottoms. (num) 5.NF.A.1
- dens: bottoms to use
- easy: true: one bottom fits into the other
- examples:
  - `{"dens":[2,4,8],"easy":true}` 1/2 + 1/4 = ? **3/4**
  - `{"dens":[2,3,4,5,6]}` 4/5 + 1/2 = ? **13/10**

### frac_sub_unlike
Take away fractions with different bottoms. (num) 5.NF.A.1
- dens: bottoms to use
- easy: true: one bottom fits into the other
- examples:
  - `{"dens":[2,4,8],"easy":true}` 1/2 − 1/4 = ? **1/4**
  - `{"dens":[2,3,4,5,6]}` 4/5 − 1/2 = ? **3/10**

### mixed_to_improper
Turn 1 3/4 into fourths. (num) 4.NF.B.3 3.NF.A.3
- d: bottoms
- examples:
  - `{"d":[2,3,4]}` 2 2/3 is how many thirds? **8**

### improper_to_mixed
Turn 7/4 into 1 3/4. (num) 4.NF.B.3 5.NF.B.3 3.NF.A.3
- d: bottoms
- examples:
  - `{"d":[2,3,4]}` Write 8/3 as a mixed number. **2 2/3**

### mixed_add
Add mixed numbers. (num) 4.NF.B.3 5.NF.A.1
- d: bottoms
- unlike: true: different bottoms
- regroup: true: the pieces always make a new whole (or a whole must be broken), false: never
- examples:
  - `{"d":[4,5,8]}` 3 3/5 + 3 4/5 = ? **7 2/5**
  - `{"d":[4,5,8],"regroup":false}` 2 3/8 + 4 2/8 = ? **6 5/8**
  - `{"unlike":true}` 2 3/4 + 4 1/3 = ? **7 1/12**

### mixed_sub
Take away mixed numbers. Sometimes a whole must be broken. (num) 4.NF.B.3 5.NF.A.1
- d: bottoms
- unlike: true: different bottoms
- regroup: true: the pieces always make a new whole (or a whole must be broken), false: never
- examples:
  - `{"d":[4,5,8]}` 5 2/5 − 3 3/5 = ? **1 4/5**
  - `{"d":[4,5,8],"regroup":true}` 5 2/4 − 1 3/4 = ? **3 3/4**
  - `{"unlike":true}` 3 3/8 − 2 1/4 = ? **1 1/8**

### frac_times_whole
A whole number times a fraction: 3 × 2/5. (num) 4.NF.B.4 5.NF.B.4
- d: bottoms
- unit: true: only one-piece fractions like 1/5
- examples:
  - `{"d":[4,5,8],"unit":true}` 4 × 1/5 = ? **4/5**
  - `{"d":[3,4,5,6]}` 5 × 1/5 = ? **1**

### frac_of
A fraction of a number: 3/4 of 12. (num) 4.NF.B.4 5.NF.B.4 5.NF.B.6
- d: bottoms
- max: biggest number
- examples:
  - `{"d":[2,3,4],"max":20}` 2/3 of 18 = ? **12**
  - `{"max":60}` 4/5 of 15 = ? **12**

### frac_times_frac
A fraction of a fraction: 2/3 × 3/4. (num) 5.NF.B.4 5.NF.B.6
- d: bottoms
- unit: true: only one-piece fractions
- simplest: true: wants the smallest numbers
- examples:
  - `{"unit":true}` 1/4 × 1/4 = ? **1/16**
  - `{"d":[2,3,4,5]}` 3/4 × 1/2 = ? **3/8**

### mixed_mul
Multiply mixed numbers: 2 1/2 × 1 1/3. Cut a rectangle in four parts, or turn both into fractions. (num) 5.NF.B.6 5.NF.B.4 5.NF.B.5
- d: bottoms
- whole: true: one of the numbers is a whole number
- examples:
  - `{"whole":true}` 5 × 2 3/4 = ? **13 3/4**
  - `{"d":[2,3,4]}` 3 1/3 × 2 1/2 = ? **8 1/3**

### frac_area
The area of a rectangle with fraction sides. (num) 5.NF.B.4 4.MD.A.3
- d: bottoms
- examples:
  - `{}` A tile is 2/4 ft by 2/4 ft. What is its area? **4/16**

### frac_scale
Will the answer be bigger, smaller or the same? No working out. (pick) 5.NF.B.5
- examples:
  - `{}` Is 56 × 5/5 bigger or smaller than 56?

### frac_as_div
Sharing gives a fraction: 3 pizzas for 4 friends. (num) 5.NF.B.3
- form: story or numbers
- examples:
  - `{"form":"story"}` 5 sandwiches, 6 monsters. How much for each? **5/6**
  - `{"form":"numbers"}` 7 ÷ 5 = ? **7/5**

### unit_div
Dividing with one-piece fractions: 3 ÷ 1/4, or 1/4 ÷ 3. (num) 5.NF.B.7
- form: whole (3 ÷ 1/4) or unit (1/4 ÷ 3)
- examples:
  - `{"form":"whole"}` 4 ÷ 1/5 = ? **20**
  - `{"form":"unit"}` 1/6 ÷ 2 = ? **1/12**

### estimate_frac
About how much? Is each fraction close to 0, a half or 1? Or: could this answer be right? (pick) 5.NF.A.2 4.NF.A.2
- op: +, - or any
- form: about (pick 0, 1/2, 1 ...) or silly (Blip gives an answer: could it be right?)
- examples:
  - `{"op":"+"}` About how much is 5/11 + 6/11?
  - `{"op":"-"}` About how much is 6/11 − 1/9?
  - `{"form":"silly"}` Blip says 1/3 + 2/5 = 3/8. Could that be right?

### tenths_hundredths
Tenths plus hundredths: 3/10 + 4/100. (num) 4.NF.C.5
- examples:
  - `{}` 5/100 + 5/10 = ? **55/100**

### cut_ways
Cut a brownie into equal parts with the buttons. Then: not the way Blip did it! (build) 2.G.A.3 1.G.A.3 3.G.A.2
- d: how many parts, a list of 2, 3, 4, 6 or 8
- other: false: any way is fine
- examples:
  - `{"d":[2,3,4]}` Cut yours into 3 equal parts, but not like Blip.
  - `{"d":[6,8]}` Cut yours into 8 equal parts, but not like Blip.
  - `{"d":[4],"other":false}` Cut it into 4 equal parts.

### cut_pick
Tap every brownie that is cut into halves (or thirds, fourths). Equal parts can have different shapes! (mark) 2.G.A.3 1.G.A.3 3.G.A.2
- d: how many parts, a list of 2, 3 or 4
- examples:
  - `{"d":[2,4]}` Tap every brownie cut into fourths.
  - `{"d":[3]}` Tap every brownie cut into thirds.

## Decimals

### dec_frac
The same number as a fraction and as a decimal. (num) 4.NF.C.6 4.NF.C.5 5.NBT.A.3
- places: 1, 2 or 3
- to: dec or frac
- examples:
  - `{"places":1,"to":"dec"}` Write 5/10 as a decimal. **0.5**
  - `{"places":2,"to":"dec"}` Write 63/100 as a decimal. **0.63**
  - `{"places":2,"to":"frac"}` Write 0.43 as a fraction. **43/100**

### dec_blocks
The big square is one whole. What decimal do the blocks show? (num) 4.NF.C.6 5.NBT.A.3 5.NBT.A.1
- max: biggest number, up to 9
- places: 1: only tenths, 2: hundredths too
- examples:
  - `{"max":1}` What number is this? **0.53**
  - `{"max":4}` What number is this? **2.54**

### dec_build
Build the decimal with ones, tenths and hundredths. (build) 4.NF.C.6 5.NBT.A.3
- max: biggest number
- places: 1: only tenths, 2: hundredths too
- examples:
  - `{"max":3}` Build 1.55.

### dec_add
Add decimals. (num) 5.NBT.B.7 4.MD.A.2
- places: digits after the dot, 1 or 2
- max: biggest single number
- uneven: true: one has fewer digits after the dot, like 3.4 + 1.25
- examples:
  - `{"places":1,"max":9}` 4.9 + 4.7 = ? **9.6**
  - `{"places":2,"uneven":true}` 3.05 + 15.1 = ? **18.15**

### dec_sub
Take away decimals. (num) 5.NBT.B.7 4.MD.A.2
- places: digits after the dot, 1 or 2
- max: biggest number
- uneven: true: different lengths, like 5 − 1.25
- examples:
  - `{"places":1,"max":9}` 4.9 − 4.7 = ? **0.2**
  - `{"places":2,"uneven":true}` 15.1 − 3.05 = ? **12.05**

### dec_mul
Multiply with decimals. (num) 5.NBT.B.7 5.NBT.A.2
- form: whole (4 × 0.3), dec (0.4 × 0.3), big (4.1 × 2.9) or hund (0.35 × 1.2)
- places: digits after the dot in the first number
- examples:
  - `{"form":"whole"}` 6 × 2.2 = ? **13.2**
  - `{"form":"dec"}` 0.7 × 0.3 = ? **0.21**
  - `{"form":"whole","places":2}` 5 × 1.37 = ? **6.85**
  - `{"form":"big"}` 5.6 × 4.7 = ? **26.32**
  - `{"form":"hund"}` 0.64 × 5.1 = ? **3.264**

### dec_div
Divide with decimals. (num) 5.NBT.B.7 5.NBT.A.2
- form: whole (3.6 ÷ 4), dec (2 ÷ 0.4) or hund (0.36 ÷ 0.04, 7.5 ÷ 0.25)
- examples:
  - `{"form":"whole"}` 33.6 ÷ 6 = ? **5.6**
  - `{"form":"dec"}` 1.8 ÷ 0.6 = ? **3**
  - `{"form":"hund"}` 0.72 ÷ 0.08 = ? **9**

## Measuring, time and money

### longer
Which one is longer (or shorter)? (pick) K.MD.A.2 K.MD.A.1 1.MD.A.1
- want: longer or shorter
- examples:
  - `{}` Which is shorter?

### heavier
A balance: which side is heavier or lighter? (pick) K.MD.A.2 K.MD.A.1
- want: heavier or lighter
- examples:
  - `{}` Which side is lighter?

### holds_more
Which jug has more (or less) in it? (pick) K.MD.A.2 K.MD.A.1
- want: more or less
- examples:
  - `{}` Which jug has less in it?

### what_tool
Which tool measures that? (pick) K.MD.A.1 1.MD.A.2
- examples:
  - `{}` How heavy is a rock?

### order_len
Put things in order by how long they are. (order) 1.MD.A.1 K.MD.A.2
- n: how many, 3 or 4
- examples:
  - `{}` Grumbo's tail is 4 blocks. Tilly's tail is 8 blocks. Zuzu's tail is 11 blocks.

### len_chain
Compare two things by using a third. (pick) 1.MD.A.1
- examples:
  - `{}` Grumbo is taller than Tilly. Tilly is taller than Zuzu. Who is tallest?

### measure_blocks
How many blocks long? (num) 1.MD.A.2 2.MD.A.1
- max: longest, up to 12
- examples:
  - `{"max":10}` How many blocks long is the snake? **6**

### lay_blocks
Lay blocks end to end until they are as long as the thing. (build) 1.MD.A.2
- max: longest
- examples:
  - `{"max":10}` Lay blocks as long as the snake.

### ruler_read
Read the ruler. How long is it? (num) 2.MD.A.1 3.MD.B.4 2.MD.A.2
- unit: cm, mm or m
- max: longest
- sub: parts in every centimeter: 1, 2 or 4
- offset: true: it does not start at zero
- examples:
  - `{"unit":"cm"}` How long is the snake? **9**
  - `{"unit":"cm","offset":true}` How long is the snake? **11**
  - `{"unit":"cm","sub":4,"max":5}` How long is the crayon? **2 3/4**

### ruler_flag
Drag the flag to where the thing ends. (mark) 2.MD.A.1 3.MD.B.4
- unit: cm, mm or m
- max: longest
- sub: 1, 2 or 4
- examples:
  - `{"unit":"cm"}` Put the flag where the snake ends.
  - `{"unit":"cm","sub":4,"max":6}` Put the flag where the snake ends.

### ruler_draw
Make something exactly that long. (build) 2.MD.A.1 2.MD.A.3
- unit: in or cm
- max: longest
- examples:
  - `{"unit":"cm"}` Make the snake 9 centimeters long.

### len_diff
How much longer is one than the other? (num) 2.MD.A.4
- unit: cm or m
- max: longest
- examples:
  - `{"unit":"cm"}` How much longer is the worm than the pencil? **2**

### unit_size
Little units need more of them. (pick) 2.MD.A.2 3.MD.A.2 4.MD.A.1 1.MD.A.2
- examples:
  - `{}` You measure a whale in decimeters and in centimeters. Which number is smaller?

### len_guess
About how long is it? (pick) 2.MD.A.3
- examples:
  - `{}` About how long is a bug?

### clock_read
What time is it? Type it. (num) 1.MD.B.3 2.MD.C.7 3.MD.A.1
- step: minutes come in steps of 60, 30, 15, 5 or 1
- rim: true: 5, 10, 15 are written around the clock (only for the first ones)
- examples:
  - `{"step":60}` What time is it? **7:00**
  - `{"step":30}` What time is it? **8:00**
  - `{"step":5}` What time is it? **6:25**
  - `{"step":1}` What time is it? **7:44**

### clock_set
Turn the hands to the right time. (set) 1.MD.B.3 2.MD.C.7 3.MD.A.1
- step: minutes come in steps of 60, 30, 15, 5 or 1
- rim: true: 5, 10, 15 are written around the clock, only while it is new
- examples:
  - `{"step":30}` Set the clock to 7:30.
  - `{"step":5}` Set the clock to 8:05.

### time_words
Half past, quarter past, quarter to, o'clock. Type the time. (num) 1.MD.B.3 2.MD.C.7
- half: true: only o'clock and half past
- examples:
  - `{"half":true}` Half past 7 **7:30**
  - `{}` Quarter past 8 **8:15**

### am_pm
Is it a.m. or p.m.? (pick) 2.MD.C.7
- examples:
  - `{}` You wake up. Is that a.m. or p.m.?

### time_later
What time will it be? (or was it?) (num) 3.MD.A.1 4.MD.A.2
- max: longest in minutes
- step: 1, 5, 15 or 30
- cross: true: always goes past the hour, false: never
- back: true: how it was before
- examples:
  - `{"max":30,"cross":false}` Noodle starts at 6:30 and plays for 20 minutes. When is it over? **6:50**
  - `{"max":50,"cross":true}` Bonk starts at 4:35 and plays for 40 minutes. When is it over? **5:15**
  - `{"max":180,"step":15}` Fizz starts at 5:15 and plays for 1 hour. When is it over? **6:15**
  - `{"max":45,"back":true}` It is 7:05. Mim started 25 minutes ago. When was that? **6:40**

### time_between
How many minutes from one time to another? (num) 3.MD.A.1 4.MD.A.2
- max: longest in minutes
- step: 1, 5 or 15
- cross: true: always goes past the hour
- examples:
  - `{"max":40,"cross":false}` Noodle swims from 6:30 to 6:55. How many minutes? **25**
  - `{"max":55,"cross":true}` Bonk dances from 4:35 to 5:20. How many minutes? **45**

### coin_name
How much is this coin worth? (num) 2.MD.C.8 1.NBT.B.2
- coins: which coins, like ["q","d","n","p"]
- examples:
  - `{}` How many cents is this coin worth? **5**

### money_count
How much money is there? (num) 2.MD.C.8
- coins: which coins, like ["d","p"]
- bills: true: dollars too, answer like $3.45
- max: most cents
- min: fewest cents
- val: true writes the cents on the coins
- examples:
  - `{"coins":["d","p"]}` How many cents are there? **55**
  - `{"coins":["q","d","n","p"],"max":100}` How many cents are there? **56**
  - `{"bills":true}` How much money is there? **€3.36**

### money_make
Put down exactly that much money. (build) 2.MD.C.8
- max: most cents
- coins: coins in the tray
- few: true: wants the fewest coins
- examples:
  - `{"max":50,"coins":["d","n","p"]}` Put down 29¢.
  - `{"max":99}` Put down 65¢.
  - `{"max":99,"few":true}` Make 46¢ with the fewest coins.

### pay_price
Something silly costs money. Pay the exact price from the tray. (build) 2.MD.C.8 4.MD.A.2
- max: most cents (a price in euros when bills is true)
- min: fewest
- coins: coins in the tray, like ["q","d","n","p"]
- bills: true: whole euros, with €20, €10, €5 and €1
- examples:
  - `{"max":99}` A singing fish costs 63¢. Pay for it!
  - `{"max":50,"coins":["d","n","p"]}` A rubber chicken costs 36¢. Pay for it!
  - `{"bills":true,"max":60}` A singing fish costs €34. Pay for it!

### money_change
How much change do you get back? (num) 2.MD.C.8 3.NBT.A.2 4.MD.A.2
- from: cents you pay with: 100, 500, 1000 or 2000
- examples:
  - `{"from":100}` The balloon costs 60¢. You pay €1.00. How much do you get back? **40**
  - `{"from":500}` The sock costs €3.35. You pay €5.00. How much do you get back? **€1.65**

### jug_read
How much is in the jug? (num) 3.MD.A.2 4.MD.A.2
- max: top of the jug
- step: one line
- unit: L, mL or cups
- examples:
  - `{"max":10,"unit":"L"}` How much is in the jug? **5**
  - `{"max":500,"step":50,"unit":"mL"}` How much is in the jug? **300**

### jug_pour
Fill the jug to the right line. (build) 3.MD.A.2
- max: top
- step: one line
- unit: L or mL
- examples:
  - `{"max":10,"unit":"L"}` Fill it to 5 L.
  - `{"max":1000,"step":100,"unit":"mL"}` Fill it to 600 mL.

### scale_read
How heavy is it? (num) 3.MD.A.2 4.MD.A.2
- max: biggest number
- step: one line
- unit: g, kg, lb or oz
- examples:
  - `{"max":10,"unit":"kg"}` How heavy is the cat? **5**
  - `{"max":500,"step":50,"unit":"g"}` How heavy is the apple? **300**

### scale_set
Turn the needle to the right weight. (build) 3.MD.A.2
- max: biggest number
- step: one line
- unit: g or kg
- examples:
  - `{"max":20,"unit":"kg","step":1}` Show 10 kg.

### best_unit
Which unit fits best? (pick) 3.MD.A.2 2.MD.A.1 4.MD.A.1
- kind: len, weight or liquid
- examples:
  - `{"kind":"weight"}` What is best to measure a cookie?
  - `{"kind":"liquid"}` What is best to measure a fish tank?

### convert
Change units: 3 m is how many centimeters? (num) 4.MD.A.1 5.MD.A.1 3.MD.A.2
- sys: metric or time
- dir: down (big to small) or up
- max: biggest number of the big unit
- dec: true: decimals, like 1.5 m
- examples:
  - `{"sys":"metric","dir":"down"}` 6 dm = ? cm **60**
  - `{"sys":"metric","dir":"up","dec":true}` 23 dm = ? m **2.3**
  - `{"sys":"time"}` 5 minutes = ? seconds **300**

### convert_table
Fill in a table of units. (fill) 4.MD.A.1 5.MD.A.1
- sys: metric or time
- examples:
  - `{"sys":"metric"}` Fill in the table. dm and cm.

### area_count
Count the squares that cover it. (num) 3.MD.C.5 3.MD.C.6 2.G.A.2
- max: longest side, up to 10
- examples:
  - `{"max":6}` How many squares cover the floor? **20**

### area_rect
Area of a rectangle from its sides. (num) 3.MD.C.7 4.MD.A.3
- max: longest side
- unit: m or cm
- bare: true: no squares drawn
- examples:
  - `{"max":9}` What is the area? **24**
  - `{"max":20,"bare":true}` What is the area? **42**

### area_build
Build any rectangle with that area. (build) 3.MD.C.5 3.MD.C.7 3.OA.A.1
- max: biggest area
- examples:
  - `{"max":40}` Build a rectangle with 20 squares.

### area_ell
Area of an L shape: cut it into two rectangles. (num) 3.MD.C.7 4.MD.A.3
- max: longest side, up to 10
- examples:
  - `{"max":8}` What is the area of the whole shape? **27**

### perimeter
Walk all the way around. How far? (num) 3.MD.D.8 4.MD.A.3
- max: longest side
- shape: rect, square or any (3 to 5 sides)
- sides: for any: exactly 3, 4 or 5 sides
- examples:
  - `{"max":10}` What is the perimeter? **28**
  - `{"max":9,"shape":"any"}` How far is it all the way around? **18**

### side_missing
Find the missing side from the area or the perimeter. (num) 3.MD.D.8 4.MD.A.3 3.OA.A.4
- of: area or perimeter
- max: longest side
- examples:
  - `{"of":"area"}` The area is 54. One side is 9. What is the other side? **6**
  - `{"of":"perimeter"}` The perimeter is 20. One side is 7. What is the other side? **3**

### fence_twin
Build a different pen with the same area, or a different pen with the same fence (perimeter). (build) 3.MD.D.8 4.MD.A.3
- of: area (same squares) or fence (same way around)
- max: most squares, or longest fence
- examples:
  - `{"of":"area","max":36}` A pen is 3 by 3. Build another shape with just as many squares.
  - `{"of":"fence","max":24}` A pen is 4 by 4. Build another shape with a fence just as long.

### fence_gap
Two pens with the same number of squares. How much more fence does the long one need? (num) 3.MD.D.8 4.MD.A.3
- max: most squares
- of: area (same squares, compare fences) or fence (same fence, compare squares)
- examples:
  - `{"max":36}` A 1 by 12 pen and a 2 by 6 pen both have 12 squares. How much longer is the fence of the first one? **10**
  - `{"of":"fence","max":40}` A 4 by 7 pen and a 5 by 6 pen both need 22 feet of fence. How many more squares are in the second one? **2**

### area_or_perimeter
Is it about covering (area) or going around (perimeter)? (pick) 3.MD.D.8 4.MD.A.3 3.MD.C.5
- examples:
  - `{}` How big a rug covers the floor?

### volume_count
How many cubes fill the box? (num) 5.MD.C.3 5.MD.C.4
- max: longest side
- examples:
  - `{"max":4}` How many cubes are in the box? **27**

### volume_box
Volume from length, width and height. (num) 5.MD.C.5
- max: longest side, up to 10
- unit: cm or m
- examples:
  - `{"max":6}` What is the volume? **80**

### volume_build
Build a box with that many cubes. (build) 5.MD.C.3 5.MD.C.4 5.MD.C.5
- max: most cubes
- examples:
  - `{"max":40}` Build a box with 27 cubes.

### volume_two
Two boxes stuck together. (num) 5.MD.C.5
- max: longest side
- examples:
  - `{"max":4}` What is the volume of both together? **63**

### volume_missing
Find the missing height. (num) 5.MD.C.5
- max: longest side
- examples:
  - `{"max":6}` Volume 80, length 4, width 4. How tall? **5**

### angle_read
Read the protractor. (num) 4.MD.C.6 4.MD.C.5
- step: degrees come in steps of 10 or 5
- examples:
  - `{"step":10}` How many degrees is it? **100**

### angle_set
Open the angle that wide. (set) 4.MD.C.6
- step: degrees come in steps of 10 or 5
- examples:
  - `{"step":10}` Make a 100° angle.

### angle_kind
Acute, right or obtuse? (pick) 4.G.A.1 4.MD.C.5 3.G.A.1
- examples:
  - `{}` What kind of angle is this?

### angle_missing
Two angles together make a bigger one. Find the missing part. (num) 4.MD.C.7
- whole: 90, 180 or any
- examples:
  - `{"whole":90}` The whole angle is 90°. One part is 45°. What is the other part? **45**
  - `{"whole":180}` The whole angle is 180°. One part is 110°. What is the other part? **70**

### angle_turn
A turn as degrees: a quarter turn is 90. (num) 4.MD.C.5
- examples:
  - `{}` How many degrees is one third of a turn? **120**

### money_fewest
Make the money with the fewest coins. (build) 2.MD.C.8
- max: most cents
- coins: coins in the tray
- examples:
  - `{"max":60}` Make 34¢ with the fewest coins.

### jug_math
Two jugs: how much in both, or how much more? (num) 3.MD.A.2 4.MD.A.2
- max: top of the jug
- step: one line
- unit: L, mL or cups
- ask: both or more
- examples:
  - `{"max":10,"unit":"L"}` How much is in both jugs together? **11**
  - `{"max":500,"step":50,"unit":"mL","ask":"more"}` How much more is in the first jug? **200**

### area_split
Cut a rectangle in two, find both areas, add them. (fill) 3.MD.C.7 3.OA.B.5
- max: longest side, up to 10
- examples:
  - `{"max":9}` Cut it in two: 6 rows of 8

## Shapes and the grid

### shape_name
What is this shape called? (pick) K.G.A.2 1.G.A.1 2.G.A.1 3.G.A.1 4.G.A.2
- set: k, 1, 2, 3, 4, solid or solid2: which shapes
- turn: false: never turned
- examples:
  - `{"set":"k"}` What is this shape called?
  - `{"set":"solid"}` What is this shape called?
  - `{"set":"2"}` What is this shape called?
  - `{"set":"4"}` What is this shape called?

### shape_sides
How many sides or corners does it have? (num) K.G.B.4 1.G.A.1 2.G.A.1
- set: k, 2 or 4
- ask: sides, corners or any
- examples:
  - `{"set":"k"}` How many corners? **6**
  - `{"set":"2","ask":"corners"}` How many corners? **8**

### shape_pick
Tap every shape that fits the rule. (mark) K.G.A.2 1.G.A.1 2.G.A.1 3.G.A.1 4.G.A.2 K.G.B.4
- rule: triangle, square, rectangle, circle, four (sides), corners, right (has a right angle), parallel, equal (all sides the same) or closed
- examples:
  - `{"rule":"triangle"}` Tap every triangle.
  - `{"rule":"four"}` Tap every shape with 4 sides.
  - `{"rule":"right"}` Tap every shape with a right angle.
  - `{"rule":"parallel"}` Tap every shape with parallel sides.

### shape_sort
Sort shapes into two bins. (sort) K.G.A.3 K.G.B.4 1.G.A.1 3.G.A.1 4.G.A.2 5.G.B.4 K.MD.B.3
- by: sides, round, solid, right or parallel
- n: how many shapes, 4 to 6
- examples:
  - `{"by":"sides"}` Sort the shapes.
  - `{"by":"solid"}` Sort the shapes.
  - `{"by":"parallel"}` Sort the shapes.

### shape_puzzle
Put small shapes together to make a big one. (build) K.G.B.6 1.G.A.2 K.G.B.5
- make: house, rectangle, big_square, square, hexagon, triangle, trapezoid, rhombus, fish, rocket or circle
- examples:
  - `{}` Make a triangle.
  - `{"make":"hexagon"}` Make a hexagon.

### puzzle_count
How many small shapes make the big one? (num) 1.G.A.2 2.G.A.1 K.G.B.6
- examples:
  - `{}` How many triangles make this rhombus? **2**

### where_is
Where is the animal? Above, below, next to, behind... (pick) K.G.A.1
- examples:
  - `{}` Where is the pig?

### where_put
Drag the animal to the right place. (build) K.G.A.1
- examples:
  - `{}` Put the pig next to the box.

### solid_faces
Faces and corners of solid shapes. (num) 1.G.A.1 2.G.A.1 K.G.B.4
- examples:
  - `{}` How many flat faces does a cylinder have? **2**

### lines_name
Name lines, rays, segments and angles. (pick) 4.G.A.1
- set: lines, angles or all
- examples:
  - `{"set":"lines"}` What is this called?
  - `{"set":"angles"}` What is this called?

### lines_pick
Tap the one with that name. (mark) 4.G.A.1 4.G.A.2
- examples:
  - `{}` Tap the perpendicular lines.

### right_angles
How many right angles does the shape have? (num) 3.G.A.1 4.G.A.2 2.G.A.1
- examples:
  - `{}` How many right angles (square corners) are inside? **0**

### sym_count
How many lines of symmetry? (num) 4.G.A.3
- examples:
  - `{}` How many ways can you fold it so both halves match? **1**

### sym_fold
Turn the fold line until both halves match. (build) 4.G.A.3
- examples:
  - `{}` Turn the line so both halves match.

### quad_family
True or false about the four-sided family. (pick) 3.G.A.1 5.G.B.3 5.G.B.4 4.G.A.2
- level: 3 or 5
- examples:
  - `{"level":3}` Every rectangle has 4 right angles.
  - `{"level":5}` Every parallelogram is a quadrilateral.

### partition
A rectangle cut into rows and columns of squares. How many? (num) 2.G.A.2 3.MD.C.5
- max: most rows and columns
- examples:
  - `{"max":5}` How many squares in all? **16**

### grid_read
Where is the treasure? Type how far across, then how far up. (fill) 5.G.A.1
- max: size of the grid
- examples:
  - `{"max":8}` Where is the gem?

### grid_put
Tap the point on the grid. (mark) 5.G.A.1
- max: size of the grid
- examples:
  - `{"max":6}` Put a point at (6, 4).
  - `{"max":10}` Put a point at (7, 2).

### grid_story
Read a real story off a grid. (num) 5.G.A.2
- max: size of the grid
- examples:
  - `{}` How many inches after 4 days? **12**

### flat_solid
Flat like paper, or solid like a ball? Sort them. (sort) K.G.A.3 1.G.A.1
- n: how many shapes, 4 to 6
- examples:
  - `{}` Sort the shapes.

### shape_riddle
A shape says who it is: "I have 4 sides, all the same." Tap the right one. (mark) K.G.B.4 K.G.A.2 1.G.A.1 2.G.A.1 3.G.A.1 4.G.A.2
- set: k, 1, 2, 3, 4 or solid: which shapes
- n: how many to choose from, 3 to 5
- examples:
  - `{"set":"k"}` I have 4 sides, and all my sides are the same. Who am I?
  - `{"set":"1"}` I am half of a pizza. I have one round side and one flat side. Who am I?
  - `{"set":"2"}` I have one side less than a square. Who am I?
  - `{"set":"3"}` I am a rhombus and a rectangle at the same time! Who am I?
  - `{"set":"4"}` Only one pair of my sides is parallel. Who am I?
  - `{"set":"solid"}` I have 6 flat faces, but they are not all squares. Cereal lives in me. Who am I?

### line_riddle
Lines, rays and angles in a riddle: train tracks, a flashlight, a lazy chair. Tap the right one. (mark) 4.G.A.1 4.MD.C.5
- set: lines, angles or all
- examples:
  - `{"set":"lines"}` I am the light of a flashlight. I start at one spot and go on forever. What am I?
  - `{"set":"angles"}` I am a lazy chair that leans far back. I am wider than a square corner, but not flat. What am I?

### mirror_half
Half a picture and a mirror line. Paint the other half. (build) 4.G.A.3
- size: 1 small, 2 middle or 3 big
- examples:
  - `{"size":1}` Paint the other half.
  - `{"size":2}` Paint the other half.

## Graphs and data

### graph_read
Answer a question about a graph. (num) 1.MD.C.4 2.MD.D.10 3.MD.B.3 K.MD.B.3
- type: bar, pict or tally
- scale: what one line or one picture is worth
- n: how many groups, 3 or 4
- ask: how (how many), more (how many more), total, fewer, two (two steps: these two together against another one), most or least (tap the name)
- examples:
  - `{"type":"bar","ask":"how"}` How many burps for Blip? **9**
  - `{"type":"pict","ask":"more"}` How many more burps for Gloop than Zuzu? **5**
  - `{"type":"bar","scale":5,"ask":"total","n":4}` How many votes in all? **95**
  - `{"type":"tally","ask":"total"}` How many burps in all? **29**
  - `{"type":"bar","scale":5,"ask":"two"}` How many more votes do green and blue have together than red? **10**

### graph_make
Build the graph from the numbers. (build) 1.MD.C.4 2.MD.D.10 3.MD.B.3
- type: bar, pict or tally
- scale: what one line or picture is worth
- examples:
  - `{"type":"bar"}` Show this: Blip 9, Mim 6, Zuzu 1.
  - `{"type":"pict","scale":2}` Show this: Zuzu 8, Mim 2, Gloop 18.

### sort_count
Count one kind in a mixed group. (num) K.MD.B.3 1.MD.C.4 K.CC.B.5
- max: most of one kind
- examples:
  - `{"max":6}` How many frogs? **2**

### plot_read
Read a line plot. (num) 2.MD.D.9 3.MD.B.4 4.MD.B.4
- den: 1, 2, 4 or 8 parts in a centimeter
- ask: count (how many of one length), most, all or longer
- examples:
  - `{"ask":"count"}` How many worms are 8 cm long? **3**
  - `{"den":4,"ask":"count"}` How many worms are 2 3/4 cm long? **2**
  - `{"den":2,"ask":"all"}` How many worms were measured? **8**
  - `{"ask":"longer"}` How many worms are longer than 5 cm? **8**

### plot_make
Put every measurement on the line plot. (build) 2.MD.D.9 3.MD.B.4 4.MD.B.4 5.MD.B.2
- den: 1, 2, 4 or 8
- examples:
  - `{}` Show these: 8, 9, 5, 9, 10
  - `{"den":4}` Show these: 3, 2 3/4, 2, 4, 3 2/4

### plot_total
Add up the lengths, or find the difference, on a fraction line plot. (num) 4.MD.B.4 5.MD.B.2
- den: 2, 4 or 8
- ask: diff (longest take away shortest) or total (of one stack)
- examples:
  - `{"den":4,"ask":"diff"}` How much longer is the longest worm than the shortest? **1 3/4**
  - `{"den":8,"ask":"total"}` Lay all the 2 3/8 cm worms in a row. How long? **4 6/8**

### plot_share
Pour it all together and share it out evenly. How much in each? (num) 5.MD.B.2 5.NF.B.3 3.OA.A.2
- max: most in one cup
- den: 2, 4 or 8: cups with fractions, shown on a line plot
- examples:
  - `{}` Share it evenly between the 4 jugs. How much in each? **4**
  - `{"den":4}` Pour the 4 glasses together and share it fairly. How much is in each glass now? **1**
  - `{"den":8}` Pour the 4 glasses together and share it fairly. How much is in each glass now? **7/8**

## Word problems

### story_join
Some, then some more come. Find the end, the change, or the start. (num) K.OA.A.2 1.OA.A.1 2.OA.A.1 4.OA.A.3 3.NBT.A.2
- max: biggest number
- min: smallest
- find: result, change, start or any
- tens: true: only whole tens, like 40 and 30
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- fact: small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten
- whole: the big number itself, like 10 or [6, 7]
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":10}` Pip has 4 snowballs ready. Then Pip rolls 3 more. Brrr! How many snowballs are ready to throw? **7**
  - `{"max":20,"find":"change"}` Grumbo's tower is 6 blocks tall. Gloop puts some more blocks on top. Now it is 9 blocks tall. How many blocks did Gloop put on top? **3**
  - `{"max":100,"find":"start"}` Fizz has some snowballs ready. Then Fizz rolls 38 more. Brrr! Now there are 64. How many were ready at first? **26**
  - `{"max":90,"tens":true}` Gloop's tower is 40 blocks tall. Mim puts 40 more blocks on top. How many blocks tall is it now? **80**
  - `{"max":99,"regroup":false}` Tilly has 69 points in Slime Ball. SPLAT! Tilly scores 20 more. What is Tilly's score now? **89**

### story_leave
Some go away. Find the end, the change, or the start. (num) K.OA.A.2 1.OA.A.1 2.OA.A.1 4.OA.A.3 3.NBT.A.2
- max: biggest number
- min: smallest
- find: result, change, start or any
- tens: true: only whole tens, like 40 and 30
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- fact: small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten
- whole: the big number itself, like 10 or [6, 7]
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":10}` Pip puts 7 socks in the washing machine. It is hungry! It eats 4 of them. How many socks come out? **3**
  - `{"max":20,"find":"change"}` The monster bus has 9 fish on it. Some get off at Stinky Street. 3 stay on. How many got off? **6**
  - `{"max":100,"find":"start"}` Fizz puts some socks in the washing machine. It is hungry! It eats 26 of them. Only 38 socks come out. How many socks went in? **64**
  - `{"max":90,"tens":true}` The monster bus has 80 dogs on it. 40 get off at Stinky Street. How many dogs stay on the bus? **40**
  - `{"max":99,"regroup":false}` A jar has 89 jelly beans in it. At night Tilly sneaks out 69 of them. How many are in the jar in the morning? **20**

### story_parts
Two parts and a whole. Nothing moves. (num) K.OA.A.2 1.OA.A.1 2.OA.A.1 3.NBT.A.2
- max: biggest number
- min: smallest
- find: whole, part or any
- tens: true: only whole tens, like 40 and 30
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- fact: small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten
- whole: the big number itself, like 10 or [6, 7]
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":10,"find":"whole"}` There are 4 marbles in the box and 3 in the bag. How many marbles is that? **7**
  - `{"max":100,"find":"part"}` There are 44 shells. 33 are in the box. The rest are in the bag. How many are in the bag? **11**
  - `{"max":100,"find":"whole","extra":true}` 26 bunnies are asleep. 38 are awake and very loud. Pip's tail is 3 meters long. How many bunnies live here? **64**

### story_compare
How many more, how many fewer, who has the bigger one. (num) 1.OA.A.1 2.OA.A.1 3.NBT.A.2 4.OA.A.2
- max: biggest number
- find: diff, big, small or any
- words: more, fewer or any
- hard: true: the words point the wrong way ("that is 3 more than Blip")
- tens: true: only whole tens, like 40 and 30
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- fact: small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten
- whole: the big number itself, like 10 or [6, 7]
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":20,"find":"diff"}` Pip juggled 14 pizzas. Tilly juggled 8. How many fewer did Tilly juggle than Pip? **6**
  - `{"max":20,"find":"big"}` Gloop tickled 4 fish. Grumbo tickled 5 more than Gloop. How many did Grumbo tickle? **9**
  - `{"max":100,"find":"small","words":"fewer"}` Fizz made 64 gems. Pip made 12 fewer. How many did Pip make? **52**
  - `{"max":50,"find":"big","hard":true}` Mim counted 28 dogs. That is 14 fewer than Gloop. How many did Gloop count? **42**

### story_three
Three numbers to add in a story. (num) 1.OA.A.2
- max: biggest answer
- examples:
  - `{"max":20}` A cake has 6 cherries, 6 grapes and 6 worms on it. How many things are on the cake? **18**

### story_two
Two steps with adding and taking away. (num) 2.OA.A.1 3.OA.D.8 3.NBT.A.2
- max: biggest number
- compare: true: "5 more than" and then together
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":50}` There are 31 pigs at the party. 11 more come in. Then 11 go home to bed. How many are at the party now? **31**
  - `{"max":100,"compare":true}` Tilly has 10 rocks. Fizz has 6 more than that. They pour them all into one big pot. How many rocks are in the pot? **26**

### story_groups
Equal groups: how many in all, in each, or how many groups. (num) 3.OA.A.1 3.OA.A.2 3.OA.A.3 4.OA.A.2 4.NBT.B.5
- max: biggest total
- find: total, each, groups or any
- t: tables to use
- big: true: two-digit groups, like 7 bags of 38. both: 24 bags of 38, always asks for the total
- tens: true: whole tens in every group, like 6 bags of 40
- hundreds: true: whole hundreds in every group
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":30,"find":"total"}` Every monster has 6 eyes. 2 monsters look at you. How many eyes are looking? **12**
  - `{"max":50,"find":"each"}` Grumbo reads 21 pages in 7 nights, the same every night. How many pages a night? **3**
  - `{"max":100,"find":"groups"}` Fizz has 30 shells and puts 6 in each box. How many boxes? **5**
  - `{"big":true,"find":"total"}` 6 monsters burp 39 times each. How many burps? **234**
  - `{"big":"both"}` One dragon ride costs 42 gems. Tilly takes 34 rides. How many gems does Tilly pay? **1428**
  - `{"tens":true,"find":"total"}` Mim packs 9 bags. Each bag has 90 books. How many books is that? **810**

### story_array
Rows and columns in a story. (num) 3.OA.A.3 2.OA.C.4 3.MD.C.7
- max: biggest total
- find: total, each (in a row), rows or any
- r: most rows
- c: most in a row
- t: tables to use
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"r":5,"c":5,"find":"total"}` Wobble's cookie tray has 4 rows of 4. How many cookies can Wobble gobble? **16**
  - `{"max":60,"find":"each"}` An egg box holds 21 eggs in 7 equal rows. How many eggs are in one row? **3**
  - `{"max":60,"find":"rows"}` 30 frogs march in a parade, 6 in every row. How many rows? **5**

### story_times
So many times as long, as heavy, as loud. (num) 4.OA.A.1 4.OA.A.2
- max: biggest number
- find: big, small, times or any
- examples:
  - `{"max":60,"find":"big"}` Wobble's tongue is 9 inches long. Gloop's is 6 times as long. How long is Gloop's? **54**
  - `{"max":100,"find":"small"}` Bonk's tongue is 33 inches long. That is 3 times as long as Gloop's. How long is Gloop's? **11**
  - `{"find":"times"}` Zuzu's tower is 8 blocks tall. Noodle's is 40 blocks tall. How many times as tall is Noodle's? **5**

### story_left
Leftovers: what do they mean in this story? (num) 4.OA.A.3 4.NBT.B.6
- max: biggest number
- ask: up (one more is needed), down (only full ones) or left (how many left over)
- examples:
  - `{"max":50,"ask":"up"}` Pip wants to send 46 rubber chickens. 6 fit in a box. How many boxes does Pip need? **8**
  - `{"max":50,"ask":"down"}` Eggs go in boxes of 7. There are 26 eggs. How many boxes are full? **3**
  - `{"max":80,"ask":"left"}` 38 bugs line up in rows of 6. How many bugs do not fit in a full row? **2**

### story_multi
Two steps, with times or dividing in one of them. (num) 3.OA.D.8 4.OA.A.3
- max: biggest number
- big: true: two-digit groups, for grades 4 and 5, like 7 bags of 48
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":60}` Noodle buys 6 balloons for 7 gems each and pays with 55 gems. How many gems come back? **13**
  - `{"max":100}` 3 monsters with 8 eyes each look at you. 9 eyes blink. How many eyes do not blink? **15**
  - `{"max":100,"extra":true}` Fizz has 11 gems, finds 9 more, and shares them fairly between 5 friends. Fizz has 12 noses. How many does each friend get? **4**
  - `{"big":true}` Mim has 407 stars, finds 13 more, and shares them fairly between 10 friends. How many does each friend get? **42**

### story_length
Lengths: put together, cut off, or compare. (num) 2.MD.B.5 2.MD.A.4 3.NBT.A.2
- max: biggest number
- min: smallest whole length
- unit: cm, in, ft or m
- op: + or - (left out: mixed)
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":50}` Pip's noodle is 35 inches long. SLURP! 21 inches are gone. How much noodle still hangs out? **14**
  - `{"max":99,"op":"+","regroup":true}` Pip digs a tunnel 34 inches long, takes a nap, and digs 26 inches more. How long is the tunnel? **60**

### story_money
Buying silly things: how much in all, or how much is left. (num) 2.MD.C.8 4.MD.A.2 5.NBT.B.7
- max: biggest amount in cents (in dollars when dollars is true)
- cents: true: small prices in cents only
- dollars: true: whole dollars only
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- examples:
  - `{"cents":true,"max":100}` Zuzu has 50 cents. A stinky sock costs 20 cents. How many cents are left? **30**
  - `{"dollars":true,"max":100}` A burp machine costs €76. Gloop has only €23. How many more euros does Gloop need? **53**
  - `{"max":2000}` Pip buys a stinky sock for €1.55 and pays with €5. How much change? **€3.45**

### story_measure
Grams, kilograms and liters in a story, with all four operations. (num) 3.MD.A.2 4.MD.A.2
- op: +, -, x or /
- unit: g, kg or L
- max: biggest number for + and -
- examples:
  - `{"op":"x"}` Tilly carries 5 cups. Each one holds 70 grams of bird seed. How many grams is that? **350**
  - `{"op":"/"}` 4 monsters share 200 grams of cheese fairly. How many grams does each one get? **50**
  - `{}` Zuzu carries 440 grams of glitter. OOPS! 60 grams fall out. How many grams does Zuzu still have? **380**

### story_area
Fences and floors: area or perimeter in a story. (num) 4.MD.A.3 3.MD.C.7 3.MD.D.8
- of: area, perimeter, any or two (two rectangles side by side)
- max: longest side
- min: shortest side
- examples:
  - `{}` Wobble paints a wall green. It is 7 meters wide and 6 meters tall. How many square meters get painted? **42**
  - `{"of":"two","max":8}` A room has two rugs, side by side. One is 3 meters by 6 meters, the other is 7 meters by 6 meters. How many square meters do they cover? **60**
  - `{"of":"area","min":12,"max":40}` Zuzu paints a wall green. It is 24 meters wide and 24 meters tall. How many square meters get painted? **576**

### story_volume
Packing boxes: volume in a story. (num) 5.MD.C.5
- max: longest side
- examples:
  - `{}` Pip's fish tank is 6 feet long, 5 feet wide and 5 feet tall. How many cubic feet of slime does it hold? **150**

### story_frac
Adding and taking away fractions in a story. (num) 4.NF.B.3 5.NF.A.2
- op: + or -
- unlike: true: different bottoms
- d: bottoms to use
- examples:
  - `{"op":"+"}` Zuzu paints 2/4 of the fence purple. Gloop paints another 2/4 of it. How much of the fence is purple? **1**
  - `{"op":"-","unlike":true}` Noodle's snail crawls 2/3 of a meter. Tilly's snail crawls 1/2 of a meter. How much farther did Noodle's snail go? **1/6**

### story_frac_mul
So many times a fraction, or a fraction of something. (num) 4.NF.B.4 5.NF.B.6
- form: copies (5 × 2/3) or of (2/3 of 12) or piece (a fraction of a fraction)
- examples:
  - `{"form":"copies"}` One mud pancake needs 3/4 of a liter of mud. How many liters of mud go into 4 pancakes? **3**
  - `{"form":"of"}` 12 monsters are at the party. 1/4 of them wear a silly hat. How many silly hats is that? **3**
  - `{"form":"piece"}` 1/3 of a pizza is left. Blip eats 2/4 of that. How much of a whole pizza is that? **2/12**

### story_frac_div
Dividing with one-piece fractions in a story. (num) 5.NF.B.7 5.NF.B.3
- form: whole (how many 1/4 cups in 3 cups) or unit (share 1/3 between 4)
- examples:
  - `{"form":"whole"}` Wobble has 4 meters of ribbon. One bow takes 1/4 of a meter. How many bows can Wobble make? **16**
  - `{"form":"unit"}` Gloop has 1/5 of a kilogram of glitter and splits it into 2 equal bags. How much of a kilogram is in each bag? **1/10**

### story_dec
Decimals in a story. (num) 5.NBT.B.7 4.MD.A.2
- op: +, -, x or /
- both: true, for x and /: a dot on both sides (2.3 × 1.4, 4.8 ÷ 0.6)
- examples:
  - `{"op":"+"}` Grumbo mixes 5.1 liters of slime with 8.2 more liters of mud. How many liters of goo is that? **13.3**
  - `{"op":"x"}` Tilly hops 4.9 meters every time. How many meters is 3 hops? **14.7**
  - `{"op":"x","both":true}` Goo costs 1.8 euros a kilogram. Blip buys 1.8 kilograms. How many euros is that? **3.24**
  - `{"op":"/","both":true}` Fizz carries 1.2 kilograms of rubber chickens. Each one weighs 0.4 kilograms. How many chickens is that? **3**

### story_time
When is it over, or how long did it take? (num) 3.MD.A.1 4.MD.A.2 2.MD.C.7
- max: longest in minutes
- step: 1, 5, 15 or 30
- cross: true: past the hour, false: never
- find: end or long
- examples:
  - `{"max":30,"cross":false}` Pip falls asleep at 6:35 and snores for 20 minutes. When does Pip wake up? **6:55**
  - `{"max":50,"cross":true,"find":"long"}` Bonk dances from 4:35 to 5:15. How many minutes? **40**

### story_fit
Put the numbers of the story into the bar model. The answer is the picture, not the number. (build) 1.OA.A.1 2.OA.A.1 3.OA.A.3
- max: biggest number
- min: smallest (not for compare)
- kind: join, leave, parts, compare, groups or any
- find: same as in those stories
- tens: true: only whole tens, like 40 and 30
- regroup: false: never a new ten or a broken ten, true: always, zero: the big number ends in 0
- fact: small: a part of 1 to 3, double: both parts the same or one apart, nine: a part is 9, teen: ten and some more, past10: two parts under ten make more than ten
- whole: the big number itself, like 10 or [6, 7]
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"max":20}` There are 9 marbles in the box and 6 in the bag. How many marbles is that?
  - `{"max":100,"kind":"compare"}` Grumbo tickled 44 fish. Gloop tickled 20 fewer. How many did Gloop tickle?
  - `{"kind":"groups"}` 4 plates have 5 carrots each. How many carrots are on the plates?

### story_ten_more
One, ten or a hundred more or less, in a story: the elevator goes up 10 floors. (num) 1.NBT.C.5 2.NBT.B.8 K.CC.B.4
- by: 1, 10 (normal) or 100
- max: biggest number
- min: smallest
- dir: more, less or both
- examples:
  - `{"max":99}` Wobble has 58 points in Slime Ball. Falling down costs 10 points. OOPS! What is the score now? **48**
  - `{"max":99,"dir":"less"}` The elevator is on floor 67. It drops 10 floors. Whee! Which floor is it on now? **57**
  - `{"by":100,"max":999,"min":100}` Zuzu has 457 points. Hitting the giant slime is worth 100 points. SPLAT! What is the score now? **557**

### story_place
Boxes of a hundred, bags of ten and loose ones. How many? (num) 2.NBT.A.1 1.NBT.B.2 2.NBT.A.3
- max: biggest number, 99 or 999
- form: join (how many things) or bags (how many full bags of ten)
- gap: true: one place is empty, like 3 boxes and 4 loose ones
- examples:
  - `{"max":999}` Tilly has a lot of cookies: 4 bags of 10, 7 loose ones and 8 boxes of 100. How many cookies is that? **847**
  - `{"max":999,"gap":true}` Wobble has a lot of crayons: 3 boxes of 100 and 4 loose ones. How many crayons is that? **304**
  - `{"max":99}` Tilly has a lot of cookies: 4 bags of 10 and 6 loose ones. How many cookies is that? **46**
  - `{"max":990,"form":"bags"}` Zuzu has 160 cookies. Ten fit in a bag. How many bags can Zuzu fill? **16**

### story_many
Three or four numbers to add in one story. (num) 2.NBT.B.6 2.OA.A.1
- n: how many numbers, 3 or 4
- max: biggest answer
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"n":3,"max":100}` Zuzu counts the socks under 3 beds: 38, 28 and 12. How many socks are hiding under the beds? **78**
  - `{"n":4,"max":200}` Noodle walks 41, 18, 49 and 30 steps, with a nap every time. How many steps is that? **138**

### story_round
About how many? Round the number in the story. (num) 3.NBT.A.1 4.NBT.A.3
- to: 10, 100, 1000, 10000 or 100000, or 1, 0.1 or 0.01 for decimals
- max: biggest number
- min: smallest
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"to":10,"max":99}` 56 ants live under the porch. About how many is that, to the nearest ten? **60**
  - `{"to":100,"max":999,"min":100}` 668 monsters came to the burp show. About how many is that, to the nearest hundred? **700**
  - `{"to":1000,"max":99999,"min":1000}` Tilly counted 43,796 stars last night. About how many is that, to the nearest thousand? **44000**
  - `{"to":0.1,"max":9}` Zuzu's pet slug weighs 4.66 grams. About how much is that, to the nearest tenth? **4.7**

### story_ten_times
Ten times as long, or a tenth as heavy, in a story. (num) 4.NBT.A.1 5.NBT.A.1 5.NBT.A.2 4.OA.A.2
- dir: up (10 times), down (1/10 of) or both
- by: 10 (normal), 100 or 1000
- dec: digits after the dot in the small number, 0 to 2
- max: biggest small number
- examples:
  - `{"dir":"up"}` A mug holds 47 ounces of slime. A bathtub holds 10 times as much. How many ounces does the tub hold? **470**
  - `{"dir":"down"}` A snake is 580 cm long. A worm is 1/10 as long. How many cm long is the worm? **58**
  - `{"dir":"both","dec":1}` Zuzu jumps 40.3 feet. A flea in a rocket jumps 10 times as far. How many feet does the flea fly? **403**

### story_frac_part
Cut into equal parts, some are gone. What fraction is gone, or left? (num) 3.NF.A.1 3.G.A.2 4.NF.B.3
- d: how many parts, a list
- find: gone, left or any
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"find":"gone"}` A road has 6 equal parts. Pip walks 4 of them and stops for a nap. What fraction of the road did Pip walk? **4/6**
  - `{"find":"left","d":[6,8]}` A chocolate bar has 8 equal pieces. Gloop sneaks 2 of them. What fraction of the bar is left? **6/8**

### story_pieces
More than one whole in a story: 11 slices, and every pizza has 4. How many whole pizzas, and what is left? (num) 3.NF.A.3 4.NF.B.3 5.NF.B.3
- d: slices in one pizza, a list
- ask: frac (7/4), mixed (1 3/4), count (1 3/4 is how many slices), whole (how many full pizzas), left (slices left over) or any
- examples:
  - `{"ask":"frac","d":[2,3,4]}` Every giant pancake is cut into 3 equal slices. Pip eats 8 slices. BURP! What fraction of a giant pancake is that? **8/3**
  - `{"ask":"mixed"}` Every cake is cut into 6 equal slices. Grumbo eats 10 slices. BURP! How many cakes is that? Write a whole number and a fraction. **1 4/6**
  - `{"ask":"count"}` Every pie is cut into 4 equal slices. Fizz eats 2 1/4 pies. BURP! How many slices is that? **9**
  - `{"ask":"whole"}` Every cheese wheel is cut into 6 equal slices. There are 21 slices on the table. Gloop puts them back together. How many whole cheese wheels does Gloop get? **3**

### story_crumbs
One thing in 10, 100 or 1,000 equal crumbs. Some are gone: write that part as a decimal, or count the crumbs. (num) 4.NF.C.6 4.NF.C.5 5.NBT.A.3
- of: how many crumbs, a list of 10, 100, 1000
- ask: dec (which decimal is gone), left (which decimal is left), count (0.047 of the cake is how many crumbs) or any
- examples:
  - `{"of":[100]}` The Professor cuts a carrot into 100 equal bits. A bunny munches 0.61 of the carrot. How many bits is that? **61**
  - `{"of":[1000],"ask":"dec"}` A path of 1,000 flat stones leads to the mud pit. Grumbo hops over 75 of them. What part of the path is that? Write a decimal. **0.075**
  - `{"of":[1000],"ask":"count"}` A path of 1,000 flat stones leads to the mud pit. Fizz hops over 0.284 of the path. How many stones is that? **284**
  - `{"of":[10,100],"ask":"left"}` The Professor cuts a carrot into 100 equal bits. A bunny munches 51 of them. What part of the carrot is left? Write a decimal. **0.49**

### story_frac_compare
Two monsters, two fractions of things that are just as big. Who had more? (pick, build) 3.NF.A.3 4.NF.A.2
- same: top, bottom or any (both different)
- d: bottoms to use
- form: who (tap a name) or sign (put < > = between them)
- examples:
  - `{"same":"bottom"}` Zuzu ate 3/4 of a pizza. Wobble ate 2/4 of a pizza. The pizzas are the same size. Who had more?
  - `{"same":"top","form":"sign"}` Noodle ate 2/8 of a pizza. Grumbo ate 2/4 of a pizza. The pizzas are the same size. Which sign fits?
  - `{"same":"any","d":[2,3,4,5,6,8,10,12]}` Gloop ate 1/5 of a mud pie. Pip ate 4/10 of a mud pie. The pies are the same size. Who had more?

### story_frac_same
The same amount from a pizza that is cut into more pieces. How many pieces? (num) 3.NF.A.3 4.NF.A.1
- d: first bottoms, a list
- max: biggest second bottom
- examples:
  - `{"d":[2,3,4],"max":8}` Zuzu ate 1/2 of a pie. Gloop's pie is just as big, but cut into 8 pieces. How many of them are just as much? **4**
  - `{"d":[2,3,4,5],"max":12}` Fizz ate 1/3 of a pie. Gloop's pie is just as big, but cut into 6 pieces. How many of them are just as much? **2**

### story_mixed
Adding and taking away mixed numbers in a story. (num) 4.NF.B.3 5.NF.A.2
- op: +, - or any
- d: bottoms
- unlike: true: different bottoms
- regroup: true: the pieces always make a new whole, or one must be broken; false: never
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"op":"+"}` Fizz eats 3 3/5 pizzas. Grumbo eats 3 4/5 pizzas. How many pizzas are gone? **7 2/5**
  - `{"op":"-","regroup":true}` There are 2 1/3 pies on the table. The monsters eat 1 2/3 of them. How many pies are left? **2/3**
  - `{"op":"-","unlike":true}` There are 3 3/8 pies on the table. The monsters eat 2 1/4 of them. How many pies are left? **1 1/8**

### story_mixed_mul
Multiplying mixed numbers in a story: recipes, gardens and very long walks. (num) 5.NF.B.6 5.NF.B.4
- d: bottoms
- whole: true: one of the numbers is a whole number
- examples:
  - `{"whole":true}` One batch of mud cookies takes 2 2/3 cups of mud. Fizz makes 5 batches. How many cups of mud is that? **13 1/3**
  - `{}` Fizz's swamp is 3 1/3 miles long and 2 1/2 miles wide. How many square miles is it? **8 1/3**

### story_angle
Mouths, doors and pizza slices that open and close: adding and taking away angles in a story. (num) 4.MD.C.7 4.MD.C.5
- op: +, -, turn or any
- step: degrees come in steps of 5 or 10
- extra: true: one more number in the story that nobody needs (grade 3 and up)
- examples:
  - `{"op":"+"}` A drawbridge goes up 65 degrees, stops for a snack, and goes up 80 degrees more. How far up is it? **145**
  - `{"op":"-"}` A broom sticks out of a corner of 90 degrees. It is 50 degrees up from the floor. How many degrees is it from the wall? **40**
  - `{"op":"turn"}` A pizza is cut into 4 equal slices. How many degrees is the tip of one slice? **90**

### story_letter
Turn a two-step story into a number sentence. A letter stands for the number we want. He types the numbers and what n is. (fill) 3.OA.D.8 4.OA.A.3
- max: biggest number
- examples:
  - `{"max":60}` Noodle buys 6 balloons for 7 gems each and pays with 55 gems. How many gems come back?
  - `{"max":100}` 3 monsters with 8 eyes each look at you. 9 eyes blink. How many eyes do not blink?

### story_profit
Run a snack stand: what comes in, what it costs, and what is left to keep. (num) 5.NBT.B.7 4.MD.A.2 4.OA.A.3
- max: biggest amount in euros
- cents: false: whole euros only
- find: profit, cost (what it all costs), each (price of one) or any
- examples:
  - `{"find":"profit"}` Grumbo spends €9.25 on a table and a funny hat, and then sells 12 rubber chickens for €3.50 each. How much more money does Grumbo have now? **€32.75**
  - `{"find":"cost"}` Tilly buys 11 cups for 75¢ each and a funny hat for €6.50. How much does Tilly spend? **€14.75**
  - `{"find":"profit","cents":false}` Blip spends €8 on sugar and slime, and then sells 4 burp balloons for €3 each. How much more money does Blip have now? **€4.00**

### story_pairs
Odd and even in a story: partners, pairs of socks, sharing between two. (num) 2.OA.C.3
- max: biggest number, up to 20
- ask: left (who has no partner), pairs (how many pairs) or share (two friends get the same). Normal: any
- examples:
  - `{"max":20}` Wobble has 14 socks. Two make a pair. How many pairs is that? **7**
  - `{"max":20,"ask":"left"}` 15 frogs want to dance two by two. How many have no partner? **1**
  - `{"max":12,"ask":"pairs"}` Tilly has 8 socks. Two make a pair. How many pairs is that? **4**

### story_hops
Counting by 5s, 10s or 100s in a story: hands, dimes, big boxes. No times sign. (num) 2.NBT.A.2 3.OA.A.1
- step: 5, 10 or 100. Normal: any
- max: most hops, normal 9
- examples:
  - `{"step":5}` Tilly burps 5 times on every jump. Tilly jumps 6 times. How many burps is that? **30**
  - `{"step":10}` Wobble has 7 dimes. Each one is 10 cents. How many cents is that? **70**
  - `{"step":100}` The snail crawls 100 inches every night. How far does it get in 6 nights? **600**

### story_who
Three monsters, three numbers. Who has the most, or the fewest? Tap the name. (pick) 2.NBT.A.4 4.NBT.A.2 1.NBT.B.3 4.NF.C.7 5.NBT.A.3
- max: biggest number
- min: smallest
- dec: most digits after the dot, 2 or 3: who jumps farthest, who is the fastest
- examples:
  - `{"max":999,"min":100}` Tilly jumped 841 times. Noodle jumped 859 times. Zuzu jumped 703 times. Who jumped the most?
  - `{"max":99,"min":11}` Wobble jumped 11 times. Noodle jumped 48 times. Bonk jumped 13 times. Who jumped the most?
  - `{"max":9,"dec":3}` Tilly ran to the mud pit in 4.51 seconds. Blip ran to the mud pit in 4.64 seconds. Fizz ran to the mud pit in 4.6 seconds. Who won the race?

### story_sticks
Shapes built from sticks: you need the number of sides to know how many sticks. (num) 3.OA.A.3 3.G.A.1 2.G.A.1
- sides: which shapes, a list of side numbers like [4]. Normal: 3 to 6
- max: most shapes, normal 9
- examples:
  - `{"sides":[4]}` Wobble builds shapes out of sticks, one stick for every side. How many sticks are in 6 trapezoids? **24**
  - `{}` Gloop builds shapes out of sticks, one stick for every side. How many sticks are in 4 kites? **16**

## Sorting and data for little ones

### sort_things
Drag real things into bins by color, size or kind. (sort) K.MD.B.3 1.MD.C.4
- by: color, size, kind or any
- groups: how many bins, 2 or 3 (size has 2)
- n: how many things, 4 to 10
- tricky: true: they are also different in a way that does not matter
- examples:
  - `{"by":"color"}` Sort the marbles by color.
  - `{"by":"size","tricky":true}` Sort the fish by size.
  - `{"by":"kind","groups":3,"n":8}` Sort the things by kind.

### bins_count
The things are sorted already. How many in one bin, how many more, or how many together? (num) K.MD.B.3 1.MD.C.4 K.CC.B.5
- by: color, size, kind or any
- groups: how many bins, 2 or 3 (size has 2)
- n: how many things, 4 to 10
- tricky: true: they are also different in a way that does not matter
- ask: how (one bin), more (how many more) or total
- examples:
  - `{"by":"color"}` How many blue marbles? **1**
  - `{"by":"kind","groups":3,"n":9,"ask":"more"}` How many more donuts than fish? **1**

### odd_one
Tap the one that does not belong. (mark) K.MD.B.3 K.G.A.3
- by: color, size, kind or any
- n: how many things, 4 to 6
- tricky: true: they are also different in a way that does not matter
- examples:
  - `{"by":"color"}` Tap the one that does not belong.
  - `{"by":"size","n":5}` Tap the one that does not belong.

## Deeper work

### shape_repeat
A row of shapes that repeats. What comes much later, or how many of one kind are there? (pick, num) 4.OA.C.5 3.OA.D.9
- max: how far along he has to think, normal 30
- ask: which (tap the shape) or count (how many of one kind)
- examples:
  - `{"ask":"which"}` This pattern goes on and on. What is shape number 12?
  - `{"ask":"count"}` This pattern goes on and on. How many ovals are in the first 20 shapes? **10**

### shape_grow
Three shapes made of squares, each bigger than the last. How many squares are in a later one? (num) 4.OA.C.5 5.OA.B.3
- far: true: a shape far down the line (7 to 20), so a rule is needed
- examples:
  - `{}` The shapes grow the same way every time. How many squares are in shape 5? **25**
  - `{"far":true}` The shapes grow the same way every time. How many squares are in shape 17? **35**

### rule_hidden
A number pattern hides something nobody told him, like odd, even, odd, even. What is always true? (pick) 4.OA.C.5 3.OA.D.9
- max: biggest jump, normal 9
- examples:
  - `{}` Start at 7 and add 6: 7, 13, 19, 25, 31. It goes on and on. What is always true?

### story_steps
A story with three steps, all kinds of signs. (num) 4.OA.A.3 5.OA.A.1
- big: true: bigger numbers, for the end of grade 4 and grade 5
- examples:
  - `{}` Tilly picks 29 apples and Noodle picks 19. They put them all in 6 baskets, the same in each. Then a goat eats 3 from one basket. How many are left in that basket? **5**
  - `{"big":true}` Wobble picks 150 apples and Noodle picks 70. They put them all in 11 baskets, the same in each. Then a goat eats 2 from one basket. How many are left in that basket? **18**

### story_units
A story with two different units. Change one first, then do the sum. (num) 4.MD.A.2 5.MD.A.1 3.MD.A.2
- sys: us, metric or time. Normal: any
- examples:
  - `{"sys":"us"}` A jug holds 6 liters of juice. Tilly drinks 500 milliliters. How many milliliters are left? **5500**
  - `{"sys":"metric"}` A worm crawls 2 meters. Then it crawls 34 centimeters more. How many centimeters is that in all? **234**
  - `{"sys":"time"}` Tilly naps for 3 hours and 36 minutes. How many minutes is that? **216**

### story_divide
Dividing stories with a two-digit number to divide by. (num) 5.NBT.B.6 4.OA.A.3 4.NBT.B.6
- rem: true: something is left over, and the story says what to do with it
- max: biggest number to share, normal 999
- examples:
  - `{}` 992 monsters come to the show. 31 fit in one row of seats. How many rows are full? **32**
  - `{"rem":true}` Mim has 321 beads. One necklace takes 28. How many whole necklaces can Mim make? **11**
  - `{"max":3000}` Fizz plants 980 seeds in rows of 28. How many rows does Fizz plant? **35**

### story_factors
Factors and multiples at work: which team size fits, how many ways are there, when does it happen together again? (pick, num) 4.OA.B.4
- ask: works (tap the size that fits), ways (count them) or again (first time together). Normal: any
- max: biggest number, normal 48
- examples:
  - `{"ask":"works"}` 27 kids want teams that are all the same size. 1 big team is allowed. Which number of teams works, with nobody and nothing left over?
  - `{"ask":"ways"}` Tilly has 28 cupcakes and wants equal rows. 1 row is allowed. How many different numbers of rows work? **6**
  - `{"ask":"again"}` One light blinks every 3 seconds, another one every 5 seconds. They blink together now. After how many seconds do they blink together again? **15**

### story_rule
Something grows by the same rule again and again. How big is it after a while? (num) 4.OA.C.5 3.OA.D.9 5.OA.B.3
- op: + (normal) or x
- examples:
  - `{}` Tilly has 14 stickers and gets 8 more every week. How many stickers does Tilly have after 6 weeks? **62**
  - `{"op":"x"}` Wobble tells a secret to 4 friends. Every day 3 times as many know it. How many friends know it after 2 days? **36**

## Teaching Blip

### blip
Blip got it wrong, and you can see it. Give the right answer, or fix his picture, then say what he did. Wraps any maker that has slips; checkGen says so when it cannot. (num, fill, build, order) 1.OA.D.7 2.NBT.B.9 3.OA.D.8 4.NBT.B.5
- of: the maker to wrap
- args: its arguments
- examples:
  - `{"of":"add_2d","args":{"regroup":true}}` 17 + 77 = ? **94**
  - `{"of":"frac_add"}` 2/8 + 1/8 = ? **3/8**
  - `{"of":"column_add"}` 494 + 507. Fill in every box.
  - `{"of":"compare_sign","args":{"kind":"dec","places":3}}` Which sign goes in the box?
  - `{"of":"order_nums","args":{"max":99,"n":4}}` Put them in order, smallest first.

### spot
Is Blip right this time? Yes or no. (pick) 1.OA.D.7 2.NBT.B.9
- of: the maker to wrap (one that wants a number)
- args: its arguments
- examples:
  - `{"of":"add_fact","args":{"max":20}}` Blip says 5 + 5 = 9. Is he right?
  - `{"of":"round_num"}` Round 67 to the nearest ten. Blip says 70. Is he right?

### explain
Blip asks why something works. Pick the reason that is true. (explain) K.CC.B.4 K.CC.A.3 K.NBT.A.1 1.NBT.B.2 2.NBT.A.1 1.NBT.B.3 2.NBT.A.4 4.NBT.A.1 5.NBT.A.1 3.NBT.A.1 4.NBT.A.3 1.OA.D.7 1.OA.B.3 1.OA.C.6 2.OA.B.2 1.OA.B.4 1.OA.D.8 1.NBT.C.4 2.NBT.B.5 2.NBT.B.9 2.NBT.B.7 4.NBT.B.4 5.NBT.B.7 3.NBT.A.2 2.OA.C.3 3.OA.A.1 3.OA.B.5 3.MD.C.7 4.NBT.B.5 3.OA.A.2 3.OA.B.6 4.NBT.B.6 4.OA.A.3 4.OA.B.4 3.OA.D.8 5.OA.A.1 1.G.A.3 2.G.A.3 3.G.A.2 3.NF.A.1 3.NF.A.3 4.NF.A.1 4.NF.B.3 5.NF.A.1 5.NF.B.5 5.NF.B.7 4.NF.C.6 4.NF.C.7 5.NBT.A.3 K.MD.A.2 1.MD.A.1 1.MD.A.2 2.MD.A.1 2.MD.A.2 4.MD.A.1 2.MD.C.7 3.MD.A.1 2.MD.C.8 3.MD.C.5 3.MD.D.8 5.MD.C.3 5.MD.C.5 4.MD.C.5 K.G.A.2 1.G.A.1 3.G.A.1 5.G.B.3 3.MD.B.3 2.MD.D.10 5.G.A.1
- of: topic: count, last_number, zero, teen, tens_ones, hundred, compare, ten_times, round, same_as, flip_add, make_ten, think_plus, trade, break_ten, line_up, check_add, even, times, flip_times, split_times, times_zero, divide, leftover, prime, times_first, parens, fair, bottom, bigger_bottom, same_frac, frac_add, same_pieces, mixed, shrink, frac_divide, tenths, line_up_ends, no_gaps, small_unit, clock_five, coins, area, perimeter, volume, angle, turned, square_rect, graph_scale, grid
- examples:
  - `{"of":"trade"}` I traded ten ones for one ten. Do I have more now?
  - `{"of":"bigger_bottom"}` 1/8 or 1/4 of a pizza? 8 is bigger!
  - `{"of":"area"}` What does area tell me?
