// gen/whys.js: words for teaching Blip. What each slip looks like from outside, and why the big ideas work.
// OOPS[slip]: what Blip did, said kindly by the Professor, as a choice he can tap.
export const OOPS = {
  'off-by-one': 'He counted one too many or one too few.',
  'off-by-ten': 'He lost track of a ten.',
  'forgot-ten': 'He made a new one with the trade, but forgot to count it.',
  'extra-ten': 'He added a ten that was not there.',
  'counted-start': 'He counted the number he started on.',
  added: 'He added when he should not.',
  subtracted: 'He took away when he should not.',
  'flip-digits': 'He swapped the digits.',
  'small-from-big': 'He took the small digit from the big one instead of trading.',
  'kept-ten': 'He opened one up to trade, but still counted it.',
  'used-total': 'He gave the whole amount.',
  'same-number': 'He just said a number from the problem.',
  'missed-one': 'He left one number out.',
  'wrong-place': 'He put a digit in the wrong place.',
  'digit-only': 'He said the digit, not what it is worth.',
  'one-group-more': 'He counted one group too many.',
  'one-group-less': 'He left out one group.',
  'each-off': 'He put the wrong number in every group.',
  'added-not-times': 'He added the two numbers instead of making groups.',
  'wrong-way': 'He went the wrong way.',
  'next-by-one': 'He counted by ones.',
  'step-too-far': 'He took one jump too many.',
  'tops-and-bottoms': 'He added the bottoms too.',
  'flip-frac': 'He turned the fraction upside down.',
  'count-white': 'He counted the wrong parts.',
  'parts-only': 'He forgot to count all the parts for the bottom.',
  'bigger-bottom': 'He thought a bigger bottom means a bigger piece.',
  'top-only': 'He changed only the top.',
  'not-simplest': 'He did not make it as simple as it can be.',
  'whole-lost': 'He forgot the wholes.',
  'hands-swapped': 'He mixed up the two hands.',
  'hour-early': 'He read the hour that is still coming.',
  'minute-as-number': 'He read the number, not the minutes.',
  'coin-count': 'He counted coins, not cents.',
  'coin-mixup': 'He mixed up two coins.',
  'point-slide': 'He put the dot in the wrong spot.',
  'lined-up-wrong': 'He did not line up the dots.',
  'longer-is-bigger': 'He thought more digits means bigger.',
  'half-around': 'He added only two sides.',
  'area-perimeter': 'He mixed up the inside and the edge.',
  'not-from-zero': 'He did not check where it starts.',
  'one-layer': 'He counted just one layer.',
  'added-sides': 'He added the sides.',
  'across-up': 'He went up first, then across.',
  'read-scale': 'He forgot what one line or picture is worth.',
  'one-line': 'He read the line next to it.',
  'wrong-row': 'He looked at the wrong row.',
  'other-side': 'He forgot to look at the other side.',
  'left-to-right': 'He did not do the parentheses first.',
  'times-first': 'He went from left to right. Times goes before plus and minus.',
  'rounded-wrong': 'He rounded the wrong way.',
  'no-round': 'He did not pick the closest one.',
  'extra-zero': 'He has the wrong number of zeros.',
  'one-step': 'He stopped after the first step.',
  'ignored-left': 'He forgot about the leftovers.',
  'unit-mix': 'He mixed up the units.',
  'look-alike': 'He mixed up two numbers that look alike.',
  'this-box': 'He got one box wrong.',
  'not-equal': 'He made parts that are not the same size.',
  'half-only': 'He stopped too early.',
  'wrong-sign': 'He used the wrong sign.',
  'extra-number': 'He used a number we do not need.',
  'not-this': 'He looked too quickly.',
};

