export interface HarryPotterItem {
  id: number;
  name: string;
  image: string;
  description: string;
  house: "Gryffindor" | "Slytherin" | "Ravenclaw" | "Neutral";
  colorClasses: {
    bg: string;
    border: string;
    text: string;
    glow: string;
  };
}

export const harryPotterItems: HarryPotterItem[] = [
  {
    id: 1,
    name: "Harry Potter",
    image: "/characters/harry.png",
    description: "The Boy Who Lived. Seeker and leader of Dumbledore's Army.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 2,
    name: "Hermione Granger",
    image: "/characters/hermione.png",
    description: "The brightest witch of her age. Always has a book and a plan.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 3,
    name: "Ron Weasley",
    image: "/characters/ron.png",
    description: "Loyal friend, chess master, and keeper of Gryffindor pride.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 4,
    name: "Draco Malfoy",
    image: "/characters/draco.png",
    description: "Slytherin seeker. Torn between his family legacy and his conscience.",
    house: "Slytherin",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#1A472A]/95 to-[#0A0C14]/95",
      border: "border-emerald-500/50",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    }
  },
  {
    id: 5,
    name: "Luna Lovegood",
    image: "/characters/luna.png",
    description: "Free-spirited Ravenclaw who sees the world's hidden magic.",
    house: "Ravenclaw",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#0E1A40]/95 to-[#0A0C14]/95",
      border: "border-sky-400/50",
      text: "text-sky-300",
      glow: "shadow-sky-500/20"
    }
  },
  {
    id: 6,
    name: "Ginny Weasley",
    image: "/characters/ginny.png",
    description: "Fierce chaser and key member of Dumbledore's Army.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 7,
    name: "Neville Longbottom",
    image: "/characters/neville.png",
    description: "Humble herbologist who found his courage to stand up to evil.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 8,
    name: "Albus Dumbledore",
    image: "/characters/dumbledore.png",
    description: "Hogwarts Headmaster, wielder of the Elder Wand, legendary wizard.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 9,
    name: "Severus Snape",
    image: "/characters/snape.png",
    description: "Potions Master, Defense teacher, and keeper of deep secrets.",
    house: "Slytherin",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#1A472A]/95 to-[#0A0C14]/95",
      border: "border-emerald-500/50",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    }
  },
  {
    id: 10,
    name: "Sirius Black",
    image: "/characters/sirius.png",
    description: "Harry's godfather. Escaped from Azkaban to protect his loved ones.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 11,
    name: "Remus Lupin",
    image: "/characters/lupin.png",
    description: "Beloved Defense Against the Dark Arts teacher and werewolf.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 12,
    name: "Rubeus Hagrid",
    image: "/characters/hagrid.png",
    description: "Keeper of Keys and Grounds. Has a deep love for magical creatures.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  },
  {
    id: 13,
    name: "Bellatrix Lestrange",
    image: "/characters/bellatrix.png",
    description: "Ruthless Death Eater. Notoriously loyal to the Dark Lord.",
    house: "Slytherin",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#1A472A]/95 to-[#0A0C14]/95",
      border: "border-emerald-500/50",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    }
  },
  {
    id: 14,
    name: "Lord Voldemort",
    image: "/characters/voldemort.png",
    description: "He-Who-Must-Not-Be-Named. Leader of the Death Eaters.",
    house: "Slytherin",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#1A472A]/95 to-[#0A0C14]/95",
      border: "border-emerald-500/50",
      text: "text-emerald-400",
      glow: "shadow-emerald-500/20"
    }
  },
  {
    id: 15,
    name: "Dobby",
    image: "/characters/dobby.png",
    description: "A free house-elf. Devoted protector and loyal friend of Harry Potter.",
    house: "Neutral",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#2E1B0E]/95 to-[#0A0C14]/95",
      border: "border-[#D4AF37]/45",
      text: "text-amber-300",
      glow: "shadow-amber-500/20"
    }
  },
  {
    id: 16,
    name: "Minerva McGonagall",
    image: "/characters/mcgonagall.png",
    description: "Transfiguration Professor, Deputy Headmistress, and fierce protector.",
    house: "Gryffindor",
    colorClasses: {
      bg: "bg-gradient-to-br from-[#740001]/95 to-[#2E1B0E]/95",
      border: "border-[#D4AF37]/50",
      text: "text-[#D4AF37]",
      glow: "shadow-[#D4AF37]/20"
    }
  }
];
