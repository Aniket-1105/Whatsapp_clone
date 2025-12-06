// src/data.js

export const chats = [
  {
    id: 1,
    name: "Mom",
    lastMessage: "Did you eat?",
    avatarColor: "#ff8a80",
    messages: [
      { id: 1, fromMe: false, text: "Where are you?" },
      { id: 2, fromMe: true, text: "On the way home!" },
      { id: 3, fromMe: false, text: "Did you eat?" }
    ]
  },
  {
    id: 2,
    name: "College Friend",
    lastMessage: "Send me the notes",
    avatarColor: "#80d8ff",
    messages: [
      { id: 1, fromMe: false, text: "Are you coming to class?" },
      { id: 2, fromMe: true, text: "Yes, I’m on the way." },
      { id: 3, fromMe: false, text: "Send me the notes" }
    ]
  },
  {
    id: 3,
    name: "Project Group",
    lastMessage: "Push code to GitHub",
    avatarColor: "#ffd180",
    messages: [
      { id: 1, fromMe: false, text: "Standup at 7pm" },
      { id: 2, fromMe: true, text: "Okay, I’ll join" },
      { id: 3, fromMe: false, text: "Push code to GitHub" }
    ]
  },
  {
    id: 4,
    name: "Cousin",
    lastMessage: "Weekend plan?",
    avatarColor: "#b39ddb",
    messages: [
      { id: 1, fromMe: true, text: "How are you?" },
      { id: 2, fromMe: false, text: "All good! Weekend plan?" }
    ]
  },
  {
    id: 5,
    name: "Roommate",
    lastMessage: "I paid the bill",
    avatarColor: "#ffcc80",
    messages: [
      { id: 1, fromMe: false, text: "Electricity bill came?" },
      { id: 2, fromMe: true, text: "Not yet." },
      { id: 3, fromMe: false, text: "I paid the bill" }
    ]
  },
  {
    id: 6,
    name: "Classmates",
    lastMessage: "Submit by tonight",
    avatarColor: "#a5d6a7",
    messages: [
      { id: 1, fromMe: false, text: "Lab record due date?" },
      { id: 2, fromMe: false, text: "Submit by tonight" }
    ]
  },
  {
    id: 7,
    name: "Mentor",
    lastMessage: "Good progress, keep it up",
    avatarColor: "#90caf9",
    messages: [
      { id: 1, fromMe: true, text: "Shared my project link." },
      { id: 2, fromMe: false, text: "Good progress, keep it up" }
    ]
  },
  {
    id: 8,
    name: "Gaming Squad",
    lastMessage: "Match at 10pm?",
    avatarColor: "#ffab91",
    messages: [
      { id: 1, fromMe: false, text: "Rank push tonight?" },
      { id: 2, fromMe: true, text: "Sure!" },
      { id: 3, fromMe: false, text: "Match at 10pm?" }
    ]
  },
  {
    id: 9,
    name: "Library",
    lastMessage: "Return book by Friday",
    avatarColor: "#ce93d8",
    messages: [{ id: 1, fromMe: false, text: "Reminder: Return book by Friday" }]
  },
  {
    id: 10,
    name: "Neighbour",
    lastMessage: "Thanks for the help",
    avatarColor: "#ffe082",
    messages: [
      { id: 1, fromMe: true, text: "Let me know if you need anything." },
      { id: 2, fromMe: false, text: "Thanks for the help" }
    ]
  }
];
