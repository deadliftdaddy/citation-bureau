/* CASE 4: all story text, sources, and answers live here.
   Edit this file to change the case; game.js runs it.
   Every source, author, and statistic in SOURCES is fictional.

   Harder than Case 3: eight sources instead of six, every witness takes at least two
   pieces of evidence and the last one takes three, answers have to be put together
   across sources, and hints come after four misses instead of three. */
{
const SOURCES = {
  moreau: {
    short: "Moreau report",
    kind: "College web page",
    title: "“A New Finals Season at Westfield”",
    by: "Helen Moreau, dean at Westfield College",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Last year, Westfield College canceled its two Reading Days, the days without classes before final exams." },
      { at: 2, text: "Our pass rate on final exams rose from 70 percent to 78 percent." },
      { at: 3, text: "That same term, we opened a free tutoring center and kept it open until midnight during finals." }
    ],
    cited: "Moreau, Helen. “A New Finals Season at Westfield.” <i>Westfield College</i>, 15 Jan. 2026, www.example.org/finals-season."
  },
  adeyemi: {
    short: "Adeyemi study",
    kind: "Journal article",
    title: "“Free Tutoring and Final Exams at Lakeside College”",
    by: "Tomas Adeyemi, learning researcher",
    unit: "p.",
    note: "This PDF keeps its printed page numbers.",
    lines: [
      { at: 41, text: "Last year, Lakeside College opened a free tutoring center. It kept both of its Reading Days." },
      { at: 43, text: "The pass rate on final exams rose from 71 percent to 79 percent." },
      { at: 45, text: "This is one college over one year, so we cannot rule out other causes." }
    ],
    cited: "Adeyemi, Tomas. “Free Tutoring and Final Exams at Lakeside College.” <i>Journal of Learning Support</i>, vol. 12, no. 1, 2026, pp. 40-46."
  },
  flex: {
    short: "Flex Report post",
    kind: "Gym blog",
    title: "“Students Reject Reading Days”",
    by: "Chad Barlow, blogger",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "A shocking 90 percent of students call Reading Days a waste." },
      { at: 2, text: "Big thanks to the Gains Gazette for the number!" }
    ],
    cited: "Barlow, Chad. “Students Reject Reading Days.” <i>The Flex Report</i>, 20 Nov. 2026, www.example.org/students-reject."
  },
  gazette: {
    short: "Gains Gazette post",
    kind: "Gym blog",
    title: "“Experts Agree on Reading Days”",
    by: "No author listed",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Nine out of ten students say that Reading Days are a waste of time." },
      { at: 2, text: "Where did we get this number? It came from King Pump’s newsletter, and we did not check it." }
    ],
    cited: "“Experts Agree on Reading Days.” <i>Gains Gazette</i>, 18 Nov. 2026, www.example.org/experts-agree."
  },
  pump: {
    short: "King Pump newsletter",
    kind: "Company newsletter",
    title: "“Rest Days Are Bad for Business”",
    by: "King Pump, owner of King Pump Pre-Workout",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "At my midnight pre-workout sale, I asked 40 customers whether Reading Days are a waste." },
      { at: 2, text: "Thirty-six of them said yes. That’s 90 percent!" },
      { at: 3, text: "Nobody buys pre-workout to take a nap, so tell your friends." }
    ],
    cited: "King Pump. “Rest Days Are Bad for Business.” <i>The Royal Scoop</i>, 16 Nov. 2026, www.example.org/royal-scoop."
  },
  sato: {
    short: "Sato study",
    kind: "Journal article",
    title: "“Practice, Rest, and Recall”",
    by: "Mei Sato, Omar Haddad, and Julia Lind, memory researchers",
    unit: "p.",
    note: "This PDF keeps its printed page numbers.",
    lines: [
      { at: 60, text: "Students who practiced on several days in a row remembered more than students who crammed in one night." },
      { at: 62, text: "After ten days in a row with no day off, recall scores fell in every group. The drop appeared in strong students and struggling students alike. Extra practice did not help, and neither did extra coffee. One full day off brought scores back to their earlier level. The students had not forgotten the material. They were too tired to reach it." },
      { at: 67, text: "We tested vocabulary only, so other kinds of exams may show different results." }
    ],
    cited: "Sato, Mei, et al. “Practice, Rest, and Recall.” <i>Memory and Learning Quarterly</i>, vol. 21, no. 3, 2025, pp. 58-68."
  },
  calendar: {
    short: "Calendar proposal",
    kind: "College document",
    title: "“Proposed Spring Calendar”",
    by: "No author listed. Published by the college",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "The current calendar places two Reading Days between the last class and the first final exam." },
      { at: 2, text: "The proposal cancels both days. Final exams would begin the morning after the last class." },
      { at: 3, text: "Because some classes and exams meet on weekends, some students would be in class or in an exam 13 days in a row." }
    ],
    cited: "“Proposed Spring Calendar.” <i>College Calendar Office</i>, 23 Nov. 2026, www.example.org/spring-calendar."
  },
  nair: {
    short: "Nair survey",
    kind: "College research report",
    title: "“How Students Use Reading Days”",
    by: "Priya Nair, institutional researcher",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "We emailed a survey to 900 students chosen at random from the whole college." },
      { at: 2, text: "Of the 612 students who answered, 71 percent used at least one Reading Day to study." },
      { at: 3, text: "Students with jobs were the most likely to say that they needed both days." }
    ],
    cited: "Nair, Priya. “How Students Use Reading Days.” <i>College Research Office</i>, 12 Oct. 2026, www.example.org/reading-days."
  }
};

