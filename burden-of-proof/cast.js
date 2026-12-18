/* Shared by every case: the characters and the pointers into the course text.
   Each case file (case1.js, case2.js, ...) adds itself to CASES. */

const CASES = [];

const CAST = {
  bulk:      { name: "The Credible Bulk", poses: { calm: "bulk-calm", point: "bulk-point", worry: "bulk-worry", flex: "bulk-flex" } },
  gainos:    { name: "Gainos",            poses: { smug: "gainos-smug", shock: "gainos-shock" } },
  doms:      { name: "Doctor DOMS",       poses: { smug: "doms-smug", shock: "doms-shock" } },
  magnetbro: { name: "Magnetbro",         poses: { smug: "magnetbro-smug", shock: "magnetbro-shock" } },
  goblin:    { name: "Protein Goblin",    poses: { smug: "goblin-smug", shock: "goblin-shock" } },
  bulktron:  { name: "Bulk-tron",         poses: { smug: "bulktron-smug", shock: "bulktron-shock" }, edge: { smug: "left", shock: "right" } /* drawings that lean in from a side */ },
  judge:     { name: "Judge Hootsworth",  poses: { calm: "judge" } }
};

/* Short keys for places in the course text. */
const REFS = {
  par3_6:  "Joining the Conversation, ch. 3, par. 6",
  par3_7:  "Joining the Conversation, ch. 3, par. 7",
  par3_8:  "Joining the Conversation, ch. 3, par. 8",
  par4_3:  "Joining the Conversation, ch. 4, par. 3",
  par4_4:  "Joining the Conversation, ch. 4, par. 4",
  par4_9:  "Joining the Conversation, ch. 4, par. 9",
  par4_11: "Joining the Conversation, ch. 4, par. 11",
  par5_5:  "Joining the Conversation, ch. 5, par. 5",
  par6_8:  "Joining the Conversation, ch. 6, par. 8",
  par6_9:  "Joining the Conversation, ch. 6, par. 9",
  par7_8:  "Joining the Conversation, ch. 7, par. 8",
  par8_4:  "Joining the Conversation, ch. 8, par. 4",
  par8_6:  "Joining the Conversation, ch. 8, par. 6",
  pit8:    "Joining the Conversation, ch. 8, “Common Pitfalls”",
  par14_7: "Joining the Conversation, ch. 14, par. 7",
  par14_9: "Joining the Conversation, ch. 14, par. 9",
  synth:   "Skill Guide: Synthesizing Ideas, “How to write it”",
  quote:   "Skill Guide: Incorporating Quotations, “Changing a quotation”",
  period:  "Skill Guide: Incorporating Quotations, “Where the period goes”",
  integrity: "Academic Integrity: Plagiarism and AI Use, “What plagiarism is”",
  mlaErr:  "MLA In-Text Citation Reference, “Common Citation Errors”",
  mlaTag:  "MLA In-Text Citation Reference, “Method 2: Attributive Tag”",
  mlaNo:   "MLA In-Text Citation Reference, “What If the Source Has No Author?”",
  special2: "MLA In-Text Citation Reference, Special Case 2, “Omitting Words with Ellipses”",
  special7: "MLA In-Text Citation Reference, Special Case 7, “Citing Three or More Authors”",
  special8: "MLA In-Text Citation Reference, Special Case 8, “Citing Multiple Works by the Same Author”",
  special9: "MLA In-Text Citation Reference, Special Case 9, “Indirect Quotations”"
};
