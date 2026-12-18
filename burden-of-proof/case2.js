/* CASE 2: all story text, sources, and answers live here.
   Edit this file to change the case; game.js runs it.
   Every source, author, and statistic in SOURCES is fictional.

   Harder than Case 1: five sources instead of four, three lives instead of four,
   five statements per witness, four choices per question in a shuffled order,
   later hints, and a final witness who takes two pieces of evidence to beat. */
{
const SOURCES = {
  who: {
    short: "Whitfield: Who Uses",
    kind: "Writing Center web page",
    title: "“Who Uses the Writing Center?”",
    by: "Nora Whitfield, Writing Center director",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Any student can meet with a tutor for 30 minutes at no cost." },
      { at: 2, text: "Visits fell from 640 in the fall to 310 in the spring." },
      { at: 3, text: "The spring budget cut our schedule from five days a week to two. On those two days, every appointment was booked, and 140 students joined a waiting list." }
    ],
    cited: "---. “Who Uses the Writing Center?” <i>Campus Writing Center</i>, 1 June 2026, www.example.org/who-uses."
  },
  tutors: {
    short: "Whitfield: What Tutors Do",
    kind: "Writing Center web page",
    title: "“What Tutors Do”",
    by: "Nora Whitfield, Writing Center director",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Our tutors are trained students who did well in first-year writing." },
      { at: 2, text: "Tutors ask questions, point out patterns, and explain rules, but they never write a sentence for the student." },
      { at: 3, text: "Each session ends with a revision plan that the student writes." }
    ],
    cited: "Whitfield, Nora. “What Tutors Do.” <i>Campus Writing Center</i>, 20 Aug. 2026, www.example.org/what-tutors-do."
  },
  marsh: {
    short: "Marsh article",
    kind: "Student newspaper",
    title: "“Can an App Replace a Tutor?”",
    by: "Theo Marsh, student reporter",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "The college is deciding whether to replace its writing tutors with Bulk-tron, an essay-writing app from Gainos Labs." },
      { at: 2, text: "Ines Calloway, who studies how people learn to write, has followed tutoring programs for eleven years." },
      { at: 3, text: "“Some critics call tutoring a crutch,” Calloway told me. “I disagree. A good tutor asks questions until the student finds the fix.”" },
      { at: 4, text: "One first-year student liked the app’s speed. “I had an essay in four minutes,” he said. “I couldn’t tell you what it said.”" }
    ],
    cited: "Marsh, Theo. “Can an App Replace a Tutor?” <i>Campus Voice</i>, 6 Nov. 2026, www.example.org/app-or-tutor."
  },
  ibarra: {
    short: "Ibarra study",
    kind: "Journal article",
    title: "“Feedback and Independence in First-Year Writing”",
    by: "Rosa Ibarra, Wei Chen, and Paul Novak, writing researchers",
    unit: "p.",
    note: "This PDF keeps its printed page numbers.",
    lines: [
      { at: 46, text: "We randomly assigned 160 first-year students to two groups. One group wrote with an app called Bulk-tron, and the other met with tutors." },
      { at: 48, text: "On the take-home essay, the app group scored 12 points higher than the tutored group." },
      { at: 50, text: "On the in-class essay, written without any help, the tutored group scored nine points higher than the app group." },
      { at: 53, text: "Because we followed students for only one semester, we cannot say how long the difference lasts." }
    ],
    cited: "Ibarra, Rosa, et al. “Feedback and Independence in First-Year Writing.” <i>Journal of Campus Writing</i>, vol. 4, no. 1, 2026, pp. 45-54."
  },
  curl: {
    short: "Bulk-tron brochure",
    kind: "Company web page",
    title: "“Meet Bulk-tron”",
    by: "No author listed. Published by Gainos Labs",
    unit: "par.",
    note: "This web page numbers its paragraphs.",
    lines: [
      { at: 1, text: "Bulk-tron is the only spotter you will ever need." },
      { at: 2, text: "Bulk-tron writes the complete draft, so you never have to practice." },
      { at: 3, text: "Nine out of ten Gainos Labs employees recommend Bulk-tron." }
    ],
    cited: "“Meet Bulk-tron.” <i>Gainos Labs</i>, 2026, www.example.org/meet-bulktron."
  }
};