/* Places to search in King Pump's underground gym. x and y are percentages of the picture. */
const SPOTS = [
  { id: "calendar", label: "Cork board", x: 8, y: 40, say: [
    ["bulk", "worry", "The proposed calendar, with red string all over it. Somebody’s been planning this. Count the days, rookie."] ] },
  { id: "moreau", label: "Filing cabinet", x: 19, y: 64, say: [
    ["bulk", "calm", "A dean’s report from Westfield College. Her numbers are real. Read everything that changed that year, not just the headline."] ] },
  { id: "gazette", label: "Old computer", x: 29, y: 48, say: [
    ["bulk", "worry", "The Gains Gazette. No author, but a very honest second paragraph. Notice where the number came from."] ] },
  { id: "adeyemi", label: "Bookcase", x: 44, y: 36, say: [
    ["bulk", "flex", "A study from a different college. When two schools try similar things, you get to compare. That’s good lifting."] ] },
  { id: "pump", label: "Throne", x: 58, y: 54, say: [
    ["bulk", "worry", "King Pump’s own newsletter, tucked under a cushion. Always ask who answered a poll, and where they were standing."] ] },
  { id: "flex", label: "Magazine rack", x: 72, y: 64, say: [
    ["bulk", "calm", "The Flex Report. Short post, big number, and a thank-you at the end. Read the thank-you."] ] },
  { id: "nair", label: "Lockers", x: 83, y: 38, say: [
    ["bulk", "flex", "The college’s own survey! Who was asked, how they were chosen, how many answered. This one shows its work."] ] },
  { id: "sato", label: "Safe", x: 92, y: 60, say: [
    ["bulk", "worry", "They locked up the memory study? It wasn’t even latched. Read the long passage. I bet that’s why they hid it."] ] }
];

const INTRO = [
  ["judge", "calm", "Order! Today’s question: should the college cancel its two Reading Days before final exams?"],
  ["gainos", "smug", "Naps. Tutors. Water. You saved them all. So I went to the source of your strength. Rest itself."],
  ["apump", "smug", "I am the A-PUMP-CALYPSE! I bring the END of rest days! Also, is it warm in here?"],
  ["bulk", "worry", "That’s his heaviest lineup yet. Every witness needs at least two pieces of evidence, rookie. The big guy needs three."],
  ["bulk", "calm", "No single source wins this one. You’ll have to build the answer out of several. You’ve trained for this."],
  ["bulk", "flex", "Word is that King Pump hides his files under the student center. Grab a flashlight. We’re going downstairs!"]
];

