// Assignment 2, Q7: Customer Feedback Processor
"use strict";
const feedback = "Great product! Fast delivery and amazing sound quality!";
const words = feedback.trim().split(/\s+/);
const lowerFeedback = feedback.toLowerCase();
const hasNegativeTerms = lowerFeedback.includes("bad") || lowerFeedback.includes("poor");
console.log({ feedback, wordCount: words.length, result: hasNegativeTerms ? "Needs Improvement" : "Positive Feedback" });