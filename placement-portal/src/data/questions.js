// Each question has:
//   id      - unique number
//   question - the question text
//   options  - array of 4 choices
//   answer   - index (0-based) of the correct option

const questions = [
  {
    id: 1,
    question: "A train covers 450 km in 5 hours. What is its speed in km/h?",
    options: ["80 km/h", "90 km/h", "85 km/h", "100 km/h"],
    answer: 1,
  },
  {
    id: 2,
    question: "What is the LCM of 12 and 18?",
    options: ["24", "36", "48", "72"],
    answer: 1,
  },
  {
    id: 3,
    question: "If 20% of a number is 50, what is the number?",
    options: ["200", "250", "150", "100"],
    answer: 1,
  },
  {
    id: 4,
    question:
      "A shopkeeper buys an item for Rs. 200 and sells it for Rs. 250. What is the profit percentage?",
    options: ["20%", "25%", "15%", "30%"],
    answer: 1,
  },
  {
    id: 5,
    question: "Which data structure follows LIFO (Last In First Out) order?",
    options: ["Queue", "Stack", "Linked List", "Tree"],
    answer: 1,
  },
  {
    id: 6,
    question: "What is the time complexity of Binary Search?",
    options: ["O(n)", "O(log n)", "O(n²)", "O(1)"],
    answer: 1,
  },
  {
    id: 7,
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "Hyper Text Machine Language",
    ],
    answer: 0,
  },
  {
    id: 8,
    question:
      "If A can do a job in 10 days and B can do it in 15 days, how many days will they take working together?",
    options: ["5 days", "6 days", "7 days", "8 days"],
    answer: 1,
  },
  {
    id: 9,
    question: "What is the square root of 196?",
    options: ["12", "13", "14", "15"],
    answer: 2,
  },
  {
    id: 10,
    question: "Which of the following is NOT a programming language?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: 2,
  },
  {
    id: 11,
    question: "In a class of 40 students, 25% passed. How many students passed?",
    options: ["8", "10", "12", "15"],
    answer: 1,
  },
  {
    id: 12,
    question: "What does CPU stand for?",
    options: [
      "Central Process Unit",
      "Central Processing Unit",
      "Core Processing Unit",
      "Central Program Unit",
    ],
    answer: 1,
  },
  {
    id: 13,
    question:
      "The ratio of boys to girls in a class is 3:2. If there are 30 boys, how many girls are there?",
    options: ["15", "20", "25", "18"],
    answer: 1,
  },
  {
    id: 14,
    question: "Which sorting algorithm has the best average-case time complexity?",
    options: ["Bubble Sort", "Selection Sort", "Merge Sort", "Insertion Sort"],
    answer: 2,
  },
  {
    id: 15,
    question: "What is 15% of 200?",
    options: ["25", "30", "35", "40"],
    answer: 1,
  },
];

export default questions;
