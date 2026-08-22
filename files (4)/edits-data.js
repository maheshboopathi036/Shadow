/*
  ============================================================
  MY EDITS — DATA FILE
  ============================================================
  This is the ONLY file you need to touch to add a new video
  to your "My Edits" gallery. No coding needed.

  HOW TO ADD A VIDEO FROM GOOGLE DRIVE (what you're using now)
  1. Upload your video to the "Edit" Drive folder.
  2. IMPORTANT: right-click the file → Share → set General
     access to "Anyone with the link" (role: Viewer). Without
     this the video/thumbnail will show blank or "no access"
     once the site is published — Drive blocks embeds by
     default until you do this.
  3. Copy the file's ID from its share link:
     https://drive.google.com/file/d/THIS_PART_IS_THE_ID/view
  4. Copy one of the blocks below, paste it above the closing
     "]" at the bottom of the EDITS array, and set driveId to
     that ID.
  (YouTube works the same way — use youtubeId instead of
  driveId, taken from youtube.com/watch?v=THIS_PART.)

  RULES:
  - category must be one of: cinematic, movie, reels, motion, color
    (controls which filter tab the card shows up under).
  - Save the file and refresh the website — that's it.
  ============================================================
*/

const EDITS = [
  {
    title: "Kaththi — Movie Cut",
    category: "movie",
    categoryLabel: "Movie Edits",
    description: "Replace with a short line about this edit — the mood, the story, the client.",
    software: "Premiere Pro · DaVinci Resolve",
    driveId: "1l6V7BRgKw29FRt5yMb4MX-Asd-b9XHFa"
  },
  {
    title: "MS Dhoni — Movie Cut",
    category: "movie",
    categoryLabel: "Movie Edits",
    description: "Replace with a short line about this edit — the mood, the story, the client.",
    software: "Premiere Pro · DaVinci Resolve",
    driveId: "1OSEWe2SOaaPNnJQZM0cUgnNs5cmJ2Rh7"
  },
  {
    title: "Soorarai Pottru — Cut",
    category: "movie",
    categoryLabel: "Movie Edits",
    description: "Replace with a short line about this edit — the mood, the story, the client.",
    software: "Premiere Pro · DaVinci Resolve",
    driveId: "1Pb_LDXdivHvfCXW0Yl7Ny4TgISdnJmuG"
  },
  {
    title: "Pro Editors Club",
    category: "cinematic",
    categoryLabel: "Cinematic",
    description: "Replace with a short line about this edit — the mood, the story, the client.",
    software: "Premiere Pro · After Effects",
    driveId: "1ptMxqF1DqDG-CDSyTbgKhu8lQvY7m3oo"
  },
  {
    title: "Sarpatta Parambarai — Edit",
    category: "movie",
    categoryLabel: "Movie Edits",
    description: "Replace with a short line about this edit — the mood, the story, the client.",
    software: "Premiere Pro · DaVinci Resolve",
    driveId: "1-Joi5FQVgG9YvMOvZNeshxppSuBnAbIB"
  }

  /* Add your next edit below, e.g.:
  {
    title: "New Reel",
    category: "reels",
    categoryLabel: "Reels",
    description: "Short line about this edit.",
    software: "CapCut",
    driveId: "PASTE_DRIVE_FILE_ID_HERE"
  }
  */
];
