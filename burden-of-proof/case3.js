/* CASE 3: all story text, sources, and answers live here.
   Edit this file to change the case; game.js runs it.
   Every source, author, and statistic in SOURCES is fictional.

   Harder than Case 2: six sources instead of five, two witnesses who take two pieces
   of evidence instead of one, a number that has to be traced back to its original study,
   and more lines that look right but answer a different question. */
{
const SOURCES = {
  institute: {
    short: "Institute website",
    kind: "Organization web page",
    title: "“Is Free Water Safe?”",
    by: "No author listed. Published by the Institute for Natural Hydration",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "The Institute for Natural Hydration is an independent voice for pure, natural living." },
      { at: 2, text: "Our experts rate every refill station on campus “unsafe.”" },
      { at: 3, text: "Choose sealed bottles whenever you can." }
    ],
    cited: "“Is Free Water Safe?” <i>Institute for Natural Hydration</i>, 2026, www.example.org/free-water."
  },
  delgado: {
    short: "Delgado article",
    kind: "Student newspaper",
    title: "“Who Is Behind the Water Warnings?”",
    by: "Lucia Delgado, student reporter",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "In October, flyers from the Institute for Natural Hydration appeared on every refill station on campus." },
      { at: 2, text: "The Institute’s website lists no scientists and no street address. State records show one donor: HYDRAtion, a company that sells bottled water." },
      { at: 3, text: "“We never tested the water,” an Institute spokesperson told me. “We judged the stations by their color.”" }
    ],
    cited: "Delgado, Lucia. “Who Is Behind the Water Warnings?” <i>Campus Voice</i>, 13 Nov. 2026, www.example.org/water-warnings."
  },
  voss: {
    short: "Voss proposal",
    kind: "Student proposal",
    title: "“Fix the Fountains First”",
    by: "Amara Voss, student government member",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Nine of our 30 refill stations are out of order this month." },
      { at: 2, text: "Some students want a ban on bottled water. I understand why. Plastic fills our recycling bins by noon." },
      { at: 3, text: "My request is smaller. Repair the stations before signing a new vending contract, and keep selling bottles at games and events." }
    ],
    cited: "Voss, Amara. “Fix the Fountains First.” <i>Student Government</i>, 9 Nov. 2026, www.example.org/fix-the-fountains."
  },
  park: {
    short: "Park and Osei study",
    kind: "Journal article",
    title: "“Water Quality at Campus Refill Stations”",
    by: "Jin Park and Abena Osei, environmental health researchers",
    unit: "p.",
    note: "This PDF keeps its printed page numbers.",
    lines: [
      { at: 21, text: "We tested water from all 30 refill stations on one campus every month for a school year." },
      { at: 24, text: "Every sample met the state safety standard." },
      { at: 26, text: "At 12 of the 30 stations, workers changed the filter later than the schedule recommends." },
      { at: 29, text: "We did not test bottled water, so we cannot say which one is cleaner." }
    ],
    cited: "Park, Jin, and Abena Osei. “Water Quality at Campus Refill Stations.” <i>Journal of Campus Health</i>, vol. 6, no. 2, 2026, pp. 20-30."
  },
  bell: {
    short: "Bell column",
    kind: "Student newspaper, opinion page",
    title: "“Are Our Fountains Failing?”",
    by: "Grant Bell, student columnist",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "I drink from the refill station by the gym every day, and I never wondered what was in it." },
      { at: 2, text: "According to a study by Park and Osei, 40 percent of campus refill stations failed." },
      { at: 3, text: "I did not have time to read the whole study, but a post about it alarmed me." }
    ],
    cited: "Bell, Grant. “Are Our Fountains Failing?” <i>Campus Voice</i>, 6 Nov. 2026, www.example.org/fountains-failing."
  },
  contract: {
    short: "HYDRAtion contract",
    kind: "Company document",
    title: "“Campus Vending Contract”",
    by: "No author listed. Published by HYDRAtion",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Each machine will sell one-liter bottles for four dollars." },
      { at: 2, text: "HYDRAtion will remove a refill station at each place where it installs a machine." },
      { at: 3, text: "HYDRAtion water is cleaner than anything that comes out of a wall." }
    ],
    cited: "“Campus Vending Contract.” <i>HYDRAtion</i>, 2 Nov. 2026, www.example.org/campus-contract."
  }
};

