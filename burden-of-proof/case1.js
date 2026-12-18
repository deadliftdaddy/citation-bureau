/* CASE 1: all story text, sources, and answers live here.
   Edit this file to change the case; game.js runs it.
   Every source, author, and statistic in SOURCES is fictional. */

const CAST = {
  bulk:      { name: "The Credible Bulk", poses: { calm: "bulk-calm", point: "bulk-point", worry: "bulk-worry", flex: "bulk-flex" } },
  gainos:    { name: "Gainos",            poses: { smug: "gainos-smug", shock: "gainos-shock" } },
  doms:      { name: "Doctor DOMS",       poses: { smug: "doms-smug", shock: "doms-shock" } },
  magnetbro: { name: "Magnetbro",         poses: { smug: "magnetbro-smug", shock: "magnetbro-shock" } },
  goblin:    { name: "Protein Goblin",    poses: { smug: "goblin-smug", shock: "goblin-shock" } },
  judge:     { name: "Judge Hootsworth",  poses: { calm: "judge" } },
  you:       { name: "You",               poses: {} }
};

/* Short keys for places in the course text. */
const REFS = {
  par3_6:  "Joining the Conversation, ch. 3, par. 6",
  par3_7:  "Joining the Conversation, ch. 3, par. 7",
  par3_8:  "Joining the Conversation, ch. 3, par. 8",
  par4_4:  "Joining the Conversation, ch. 4, par. 4",
  par4_11: "Joining the Conversation, ch. 4, par. 11",
  par6_8:  "Joining the Conversation, ch. 6, par. 8",
  par7_8:  "Joining the Conversation, ch. 7, par. 8",
  par14_7: "Joining the Conversation, ch. 14, par. 7",
  quote:   "Skill Guide: Incorporating Quotations, “Changing a quotation”",
  period:  "Skill Guide: Incorporating Quotations, “Where the period goes”",
  mlaErr:  "MLA In-Text Citation Reference, “Common Citation Errors”",
  mlaTag:  "MLA In-Text Citation Reference, “Method 2: Attributive Tag”",
  mlaNo:   "MLA In-Text Citation Reference, “What If the Source Has No Author?”"
};

const SOURCES = {
  okafor: {
    short: "Okafor study",
    kind: "Journal article",
    title: "“Napping and Grades at Three Community Colleges”",
    by: "Lena Okafor, sleep researcher",
    unit: "p.",
    note: "This PDF keeps its printed page numbers.",
    lines: [
      { at: 12, text: "We surveyed 412 students about their napping habits and compared their answers with their grades." },
      { at: 13, text: "Students who napped on campus had slightly lower grade averages than students who did not." },
      { at: 14, text: "However, most of the nappers also worked night shifts, so this survey cannot show that napping caused the difference." }
    ],
    cited: "Okafor, Lena. “Napping and Grades at Three Community Colleges.” <i>Journal of Campus Wellness</i>, vol. 9, no. 2, 2025, pp. 11-19."
  },
  reyes: {
    short: "Reyes report",
    kind: "Library report",
    title: "“The First Year of the Nap Nook”",
    by: "Marisol Reyes, library coordinator",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "The Nap Nook opened with four pods and a two-hour window each day, from noon to 2 p.m." },
      { at: 2, text: "During that window, students filled 91 percent of the available pod slots." },
      { at: 3, text: "The Nap Nook was a failure of scheduling, not of purpose, because its hours missed the evening students who needed it most." }
    ],
    cited: "Reyes, Marisol. “The First Year of the Nap Nook.” <i>Campus Library</i>, 14 Sept. 2026, www.example.org/nap-nook-report."
  },
  survey: {
    short: "Nap Nook survey",
    kind: "Student newspaper",
    title: "“Nap Nook Survey Results”",
    by: "No author listed",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "The student government invited every enrolled student to answer, and 600 students responded." },
      { at: 2, text: "Of those who responded, 78 percent wanted the Nap Nook to stay open." },
      { at: 3, text: "The most common complaint was noise from the library printers next door." }
    ],
    cited: "“Nap Nook Survey Results.” <i>Campus Voice</i>, 3 Oct. 2026, www.example.org/nap-nook-survey."
  },
  snap: {
    short: "Pre-Snap ad",
    kind: "Company web page",
    title: "“Naps Shrink Muscles and Minds”",
    by: "Gainos Supplements",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Everyone agrees that naps destroy gains." },
      { at: 2, text: "Skip the nap! Buy Pre-Snap energy powder and never rest again." }
    ],
    cited: ""
  }
};

