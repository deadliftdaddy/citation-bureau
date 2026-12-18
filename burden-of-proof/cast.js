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
  mysteroid: { name: "MysTEROid",         poses: { smug: "mysteroid-smug", shock: "mysteroid-shock" } },
  lowkey:    { name: "Low-Key Skips Leg Day", poses: { smug: "lowkey-smug", shock: "lowkey-shock" } },
  redswole:  { name: "Red Swole",         poses: { smug: "redswole-smug", shock: "redswole-shock" } },
  octopecs:  { name: "Doctor Octo-Pecs",  poses: { smug: "octopecs-smug", shock: "octopecs-shock" } },
  kingpump:  { name: "King Pump",         poses: { smug: "kingpump-smug", shock: "kingpump-shock" } },
  apump:     { name: "The A-pump-calypse", poses: { smug: "apump-smug", shock: "apump-shock" } },
  judge:     { name: "Judge Hootsworth",  poses: { calm: "judge" } }
};

/* Short keys for places in the course text. */
const REFS = {
  par1_8:  "Joining the Conversation, ch. 1, par. 8",
  par2_8:  "Joining the Conversation, ch. 2, par. 8",
  par2_9:  "Joining the Conversation, ch. 2, par. 9",
  par2_10: "Joining the Conversation, ch. 2, par. 10",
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
  par14_5: "Joining the Conversation, ch. 14, par. 5",
  par14_7: "Joining the Conversation, ch. 14, par. 7",
  par14_9: "Joining the Conversation, ch. 14, par. 9",
  introduce: "Skill Guide: Integrating Sources, “Introduce every source”",
  synth:   "Skill Guide: Synthesizing Ideas, “How to write it”",
  quote:   "Skill Guide: Incorporating Quotations, “Changing a quotation”",
  period:  "Skill Guide: Incorporating Quotations, “Where the period goes”",
  integrity: "Academic Integrity: Plagiarism and AI Use, “What plagiarism is”",
  mlaErr:  "MLA In-Text Citation Reference, “Common Citation Errors”",
  mlaTag:  "MLA In-Text Citation Reference, “Method 2: Attributive Tag”",
  mlaNo:   "MLA In-Text Citation Reference, “What If the Source Has No Author?”",
  special1: "MLA In-Text Citation Reference, Special Case 1, “Block Quotations”",
  special2: "MLA In-Text Citation Reference, Special Case 2, “Omitting Words with Ellipses”",
  special4: "MLA In-Text Citation Reference, Special Case 4, “Using Brackets to Clarify Meaning”",
  special5: "MLA In-Text Citation Reference, Special Case 5, “A Quotation within a Quotation”",
  special6: "MLA In-Text Citation Reference, Special Case 6, “Citing Two Authors”",
  special7: "MLA In-Text Citation Reference, Special Case 7, “Citing Three or More Authors”",
  special8: "MLA In-Text Citation Reference, Special Case 8, “Citing Multiple Works by the Same Author”",
  special9: "MLA In-Text Citation Reference, Special Case 9, “Indirect Quotations”",
  special10: "MLA In-Text Citation Reference, Special Case 10, “Questions and Exclamation Points inside Quotations”"
};