/* Places to search in the rec center lobby. x and y are percentages of the picture. */
const SPOTS = [
  { id: "bell", label: "Bulletin board", x: 4, y: 33, say: [
    ["bulk", "calm", "A column from the student paper. It mentions somebody else’s study. Keep track of who did the research and who’s repeating it."] ] },
  { id: "institute", label: "Laptop", x: 11, y: 62, say: [
    ["bulk", "worry", "The Institute for Natural Hydration. Sounds official! Then again, I once called my garage the Institute of Biceps."] ] },
  { id: "voss", label: "Refill station", x: 31, y: 49, say: [
    ["bulk", "calm", "A student taped her proposal right to the fountain. Read what she asks for, not what you expect her to ask for."] ] },
  { id: "park", label: "Trophy case", x: 44.5, y: 37, say: [
    ["bulk", "flex", "Two researchers won a prize for this one. They tested the water themselves. Check what each number is counting."] ] },
  { id: "contract", label: "Vending machine", x: 79, y: 44, say: [
    ["bulk", "worry", "Here’s the contract HYDRAtion wants the college to sign. It’s a sales document, but it does say what the company will do."] ] },
  { id: "delgado", label: "Front desk", x: 87, y: 66, say: [
    ["bulk", "calm", "A reporter looked into those warning flyers. She didn’t stop at the Institute’s own website. Good form."] ] }
];

const INTRO = [
  ["judge", "calm", "Order! Today’s question: should the college replace its free water refill stations with vending machines?"],
  ["gainos", "smug", "I promised more weight, so I brought a team. Together we will eliminate your free water. Perfectly balanced. Perfectly bottled."],
  ["redswole", "smug", "HYDRAtion! Shut down one of our vending machines, and two more will take its parking space!"],
  ["bulk", "calm", "The defense is ready, Your Honor. We’ve trained for this. We’ve also had plenty of water."],
  ["bulk", "worry", "This set’s heavier, rookie. Some of these sources repeat other sources. Some aren’t what they say they are."],
  ["bulk", "calm", "You’ve got three lives, and two of these witnesses need two pieces of evidence. Ask what each line really proves."]
];

const NOOK = [
  ["bulk", "calm", "Welcome to the rec center lobby, home of the best refill station on campus. Six sources are in here. Find them all."]
];

const NOOK_DONE = [
  ["bulk", "flex", "Six for six! Now slow down and compare them. A few of these sources talk about each other."],
  ["bulk", "calm", "Here’s your warm-up. Bell’s column gives a number from a study by Park and Osei."]
];

/* Warm-up question. Not scored. */
const WARMUP = {
  ask: "You want to use that number in an essay. What should you do first?",
  choices: [
    { text: "Cite Bell’s column, since that’s where you found the number.", why: "That tells readers where you saw it, but not whether he got it right. Follow the trail back." },
    { text: "Find the study by Park and Osei, and read what the number counts.", ok: true },
    { text: "Search for other columns that repeat the same number.", why: "Ten people can repeat one mistake. Go to the place where the number started." },
    { text: "Cite Park and Osei, since Bell says the number is theirs.", why: "You can’t vouch for a study you haven’t read. Open it first, then cite it." }
  ],
  win: "Right. Following a source back to the research behind it is called citation chaining.",
  ref: "par14_5"
};