// WHYS[topic]: { q, ans, no, c, b? }. Blip asks, he picks the reason that is true.
// no is a list of [a wrong idea real children have, what the Professor says about it].
const W = (c, q, ans, no, b) => ({ c, q, ans, no, ...(b ? { b } : {}) });
export const WHYS = {
  // counting and place value
  count: W(
    ['K.CC.B.4'],
    'I counted 5 socks. Then I mixed them up. How many now?',
    'Still 5. Moving them does not change how many.',
    [
      ['More, because they take up more room.', 'They are spread out now. But nobody brought a new sock!'],
      ['I have to count them all again to know.', 'You can count again, and you will get 5 again. Nothing came, nothing went.'],
    ],
    { k: 'pic', sets: [{ t: 'sock', n: 5 }], how: 'mix' },
  ),
  last_number: W(
    ['K.CC.B.4'],
    'I counted 1, 2, 3, 4. How many are there?',
    '4. The last number tells how many.',
    [
      ['1. That is where I started.', '1 was only the first one. There are more!'],
      ['10. I put all my numbers together.', 'No need to put them together. Each number was for one frog.'],
    ],
    { k: 'pic', sets: [{ t: 'frog', n: 4 }] },
  ),
  zero: W(['K.CC.A.3'], 'What does zero mean?', 'There are none at all.', [
    ['There is one.', 'One cookie is one more than nothing. Zero is an empty plate.'],
    ['It is the same as ten.', 'Ten has a 1 in front of the zero. Zero all alone is nothing.'],
  ]),
  teen: W(
    ['K.NBT.A.1', '1.NBT.B.2'],
    'What does the 1 in 14 mean?',
    'One whole ten.',
    [
      ['Just one block.', 'If it were just 1, then 1 and 4 would make 5. But there are 14 blocks!'],
      ['It shows that 14 is one number.', 'It does more than that. It counts something. Look at the full frame.'],
    ],
    { k: 'tens', n: 14 },
  ),
  tens_ones: W(
    ['1.NBT.B.2', '2.NBT.A.1'],
    'Why is 47 not the same as 74?',
    'The 4 means tens in one and ones in the other.',
    [
      ['They are the same. They have the same digits.', 'Same digits, other seats. Count the tall sticks in each one.'],
      ['47 is more, because it ends with 7.', 'The 7 is only 7 ones there. In 74 it is 7 whole tens.'],
    ],
    { k: 'blocks', rows: [47, 74] },
  ),
  hundred: W(
    ['2.NBT.A.1'],
    'What is one hundred made of?',
    'Ten tens.',
    [
      ['Ten ones.', 'Ten ones make just one ten. A hundred is a lot more.'],
      ['One ten and one more zero.', 'We write one more zero, yes. But it is ten sticks, not one.'],
    ],
    { k: 'blocks', h: 1 },
  ),
  compare: W(
    ['1.NBT.B.3', '2.NBT.A.4'],
    'Which is bigger, 52 or 39? 9 is a big digit!',
    '52, because 5 tens is more than 3 tens.',
    [
      ['39, because 9 is the biggest digit.', 'The 9 is only 9 ones. Look at the tens first.'],
      ['39, because 3 and 9 is more than 5 and 2.', 'We do not put the digits together. 3 tens can never beat 5 tens.'],
    ],
    { k: 'blocks', rows: [52, 39] },
  ),
  ten_times: W(['4.NBT.A.1', '5.NBT.A.1'], 'I moved a digit one place to the left. What happened?', 'It is worth ten times as much.', [
    ['It is worth ten more.', '4 ones to 4 tens is 4 to 40. That is ten times, not ten more.'],
    ['Nothing. It is still the same digit.', 'Same digit, better seat. A 4 in the tens seat is worth 40.'],
  ]),
  round: W(
    ['3.NBT.A.1', '4.NBT.A.3'],
    'What does rounding do?',
    'It finds the friendly number that is closest.',
    [
      ['It always makes a number bigger.', '32 rounds to 30. That is smaller! It goes where it is closest.'],
      ['It changes the last digit to zero, and that is all.', 'Then 37 would be 30. But 37 is closer to 40.'],
    ],
    { k: 'line', from: 30, to: 40, marks: [37] },
  ),
  // adding and taking away
  same_as: W(
    ['1.OA.D.7'],
    'What does the equal sign mean?',
    'Both sides are the same amount.',
    [
      ['The answer comes next.', 'Sometimes it does. But 7 = 4 + 3 is fine too! It means the same as.'],
      ['Now I have to add.', 'The plus sign tells you to add. The equal sign says both sides match.'],
    ],
    { k: 'balance', left: [4, 3], right: [7] },
  ),
  flip_add: W(
    ['1.OA.B.3'],
    'Is 3 + 5 the same as 5 + 3?',
    'Yes. It is the same two parts.',
    [
      ['No. It is more when the big one goes first.', 'Turn the picture around. Nothing came and nothing went.'],
      ['Only when both numbers are the same.', 'Try 3 and 5 on your fingers, both ways. You get 8 every time.'],
    ],
    { k: 'bonds', whole: 8, parts: [3, 5] },
  ),
  make_ten: W(
    ['1.OA.C.6', '2.OA.B.2'],
    'Why do we fill up a ten first?',
    'Because ten and some more is easy to see.',
    [
      ['Because the answer gets bigger that way.', 'The answer stays the same. We only move some over.'],
      ['Because the answer is always ten.', 'Ten is just a stop on the way. Then the rest gets added.'],
    ],
    { k: 'tens', n: 10, b: 2, loose: 3 },
  ),
  think_plus: W(
    ['1.OA.B.4', '1.OA.D.8'],
    'How can adding help with 13 - 8?',
    'Ask what goes with 8 to make 13.',
    [
      ['Add 13 and 8.', 'That makes 21. But 13 is already all of them.'],
      ['It cannot help. Plus and minus are opposites.', 'That is just why it helps! One can undo the other.'],
    ],
    { k: 'bonds', whole: 13, parts: [8, null] },
  ),
  trade: W(
    ['1.NBT.C.4', '2.NBT.B.5', '2.NBT.B.9'],
    'I traded ten ones for one ten. Do I have more now?',
    'No. It is the same amount, packed a new way.',
    [
      ['Yes. A ten is bigger than a one.', 'One ten is bigger than one one. But you gave ten of them for it.'],
      ['No, I have less. I had 10 things and now I have 1.', 'Fewer pieces, but that one piece is worth ten.'],
    ],
    { k: 'blocks', t: 3, o: 14 },
  ),
  break_ten: W(
    ['2.NBT.B.5', '2.NBT.B.9'],
    'Why did we open up a ten?',
    'We needed more ones to take away from.',
    [
      ['So the number gets smaller.', '42 is still 42. It is only 3 tens and 12 ones now.'],
      ['You always have to, when you take away.', 'Only when there are not enough ones. For 48 take away 5 you do not.'],
    ],
    { k: 'blocks', t: 4, o: 2 },
  ),
  line_up: W(['2.NBT.B.7', '4.NBT.B.4', '5.NBT.B.7'], 'Why do we line up the numbers?', 'So ones go with ones and tens go with tens.', [
    ['So both numbers start at the same spot.', 'Then 245 and 30 would go wrong: the 3 tens would sit under 2 hundreds.'],
    ['It does not matter. The answer comes out the same.', 'Try 100 and 5 lined up wrong. You would get 600!'],
  ]),
  check_add: W(['2.NBT.B.9', '3.NBT.A.2'], 'How can I check a take away?', 'Add back what I took. I should get the start number.', [
    ['Take it away again.', 'Then even more would be gone. Put it back and see.'],
    ['Look if the answer is smaller. Then it is right.', 'Smaller is a good sign. But lots of wrong answers are smaller too.'],
  ]),
  even: W(
    ['2.OA.C.3'],
    'How do I know if a number is even?',
    'Everybody gets a buddy and nobody is left.',
    [
      ['It is a big number.', '101 is big, and one is still left alone.'],
      ['It has a 2 or a 4 in it somewhere.', '23 has a 2 in it. But 23 frogs do not make pairs.'],
    ],
    { k: 'pic', sets: [{ t: 'frog', n: 8 }], how: 'rows' },
  ),
  // multiplying and dividing
  times: W(
    ['3.OA.A.1'],
    'What does 3 × 4 mean?',
    '3 groups with 4 in each group.',
    [
      ['3 and 4 put together.', 'That is 3 + 4, and it makes 7. Count the picture: 12.'],
      ['4, and then 3 more.', 'That is adding. The 3 tells how many groups there are.'],
    ],
    { k: 'groups', g: 3, s: 4 },
  ),
  flip_times: W(
    ['3.OA.B.5'],
    'Is 3 × 5 the same as 5 × 3?',
    'Yes. Turn the rows and you see the same cookies.',
    [
      ['No. 5 rows is always more than 3 rows.', 'More rows, but shorter ones! Turn the tray and count again.'],
      ['No. You must always put the small number first.', 'You may turn it around any time. Both make 15.'],
    ],
    { k: 'array', r: 3, c: 5 },
  ),
  split_times: W(
    ['3.OA.B.5', '3.MD.C.7', '4.NBT.B.5'],
    'Can I break 7 × 8 into 5 × 8 and 2 × 8?',
    'Yes. 5 rows and 2 rows make all 7 rows.',
    [
      ['No. Breaking it changes the answer.', 'No cookie gets lost. 40 and 16 is 56, just like 7 × 8.'],
      ['Yes, but I have to break the 8 as well.', 'Only one of them. Every row still has all 8.'],
    ],
    { k: 'array', r: 7, c: 8, cutr: 5 },
  ),
  times_zero: W(
    ['3.OA.B.5'],
    'Why is 6 × 0 zero?',
    '6 groups with nothing in them is nothing.',
    [
      ['It is 6. Zero does not change a number.', 'That is true for 6 + 0. But here there are 6 empty plates.'],
      ['It is 60. You put a zero behind it.', 'That happens with times 10. Here every plate is empty.'],
    ],
    { k: 'groups', g: 6, s: 0 },
  ),
  divide: W(
    ['3.OA.A.2', '3.OA.B.6'],
    'How can times help with 24 ÷ 6?',
    'Ask what times 6 makes 24.',
    [
      ['Work out 24 × 6.', 'That gets much too big. 24 is already all of them.'],
      ['Take 6 away from 24, and you are done.', 'That is just one group of 6. How many groups fit in 24?'],
    ],
    { k: 'array', r: 4, c: 6 },
  ),
  leftover: W(
    ['4.NBT.B.6', '4.OA.A.3'],
    'Can the leftover be bigger than the group size?',
    'No. Then I could make one more group.',
    [
      ['Yes. Whatever is left is the leftover.', 'If 7 are left and a group is 5, one more group fits.'],
      ['It has to be exactly the group size.', 'Then it would be a whole group, and nothing is left over.'],
    ],
    { k: 'groups', g: 3, s: 5, left: 2 },
  ),
  prime: W(
    ['4.OA.B.4'],
    'What makes 7 a prime number?',
    'Only 1 × 7 makes it.',
    [
      ['It is an odd number.', '9 is odd too, but 3 × 3 makes it. So 9 is not prime.'],
      ['It has no factors at all.', 'It has two: 1 and 7. That is just what makes it prime.'],
    ],
    { k: 'array', r: 1, c: 7 },
  ),
  times_first: W(
    ['3.OA.D.8', '5.OA.A.1'],
    'I did 4 + 3 × 5 from left to right and got 35. What went wrong?',
    '3 × 5 is 3 groups of 5. Make the groups first, then add 4.',
    [
      ['Nothing. You always read from left to right.', 'You read words that way. But 4 loose cookies and 3 bags of 5 are only 19.'],
      ['The plus goes first, because it is easier.', 'The groups go first. You cannot count the bags before they are packed.'],
    ],
    { k: 'eq', lines: ['4 + 3 × 5', '4 + 15 = 19'] },
  ),
  parens: W(
    ['5.OA.A.1'],
    'What do parentheses tell me?',
    'Do this part first.',
    [
      ['Times this part by the number next to it.', 'Only when there is a times sign. In 9 − (2 + 3) we just do 2 + 3 first.'],
      ['Do this part last.', 'The other way around! The hug holds together what goes first.'],
    ],
    { k: 'eq', t: '2 × (3 + 4) = 14' },
  ),
  // fractions and decimals
  fair: W(
    ['1.G.A.3', '2.G.A.3', '3.G.A.2'],
    'I cut a pizza into 2 parts. One is tiny. Is that a half?',
    'No. Halves have to be the same size.',
    [
      ['Yes. There are 2 parts, so each one is a half.', 'Would you want the tiny one? Two parts must be equal to be halves.'],
      ['The big part is a half. The tiny one is not.', 'The big part is more than a half. Nobody got a fair half here.'],
    ],
    { k: 'fcircle', list: [{ n: 1, d: 2 }], uneven: true },
  ),
  bottom: W(
    ['3.NF.A.1'],
    'What does the bottom number of a fraction tell me?',
    'How many equal parts make one whole.',
    [
      ['How many parts are colored.', 'That is the job of the top number. The bottom counts all the parts.'],
      ['How many parts are not colored.', 'Here 1 part is white, but the bottom is 4. It counts them all.'],
    ],
    { k: 'fbar', bars: [{ n: 3, d: 4 }] },
  ),
  bigger_bottom: W(
    ['3.NF.A.3'],
    '1/8 or 1/4 of a pizza? 8 is bigger!',
    '1/4 is more. Fewer cuts make bigger pieces.',
    [
      ['1/8 is more, because 8 is more than 4.', '8 means more cuts. Everybody gets a thinner slice.'],
      ['They are the same. It is one piece each.', 'One piece each, but look how big the pieces are!'],
    ],
    {
      k: 'fbar',
      bars: [
        { n: 1, d: 8 },
        { n: 1, d: 4 },
      ],
    },
  ),
  same_frac: W(
    ['3.NF.A.3', '4.NF.A.1'],
    'Is 1/2 the same as 2/4?',
    'Yes. More pieces, but smaller ones. Same amount.',
    [
      ['No. 2/4 is twice as much.', 'There are twice as many pieces, but each one is half as big.'],
      ['No. 1/2 is more, because halves are bigger.', 'One half is bigger than one fourth. But here you get two fourths!'],
    ],
    {
      k: 'fbar',
      bars: [
        { n: 1, d: 2 },
        { n: 2, d: 4 },
      ],
    },
  ),
  frac_add: W(
    ['4.NF.B.3'],
    'Why is 1/5 + 2/5 not 3/10?',
    'The pieces are still fifths. There are just more of them.',
    [
      ['It is 3/10. You add the tops and the bottoms.', '3/10 is less than 2/5! Adding cannot make it shrink.'],
      ['Because it should be 2/25. You use times for the bottoms.', 'That is for a piece of a piece. Here we put pieces together.'],
    ],
    {
      k: 'fbar',
      bars: [
        { n: 1, d: 5 },
        { n: 2, d: 5 },
      ],
    },
  ),
  same_pieces: W(
    ['5.NF.A.1'],
    'Why can I not just add 1/2 and 1/3?',
    'The pieces are different sizes. They need a common denominator first.',
    [
      ['I can. It is 2/5.', '2/5 is less than 1/2. How could it shrink when you add some?'],
      ['Because the numerators are the same.', 'Two halves are easy to add, and their numerators are the same too. Look at the size of the pieces.'],
    ],
    {
      k: 'fbar',
      bars: [
        { n: 1, d: 2 },
        { n: 1, d: 3 },
      ],
    },
  ),
  mixed: W(
    ['4.NF.B.3'],
    'What is 5/4?',
    'One whole and one more fourth.',
    [
      ['Less than one whole. All fractions are.', '4 fourths make a whole, and here are 5. So it is a bit more.'],
      ['Five wholes and four more.', 'The 4 is not extra. It says every whole is cut into 4.'],
    ],
    { k: 'fbar', bars: [{ n: 5, d: 4 }] },
  ),
  shrink: W(['5.NF.B.5'], 'I did 8 times 1/2 and got a smaller number. Is that wrong?', 'It is right. I took only half of 8.', [
    ['It is wrong. Times always makes a number bigger.', 'Only when you times by more than 1. Half a group of 8 is just 4.'],
    ['It is wrong. It should be 16.', '16 is 8 times 2. Two groups, not half a group.'],
  ]),
  frac_divide: W(
    ['5.NF.B.7'],
    'Why is 3 ÷ 1/4 as big as 12?',
    'Lots of little fourths fit in 3 wholes.',
    [
      ['It must be wrong. Dividing makes a number smaller.', 'It does when you share between many. Here we count tiny pieces.'],
      ['Because 3 and 4 make 12 when you put them in a row.', 'It is about pieces. Each whole has 4 fourths, and there are 3 wholes.'],
    ],
    {
      k: 'fbar',
      bars: [
        { n: 4, d: 4 },
        { n: 4, d: 4 },
        { n: 4, d: 4 },
      ],
    },
  ),
  tenths: W(
    ['4.NF.C.6', '4.NF.C.7', '5.NBT.A.3'],
    'Which is bigger, 0.4 or 0.35? 35 is more than 4!',
    '0.4, because 4 tenths is more than 3 tenths.',
    [
      ['0.35, because it has more digits.', 'More digits, but smaller ones. 0.4 is the same as 0.40.'],
      ['0.35, because 35 is more than 4.', '35 hundredths against 4 tenths. And 4 tenths is 40 hundredths!'],
    ],
  ),
  // measuring
  line_up_ends: W(['K.MD.A.2', '1.MD.A.1', '1.MD.A.2'], 'How do I see which worm is longer?', 'Line up one end of both.', [
    ['The one that sticks out more is longer.', 'It may just have started further along. Put them at the same start first.'],
    ['The fat one is longer.', 'Fat is not long. Look only from one end to the other.'],
  ]),
  no_gaps: W(['1.MD.A.2', '2.MD.A.1'], 'Why can I not leave gaps when I measure?', 'The gaps are part of the length too.', [
    ['With gaps the number gets too big.', 'It gets too small! You use fewer blocks than you need.'],
    ['It does not matter. I still count the blocks.', 'Then a long worm and a short worm could both be 3 blocks.'],
  ]),
  small_unit: W(['2.MD.A.2', '4.MD.A.1'], 'My desk is 2 meters, or 200 centimeters. Did it grow?', 'No. Centimeters are smaller, so I need more of them.', [
    ['Yes. 200 is more than 2.', '200 little ones, or 2 big ones. The desk did not move!'],
    ['One of the two must be wrong.', 'Both are right. 100 centimeters fit in every meter.'],
  ]),
  clock_five: W(
    ['2.MD.C.7', '3.MD.A.1'],
    'The long hand is on the 3. Is that 3 minutes?',
    'No. It is 15. Each number is 5 minutes.',
    [
      ['Yes. It points at the 3.', 'That is right for the short hand. The long hand counts by fives.'],
      ['No. It is 30, because 3 means thirty.', '30 is halfway around, at the 6. Count by fives: 5, 10, 15.'],
    ],
    { k: 'clock', h: 2, m: 15 },
  ),
  coins: W(
    ['2.MD.C.8'],
    'A 5-cent coin is bigger than a 10-cent coin. Is it worth more?',
    'No. The gold coin is 10 cents and the copper coin is 5.',
    [
      ['Yes. Bigger coins are worth more.', 'Not with these two! The little gold coin is worth two 5-cent coins.'],
      ['They are the same. It is one coin each.', 'One coin each, but you can buy more with 10 cents.'],
    ],
    { k: 'coins', d: 1, n: 1 },
  ),
  area: W(
    ['3.MD.C.5', '3.MD.C.7'],
    'What does area tell me?',
    'How many squares cover the inside.',
    [
      ['How far it is around the edge.', 'That is the perimeter, for a fence. Area is for the grass.'],
      ['How long the longest side is.', 'That is just one side. Area is the whole inside.'],
    ],
    { k: 'array', as: 'tiles', r: 3, c: 4 },
  ),
  perimeter: W(
    ['3.MD.D.8'],
    'What does perimeter tell me?',
    'How far it is all the way around.',
    [
      ['How many squares are inside.', 'That is the area. Perimeter is a walk around the edge.'],
      ['How long and how wide it is, added up.', 'Good start! But that is only halfway around.'],
    ],
    { k: 'array', as: 'tiles', r: 3, c: 4 },
  ),
  volume: W(
    ['5.MD.C.3', '5.MD.C.5'],
    'Why do I multiply by how tall the box is?',
    'It is how many layers of cubes there are.',
    [
      ['To count the squares on the outside.', 'The outside is just the skin. We want the cubes inside.'],
      ['To add one more side to the other two.', 'We do not add the sides. Each layer has the same number of cubes.'],
    ],
    { k: 'cubes', l: 3, w: 2, h: 3 },
  ),
  angle: W(
    ['4.MD.C.5'],
    'I drew longer lines. Is my angle bigger now?',
    'No. An angle is how far it turns.',
    [
      ['Yes. Longer lines make a bigger angle.', 'Open a big door and a small door the same way. Same angle!'],
      ['Yes, because there is more room between the ends.', 'The ends are further apart, but the corner did not open any more.'],
    ],
    { k: 'angle', deg: 50 },
  ),
  // shapes and graphs
  turned: W(
    ['K.G.A.2', '1.G.A.1'],
    'I turned a triangle upside down. What is it now?',
    'Still a triangle. It has 3 sides.',
    [
      ['A new shape. A triangle has its point on top.', 'The point can go anywhere. Count the sides: still 3.'],
      ['A triangle that is the wrong way around.', 'There is no wrong way for a shape. It may lie any way it likes.'],
    ],
    { k: 'shapes', list: [{ s: 'triangle' }, { s: 'triangle', r: 180 }] },
  ),
  square_rect: W(
    ['3.G.A.1', '5.G.B.3'],
    'Is a square a rectangle too?',
    'Yes. It has 4 sides and 4 right angles.',
    [
      ['No. A rectangle must have two long sides.', 'It may have them, but it does not need them. It needs 4 right angles.'],
      ['No. One shape can have only one name.', 'You have more names too: you are a kid, and a person, and a champ!'],
    ],
    { k: 'shapes', list: [{ s: 'square' }, { s: 'rectangle' }] },
  ),
  graph_scale: W(['3.MD.B.3', '2.MD.D.10'], 'One picture stands for 5 votes. I see 3 pictures. 3 votes?', 'No. 3 fives is 15 votes.', [
    ['Yes. I counted 3.', 'You counted the pictures. Each one is worth 5 votes.'],
    ['No. It is 8, because 5 and 3 is 8.', 'Every picture is worth 5. Count by fives: 5, 10, 15.'],
  ]),
  grid: W(
    ['5.G.A.1'],
    'Is (2, 5) the same spot as (5, 2)?',
    'No. The first number goes across, the second goes up.',
    [
      ['Yes. Same numbers, same spot.', 'Same numbers, other order. Look at the two dots.'],
      ['No. The first number goes up, the second goes across.', 'The other way around! Walk across the floor first, then climb.'],
    ],
    {
      k: 'grid',
      max: 6,
      pts: [
        { x: 2, y: 5 },
        { x: 5, y: 2 },
      ],
    },
  ),
};
