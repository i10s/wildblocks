// words.js: the words Professor Burpington may use. Made from every word that the game's own lessons, problems and tips say to children,
// and a list of harmless things to count. A word that is not here sends his reply back once, and then our own steps take over.
// Made by test/teacher-vocab.mjs. s, es, ed and ing are understood, so only the plain form stands here.
const LIST = `
a aaron able aboard abominable about above absolutely ace ache achoo acorns across act actually acute ad adam add added adding address adds adult adventure afraid after afternoon again against age ages ago
agree ah aha ahead ahh ai aiden aim air airplane alarm alert alex alice alike alive all alligator allow alma almost alone along aloud alphabet already also although altogether always am amazing amir among
amount amy an ancient and andy angle anika animal ann anna another answer ant anteater ants any anybody anymore anyone anything anyway anywhere apart ape appear applause apple apricot april aprons architect
are area argue argument aria arm armadillo arms around arrange array arrive arrow arrr art artist as asher aside ask asked asking asks asleep astronaut at ate attach august aunt aurora autumn ava avocado
avoid awake away awesome awooo aww axel axis aya baby back backpack backward bad badger badly bag bagel bagpipe bags bait bake baker bakery balance ball balloon banana band bank banner bar barber barely
bark barrel bars base baseball basic basket basketball bat batch bath bathroom bathtub battery be bea beach bead beak bean beanstalk bear beat beautiful beaver became because becca become bed bedroom beds
bedtime bee been beep bees beet beetle before began begging begin begun behave behind behold being believe bell bella belly belong below belt ben bench bend beneath bent berry beside best beth better
between beware beyond big bigger biggest bike bill billy bin bingo bins bird birthday biscuit bison bit bite bits blaaah blackberry blah blank blanket bleeeh bleh blend blew blind blink blip block blood
blow blown blub blue blueberry bluebird bo board boat bobby body boil boing bold bond bone bonk boo booing book boom boop boot booth boring borrow boss both bottle bottom bought bounce bouncer bouncy
bouquet bow bowl bows box boxes boy boys bracelet brackets brag brain branch brand brave bravo bread break breaker breakfast breath breathe brick bridge bright brightly brilliant brim bring broad broccoli
brody broke broken broom brother brought brown brownie brrr bruno brush bubble bubbly bucket buddy budge budget buffets bug bugs build builder built bulb bump bumpy bun bunch bundle bunk bunny burger buried
burn burp burpington burpo burpy burrito bus buses bush busy but butter butterfly button buuurp buuuuuurp buy buying buys buzz by bye bytenths bywhole cabbage cabin cage cake calculate calculator caleb
calendar calf call calm came camel camp camper campfire can canary candle candy cannon cannonball cannot canoe cans cantaloupe canvas cap cape caps captain car cara caramel card cardinal care careful
carefully cargo carl carlos carpenter carpet carrot carry cars cart carton cartoon cartwheel carve case cashew cashier castle cat catch caterpillar cats caught cause caution cave cc ceiling celebrate celery
cell cellent cent center centimeter centipede cereal certain chair chalk champ champion chance change charge chart chartpiece chase chat cheaper cheating check cheep cheer cheerful cheese cheesy cheetah
chef cherry chess chest chew chick chicken chilly chin chip chipmunk chirp chloe chocolate choice chomp choo choose chop chose chosen chrysalis chubby chunk cinnamon circle city clam clap clara class
classic classroom claw clay clean clear cleo clever click climb cling clip clock close closely closer closest clothes clothespin cloud cloudy clover clown club clubhouse clue clunk cluster cm coach coaster
coat coconut cocoon code cody coin cold collect collection college color colorful colt column combine come comet comfy comma common company compare complete composite computer cone congratulations consuming
contest continue control convert cook cookie cool cooler copied copper copy cora corn corner correct cost costume cotton couch could count counter country couple course cousin cover cow cows coyote cozy
crab crack cracker cranberry crane crash crate crawl crayon crazy cream creamy crease create creature creeeak creep crew cricket crisp critters croak crocodile croissant crooked cross crow crown crumb
crunch crunchy crust cry crying crystal cub cube cubic cucumber cuddle culator cup cupcake cups curious curl curly curtain curve curvy cushion custard customer cut cute cuts cutter cutting cycle cylinder da
dad daddy daily daisy damp dan dana dance dancer danny dark dash date day days deal dean dear december decide decimal decimeter deck decorate deep deer degree delicious deliver denominator dentist depends depth
describe desert design desk detail detective detector diamond diary dice did died diego differ difference different dig digit digs dime ding dinner dinosaur dip dir direction dirt dirty discover disguise
dish distance div dive diver divide division divwhole dizzy dm do dock doctor dodge does dog dogs doing doll dollar dolphin done dong donkey donut door doorman doozy dora dot dots dotted double dough doughnut
dove down dozen drag dragon dragonfly drain drank draw drawbridge drawer drawn dream dress drew drift drink drip drive driven driver drool drop drove drum dry duck duckling duel dug dumped dungeon during
dusty duty dylan each eager eagle early earn ears earth easier easiest easily east easy eat eaten eater eating eats eddie edge edith eel effort egg eggs eight eighteen eighth eighty either elapsed elbow
electricity elegant elena elephant elevator eleven elevenths elf eli elijah elk ella elsa else emily emma empty end ends engine enjoy enormous enough enter entry envelope equal equally erase eraser eric euro euros
erin errands escaped escaping esme estimate ethan eva evan even evenas evenly event ever every everybody everyday everyone everything everywhere evidence exact exactly example except excited exciting excuse
expanded expect explain exploded explorer exponent expression extra eye eyelid eyes ezra face fact factor factory fainted fair fairly fairy falcon fall false family famous fan fancy fans far farmer farther
fast faster fastest fatter favorite fay feast feather february fed feed feel feet felix fell felt fence ferret ferry fetch few fewer fewest fibbing fibs field fifteen fifteenths fifth fifty fig fight
fighters fill fin final finch find fine finest finger finish finley finn fiona firefighter firefly fireworks first fish fisherman fishy fit fits five fix fixed fizz fizzy flag flake flamingo flap flash
flashlight flat flavor flea flew flex flies flights flip float flock floor flour flow flower flown fluff fluffy flute flutter fly flyer flying foal focus foggy fold follow food fool foot football footsteps
for forest forever forget forgot forgotten fork form fort forty forward fossil found fountain four fourteen fourth fox fraction frame frank freckles fred free freeze freezer fresh fri friday friend
friendlier friendly fries frog froggy from fromteen front frosting frowns froze frozen fruit ft full fullest fun funny furry further future fuzzy gabe galaxy gallon gallop game gap gaps garden gardener
garland garlic gas gate gather gave gear gecko geese gem gems gentle gentlemen gently geometry gerbil germ get gets getting ghost gia giant gift gigantic giggle gina ginger giraffe girl give given glad
glance glass glide glitter globe gloomy gloop gloopzilla glove glow glue glug go goal goat gobble goblin goes going gold golden goldfish golf gone goo good goodbye goodnight gooey goofy goose gorilla got
grab grace grade grain gram grand grandma grandpa grape grapefruit graph grass grasshopper gravel gravity gravy great greater green greet greta grew grid grin grocery ground group grow growl grown grumbo
grumpy guard guess guest guide guitar gulp gulpbeard gum gummy guppy gus gwen gym gymnastics ha habit had haha hair hairy half halfway hall halves hammer hamster hana hand handful handle handstand handy
hang hanger hank hannah happen happily happy hard harder hardest hardly hare harp harry has hat hatch hates hats have hawk hay hazel he head headline heap hear heart heat heater heaven heavier heaviest
heavy hedgehog hee heel height held hello helmet help helper helpful hen henry hens her herd here hero heron hex hexagon hey hi hid hidden hide high higher highest hill him hint hippo hire his history hit
hits hitting hive hmm ho hockey hogs hold hole holiday hollow home homework honey honeydew honk hoo hoof hoop hooray hop hope hopped hopping hops horn hornet horse hose hot hotel hour house how however howl
howmany howmanytens hug huge hugo huh hum hummingbird hundred hundredth hung hungry hunt hurry hurts hut i ian ice icing icy ida idea idols if igloo ignores iguana ike imagine imani important improper in
inch included indeed indoor ines information ingrid ink inner inning insect inside instead instrument internet into invent inventor invisible invite iron is isaac isit isla island isline it item its itself
itty ivan ivy jack jacket jackson jada jade jaguar jake jam jamal james jane january jar jars jasper jaws jay jelly jellyfish jen jenny jesse jewel jigsaw jill jim jin job jobs joe joey john join joke jolly
jonah jose josh journey joy juan judge judo judy jug juggle juggler jugs juice juicy julia july jump jumpers jumpy june jungle jupiter just kai kangaroo kara karate kate katie kayak keep keeper keiko kenji
kept ketchup kettle kevin key keys kg kick kid kids kilo kilogram kilometer kim kind king kingdom kira kitchen kite kitten kiwi km knee knew knight knit knock knot know known koala kofi kyle lab label laces
ladder lady ladybug laid lake lamb lamp land landmark lane language lantern lap laps laptop lara large larger lars lasagna last late later laugh launch laundry laura lava lay layer layla lays lazy lb lead
leaf league leah lean leap learn least leave led lee left leftover leg legged lego legs leila lemon lemonade lemur lena lend length lent leo leon leopard less lesson let lets letter lettuce level lever levi
lia liam librarian library lick lid lie lies life lift light lighter lighthouse lightning like lily lime linda line lineup link lion lips liquid lisa list listen lit liter little live lively liz lizard
llama load loaf lobster locket log logan lola lollipop lonely long longer longest look loop loose lopsided lose lost lot lots lou loud louder loudest louis love lovely low lower lowest lucas luck lucky lucy
luis luke luna lunch lung lying lynx mabel macaw machine mad maddie made mae maggie magic magician magnet magnetic mailbox main maja majesty make makemore maker makesame maketen mammal man manager manatee
mango many map marble march marco margo maria mario mark marker mars marshmallow marta mary mash mask mass master mat match mateo material mates math mats matt matter max may maya maybe mayor md me meal
mean measure measurement meatball medal meerkat meet mega mei mel melon melt member memory meow mercy mermaid mess messy met metal meter method mia mice microscope middle midnight might mighty mike mila
mile milk milkshake milliliters millimeter million milo mim min mina mind mine mini minus minute mira miracle mirror miss mission mistake misty mitten mix mixed mixedlength mixes mixture ml mm mmm moat
model mole molly mom moment mommy mon mona monday money monkey monster month mood moon moose mop more morning mosquito most moth motion motor mountain mouse mouth move movie much mud muddy muffin mug mul
mule multi multiple multiplication multiplied multiply munch muscle museum music musical must mustard my mystery nadia nails name nap napkin napping naps narrow nate nature nbt near nearby nearest nearly
neat neater neatly necklace ned need needle needlepoint negative neighbor neither nell nephew nervous nest net never new news newspaper newt next nextten nia nibble nice nicely nicer nick nickel nico nifty
night nina nine nineteen ninety ninja ninth no noah nobody nodding noise noisy none noodle noon nope nora normal north nose not note notebook nothing notice november now nowhere nudge number numerator nut
o'clock oa oar oatmeal object obtuse ocean octagon october octopus odd oddone of off offended offer office officially offset often ogre oh ohhh ok okay old older olga olive oliver olympics omar omelet on
once one ones oneths onion online only onto oof ooh oops op open opera operation opposite ops or orange orbit orca order orderly ordinary origin ornament oscar ostrich other otis otter otto ouch ounce our
ours out outer outfits outline outside oval oven over overlap owe owen owl owls own ox oxygen oyster oz pablo pace pack package packer pad paddle page paid pail paint painter pair pajama pal palace pale
palm pam pan pancake panda panic panther pants papaya paper parade parallel parallelogram pardon parentheses parents park parrot part partial partner partway party pass past pasta paste pastry patch path
patient patrol pattern paul pause paw pay pays pea peach peacock peanut pear peas pebble pedal pee peek peel pelican pen pencil penguin penny pens pentagon people pepper per perch perfect perfectly perhaps
perimeter perpendicular person pet petal peter petra pets phew phoebe phone photo phrase pi pia piano pick pickle picky picnic picture pie piece pies pig pigeon piggy piglet pigs pile pillow pilot pin pinch
pineapple pink pinky pins pint pinwheel pip pipe piper pirate pit pizza place placedot plain plan plane planet planner plant plaster plastic plate platypus play player playground please plenty plop plot
plum plus pocket pogo point pointless pointy poke polar pole polite pond pony pool poor pop popcorn popped pops popsicle popular porch porcupine portion posing position possible possibly post poster postman
posture pot potato potion pound pour powder power practice prance predict prepare present press pressure pretend pretty pretzel price prime prince princess print prism priya prize pro probably problem
product professor profit program project promise pros protect protractor proud prove psst pudding puddle puff puffin puffy pull pulley pump pumpkin puppet puppy purple purpose purr push put puts putting
puzzle pyramid quad quadrilateral quail quart quarter queen quest question quick quicker quickest quickly quiet quilt quinn quite quiz rabbit raccoon race rack radish rafa raft raid rail rain rainbow
raindrop rainforest rainy raise raisin raj rake ram ramp ran rang range ranger rashid raspberry rather rattle raul ravioli ray rays reach read ready real really reason receipt recipe record rectangle
rectangular red referee reindeer relax rem remain remainder remember remote remove remy rename rent repeat reply reptile required rescue ress rest result return reunion rex rhea rhino rhombus rhyme ribbit
ribbon rice rich richer richest ridden riddle ride rider right riley rim ring ripe rise rita river road roam roar rob robber robin robot rock rocket rode roger rohan roll roller ron roof room rooster root
rope rory rosa rose rosie rough roughly round route row rows rowscols roy royal rub rubber ruby rudy rug rugs rule ruler rumble rumbly run runners running runs rush rust rusty ruth ryan s'more sack sad
sadie safari safe said sail sailor salad salamander sale sally salmon salty sam same samewhole sammy sample sana sand sandbox sandcastle sandwich sang sara sasha sat saturday saturn sauce saucer sausage
save saw say saying says scale scarf scatter scene science scientist scoop scoot scooter scorch score scoreboard scorekeeper scott scramble scrap screaming screen sea seagull seahorse seal seasick season
seat second secret section see seed seeing seek seen sees seesaw segment select sell send sense sensible sent sentence separate september serve service set seth sets seven seventeen seventh seventy several
shade shadow shady shaggy shake shall shallow shape share sharer shark sharp sharper she sheep shelf shell shh shhh shield shift shine shiny ship shirt shiver shoe shoelace shook shoots shop shopkeeper
shore short shortcut shorten shorter shortest shot should shoulder shout shovel shoving show showdown shrank shrimp shrink shy sick side sidewalk sideways sight sign signal silky silly silver simon simple
simplest simply since sing singer single sink sip sips sir sister sit sits sitting six sixteen sixth sixty size skate skateboard skater skeleton sketch skiing skill skin skinny skip skunk sky skyscraper
slab sled sleep sleepover sleepy sleeve slept slice slid slide slight slime slimy slip slipper slippery slither slope sloth slow slowest slowly slug slurp small smaller smallest smallfirst smart smash smell
smelly smile smooth smoothie snack snackers snail snake snap sneak sneaky sneeze sniff snip snooping snore snork snow snowball snowflake snowman snowmen snowy snuggle so soap soar soccer sock soda sofa
sofia soft soggy soil sol sold solid solve some somebody someday someone something sometimes somewhere song sonia soon sooner soooo sophie sorry sort sound soup sour source south space spaghetti spare
sparkle sparrow speak special speech speed speedy spell spend spent sphere spicy spider spiky spill spin spinach spinner spit splash splat split splitter sploosh spoke spoken sponge spoon sport spot spread
spring springy sprinkle spun spy square squash squeak squeaky squeeze squid squint squirrel squirt squish squishy ssssee sssss stack stadium stage stair staircase stale stamp stand standard stapler star
starfish start statue stay steady steal steam steep stella stem step steve stick sticker sticky stiff still stingray stinky stir stole stolen stomach stomp stone stood stool stop store stork storm stormy
story straight strange stranger strangest strap strategy straw strawberry stream streeetch street stretch stretchy string strip stroll strong stuck student study stuff style sub subtract subtraction such
sudden sue sugar suit suitcase suki sulking sulks sum summer sums sun sunbeam sunday sung sunk sunlight sunny sunshine super superhero supper supply support sure surf surface surfer surprise suspect sven
swallow swam swamp swan swap sway sweater sweaty sweet swept swift swim swimmer swing swirl swish switch switcheroo swum swung symmetry syrup system ta table taco tadpole tag tags tail take takeaway taken
tale talent talia talk tall taller tallest tally tambourine tame tan tangerine tank tap tape tapping tara tariq tasha taste tasty taught teach teacher team teammates teapot tear ted teddy teen teeny teeth
telephone telescope tell ten tennis tenplus tens tense tent tenth teo tess test th than thank that the theater their them theme then theo there these they thick thief thin thing think thinner third thirsty
thirteen thirty this those though thought thousand thousandth thread three threw throne through throw thrown ths thu thumb thump thunder thursday tia tick ticket tickle tide tidy tie tied ties tiger tight
tile till tilly tilt tim time timer tin tina tinier tiniest tiny tip tipped tipping tips tiptoe tire title to toad toast toaster toby tock today toe toes toffee together told tom tomato tomorrow tongue toni
tonight tony too took tool tooth toothbrush toothpaste top tops tore torn tortilla tortoise toss total toten toucan touch touchdown tough tour toward towel tower town toy toys trace track tractor trade
traffic trail train trampoline translate translator trap trapezoid travel tray treasure treat tree treehouse trench triangle trick trickier trickiest tricky tricycle tried tries trim trip triple tripod
troll trophy trot trouble trout truck true truly trumpet trust truth try trying tub tuba tube tuck tue tuesday tug tulip tumble tummy tuna tune tunnel turkey turn turtle tv twelfth twelve twenty twice twig
twin twinkle twirl twist two twos twostep ty tyler type uh um uma umbrella ummm una uncle under understood undo uneven unicorn unicycle unit unitcopies unite unknown unless unpack unplug unroll unstuck
unsure until up upon upper ups upside us use used useful useless uses using usual usually valley value van vanilla vanish vans vase vegetable vehicles vera very vest vet vic victor victory video view
village vince violet violin visit visitor voice volcano volume vote waddle waffle wag wagon wait waiter wake walk wall wally walnut walrus wand wanda wander want warm warn was wash washer wasp watch
watchful water watermelon wave wavy way ways we wear weasel web wed wedged wednesday week weekday weekend weigh weight weird welcome well wendy went were wes west wet whale what whatever whee wheee wheeee
wheeeee wheel wheelbarrow when whenever where wherever whether which whichever while whirl whisper whistle white whizz who whoa whoever whole wholediv whoooa whoopee whoops whoosh whose why wide wider width
wiggle wiggly wild will willa win wind windmill window windy wing wink winner winnie wins winter wire wise wish with within without wizard wobble wobbly woke wolf wombat won wonder wonderful wonky woo wood
wooden woodpecker wool woolly word wore work world worm wormy worn worry worth would wow wrap wrestling wrist write writer written wrong wrote xander xs xylophone yacht yak yara yard yardstick yarn yawn yay
yd year yell yellow yes yesterday yet yew yoga yogurt you young your yourself yoyo yuck yuki yum yummy yusuf zach zadie zane zap zara zebra zed zeke zelda zero zia ziggy zigzag zilch zip zipper zoe zog zoo
zoom zucchini zuri zuzu
`;
const WORDS = new Set(LIST.split(/\s+/).filter(Boolean));
const plainForms = (w) => [
  w,
  w.replace(/s$/, ''),
  w.replace(/es$/, ''),
  w.replace(/ies$/, 'y'),
  w.replace(/ves$/, 'f'),
  w.replace(/ves$/, 'fe'),
  w.replace(/ed$/, ''),
  w.replace(/d$/, ''),
  w.replace(/ing$/, ''),
  w.replace(/ing$/, 'e'),
  w.replace(/(.)\1(?:ed|ing)$/, '$1'),
  w.replace(/i(?:er|est)$/, 'y'),
  w.replace(/(?:er|est)$/, ''),
  w.replace(/(.)\1(?:er|est)$/, '$1'),
];
// Words in a text that the game does not know. Names he was given (his hero) are passed in.
export function strangeWords(text, names = []) {
  const known = new Set(names.map((n) => String(n).toLowerCase()));
  const all =
    String(text)
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .match(/[a-z]+(?:'[a-z]+)?/g) || [];
  return all.map((w) => w.replace(/'(?:s|re|ll|ve|m|d|t)$|'$/, '')).filter((w) => w.length > 1 && !known.has(w) && !plainForms(w).some((x) => WORDS.has(x)));
}