const NOOK = [
  ["bulk", "calm", "So this is King Pump’s underground empire. It’s nicer than my apartment. Eight sources are down here. Find them all."]
];

const NOOK_DONE = [
  ["bulk", "flex", "Eight for eight! Before we go up, sort them in your head. Which ones did research, and which ones just repeat?"],
  ["bulk", "calm", "One warm-up. Two colleges changed something last year, and both reported their exam results."]
];

/* Warm-up question. Not scored. */
const WARMUP = {
  ask: "Why is it useful to have reports from two colleges instead of one?",
  choices: [
    { text: "Two reports prove a claim, and one report doesn’t.", why: "Even ten reports might not prove a claim. Think about what you can do when you have two." },
    { text: "You can compare what each college changed with what happened next.", ok: true },
    { text: "You can average their numbers and report one result.", why: "Averaging hides the part that matters: the two colleges didn’t change the same things." },
    { text: "You can pick the report that fits your argument better.", why: "That’s confirmation bias. Use both, especially if one of them makes your argument harder." }
  ],
  win: "Right. Sources do more together than apart. Look at where they match and where they differ.",
  ref: "par14_9"
};

const WITNESSES = [
  {
    who: "octopecs",
    title: "Eight Easy Points",
    intro: [
      ["judge", "calm", "The prosecution may call its first witness."],
      ["octopecs", "smug", "Doctor Octo-Pecs, at your service! I use eight machines at once. Yes, I am why there’s always a line."],
      ["bulk", "calm", "He’s a scientist, so he’ll bring real results. Ask what else could explain them. Press him if you get stuck."]
    ],
    lines: [
      { text: "I train eight muscles at the same time, so I always know which exercise worked.",
        press: [["octopecs", "smug", "It was the curls. Or the squats. Or the rowing. It was definitely one of the eight."],
                ["bulk", "worry", "Remember that answer, rookie. It’s going to matter."]] },
      { text: "Last year, Westfield College canceled its Reading Days.",
        press: [["octopecs", "smug", "Both of them! Snip, snip. I sent eight congratulation cards."]] },
      { text: "That same year, the pass rate on its final exams climbed by eight points!",
        press: [["octopecs", "smug", "From 70 percent to 78. Eight! The most beautiful of all numbers!"]] },
      { text: "Clearly, canceling the Reading Days is what raised the pass rate!",
        press: [["octopecs", "smug", "One thing changed, and one thing improved. Simple!"],
                ["bulk", "worry", "One thing changed? Is that what the dean’s report says?"]] },
      { text: "Cancel your own Reading Days, and your eight free points will follow.",
        press: [["octopecs", "smug", "I will also accept eight thank-you notes."]] }
    ],
    lineNear: {
      2: "The pass rate really did climb eight points, so that statement’s true. Look for the one that explains why."
    },
    answer: { lines: [3, 4], source: "moreau", at: 3 },
    near: {
      "moreau:2": "That’s his own evidence. The gain is real. What else was new at Westfield that term?",
      "moreau:1": "That’s the change he already told us about. Was it the only one?",
      "adeyemi:43": "Great instinct! Save it for a minute. First, show what else was going on at Westfield.",
      "adeyemi:41": "That’s what Lakeside did. Start with Westfield, since that’s the college he’s describing.",
      "adeyemi:45": "That’s a careful limit, but it’s about Lakeside. What does the Westfield report say?"
    },
    hint: "He says that one thing changed. Check the last line of the Westfield report.",
    followUp: {
      before: [
        ["bulk", "point", "Westfield opened a free tutoring center that same term! Two things changed, and you only mentioned one!"],
        ["octopecs", "smug", "Pah! Tutoring is one tiny dumbbell. Without the canceled days, it would have lifted nothing!"],
        ["bulk", "calm", "Can we test that? We’d need a college with the new tutoring, but without the canceled days."]
      ],
      ask: "“Without the canceled days, it would have lifted nothing!” Which result answers him?",
      answer: { source: "adeyemi", at: 43 },
      near: {
        "adeyemi:41": "Right college! That’s what Lakeside did. Now find the line that shows the result.",
        "adeyemi:45": "That’s an honest limit, and we should remember it. What did the exams show?",
        "moreau:2": "That’s Westfield, where both things changed at once. We need a college that changed only one.",
        "moreau:3": "We’ve used that one. Now find a college that kept its Reading Days."
      },
      hint: "Lakeside opened a tutoring center and kept both Reading Days. What happened to its pass rate?"
    },
    reveal: [
      ["bulk", "point", "Lakeside kept both Reading Days, and it gained eight points, too! From 71 percent to 79!"],
      ["octopecs", "shock", "Eight?! My own number! I’m all tangled up! Which tentacle is this?! WHOSE TENTACLE IS THIS?!"],
      ["bulk", "calm", "Careful, though. That doesn’t prove tutoring did it. It shows that his explanation isn’t the only one that fits."]
    ],
    ref: "par4_4",
    cite: {
      ask: "Enter it into the record. Which sentence shortens Moreau’s words fairly?",
      frame: "From Moreau’s report: That same term, we opened a free tutoring center and kept it open until midnight during finals.",
      choices: [
        { text: "Moreau adds, “That same term, we opened a free tutoring center and kept it open . . . during finals” (par. 3).", ok: true },
        { text: "Moreau adds, “That same term, we opened a free tutoring center . . . during finals” (par. 3).", why: "The ellipsis is there, but read it again. Now it sounds like the center didn’t open until finals." },
        { text: "Moreau adds, “That same term, we opened a free tutoring center and kept it open during finals” (par. 3).", why: "The meaning survives, but two words vanished. Show readers where you made the cut." },
        { text: "Moreau adds, “That same term, we opened a free tutoring center and kept it open . . . during finals” (Moreau, par. 3).", why: "The quotation’s perfect. Now look at the parentheses. Whose name is already in your sentence?", ref: "mlaTag" }
      ],
      win: "Expert-level cut. The ellipsis shows the gap, and the sentence still means what Moreau meant.",
      ref: "special2"
    }
  },
  {
    who: "kingpump",
    title: "The People Have Spoken",
    intro: [
      ["gainos", "smug", "Eight arms, and he still dropped it. I call a king!"],
      ["kingpump", "smug", "Bow, or don’t, I’m not your boss. King Pump! Ruler of the biggest pre-workout empire under this campus!"],
      ["bulk", "worry", "So you’re the one with the glowing tunnel. Rookie, count his sources. Then count them again."]
    ],
    lines: [
      { text: "I rule from the boiler room to the storage closet. My people tell me everything.",
        press: [["kingpump", "smug", "Mostly they tell me that the tunnel’s damp. But also everything else."]] },
      { text: "The Flex Report says that 90 percent of students call Reading Days a waste.",
        press: [["kingpump", "smug", "Ninety! It’s in bold. You can’t argue with bold."]] },
      { text: "Over at the Gains Gazette, it’s nine out of ten. Same thing!",
        press: [["kingpump", "smug", "Different website, same truth. Nobody could’ve planned that. Nobody did. Stop looking at me."]] },
      { text: "Add my own newsletter, and three separate sources have each confirmed it!",
        press: [["kingpump", "smug", "One, two, three! That’s as high as I count without taking off a glove."],
                ["bulk", "worry", "Three sources, sure. But where did each one get its number?"]] },
      { text: "Three witnesses, one crown. Case closed! Free scoops for the jury!",
        press: [["judge", "calm", "There is no jury."], ["kingpump", "smug", "More scoops for me, then."]] }
    ],
    lineNear: {
      1: "The Flex Report does say that, so his statement’s true. Look for the place where he adds the sources together.",
      2: "The Gazette does say that, so his statement’s true. Look for the place where he adds the sources together."
    },
    answer: { lines: [3], source: "gazette", at: 2, also: [{ source: "flex", at: 2 }] },
    near: {
      "gazette:1": "That’s the number again. Where did the Gazette say it came from?",
      "flex:1": "That’s the number again. Who does the Flex Report thank for it?",
      "pump:1": "Keep that one ready! It’s about who answered. He’s claiming that three sources confirmed this separately.",
      "pump:2": "That’s where the number was born. Now find a line that shows somebody else borrowing it.",
      "pump:3": "That’s a motive, and it’s worth noticing. But it doesn’t show whether the sources are separate.",
      "nair:2": "That’s a better survey, and we’ll need it later. First, deal with his three sources."
    },
    hint: "Two of those posts tell you where they got the number. Follow the thank-you.",
    followUp: {
      before: [
        ["bulk", "point", "The Flex Report got it from the Gazette, and the Gazette got it from you! That’s one source in three shirts!"],
        ["kingpump", "smug", "Fine! One source. Mine! But 90 percent is still 90 percent. The students of this college have spoken!"],
        ["bulk", "calm", "Have they? A percentage always hides a question: 90 percent of whom?"]
      ],
      ask: "“The students of this college have spoken!” Which line shows who really answered him?",
      answer: { source: "pump", at: 1 },
      near: {
        "pump:2": "That’s how many said yes. Who were those people, and where did he find them?",
        "pump:3": "That’s why he wanted a certain answer. Now find out who gave it to him.",
        "nair:1": "That’s how a fair survey picks people, and it makes a great contrast. Who did King Pump ask?",
        "nair:2": "That result will help us soon. Right now, show who answered King Pump’s question.",
        "gazette:2": "We’ve used that one. Follow the number all the way back to where it started."
      },
      hint: "Go to the newsletter. Where was he standing when he asked?"
    },
    reveal: [
      ["bulk", "point", "You asked 40 customers! At your own midnight pre-workout sale! Those aren’t “the students.” That’s your checkout line!"],
      ["kingpump", "shock", "My poll! My powder! My people! Well, my customers! Well, forty of them!"],
      ["bulk", "calm", "Repeating a number doesn’t confirm it. And before you say what “students” think, check which students were asked."]
    ],
    ref: "par1_8",
    cite: {
      ask: "Enter it into the record. Which sentence quotes the Gains Gazette post correctly?",
      frame: "From the Gazette’s post, which lists no author: Where did we get this number?",
      choices: [
        { text: "One gym blog asks its own readers, “Where did we get this number?” (“Experts Agree,” par. 2).", ok: true },
        { text: "One gym blog asks its own readers, “Where did we get this number” (“Experts Agree,” par. 2)?", why: "Now it looks like you’re the one asking. Whose question is it?" },
        { text: "One gym blog asks its own readers, “Where did we get this number?” (Gains Gazette, par. 2).", why: "That’s the website. With no author, the Works Cited entry starts with something else.", ref: "mlaNo" },
        { text: "One gym blog asks its own readers, “Where did we get this number”? (“Experts Agree,” par. 2).", why: "The blog asked the question, so its question mark belongs with its words." }
      ],
      win: "Yes! The blog’s question mark stays inside, the title stands in for the author, and your period comes last.",
      ref: "special10"
    }
  },
  {
    who: "apump",
    title: "The End of Rest",
    intro: [
      ["gainos", "shock", "A checkout line?! Enough! I call the final witness. The LAST final witness!"],
      ["apump", "smug", "I am the A-PUMP-CALYPSE! I have not rested since the invention of the treadmill. I feel FINE."],
      ["bulk", "worry", "Those are some serious bags under his eyes. This is the heaviest lift in the game, rookie. Three pieces of evidence."]
    ],
    lines: [
      { text: "Hear me, students! The END is near! The end of the semester.",
        press: [["apump", "smug", "It comes every year. TWICE. Few are ready."]] },
      { text: "Three researchers, led by the one called Sato, have studied memory.",
        press: [["apump", "smug", "I read the study at four in the morning. EVERY morning."]] },
      { text: "They found that practicing several days in a row beats cramming in one night.",
        press: [["apump", "smug", "It is WRITTEN! On page 60."],
                ["bulk", "calm", "He’s right about page 60. I’m curious about the pages after it."]] },
      { text: "Therefore, a student who truly wants to learn must never take a day off!",
        press: [["apump", "smug", "If several days are good, then ALL the days are best!"],
                ["bulk", "worry", "Is that what the researchers found, or is that where he wishes they’d stopped?"]] },
      { text: "Sleep is only a rumor. It was started by pillows.",
        press: [["judge", "calm", "Is the witness yawning?"], ["apump", "smug", "That was a ROAR. A long, quiet roar."]] }
    ],
    lineNear: {
      2: "The study does say that, so his statement’s true. Look for the place where he goes further than the researchers did."
    },
    answer: { lines: [3], source: "sato", at: 62 },
    near: {
      "sato:60": "That’s the page he likes. He stopped reading too soon. What happened when the practice went on and on?",
      "sato:67": "That’s a fair limit, but it doesn’t answer “never take a day off.” Look for a result.",
      "calendar:3": "Hold on to that! First, show what happens to people who never get a day off.",
      "nair:2": "That’s coming up soon. First, show what the Sato study found about going without rest."
    },
    hint: "Keep reading the Sato study past page 60. Find what happened after ten days in a row.",
    followUp: [
      {
        before: [
          ["bulk", "point", "After ten days in a row, scores fell in every group! One full day off brought them back!"],
          ["apump", "smug", "Ten days? No student at this college would EVER face ten days in a row! Your study is meaningless here!"],
          ["bulk", "calm", "That’s a smart objection. A study only helps us if it fits our situation. So, does it?"]
        ],
        ask: "“No student at this college would ever face ten days in a row.” Which line answers him?",
        answer: { source: "calendar", at: 3 },
        near: {
          "calendar:2": "That’s the change he wants. Now find what it would do to a student’s schedule.",
          "calendar:1": "That’s the calendar we have now. What would the new one look like?",
          "sato:62": "We’ve used that one. Now connect it to this college.",
          "nair:3": "That tells us who needs the days. We need to count days in a row."
        },
        hint: "Check the proposed calendar. Somebody counted the days."
      },
      {
        before: [
          ["bulk", "point", "Thirteen days in a row! That’s three days past the point where scores fell!"],
          ["apump", "smug", "Then let them be TIRED! They waste their Reading Days anyway. NO ONE studies on a Reading Day!"],
          ["bulk", "flex", "He’s wobbling, rookie! One more. Pick the evidence that’s hardest to knock down."]
        ],
        ask: "“No one studies on a Reading Day.” Which line answers him with evidence we can trust?",
        answer: { source: "nair", at: 2 },
        near: {
          "nair:1": "That’s why we can trust the survey. Now show him what it found.",
          "nair:3": "That shows who needs the days most. He’s asking whether anyone studies.",
          "pump:2": "That’s King Pump’s checkout line! It also helps the other side. Find the survey that picked students at random.",
          "gazette:1": "That’s King Pump’s poll in a different shirt. Find the survey that picked students at random.",
          "flex:1": "That’s King Pump’s poll in a different shirt. Find the survey that picked students at random.",
          "adeyemi:43": "That shows exam results, not how students spend their Reading Days."
        },
        hint: "The college asked students chosen at random. What did they say?"
      }
    ],
    reveal: [
      ["bulk", "point", "Of the 612 students who answered, 71 percent studied on at least one Reading Day! They’re not wasting it!"],
      ["apump", "shock", "IMPOSSIBLE! I… this is not my pillow. I am holding it for a friend. A soft… quiet… friend…"],
      ["bulk", "calm", "One study, one calendar, one survey. None of them could win alone. You made them work as a team."]
    ],
    ref: "par14_9",
    cite: {
      ask: "You want to quote all of page 62, and it runs five lines in your paper. How do you set it up?",
      frame: "Your lead-in: Sato et al. describe what happens to students who never get a day off:",
      choices: [
        { text: "Indent the whole passage, leave out quotation marks, and end with: They were too tired to reach it. (62)", ok: true },
        { text: "Indent the whole passage, leave out quotation marks, and end with: They were too tired to reach it (62).", why: "Almost! That’s where the period goes in a regular quotation. A block quotation flips it." },
        { text: "Indent the whole passage, put quotation marks around it, and end with: They were too tired to reach it.” (62)", why: "The indent already tells readers that it’s a quotation. What can you take away?" },
        { text: "Indent the whole passage, leave out quotation marks, and end with: They were too tired to reach it. (Sato et al. 62)", why: "The format’s right. Now check your lead-in. Who’s already named there?", ref: "mlaTag" }
      ],
      win: "That’s a block quotation, and you racked it perfectly. Indent, no marks, and the period comes first.",
      ref: "special1"
    }
  }
];

