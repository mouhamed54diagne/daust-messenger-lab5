export type Contact = {
  id: string;
  name: string;
  program: string;
};

export type Message = {
  id: string;
  text: string;
  sent: boolean;
  time: string;
};

export const CONTACTS: Contact[] = [
  { id: "c1", name: "Awa Diop", program: "Computer Science" },
  { id: "c2", name: "Mamadou Sy", program: "Electrical Engineering" },
  { id: "c3", name: "Fatou Ndiaye", program: "Computer Science" },
  { id: "c4", name: "Ibrahima Fall", program: "Mechanical Engineering" },
  { id: "c5", name: "Aminata Ba", program: "Computer Science" },
  { id: "c6", name: "Ousmane Diallo", program: "Electrical Engineering" },
  { id: "c7", name: "Khady Sow", program: "Computer Science" },
  { id: "c8", name: "Cheikh Gueye", program: "Mechanical Engineering" },
  { id: "c9", name: "Mariama Sy", program: "Cybersecurity" },
  { id: "c10", name: "Modou Sarr", program: "Data Science" },
];

export const INITIAL_MESSAGES: Message[] = [
  { id: "m1", text: "Hi! Did you try the Favourites tab?", sent: false, time: "10:12" },
  { id: "m2", text: "Yes! Context + useReducer works cleanly.", sent: true, time: "10:13" },
  { id: "m3", text: "Even the dark mode switcher updates every screen!", sent: false, time: "10:14" },
];
