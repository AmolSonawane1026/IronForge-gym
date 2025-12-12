import { Program, Trainer, BlogPost, Testimonial, PricingPlan } from './types';

export const programs: Program[] = [
  { 
    id: 1, 
    title: 'Functional Strength', 
    shortDescription: 'Build real-world strength through compound movements.', 
    fullDescription: 'Our Functional Strength program is designed to forge a body that performs as well as it looks. Focusing on compound movements like squats, deadlifts, and overhead presses, combined with dynamic functional patterns, this program improves your everyday resilience. You will not just lift heavy; you will move better, feel stronger, and reduce injury risk. Perfect for those who want practical power.',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop', 
    difficulty: 'Advanced',
    schedule: ['Mon 18:00', 'Wed 18:00', 'Fri 07:00'],
    features: ['Barbell Mastery', 'Kettlebell Dynamics', 'Core Stability', 'Mobility Work'],
    intensity: 'High'
  },
  { 
    id: 2, 
    title: 'Cardio Kickboxing', 
    shortDescription: 'High-energy martial arts inspired workout.', 
    fullDescription: 'Ignite your metabolism and torch calories with our high-octane Cardio Kickboxing. This non-contact class blends martial arts techniques with fast-paced cardio. Punch, kick, and strike your way to superior endurance and coordination. It is stress relief and fitness rolled into one explosive session.',
    image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1469&auto=format&fit=crop', 
    difficulty: 'Intermediate',
    schedule: ['Tue 19:00', 'Thu 19:00', 'Sat 10:00'],
    features: ['Endurance Building', 'Coordination', 'Stress Relief', 'Full Body Tone'],
    intensity: 'High'
  },
  { 
    id: 3, 
    title: 'Yoga Flow', 
    shortDescription: 'Restore balance and improve flexibility.', 
    fullDescription: 'Find your center in the chaos. Our Yoga Flow sessions focus on breath, alignment, and fluid movement. Whether you are recovering from a heavy lift day or seeking mental clarity, this program enhances flexibility, reduces muscle tension, and promotes deep mental focus. Suitable for all levels.',
    image: 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?q=80&w=1469&auto=format&fit=crop', 
    difficulty: 'Beginner',
    schedule: ['Mon 07:00', 'Wed 07:00', 'Sun 09:00'],
    features: ['Flexibility', 'Mindfulness', 'Recovery', 'Balance'],
    intensity: 'Low'
  },
  { 
    id: 4, 
    title: 'Powerlifting Elite', 
    shortDescription: 'Focus on the big three: Squat, Bench, Deadlift.', 
    fullDescription: 'Join the ranks of the strongest. Powerlifting Elite is a specialized program dedicated to increasing your 1-rep max in the squat, bench press, and deadlift. Under the guidance of competitive powerlifting coaches, you will refine your technique, follow periodized strength cycles, and shatter your personal records.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop', 
    difficulty: 'Advanced',
    schedule: ['Tue 18:00', 'Thu 18:00', 'Sat 14:00'],
    features: ['1RM Testing', 'Technique Analysis', 'Peaking Programs', 'Accessory Work'],
    intensity: 'Extreme'
  },
  { 
    id: 5, 
    title: 'Zumba Dance', 
    shortDescription: 'Fun, rhythmic cardio dance party.', 
    fullDescription: 'Ditch the workout, join the party. Zumba mixes low-intensity and high-intensity moves for an interval-style, calorie-burning dance fitness party. Once the Latin and World rhythms take over, you will see why Zumba Fitness classes are often called exercise in disguise. Great for cardio and coordination.',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=1470&auto=format&fit=crop', 
    difficulty: 'Beginner',
    schedule: ['Wed 17:00', 'Fri 17:00'],
    features: ['Rhythm & Dance', 'Cardio', 'Social Atmosphere', 'Mood Boosting'],
    intensity: 'Medium'
  },
  { 
    id: 6, 
    title: 'HIIT Blast', 
    shortDescription: 'Maximum calorie burn in minimum time.', 
    fullDescription: 'Efficiency is the name of the game. HIIT Blast utilizes short bursts of intense exercise alternated with low-intensity recovery periods. This scientifically proven training method keeps your heart rate up and burns more fat in less time. Be prepared to sweat, gasp, and conquer.',
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1450&auto=format&fit=crop', 
    difficulty: 'Intermediate',
    schedule: ['Mon 06:00', 'Wed 06:00', 'Fri 06:00'],
    features: ['Metabolic Conditioning', 'Fat Loss', 'Explosive Power', 'Time Efficient'],
    intensity: 'High'
  },
  { 
    id: 7, 
    title: 'CrossFit WOD', 
    shortDescription: 'Constantly varied functional movements.', 
    fullDescription: 'The sport of fitness. Our CrossFit program incorporates elements from high-intensity interval training, Olympic weightlifting, plyometrics, powerlifting, gymnastics, girevoy sport, calisthenics, strongman, and other exercises. Every day is a new challenge (WOD) designed to test your physical prowess.',
    image: 'https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop', 
    difficulty: 'Advanced',
    schedule: ['Daily 05:00', 'Daily 12:00', 'Daily 17:30'],
    features: ['Olympic Lifting', 'Gymnastics', 'Community Competition', 'Scalable Workouts'],
    intensity: 'Extreme'
  },
   { 
    id: 8, 
    title: 'Mobility & Rehab', 
    shortDescription: 'Injury prevention and movement quality.', 
    fullDescription: 'Longevity is key. This class focuses on joint health, tissue quality, and movement mechanics. Ideal for recovering athletes or anyone wanting to move pain-free. We use foam rollers, lacrosse balls, and distraction bands to unglue stiff muscles and optimize your range of motion.',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1469&auto=format&fit=crop', 
    difficulty: 'Beginner',
    schedule: ['Tue 08:00', 'Thu 08:00'],
    features: ['Joint Health', 'Injury Prevention', 'Post-Rehab', 'Stretching'],
    intensity: 'Low'
  }
];