const WITNESSES = [
  {
    who: "mysteroid",
    title: "One Hundred Percent Natural",
    intro: [
      ["judge", "calm", "The prosecution may call its first witness."],
      ["mysteroid", "smug", "Breathe in. Breathe out. I am MysTEROid, and everything about me is natural. Please don’t touch the valves."],
      ["bulk", "worry", "Did one of his shoulders just squeak? Watch this one, rookie. Beating him takes two pieces of evidence."]
    ],
    lines: [
      { text: "I speak today for the Institute for Natural Hydration.",
        press: [["mysteroid", "smug", "There is a leaf on our website. That is how you know it’s science."]] },
      { text: "We care so much that we put a warning flyer on every refill station.",
        press: [["mysteroid", "smug", "Each flyer was blessed, laminated, and printed in bulk. Natural bulk."]] },
      { text: "The Institute is independent. It has no ties to any company.",
        press: [["mysteroid", "smug", "We answer only to the moon. And the tides. And nobody else you should look up."]] },
      { text: "Don’t take my word for it. Our own website says we’re independent!",
        press: [["mysteroid", "smug", "It’s in the very first paragraph. I typed it barefoot."],
                ["bulk", "worry", "So the Institute vouches for the Institute. Who else have we got?"]] },
      { text: "Now close your eyes, and picture a sealed bottle.",
        press: [["judge", "calm", "The court will keep its eyes open."], ["mysteroid", "smug", "The owl resists. Interesting."]] }
    ],
    lineNear: {
      1: "The flyers really did go up, so that statement’s true. Look at what he says about the Institute itself."
    },
    answer: { lines: [2, 3], source: "delgado", at: 2 },
    near: {
      "institute:1": "That’s the Institute describing itself. Find out what somebody outside the Institute learned.",
      "delgado:1": "That confirms the flyers. It doesn’t show who’s behind them.",
      "delgado:3": "Hold on to that one! It’s about testing. This claim is about who the Institute answers to.",
      "contract:3": "That shows what HYDRAtion sells. We need the line that connects the company to the Institute."
    },
    hint: "Read laterally. A reporter checked state records to see who gives the Institute its money.",
    followUp: {
      before: [
        ["bulk", "point", "State records show one donor: HYDRAtion! The company that wants the contract is paying for the warnings!"],
        ["mysteroid", "smug", "A friend pays our bills. So what? We still tested that water, and our rating is correct."],
        ["bulk", "calm", "He’s got half a point. Funding tells us to check a claim. It doesn’t prove the claim is wrong. So let’s check it."]
      ],
      ask: "“We still tested that water.” Which line shows what the Institute really did?",
      answer: { source: "delgado", at: 3 },
      near: {
        "institute:2": "That’s the rating. We need to know how the Institute came up with it.",
        "delgado:2": "We’ve used that one. It shows who pays. Now show what the Institute did, or didn’t do.",
        "park:24": "That shows the water was safe, and it’ll help us later. But this claim is about the Institute’s testing.",
        "park:21": "That’s a real test, but Park and Osei ran it. What did the Institute do?"
      },
      hint: "Someone from the Institute admitted it to a reporter."
    },
    reveal: [
      ["bulk", "point", "Your own spokesperson said it! “We never tested the water.” You judged the stations by their color!"],
      ["mysteroid", "shock", "My aura! My credibility! My left bicep! Does anybody have a bicycle pump?!"],
      ["bulk", "calm", "A serious name and a nice website can be inflated. Open a new tab and see what other people found."]
    ],
    ref: "par14_7",
    cite: {
      ask: "Enter it into the record. Which sentence quotes Delgado correctly?",
      frame: "From Delgado’s article: “We never tested the water,” an Institute spokesperson told me.",
      choices: [
        { text: "Delgado reports, “‘We never tested the water,’ an Institute spokesperson told me” (par. 3).", ok: true },
        { text: "Delgado reports, ““We never tested the water,” an Institute spokesperson told me” (par. 3).", why: "Readers see two sets of double marks and can’t tell who’s speaking. Change the inside set." },
        { text: "Delgado reports, “We never tested the water, an Institute spokesperson told me” (par. 3).", why: "Now the spokesperson’s words look like Delgado’s. Keep marks around what the spokesperson said." },
        { text: "Delgado reports, “‘We never tested the water,’ an Institute spokesperson told me” (qtd. in Delgado, par. 3).", why: "You’re quoting Delgado’s own sentence, and you’ve already named her. Save “qtd. in” for quoting only the spokesperson.", ref: "mlaTag" }
      ],
      win: "Beautiful form. Double marks hold Delgado’s sentence, and single marks hold the spokesperson’s words inside it.",
      ref: "special5"
    }
  },
  {
    who: "lowkey",
    title: "A Very Fair Summary",
    intro: [
      ["gainos", "smug", "He was full of air. My next witness has real depth. Mostly in the thighs."],
      ["lowkey", "smug", "Low-Key Skips Leg Day, at your service. Behold these quads! Admire them from exactly this angle, please."],
      ["bulk", "calm", "He says he’ll summarize the other side for us. Let’s see if the other side would recognize it."]
    ],
    lines: [
      { text: "I have kindly summarized my opponent, so you don’t have to read her.",
        press: [["lowkey", "smug", "Reading is like leg day. Other people do it, and I describe it."]] },
      { text: "Amara Voss, of the student government, wrote a proposal about campus water.",
        press: [["lowkey", "smug", "It was taped to a fountain. I read it from across the room."]] },
      { text: "She admits that nine of the refill stations are broken!",
        press: [["lowkey", "smug", "Nine! Her own number! You may check it."],
                ["bulk", "calm", "He’s right about that one. A slanted summary usually has something true in it."]] },
      { text: "And what does she demand? A total ban on bottled water!",
        press: [["lowkey", "smug", "It’s in there. The word “ban” is right in the second paragraph."],
                ["bulk", "worry", "The word’s in there, all right. Whose idea is it?"]] },
      { text: "Picture it, athletes. Voss will snatch the bottle from your hand at the big game.",
        press: [["lowkey", "smug", "I can make you picture anything. That’s sort of my whole thing."]] }
    ],
    lineNear: {
      2: "She does say nine stations are out of order, so that part’s fair. Where does his summary leave her behind?"
    },
    answer: { lines: [3, 4], source: "voss", at: 3 },
    near: {
      "voss:2": "Careful! That’s the line he’s twisting. Some students want a ban. What does Voss herself ask for?",
      "voss:1": "That’s true, and he already said it. Find the part about what she wants."
    },
    hint: "Voss describes two positions. Find the one that she calls her own request.",
    reveal: [
      ["bulk", "point", "Voss never asked for a ban! She wants repairs first, and she’d keep selling bottles at games!"],
      ["lowkey", "shock", "My projector! Don’t look down! Nobody look down!"],
      ["bulk", "calm", "Nothing wrong with those legs, friend. Just show us the real ones. And show us the real argument, too."]
    ],
    ref: "par2_8",
    cite: {
      ask: "Enter it into the record. Which sentence quotes Voss correctly?",
      frame: "From Voss’s proposal: Repair the stations before signing a new vending contract, and keep selling bottles at games and events.",
      choices: [
        { text: "Voss asks the college to “[r]epair the stations before signing a new vending contract” (par. 3).", ok: true },
        { text: "Voss asks the college to “repair the stations before signing a new vending contract” (par. 3).", why: "So close. Compare the first letter with the original. When you change a letter, show it." },
        { text: "Voss asks the college to “[r]epair the stations before signing [any] vending contract” (par. 3).", why: "Brackets can clarify, but “any” changes what she’s asking for. That’s Low-Key’s trick." },
        { text: "Voss asks the college to “[r]epair the stations before signing a new vending contract” (Voss, par. 3).", why: "The quotation’s perfect. Now check the parentheses. Your sentence already names her.", ref: "mlaTag" }
      ],
      win: "Sharp eyes! The brackets show the one letter you changed, and the meaning stays hers.",
      ref: "special4"
    }
  },
  {
    who: "redswole",
    title: "Forty Percent",
    intro: [
      ["gainos", "shock", "Must I do everything myself? Very well. Red Swole! Release the number!"],
      ["redswole", "smug", "I am Red Swole, leader of HYDRAtion. I bring you science, carbonation, and a very reasonable four-dollar price."],
      ["bulk", "worry", "This is the big one, rookie. There’s a real study behind that number. Trace it to the start. You’ll need two pieces of evidence."]
    ],
    lines: [
      { text: "HYDRAtion studies your thirst day and night, through all four hoses.",
        press: [["redswole", "smug", "The fourth hose is decorative. The other three are judging you."]] },
      { text: "Grant Bell, of your own student paper, cites a study by Park and Osei.",
        press: [["redswole", "smug", "Two researchers! A journal! I have not read it, but I have framed it."]] },
      { text: "His column reports that 40 percent of your refill stations failed.",
        press: [["redswole", "smug", "Forty! I had it printed on all of my napkins."],
                ["bulk", "worry", "Failed what, exactly? The column doesn’t say."]] },
      { text: "So the study shows that four in ten stations are pouring unsafe water!",
        press: [["redswole", "smug", "Failed means unsafe. What else could a station possibly fail? Algebra?"]] },
      { text: "Sign my contract, and you will never fear a fountain again.",
        press: [["redswole", "smug", "Because there will not be any fountains. That is in the second paragraph. Do not read it."]] }
    ],
    lineNear: {
      2: "The column really does report that, so his statement’s true. Look for the place where he adds his own conclusion."
    },
    answer: { lines: [3], source: "park", at: 24 },
    near: {
      "bell:2": "That’s where he got the number, but a column about a study isn’t the study. Go to the original.",
      "bell:3": "Good catch! It’s a reason to doubt the column. Now show what the study itself found about safety.",
      "park:21": "That shows how they tested. What did the tests find?",
      "park:26": "Keep that one ready! It’s about filters. First, show what the tests said about the water.",
      "park:29": "That’s a limit on comparing bottles and fountains. He’s claiming that the fountains are unsafe.",
      "voss:1": "Nine of 30 is 30 percent, and “out of order” doesn’t mean unsafe. Look for a test of the water.",
      "delgado:3": "That beat the Institute, but it doesn’t show that the water’s safe. Somebody else did test it."
    },
    hint: "Skip the column and open the study. Find the line that gives the test results.",
    followUp: {
      before: [
        ["bulk", "point", "We read the original! Every single sample met the state safety standard!"],
        ["redswole", "smug", "Then explain my 40 percent! A number like that does not drip from the ceiling!"],
        ["bulk", "calm", "Fair question. A real number got lost on its way to him. Let’s find out what it was counting."]
      ],
      ask: "“Explain my 40 percent!” Which line shows what that number really counted?",
      answer: { source: "park", at: 26 },
      near: {
        "bell:2": "That’s where the number got its new meaning. Find where it started.",
        "voss:1": "Do the math. Nine of 30 is 30 percent, so that’s a different count.",
        "park:21": "That gives you the total: 30 stations. Now find what happened at 40 percent of them.",
        "park:24": "We’ve shown that the water was safe. Now find the line that adds up to 40 percent."
      },
      hint: "What’s 40 percent of 30? Look in the study for that many stations."
    },
    reveal: [
      ["bulk", "point", "Twelve of 30 is 40 percent! Those stations got a new filter late. Not one of them failed a safety test!"],
      ["redswole", "shock", "Late filters?! My number! It’s been… watered down!"],
      ["bulk", "calm", "The study said “late.” A post said “failed.” Then you said “unsafe.” The number never changed, but its meaning did."]
    ],
    ref: "par14_5",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "At 12 of the 30 stations, “workers changed the filter later than the schedule recommends” ___.",
      choices: [
        { text: "(Park and Osei 26)", ok: true },
        { text: "(Park & Osei 26)", why: "Right people, right page. MLA spells out one little word here." },
        { text: "(Park et al. 26)", why: "That form is for three or more authors. Osei didn’t do all that work to be an “et al.”" },
        { text: "(qtd. in Bell, par. 2)", why: "You traced the number to the study and read it yourself. Cite the study, not the column.", ref: "special9" }
      ],
      win: "Solid. Two authors means two names, joined by “and.”",
      ref: "special6"
    }
  }
];