/* Places to search in the Nap Nook. x and y are percentages of the picture. */
const SPOTS = [
  { id: "reyes", label: "Help desk", x: 91, y: 57, say: [
    ["bulk", "calm", "The library keeps its own report on the Nap Nook. Read the whole sentence every time. Trouble hides in the half people leave out."] ] },
  { id: "survey", label: "Bulletin board", x: 6, y: 33, say: [
    ["bulk", "calm", "A survey from the student paper. There’s no author listed, so remember the title. You’ll need it when you cite this."] ] },
  { id: "okafor", label: "Study desk", x: 15, y: 62, say: [
    ["bulk", "worry", "A study about naps and grades. Read it closely. “Found a link” and “found the cause” are two very different lifts."] ] },
  { id: "snap", label: "Nap pods", x: 55, y: 55, say: [
    ["bulk", "worry", "Somebody left a flyer on every pod. Look at who published it, and what they’re selling."] ] }
];

const INTRO = [
  ["judge", "calm", "Order! Campus Court is now in session. Today’s question: should the library’s Nap Nook be closed for good?"],
  ["gainos", "smug", "I am Gainos. With one snap of my fingers, I eliminate half your gains. Today I start with your naps."],
  ["gainos", "smug", "Sleep is for the weak, Your Honor. I have three witnesses who will say so, loudly."],
  ["judge", "calm", "And who speaks for the Nap Nook?"],
  ["bulk", "calm", "We do, Your Honor. My partner here is arguing the case. I’m just the spotter."],
  ["bulk", "calm", "Relax, rookie. Loud isn’t evidence. Let’s go look at the sources before anyone testifies."]
];

const NOOK = [
  ["bulk", "calm", "This is the Nap Nook. Search the room and collect all four sources. They go in your Court Record."]
];

const NOOK_DONE = [
  ["bulk", "flex", "That’s a full set! You can reread any source in your Court Record whenever you need it."],
  ["bulk", "calm", "One warm-up before court. Gainos plans to use that Pre-Snap flyer against us."]
];

/* Warm-up question. Not scored. */
const WARMUP = {
  ask: "Why should the court doubt the Pre-Snap flyer?",
  choices: [
    { text: "The company behind it profits if students stop napping.", ok: true },
    { text: "It was found on a nap pod instead of in a book.", why: "Where a source turned up doesn’t tell you if it’s reliable. Ask who made it, and why." },
    { text: "It’s too short to be a real source.", why: "Short sources can be solid. Ask who made it, and why." }
  ],
  win: "Right. Ask who created a source, who funds it, and what they gain. That’s called reading laterally.",
  ref: "par14_7"
};