export const trainers: Trainer[] = [
  { id: 1, name: "Alex Drago", specialty: "CrossFit Master", image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=687&auto=format&fit=crop" },
  { id: 2, name: "Sarah Connor", specialty: "HIIT Specialist", image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=687&auto=format&fit=crop" },
  { id: 3, name: "Mike Tyson", specialty: "Boxing Coach", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=687&auto=format&fit=crop" },
  { id: 4, name: "Elena Fisher", specialty: "Yoga Instructor", image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=687&auto=format&fit=crop" },
  { id: 5, name: "David Goggins", specialty: "Endurance", image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop" },
  { id: 6, name: "Ronda Rousey", specialty: "MMA", image: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?q=80&w=700&auto=format&fit=crop" },
  { id: 7, name: "Arnold S.", specialty: "Bodybuilding", image: "https://images.unsplash.com/photo-1577221084712-45b0445d2b00?q=80&w=698&auto=format&fit=crop" },
  { id: 8, name: "Katrina W.", specialty: "Pilates", image: "https://images.unsplash.com/photo-1518310383802-640c2de311b2?q=80&w=1470&auto=format&fit=crop" }
];

export const blogPosts: BlogPost[] = [
  { 
    id: 1, 
    title: "The Science of Hypertrophy", 
    excerpt: "Understanding the mechanisms behind muscle growth is key to efficient training.", 
    content: "Muscle hypertrophy is the adaptation characterized by an increase in size of skeletal muscle fibers...",
    date: "Oct 12, 2024", 
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop", 
    category: "Training",
    author: "Dr. A. Schwarzenegger"
  },
  { 
    id: 2, 
    title: "Nutrition for Peak Performance", 
    excerpt: "Fueling your body correctly can double your results. Here is what the pros eat.", 
    content: "Macro-nutrients are the cornerstone of any performance diet. Understanding protein synthesis...",
    date: "Oct 08, 2024", 
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1453&auto=format&fit=crop", 
    category: "Nutrition",
    author: "Nutritionist Jane"
  },
  { 
    id: 3, 
    title: "Recovery: The Missing Link", 
    excerpt: "Why sleep and active recovery are just as important as the workout itself.", 
    content: "You do not grow in the gym; you grow while you sleep. Recovery protocols...",
    date: "Sep 25, 2024", 
    image: "https://images.unsplash.com/photo-1544367563-121955377d68?q=80&w=1500&auto=format&fit=crop", 
    category: "Wellness",
    author: "Coach Carter"
  },
  {
    id: 4,
    title: "Deadlift Mistakes to Avoid",
    excerpt: "Save your back and lift more weight by fixing these common form errors.",
    content: "The deadlift is the king of lifts, but it can also be the most dangerous if performed incorrectly...",
    date: "Sep 15, 2024",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop",
    category: "Technique",
    author: "Alex Drago"
  },
  {
    id: 5,
    title: "Supplements 101",
    excerpt: "What do you really need? Creatine, Whey, BCAAs - we break it down.",
    content: "The supplement industry is vast and confusing. Let's stick to the science-backed essentials...",
    date: "Sep 10, 2024",
    image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop",
    category: "Nutrition",
    author: "Nutritionist Jane"
  },
  {
    id: 6,
    title: "Mental Toughness in Sports",
    excerpt: "Training your mind is just as important as training your body.",
    content: "When the body wants to quit, the mind must take over. Psychological resilience is...",
    date: "Aug 28, 2024",
    image: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1469&auto=format&fit=crop",
    category: "Mindset",
    author: "David Goggins"
  }
];

export const pricingPlans: PricingPlan[] = [
  {
    id: 1,
    name: 'Day Pass',
    price: '25',
    period: 'per day',
    features: ['Access to gym floor', 'Locker room access', '1 Group Class included', 'Towel Service'],
    highlight: false,
    description: 'Perfect for travelers or those wanting to try us out.'
  },
  {
    id: 2,
    name: 'Monthly Pro',
    price: '89',
    period: 'per month',
    features: ['24/7 Access', 'Unlimited Group Classes', '1 Personal Training Session', 'Sauna Access', 'Nutrition Guide'],
    highlight: true,
    description: 'The standard for committed athletes.'
  },
  {
    id: 3,
    name: 'Annual Elite',
    price: '899',
    period: 'per year',
    features: ['All Monthly Pro benefits', 'Free Merchandise Pack', 'Priority Class Booking', 'Guest Privileges', 'Private Locker', 'Monthly Body Composition'],
    highlight: false,
    description: 'Ultimate commitment, ultimate rewards.'
  }
];
