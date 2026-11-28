/* Projects data file.
   To add a project: copy one block, change the values, and save.
   - category: used by the filter buttons (the buttons are created automatically)
   - images: list of pictures shown in the details window (first one is the card picture unless "cover" is set)
   - link / linkLabel: leave link empty ("") to hide the button */
const PROJECTS = [
  {
    id: "mytask",
    title: "MyTask App",
    category: "UI/UX",
    tags: ["App", "Tasks", "Beginner project"],
    short: "An application for managing tasks and to-do lists.",
    description: "An application for managing tasks and to-do lists. Users can create, edit, and delete tasks, and mark them as completed. This was one of my first projects, which I made at the beginning as a beginner.",
    images: ["images/mytask-1.webp", "images/mytask-2.webp", "images/mytask-3.webp"],
    captions: ["Sign in", "Uncompleted tasks", "Completed tasks"],
    cover: 1,
    link: "",
    linkLabel: ""
  },
  {
    id: "space",
    title: "SPACE Website",
    category: "Web",
    tags: ["Website", "Quotes"],
    short: "A website that displays inspirational quotes.",
    description: "A website that displays inspirational quotes. Users can browse different quotes and even submit their own.",
    images: ["images/space1.png", "images/space2.png"],
    captions: ["SPACE Dark mode", "SPACE Light mode"],
    cover: 0,
    link: "https://space-b1oe.onrender.com/",
    linkLabel: "View on GitHub"
  },
  {
    id: "rukn",
    title: "Rukn (ركن)",
    category: "UI/UX",
    tags: ["Figma", "Mobile app", "Arabic"],
    short: "An app that helps students choose a quiet place to study.",
    description: "A mobile app design that helps students choose a quiet place to study. Users pick the quiet level they need and how long they will study, then browse libraries, halls and cafés with each place's quiet level, working hours and facilities. Designed in Figma.",
    images: ["images/welcome.png", "images/login.png", "images/main.png", "images/list.png", "images/details.png", "images/reservation.png" , "images/check.png"],
    captions: ["Welcome screen", "Login","Explore places" , "Choose quiet level and duration", "Place details", "Reserve a place", "Reservation confirmation"],
    cover: 3,
    link: "",
    linkLabel: "View on Figma"
  },
   {
    id: "study-planner",
    title: "Study Planner",
    category: "Web",
    tags: ["Website", "Tasks"],
    short: "A website for planning and organizing study sessions.",
    description: "A website for planning and organizing study sessions. Users can create study plans, set goals, and track their progress.",
    images: ["images/planner-1.webp", "images/planner-2.webp"],
    captions: ["Dark mode", "Light mode"],
    cover: 0,
    link: "https://eng1juri.github.io/Study-Planner/",
    linkLabel: "View on GitHub"
  }
];