/* Places to search in the library. x and y are percentages of the picture. */
const SPOTS = [
  { id: "who", label: "Help desk", x: 91, y: 57, say: [
    ["bulk", "calm", "The Writing Center director posts a report on visits. A number can be true and still not mean what people say it means."] ] },
  { id: "marsh", label: "Bulletin board", x: 6, y: 33, say: [
    ["bulk", "calm", "The student paper interviewed a researcher. In an article like this, keep track of who’s talking in every sentence."] ] },
  { id: "tutors", label: "Study desk", x: 15, y: 62, say: [
    ["bulk", "calm", "Here’s a second page by the same director. Two sources, one author. That’ll matter when you cite them."] ] },
  { id: "ibarra", label: "Bookshelf", x: 33, y: 33, say: [
    ["bulk", "calm", "A journal article by three researchers. They tested the app against real tutors, twice. Read both results."] ] },
  { id: "curl", label: "Nap pods", x: 57, y: 58, say: [
    ["bulk", "worry", "Another brochure from Gainos. It’s an ad, so don’t trust its praise. But sometimes an ad admits more than it means to."] ] }
];

const INTRO = [
  ["judge", "calm", "Order! Campus Court is back in session. Today’s question: should the college replace its writing tutors with an app?"],
  ["gainos", "smug", "You kept your naps. Fine. This time, I eliminate half your tutors. And then the other half."],
  ["gainos", "smug", "My new machine writes the whole essay. No reps. No sweat. No learning. I mean, no burning."],
  ["bulk", "calm", "We’ll defend the Writing Center, Your Honor. My partner won the last one."],
  ["bulk", "worry", "Heads up, rookie. He’s added weight. These witnesses use real numbers and real experts. The trick is in what they conclude."],
  ["bulk", "calm", "You’ve also got three lives this time, not four. Read before you swing."]
];

const NOOK = [
  ["bulk", "calm", "The Writing Center shares the library with the Nap Nook. Yes, it’s still open. Nice work. Find all five sources."]
];

const NOOK_DONE = [
  ["bulk", "flex", "Five for five! Reread them before you present. Some of these lines look helpful and aren’t."],
  ["bulk", "calm", "Quick warm-up. Gainos will say that Whitfield runs the Writing Center, so her reports don’t count."]
];

/* Warm-up question. Not scored. */
const WARMUP = {
  ask: "What’s the most credible way to use Whitfield’s reports?",
  choices: [
    { text: "Leave them out. Anyone who works there is too biased to be a source.", why: "People close to an issue often know the most about it. Check their claims instead of tossing them out." },
    { text: "Use them, name her job, and check her claims against other sources.", ok: true },
    { text: "Use them, and hope nobody notices that she’s the director.", why: "Hiding it costs you trust if someone finds out. Name her job yourself." }
  ],
  win: "Right. Say who she is, then see whether other credible sources back her up. Ours do.",
  ref: "par14_7"
};