const CLOSING_INTRO = [
  ["gainos", "shock", "My team! Deflated! Unprojected! Drained!"],
  ["judge", "calm", "The defense may give its closing argument."],
  ["bulk", "calm", "Here’s the tough part, rookie. We have to be fair, too. No inflating, no slanting, and no claims our study can’t lift."]
];

/* Five choices that build one paragraph. Each is worth 1 point. */
const CLOSING = [
  { ask: "Start with your claim.", part: "Claim", ref: "par4_9",
    choices: [
      { text: "The college should reject the contract because water from the refill stations is cleaner than bottled water.", why: "Check page 29. Park and Osei didn’t test bottled water, so nothing here supports “cleaner.”", ref: "par4_3" },
      { text: "Although some refill stations need better upkeep, the college should repair them instead of signing a contract that would remove them.", ok: true },
      { text: "The college should protect students by banning bottled water.", why: "That’s the position Low-Key invented. None of our evidence argues for a ban.", ref: "par2_8" },
      { text: "Although the stations have problems, the HYDRAtion contract raises some important questions for the college.", why: "It sounds balanced, but what should the college do? Take a position.", ref: "par4_11" } ],
    win: "You admitted the problem, took a position, and claimed only what we can prove." },
  { ask: "Summarize Voss fairly.", part: "Summarize", ref: "par2_10",
    choices: [
      { text: "In her proposal, Amara Voss bravely exposes HYDRAtion’s greedy scheme and demands that the college fix its stations (par. 3).", why: "Slanting a summary in our favor is still slanting it. Save your opinion for after the summary." },
      { text: "Amara Voss says that nine stations are broken. Then she says that some students want a ban. She also mentions games (pars. 1-3).", why: "That’s a list. Build the summary around her main request.", ref: "par2_9" },
      { text: "Student Amara Voss says that her request is smaller: fix the stations before signing a new vending contract, and keep selling bottles at games (par. 3).", why: "That’s her sentence with a word or two swapped. It’s patchwriting, even with a citation.", ref: "integrity" },
      { text: "In her proposal, student government member Amara Voss argues that repairs should come before any new vending deal, though she would still allow bottle sales at campus events (par. 3).", ok: true } ],
    win: "Voss would nod along to that. It’s neutral, it’s accurate, and it’s in your own words." },
  { ask: "Put two sources in conversation.", part: "Synthesize", ref: "par14_9",
    choices: [
      { text: "Reporter Lucia Delgado found that the Institute calling the stations unsafe had never tested the water (par. 3). Park and Osei did test it, and every sample met the state standard (24).", ok: true },
      { text: "Lucia Delgado wrote about the Institute for Natural Hydration (par. 3). Park and Osei wrote about water quality at refill stations (24).", why: "Both sentences are true, but they never meet. Show how one source answers the other.", ref: "synth" },
      { text: "Delgado and Park and Osei agree that HYDRAtion has been lying about the refill stations (par. 3; 24).", why: "Park and Osei never mention HYDRAtion. Don’t give a source an opinion it didn’t share." },
      { text: "Because HYDRAtion funds the Institute (Delgado, par. 2), Park and Osei’s study proves that the Institute is always wrong (24).", why: "One study of one campus can’t prove “always.” Funding is a reason to check, not proof." } ],
    win: "“Never tested” meets “did test.” Now readers can see exactly why one source outweighs the other." },
  { ask: "Red Swole objects: “But 40 percent of your stations had LATE FILTERS!” How do you answer?", part: "Answer the skeptic", ref: "par6_9",
    choices: [
      { text: "That number comes from Bell’s column, and Bell never finished reading the study, so it can be ignored.", why: "Bell got the meaning wrong, but 12 late filters are in the study itself. Face the real finding.", ref: "par6_8" },
      { text: "HYDRAtion paid for the Institute’s warnings, so there is no reason to answer anything that its leader says.", why: "That’s about him, not his point. The filters were late no matter who says so.", ref: "par6_8" },
      { text: "It is true that 12 of the 30 stations got new filters late (Park and Osei 26). However, every sample was still safe (24), so the finding supports better upkeep, not removal.", ok: true },
      { text: "It is true that 12 of the 30 stations got new filters late (Park and Osei 26). Students deserve better, and the college should take that seriously.", why: "Honest concession! But you stopped before the turn. Why does your claim still hold?", ref: "par6_8" } ],
    win: "You gave him the true part, then showed that it points to our solution, not his." },
  { ask: "Finish with why it matters.", part: "Show the stakes", ref: "par8_6",
    choices: [
      { text: "Under the contract, HYDRAtion would remove a refill station wherever it installs a machine (“Campus Vending,” par. 2).", why: "That’s strong evidence, but it stops at the fact. Who feels it, and what would change for them?" },
      { text: "If this contract is signed, no student will ever be able to drink water on this campus again.", why: "Too heavy! The machines would still sell water. Keep the consequences realistic.", ref: "pit8" },
      { text: "Water matters to everyone, so this decision will affect all of society.", why: "“Everyone” is too broad to picture. Who’s standing at that fountain with an empty bottle?", ref: "par8_4" },
      { text: "The contract would remove a station wherever a machine goes in (“Campus Vending,” par. 2). Students who spend all day on campus would then pay four dollars for something that is free now.", ok: true } ],
    win: "Real people, a realistic cost, and evidence to back it up. That’s a finish!" }
];

