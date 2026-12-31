window.PHOTO_MEMORIES = [
  {
    filename: "img1.jpg",
    imagePath: "images/img1.jpg",
    heading: "Side by Side in the Sunshine",
    quote: "A simple moment feels warmer when it is shared with someone who matters.",
    description: "The two of you stand together outdoors in traditional outfits, framed by a bright open sky."
  },
  {
    filename: "img2.jpg",
    imagePath: "images/img2.jpg",
    heading: "A Moment of Quiet Grace",
    quote: "There is a calm kind of beauty in the everyday moments, when you are simply being yourself.",
    description: "A quiet indoor portrait, with a patterned outfit held out in a gentle pose."
  },
  {
    filename: "img3.jpg",
    imagePath: "images/img3.jpg",
    heading: "A Familiar Face",
    quote: "Even a quiet close-up can feel like a little reminder of how lovely it is to know you.",
    description: "A close selfie captures a relaxed moment and a blue floral outfit."
  },
  {
    filename: "img4.jpg",
    imagePath: "images/img4.jpg",
    heading: "A View Made Better Together",
    quote: "The carved stone makes a beautiful backdrop, but what stays with me is seeing us in the same frame.",
    description: "A close selfie together, with detailed stone architecture in the background."
  },
  {
    filename: "img5.jpg",
    imagePath: "images/img5.jpg",
    heading: "Drawn with Care",
    quote: "Carefully drawn lines can hold so much thought; this portrait feels like a keepsake made with care.",
    description: "A pencil portrait on paper, with a handwritten birthday wish above it."
  },
  {
    filename: "file_000000001df48208b4552a11191329a3.png",
    imagePath: "images/file_000000001df48208b4552a11191329a3.png",
    heading: "A Little Superhero Moment",
    quote: "Matching superhero hoodies, a playful pose, and a picture that brings a smile each time I see it.",
    description: "A mirror selfie together in matching Spider-Man-inspired hoodies."
  },
  {
    filename: "file_000000002eb47208b00444f72b655c78.png",
    imagePath: "images/file_000000002eb47208b00444f72b655c78.png",
    heading: "Under the Evening Lights",
    quote: "With the evening lights behind us, being side by side is the part I want to remember.",
    description: "The two of you stand together outdoors at dusk, with a large statue and distant hills behind you."
  },
  {
    filename: "IMG_20260321_211332_224.jpg",
    imagePath: "images/IMG_20260321_211332_224.jpg",
    heading: "A Peaceful Little Pause",
    quote: "A little greenery, a peaceful pause, and the quiet beauty of seeing you in your own world.",
    description: "A thoughtful portrait among lush green plants."
  },
  {
    filename: "IMG_20260505_221641_617.jpg",
    imagePath: "images/IMG_20260505_221641_617.jpg",
    heading: "A Birthday Wish in the Frame",
    quote: "A cake with a handwritten birthday wish in the frame—such a small detail can hold a lot of warmth.",
    description: "A birthday cake decorated with small hearts and the words “Happy Birthday.”"
  }
].map((memory, index) => ({
  ...memory,
  memoryNumber: String(index + 1).padStart(2, "0")
}));