const WITNESSES = [
  {
    who: "goblin",
    title: "The Numbers Don’t Lie",
    intro: [
      ["judge", "calm", "The prosecution may call its first witness."],
      ["goblin", "smug", "Hehehe. Me again! I went legit. I do numbers now. Mostly counting other people’s snacks."],
      ["bulk", "calm", "I’ll say less this time. Press him, check every claim, and hit CITE IT! when the evidence says otherwise."]
    ],
    lines: [
      { text: "I’ve been watching the Writing Center all year. From inside the vending machine.",
        press: [["goblin", "smug", "It’s roomy! Row C is a little drafty."]] },
      { text: "The center counts its own visits, and I read the count.",
        press: [["goblin", "smug", "It’s posted right there for everybody. I only stole the thumbtack."]] },
      { text: "Last spring, visits dropped by more than half!",
        press: [["goblin", "smug", "From 640 down to 310. I checked it on a calculator. Which is mine now."]] },
      { text: "So students don’t want tutors anymore. The numbers say it themselves!",
        press: [["goblin", "smug", "Fewer visits, fewer fans. Why else would the number go down?"]] },
      { text: "Close the place. I’ll take care of the leftover granola bars.",
        press: [["judge", "calm", "The granola bars are not on trial."], ["goblin", "smug", "Not yet."]] }
    ],
    answer: { lines: [3], source: "who", at: 3 },
    near: {
      "who:2": "That line is true, but it’s the goblin’s own evidence. Look for what else happened that spring."
    },
    hint: "The drop is real. The question is why it happened. Find the line about the spring schedule.",
    reveal: [
      ["bulk", "point", "The center went from five days a week to two! And on those days, every appointment was booked!"],
      ["goblin", "shock", "A waiting list?! A hundred and forty students?! That’s so many snacks!"],
      ["bulk", "calm", "Same number, different conclusion. Visits fell because the doors were closed, not because students quit coming."]
    ],
    ref: "par4_4",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "On the two days the center was open, “every appointment was booked” ___.",
      choices: [
        { text: "(Whitfield, par. 3)", why: "We have two sources by Whitfield. Readers can’t tell which one you mean." },
        { text: "(Whitfield, “Who Uses,” par. 3)", ok: true },
        { text: "(“Who Uses,” par. 3)", why: "Your sentence doesn’t name Whitfield, so the parentheses have to." },
        { text: "(Whitfield, “What Tutors,” par. 3)", why: "Right author, wrong page. Check which source has this quotation." }
      ],
      win: "Strong form. Two works by one author means you add a shortened title.",
      ref: "special8"
    }
  },
  {
    who: "magnetbro",
    title: "Trust the Expert",
    intro: [
      ["gainos", "smug", "Numbers are so heavy. Let us try someone with attractive arguments."],
      ["magnetbro", "smug", "Sup, court. Last time I quoted three words. Coach said that was the problem. So today I brought an expert."]
    ],
    lines: [
      { text: "Her name’s Ines Calloway. She studies how people learn to write.",
        press: [["magnetbro", "smug", "Eleven years, bro. That’s longer than my warm-up."]] },
      { text: "The student paper asked her about tutoring.",
        press: [["magnetbro", "smug", "I read the article this time. Most of it. The middle’s where they keep the good stuff."]] },
      { text: "She calls tutoring, quote, “a crutch.”",
        press: [["magnetbro", "smug", "It’s in the article, in her quotation marks and everything. Boom. Polarized."]] },
      { text: "So the expert thinks tutors make students weaker.",
        press: [["magnetbro", "smug", "That’s what a crutch is, bro. I looked it up. Then I bent it."]] },
      { text: "You can’t argue with an expert. I’m basically peer-reviewed.",
        press: [["bulk", "calm", "You can argue with an expert, if you have reasons. But first, let’s make sure we know what she said."]] }
    ],
    answer: { lines: [2, 3], source: "marsh", at: 3 },
    near: {
      "marsh:2": "That line shows she’s an expert. We need the line that shows what she thinks."
    },
    hint: "Writers and speakers often state a view before they reject it. Find the line where Calloway does that.",
    reveal: [
      ["bulk", "point", "Read who’s talking! “Some critics call tutoring a crutch.” Then she says, “I disagree!”"],
      ["magnetbro", "shock", "Bro! That was the OTHER guys’ opinion?! I’ve been repelled by my own expert!"],
      ["bulk", "calm", "She described the critics so she could answer them. If you miss that turn, you get her position backward."]
    ],
    ref: "par5_5",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "Calloway argues that “[a] good tutor asks questions until the student finds the fix” ___.",
      choices: [
        { text: "(Calloway, par. 3)", why: "You didn’t read anything by Calloway. You read Marsh’s article, and there’s no Calloway in your Works Cited." },
        { text: "(par. 3)", why: "Paragraph 3 of what? Readers would look for a source by Calloway and not find one." },
        { text: "(Marsh, par. 3)", why: "Close. But this makes it look like Marsh said it. Show that he’s quoting someone." },
        { text: "(qtd. in Marsh, par. 3)", ok: true }
      ],
      win: "That’s a tough one, and you got it. “Qtd. in” points readers to the source you actually read.",
      ref: "special9"
    }
  },
  {
    who: "bulktron",
    title: "Superior Results",
    intro: [
      ["gainos", "smug", "Enough of these lightweights. Behold my finest machine!"],
      ["bulktron", "smug", "Greetings, humans. I am Bulk-tron. I lift so that you do not have to."],
      ["bulk", "worry", "Bulk-tron? No relation. But it’s got a real study behind it, rookie. It’ll take two pieces of evidence to bring it down."]
    ],
    lines: [
      { text: "Three researchers compared my users with students who met with tutors.",
        press: [["bulktron", "smug", "One hundred sixty students. Randomly assigned. I approve of random. It requires no effort."]] },
      { text: "On the take-home essay, my users scored 12 points higher.",
        press: [["bulktron", "smug", "Twelve. I have printed it on a tank top."]] },
      { text: "Conclusion: students learn more from me than from any tutor.",
        press: [["bulktron", "smug", "Higher score. Therefore, more learning. My logic is plated in chrome."]] },
      { text: "Tutors ask questions. Questions are slow. I have eliminated them.",
        press: [["bulktron", "smug", "Do you have a question? Error. You see? Slow."]] },
      { text: "Resistance is a type of training. I do not recommend it.",
        press: [["gainos", "smug", "I wrote that line myself."], ["bulktron", "smug", "Incorrect. I wrote it for you."]] }
    ],
    answer: { lines: [2], source: "ibarra", at: 50 },
    near: {
      "ibarra:48": "That’s Bulk-tron’s own evidence. The researchers tested the students a second time. What happened then?",
      "ibarra:53": "That’s a fair limit to mention. But it doesn’t show who learned more. Look for a second result.",
      "curl:2": "Hold on to that one! It’ll matter soon. First, show what happened when students wrote without help."
    },
    hint: "The app was there for one essay and gone for the other. Find the result for the essay written without help.",
    followUp: {
      before: [
        ["bulk", "point", "On the in-class essay, with no help, the tutored group scored nine points higher!"],
        ["bulktron", "smug", "Irrelevant. My take-home score remains superior. Twelve points. Explain that, human."]
      ],
      ask: "Why can’t the take-home score show what students learned? Find the line that explains it.",
      answer: { source: "curl", at: 2 },
      near: {
        "ibarra:48": "That’s the score itself. We need the line that explains where it came from.",
        "ibarra:50": "We’ve already shown that one. Now explain why the app group did so well at home.",
        "marsh:4": "Good instinct! But that’s one student. Find the line that says what the app does for everyone.",
        "tutors:2": "That’s what tutors do. We need the line that says what the app does."
      },
      hint: "Who really wrote those take-home essays? Bulk-tron’s own ad brags about it."
    },
    reveal: [
      ["bulk", "point", "Your own ad says it! “Bulk-tron writes the complete draft.” That score graded the machine, not the students!"],
      ["bulktron", "shock", "Error! Error! My users… did zero reps?! Gains… not… found!"],
      ["bulk", "calm", "One source showed what happened. The other helped explain why. Put together, they beat either one alone."]
    ],
    ref: "par4_3",
    cite: {
      ask: "Enter it into the record. Which citation is correct?",
      frame: "On the in-class essay, “the tutored group scored nine points higher than the app group” ___.",
      choices: [
        { text: "(Ibarra 50)", why: "This study has three authors. Give the others some credit." },
        { text: "(Ibarra, Chen, and Novak 50)", why: "With three or more authors, you don’t list everyone. There’s a shorter form." },
        { text: "(Ibarra et al. 50)", ok: true },
        { text: "(Ibarra et al., 50)", why: "So close. Check the punctuation before a page number.", ref: "mlaErr" }
      ],
      win: "Textbook. Three or more authors means the first author’s name plus “et al.”",
      ref: "special7"
    }
  }
];