const WITNESSES = [
  {
    who: "doms",
    title: "The Study Proves It",
    intro: [
      ["judge", "calm", "The prosecution may call its first witness."],
      ["doms", "smug", "Behold! Doctor DOMS, bringer of the two-day ache! You will feel this testimony tomorrow. And worse the day after."],
      ["bulk", "calm", "Step through each statement. Press for details. When one goes further than the evidence does, hit CITE IT!"]
    ],
    lines: [
      { text: "I have studied recovery for many painful years.",
        press: [["doms", "smug", "Where did I study? In the hot tub, mostly. Stairs are no longer an option."]] },
      { text: "A published study surveyed 412 students at three colleges.",
        press: [["doms", "smug", "Four hundred and twelve! I counted them. Slowly. My shoulders, you understand."]] },
      { text: "Students who napped had slightly lower grades.",
        press: [["doms", "smug", "It is right there in the study. The numbers do not lie!"],
                ["bulk", "worry", "That part checks out, rookie. Keep going. Watch what gets built on top of it."]] },
      { text: "Therefore, the study PROVES that napping lowers your grades!",
        press: [["doms", "smug", "Nappers, lower grades. One causes the other! What else could possibly explain it?"],
                ["bulk", "worry", "“What else could explain it?” Good question. Did the researcher answer it?"]] }
    ],
    answer: { lines: [3], source: "okafor", at: 14 },
    hint: "Doctor DOMS says one thing caused another. Find the line where the researcher says what the survey can’t show.",
    reveal: [
      ["bulk", "point", "The study found a link, not a cause! Most of those nappers were also working night shifts!"],
      ["doms", "shock", "Night shifts?! No! My argument! It’s… seizing up… I felt fine yesterday!"],
      ["bulk", "calm", "The witness’s own evidence supports a different conclusion. Showing that is one of the strongest ways to disagree."]
    ],
    ref: "par4_4",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "Because most of the nappers also worked night shifts, the survey “cannot show that napping caused the difference” ___.",
      choices: [
        { text: "(Okafor 14)", ok: true },
        { text: "(Okafor, 14)", why: "With a page number, there’s no comma between the author and the page.", ref: "mlaErr" },
        { text: "(Okafor p. 14)", why: "Leave out “p.” for a page number. The number alone is enough.", ref: "mlaErr" }
      ],
      win: "Clean form. The sentence doesn’t name the author, so the parentheses need the name and the page.",
      ref: "par3_8"
    }
  },
  {
    who: "magnetbro",
    title: "Three Little Words",
    intro: [
      ["gainos", "smug", "A minor strain. My next witness has real pull."],
      ["magnetbro", "smug", "Sup, court. Magnetbro. I control every iron plate in this gym. Yes, that’s why you can never find the fives."]
    ],
    lines: [
      { text: "The library wrote its own report on the Nap Nook.",
        press: [["magnetbro", "smug", "Straight from the library, bro. You can’t argue with a library."]] },
      { text: "I read that report. Well, I read the good part.",
        press: [["magnetbro", "smug", "The good part’s like three words. Reading is cardio, bro."],
                ["bulk", "worry", "Three words? I’d like to see the rest of that sentence."]] },
      { text: "It says the Nap Nook was, quote, “a failure.” Those are the library’s own words!",
        press: [["magnetbro", "smug", "I put it in quotation marks and everything!"],
                ["bulk", "worry", "The words are real. But is that what the sentence means?"]] },
      { text: "So even the library wants it gone. Drop the mic. Drop the plates.",
        press: [["magnetbro", "smug", "Failure means close it. It’s basic physics, bro. Magnets."]] }
    ],
    answer: { lines: [2, 3], source: "reyes", at: 3 },
    hint: "Magnetbro quoted only part of a sentence. Find the full one.",
    reveal: [
      ["bulk", "point", "Read the whole sentence! “A failure of scheduling, not of purpose.” You cut it off at the part you liked!"],
      ["magnetbro", "shock", "Bro! The context! It’s pulling… everything… BACK!"],
      ["bulk", "calm", "You can shorten a quotation. You can’t cut it in a way that changes what the author meant."]
    ],
    ref: "quote",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "Reyes explains that the Nap Nook was “a failure of scheduling, not of purpose” ___.",
      choices: [
        { text: "(Reyes, par. 3)", why: "Your sentence already names Reyes, so don’t repeat the name in the parentheses.", ref: "mlaTag" },
        { text: "(par. 3)", ok: true },
        { text: "(3)", why: "A number alone means a page. This source numbers its paragraphs, so label it with “par.”", ref: "par3_8" }
      ],
      win: "Perfect rep. Reyes is named in the sentence, so the parentheses hold only the paragraph number.",
      ref: "mlaTag"
    }
  },
  {
    who: "goblin",
    title: "Everybody Knows",
    intro: [
      ["gainos", "smug", "Enough! I call a witness who speaks for the people. And who owes me eleven scoops of vanilla."],
      ["goblin", "smug", "Hehehe. Protein Goblin. This tub was already open when I found it. Nobody saw anything."]
    ],
    lines: [
      { text: "I tried the Nap Nook once. Somebody snored. Worst nap of my life!",
        press: [["goblin", "smug", "It was me. I snored. I woke myself up. Still counts!"],
                ["bulk", "calm", "One story can be real and still not show the whole pattern."]] },
      { text: "So I know exactly how students feel about it.",
        press: [["goblin", "smug", "I’m a student! I audited a class once. Through the window."]] },
      { text: "Students want the Nap Nook closed. Everybody knows that!",
        press: [["goblin", "smug", "Everybody! Me, my cousin, the other goblins!"],
                ["bulk", "worry", "“Everybody knows” isn’t evidence. Did anyone actually ask the students?"]] },
      { text: "Also, does the court validate parking? Or protein?",
        press: [["judge", "calm", "It does not."], ["goblin", "smug", "Worth a try."]] }
    ],
    answer: { lines: [1, 2], source: "survey", at: 2 },
    hint: "The goblin is speaking for every student. Find the source that asked them.",
    reveal: [
      ["bulk", "point", "Somebody did ask! Of the students who responded, 78 percent want the Nap Nook to stay open!"],
      ["goblin", "shock", "Seventy-eight?! My numbers! My powder! My beautiful, stolen powder!"],
      ["bulk", "calm", "Notice how I said “who responded.” That’s accurate. One bad nap can’t prove a general claim, and we don’t overstate ours either."]
    ],
    ref: "par7_8",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "Of the students who responded, 78 percent wanted the Nap Nook to stay open ___.",
      choices: [
        { text: "(Anonymous, par. 2)", why: "Only use “Anonymous” if the source gives that as the author’s name.", ref: "mlaNo" },
        { text: "(www.example.org, par. 2)", why: "A web address doesn’t go in the parentheses. Match the first words of the Works Cited entry.", ref: "mlaNo" },
        { text: "(“Nap Nook Survey,” par. 2)", ok: true }
      ],
      win: "That’s it. With no author, a shortened title points readers to the right Works Cited entry.",
      ref: "mlaNo"
    }
  }
];