const VERDICT = [
  ["redswole", "shock", "You read the ORIGINAL study?! Nobody reads the original study!"],
  ["judge", "calm", "The court finds that a number is only as good as what it counts."],
  ["judge", "calm", "The refill stations stay. All 30 will be repaired, with new filters on schedule. Court is adjourned."],
  ["mysteroid", "shock", "I have a confession. The daisies are plastic."],
  ["lowkey", "smug", "I’m starting leg day on Monday. A real one. Would someone, perhaps, spot me?"],
  ["bulk", "flex", "Monday it is! Rookie, you traced a number to its source and treated everybody fairly. That’s elite!"],
  ["gainos", "smug", "Three losses. Rest while you can. Soon, there will be no more rest days. For anyone."]
];

CASES.push({
  id: 3, title: "The Water Station on Trial", level: "Heavy", minutes: "20 to 25 minutes",
  blurb: "HYDRAtion wants to swap the free refill stations for vending machines. Check who’s behind each source, and trace every number back to its start.",
  lives: 3, hintAfter: 3, shuffle: true, bg: "lobby",
  taunt: "Delicious. Your credibility is evaporating.",
  fiction: "Delgado, Voss, Bell, the Park and Osei study, the Institute, and HYDRAtion are fictional, created for practice. Don’t cite them in your own writing.",
  works: ["contract", "delgado", "park", "voss"],
  SOURCES, SPOTS, INTRO, NOOK, NOOK_DONE, WARMUP, WITNESSES, CLOSING_INTRO, CLOSING, VERDICT
});
}