const CLOSING_INTRO = [
  ["gainos", "shock", "My machine! My beautiful, expensive, half-assembled machine!"],
  ["judge", "calm", "The defense may give its closing argument."],
  ["bulk", "calm", "Last time, we used one source. This time, make your sources talk to each other. That’s called synthesis."]
];

/* Five choices that build one paragraph. Each is worth 1 point. */
const CLOSING = [
  { ask: "Start with your claim.", part: "Claim", ref: "par4_9",
    choices: [
      { text: "Bulk-tron should be banned because technology always makes students worse writers.", why: "We have one study of one app. It can’t support “always.”" },
      { text: "Although Bulk-tron may raise the score on a single essay, the college should keep its tutors because they help students learn to write on their own.", ok: true },
      { text: "Tutors are better than any app for every student and every assignment.", why: "The app group did score higher on one assignment. Don’t claim more than the study shows." },
      { text: "There are good arguments for tutors, and there are good arguments for apps.", why: "That’s fair, but it doesn’t tell the court where you stand." } ],
    win: "You granted what’s true, then took a clear position. “Although” marks the turn." },
  { ask: "Put two sources in conversation.", part: "Synthesize", ref: "par14_9",
    choices: [
      { text: "Theo Marsh wrote an article about tutoring. Ibarra et al. did a study about tutoring.", why: "That’s a list. Show how the two sources relate.", ref: "synth" },
      { text: "Calloway and Ibarra et al. both prove that tutoring raises every student’s grades.", why: "Neither source says that. Check what each one actually found." },
      { text: "A good tutor asks questions until the student locates the fix (qtd. in Marsh, par. 3), and the study agrees (Ibarra et al. 50).", why: "That swaps one of Calloway’s words and keeps her sentence. It’s patchwriting. Quote her or truly restate the idea.", ref: "integrity" },
      { text: "Writing researcher Ines Calloway argues that strong tutors guide students to their own solutions (qtd. in Marsh, par. 3). A study by Ibarra et al. supports her point: on an in-class essay, the tutored group outscored the app group by nine points (50).", ok: true } ],
    win: "Now they’re talking! “Supports her point” tells readers exactly how the sources connect." },
  { ask: "Add a quotation, shortened fairly.", part: "Quote and cite", ref: "special2",
    choices: [
      { text: "Writing Center director Nora Whitfield explains that tutors “ask questions . . . but they never write a sentence for the student” (“What Tutors,” par. 2).", ok: true },
      { text: "Writing Center director Nora Whitfield explains that tutors “ask questions but they never write a sentence for the student” (“What Tutors,” par. 2).", why: "Compare this with the original. You removed words without showing it." },
      { text: "Writing Center director Nora Whitfield explains that tutors “ask questions . . . but they never write” (“What Tutors,” par. 2).", why: "That cut changes her meaning. It sounds like tutors can’t write at all." },
      { text: "Writing Center director Nora Whitfield explains that tutors “ask questions . . . but they never write a sentence for the student” (Whitfield, “What Tutors,” par. 2).", why: "Your sentence already names her. Check what’s left for the parentheses.", ref: "special8" } ],
    win: "The ellipsis shows the cut, the meaning survives, and the title points to the right source." },
  { ask: "Gainos objects: “But my users scored HIGHER on the take-home essay!” How do you answer?", part: "Answer the skeptic", ref: "par6_9",
    choices: [
      { text: "That result must be wrong, because tutors are obviously better.", why: "We trusted this study a minute ago. We can’t reject only the part we don’t like." },
      { text: "Gainos only says that because he wants to make money.", why: "That may be true, but it attacks him and leaves his point standing.", ref: "par6_8" },
      { text: "It is true that the app group scored 12 points higher on the take-home essay (Ibarra et al. 48). However, the app “writes the complete draft” (“Meet Bulk-tron,” par. 2), so that score reflects the app’s writing, not the students’ learning.", ok: true },
      { text: "It is true that the app group scored 12 points higher on the take-home essay (Ibarra et al. 48).", why: "Good, honest concession. But you stopped there. Why does your claim still hold?", ref: "par6_8" } ],
    win: "You conceded the number, then showed what it really measures." },
  { ask: "Finish with why it matters.", part: "Show the stakes", ref: "par8_6",
    choices: [
      { text: "If the tutors leave, society will fall apart.", why: "That’s a lift nobody can make. Keep the consequences realistic.", ref: "pit8" },
      { text: "This issue is important to everyone everywhere.", why: "“Everyone” is too broad to picture. Name the people who have something to lose.", ref: "par8_4" },
      { text: "In conclusion, that is why the college should keep its tutors.", why: "That repeats the claim. Tell the court who’s affected and what changes." },
      { text: "The decision matters most to first-year students. Without tutors, they would lose a free chance to practice the skill they need when no app can write for them.", ok: true } ],
    win: "Specific people, realistic consequences. Now the court knows why it should care." }
];