const CLOSING_INTRO = [
  ["gainos", "shock", "He’s asleep! My doomsday is asleep! On the court’s own carpet!"],
  ["judge", "calm", "Let him rest. The defense may give its closing argument. Quietly."],
  ["bulk", "calm", "Last lift, rookie. Our evidence is strong, but it isn’t perfect. Say exactly what it shows, and not one pound more."]
];

/* Five choices that build one paragraph. Each is worth 1 point. */
const CLOSING = [
  { ask: "Start with your claim.", part: "Claim", ref: "par4_11",
    choices: [
      { text: "The college should keep its Reading Days, because canceling them would lower the pass rate on final exams.", why: "Do we know that? Westfield’s pass rate went up. Claim only what our sources can support.", ref: "par4_3" },
      { text: "The college should cancel its Reading Days as long as it opens a free tutoring center to make up for them.", why: "It’s a tempting deal, but no source shows that tutoring can replace a day off.", ref: "par4_3" },
      { text: "The college should keep both Reading Days, because the best evidence available suggests that students use them to study and need them to recover.", ok: true },
      { text: "The evidence on Reading Days is mixed, since one college canceled them and another college kept them.", why: "Being careful is good, but you still have to take a position. Where does the evidence lean?" } ],
    win: "Clear position, careful wording. “Suggests” is honest about how far the evidence goes." },
  { ask: "Introduce your strongest survey.", part: "Introduce", ref: "introduce",
    choices: [
      { text: "One survey of the college found that 71 percent of students used at least one Reading Day to study (Nair, par. 2).", why: "After King Pump, the court wants to know whose survey this is. Name the researcher and her role." },
      { text: "Institutional researcher Priya Nair surveyed students chosen at random. Of the 612 who answered, 71 percent had used at least one Reading Day to study (par. 2).", ok: true },
      { text: "Institutional researcher Priya Nair proves that 71 percent of all college students spend their Reading Days studying (par. 2).", why: "She surveyed one college, and she’s reporting on those who answered. Match her numbers exactly.", ref: "par1_8" },
      { text: "Institutional researcher Priya Nair, whose survey demolishes King Pump’s ridiculous poll, found that 71 percent of those who answered had used a Reading Day to study (par. 2).", why: "I enjoyed that. But keep the summary neutral, and let the numbers do the demolishing.", ref: "par2_10" } ],
    win: "Who she is, whom she asked, and what she found. That’s how you earn trust." },
  { ask: "Put the two colleges in conversation.", part: "Synthesize", ref: "par14_9",
    choices: [
      { text: "Moreau reports an eight-point gain at Westfield (par. 2). Adeyemi reports an eight-point gain at Lakeside (43). Both colleges are proud of their results.", why: "Same number twice, but what does it mean? Explain how the second result changes the first.", ref: "synth" },
      { text: "Moreau and Adeyemi both show that a free tutoring center raises the pass rate on final exams by eight points (par. 2; 43).", why: "That’s Octo-Pecs’s mistake with a different machine. Adeyemi says that he can’t rule out other causes.", ref: "par4_3" },
      { text: "Adeyemi’s study of Lakeside (43) proves that Moreau was wrong about the results at Westfield (par. 2).", why: "Moreau’s numbers were fine. It was Octo-Pecs who drew the wrong conclusion from them." },
      { text: "Moreau reports that Westfield’s pass rate rose eight points after it canceled Reading Days and added tutoring (par. 2). However, Adeyemi found the same gain at Lakeside, which added tutoring and kept its Reading Days (43). The canceled days may not explain the gain at all.", ok: true } ],
    win: "“However” and “may not” do a lot of work there. You compared the sources without overclaiming." },
  { ask: "A skeptic asks: “Sato’s team only tested VOCABULARY. Why should we trust it for finals?” How do you answer?", part: "Answer the skeptic", ref: "par6_9",
    choices: [
      { text: "It is true that Sato et al. tested only vocabulary, so other exams may differ (67). Even so, some students here would go 13 days without a break (“Proposed Spring”, par. 3), and that study is a good reason not to risk it.", why: "Strong answer! Check one tiny thing: where does the comma go with a title in quotation marks?", ref: "special8" },
      { text: "It is true that Sato et al. tested only vocabulary, so other exams may differ (67). Even so, some students here would go 13 days without a break (“Proposed Spring,” par. 3), and that study is a good reason not to risk it.", ok: true },
      { text: "Every final exam includes vocabulary, so the results apply to every class that the college offers.", why: "None of our sources say that. Don’t invent a fact to escape a fair question." },
      { text: "It is true that Sato et al. tested only vocabulary (67), so their study cannot tell us anything about final exams.", why: "Too generous! A limit makes evidence weaker. It doesn’t erase it. Explain what still holds.", ref: "par6_8" } ],
    win: "You admitted the limit, then showed why the risk still matters. Skeptics respect that." },
  { ask: "Finish with why it matters.", part: "Show the stakes", ref: "par8_6",
    choices: [
      { text: "If Reading Days disappear, students will collapse, grades will crash, and the college will close its doors.", why: "That’s the A-pump-calypse talking. Keep the consequences realistic.", ref: "pit8" },
      { text: "According to Nair, students with jobs were the most likely to say that they needed both Reading Days (par. 3).", why: "Great evidence, and the right people. Now tell us what they’d lose." },
      { text: "Nair found that students with jobs were the most likely to say they needed both days (par. 3). For them, the new calendar could mean going from a closing shift to a final exam with no day to study or rest.", ok: true },
      { text: "Rest is important for everyone, and that is why this decision deserves careful thought from all of us.", why: "Who’s “everyone”? One of our sources names the group with the most to lose.", ref: "par8_4" } ],
    win: "We can picture that student, and we know what’s at stake. That’s how you finish a set!" }
];