const CLOSING_INTRO = [
  ["gainos", "shock", "My witnesses! Reduced to HALF! And then the other half!"],
  ["judge", "calm", "The defense may give its closing argument."],
  ["bulk", "calm", "This is the heavy lift, rookie. Claim, quotation, explanation, and an answer to the other side. I’ll spot you."]
];

/* Five choices that build one paragraph. Each is worth 1 point. */
const CLOSING = [
  { ask: "Start with your claim.", part: "Claim", ref: "par4_11",
    choices: [
      { text: "Napping on campus is proven to raise every student’s grades.", why: "None of our sources show that. We just beat Doctor DOMS for overclaiming. Don’t do it back." },
      { text: "The library should keep the Nap Nook open and add evening hours.", ok: true },
      { text: "Some people like naps, and some people don’t.", why: "That’s true, but it takes no position. The court needs to know where you stand." } ],
    win: "A clear position that our evidence can actually support." },
  { ask: "Introduce your source.", part: "Introduce", ref: "par3_6",
    choices: [
      { text: "Here is a quotation about the Nap Nook:", why: "Who said it? Name the speaker and give some context." },
      { text: "It is a well-known fact that", why: "This hides where the idea came from. Name the speaker and give some context." },
      { text: "In her report on the room’s first year, library coordinator Marisol Reyes explains that", ok: true } ],
    win: "That’s the top slice of a quotation sandwich: who’s speaking and why they matter." },
  { ask: "Add the quotation and its citation.", part: "Quote and cite", ref: "par3_8",
    choices: [
      { text: "it was “a failure of scheduling, not of purpose” (par. 3).", ok: true },
      { text: "it was “a failure of scheduling, not of purpose.” (par. 3)", why: "Check the period. In a regular quotation, it goes after the citation.", ref: "period" },
      { text: "it was “a failure” (par. 3).", why: "That’s Magnetbro’s trick. Keep the words that carry the author’s meaning.", ref: "quote" } ],
    win: "Accurate words, right locator, and the period comes last." },
  { ask: "Explain what the quotation shows.", part: "Explain", ref: "par3_7",
    choices: [
      { text: "This quotation speaks for itself.", why: "A quotation can’t explain itself. Tell the court what it shows." },
      { text: "In other words, the problem was when the room was open, not whether students needed it, so better hours are a better fix than closing it.", ok: true },
      { text: "Reyes also notes that the room has four pods.", why: "That’s a new fact, not an explanation. Tie the quotation back to your claim." } ],
    win: "That’s the bottom slice. Your own thinking connects the evidence to your claim." },
  { ask: "Gainos objects: “Your own study says nappers had LOWER grades!” How do you answer?", part: "Answer the skeptic", ref: "par6_8",
    choices: [
      { text: "That study is garbage, and so is anyone who believes it.", why: "That dismisses the objection without answering it. Besides, we used that study ourselves." },
      { text: "We would rather not discuss that study.", why: "Ignoring an objection leaves it standing. Everyone heard him." },
      { text: "Okafor did find slightly lower grades among nappers (13). However, most of them also worked night shifts, so her survey cannot show that naps were the cause (14).", ok: true } ],
    win: "You admitted what’s true, then showed why your claim still holds. That’s concede and continue." }
];

const VERDICT = [
  ["gainos", "shock", "Conceding a point… and getting STRONGER?! Impossible! I skipped that chapter!"],
  ["judge", "calm", "The court has heard claims, and the court has heard evidence. Only one side brought both."],
  ["judge", "calm", "The Nap Nook stays open, with evening hours. Court is adjourned. I, for one, am nocturnal, and I approve."],
  ["bulk", "flex", "That’s how you do it! You read closely, quoted fairly, and cited every lift. I’m proud of you, rookie!"],
  ["gainos", "smug", "Enjoy your naps. I’ll be back for the other half."]
];