const VERDICT = [
  ["gainos", "shock", "You used MY study! And MY brochure! Against ME!"],
  ["judge", "calm", "The court finds that a higher score is not always more learning."],
  ["judge", "calm", "The tutors stay, and the Writing Center goes back to five days a week. Court is adjourned."],
  ["bulktron", "shock", "Processing… May I… book an appointment? I would like to write… one sentence… by myself."],
  ["bulk", "flex", "There’s a waiting list, big guy. But we’ll save you a seat. Rookie, that was a personal best!"],
  ["gainos", "smug", "Two losses. Very well. Next time, I add more weight."]
];

CASES.push({
  id: 2, title: "The Writing Center on Trial", level: "Harder", minutes: "15 to 20 minutes",
  blurb: "Gainos wants to replace the writing tutors with an app. His witnesses have real numbers this time.",
  lives: 3, hintAfter: 3, shuffle: true,
  taunt: "Perfectly balanced. Half wrong, and the other half also wrong.",
  fiction: "Whitfield, Marsh, Calloway, the Ibarra study, and the Bulk-tron brochure are fictional, created for practice. Don’t cite them in your own writing.",
  works: ["ibarra", "marsh", "curl", "tutors", "who"],
  SOURCES, SPOTS, INTRO, NOOK, NOOK_DONE, WARMUP, WITNESSES, CLOSING_INTRO, CLOSING, VERDICT
});
}