const VERDICT = [
  ["kingpump", "shock", "Beaten by a footnote! From my OWN newsletter!"],
  ["judge", "calm", "The court finds that repeating a claim is not the same as supporting it."],
  ["judge", "calm", "Both Reading Days stay on the calendar. Court is adjourned. Please tiptoe around the witness."],
  ["apump", "shock", "Five… more… minutes…"],
  ["bulk", "flex", "Four cases, rookie! You compared, traced, questioned, and cited. I’m not your coach anymore. I’m your training partner!"],
  ["gainos", "smug", "Four losses. I am… tired. Tell me, Bulk. This Nap Nook of yours. Does it have an evening opening?"],
  ["bulk", "calm", "Seven o’clock, big guy. I’ll save you a pod. Even villains need a rest day."]
];

CASES.push({
  id: 4, title: "Rest Days on Trial", level: "Heaviest yet", minutes: "25 to 30 minutes",
  blurb: "Gainos wants to cancel the two Reading Days before finals. Search King Pump’s secret gym, then build answers out of several sources at once.",
  lives: 3, hintAfter: 4, shuffle: true, bg: "lair",
  taunt: "Do you feel that? That is the weight of being wrong.",
  fiction: "Moreau, Adeyemi, Barlow, Sato, Nair, both colleges, the blogs, the newsletter, and the calendar are fictional, created for practice. Don’t cite them in your own writing.",
  works: ["adeyemi", "gazette", "moreau", "nair", "calendar", "sato"],
  SOURCES, SPOTS, INTRO, NOOK, NOOK_DONE, WARMUP, WITNESSES, CLOSING_INTRO, CLOSING, VERDICT
});
}
