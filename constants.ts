import {
  Character,
  SymbolInfo,
  Theme,
  Scene,
  StealData,
  ReadingCompQuestion,
  GameData,
  MagicSentenceFocusArea,
} from './types';

// CHARACTERS
export const CHARACTERS: Character[] = [
  {
    name: 'Willy Loman',
    description:
      "An aging, traveling salesman who is disillusioned with his life and the American Dream. He often slips into flashbacks and daydreams about the past.",
  },
  {
    name: 'Linda Loman',
    description:
      "Willy's loyal and loving wife. She is emotionally strong and fiercely protective of Willy, even as she recognizes his flaws and desperation.",
  },
  {
    name: 'Biff Loman',
    description:
      "Willy's 34-year-old son. Once a high school football star, he has struggled to find a stable career and feels immense pressure from his father.",
  },
  {
    name: 'Happy Loman',
    description:
      "Willy's younger son. He works in a department store and embodies many of Willy's worst traits, including his womanizing and exaggerated sense of self-importance.",
  },
  {
    name: 'Charley',
    description:
      "The Lomans' neighbor. He is a successful businessman who is practical and kind, often lending Willy money and offering him a job.",
  },
  {
    name: 'Bernard',
    description:
      "Charley's son and a childhood friend of Biff. Unlike Biff, Bernard was studious and has become a very successful lawyer.",
  },
  {
    name: 'Ben',
    description:
      "Willy's deceased older brother, who represents the traditional, ruthless path to success. He appears in Willy's daydreams as a symbol of missed opportunity.",
  },
];

// SYMBOLS
export const SYMBOLS: SymbolInfo[] = [
  {
    name: 'Seeds',
    description:
      "Representing Willy's desperate attempt to leave a tangible legacy and find nourishment for his family and himself. His planting is a futile effort to grow something real in a life built on illusions.",
  },
  {
    name: 'Stockings',
    description:
      "A symbol of Willy's infidelity and betrayal. Linda mends her old stockings, while Willy gives new ones to his mistress. The sight of Linda mending them fills Willy with guilt.",
  },
  {
    name: 'The Flute',
    description:
      "The music of the flute that opens and closes the play represents Willy's father and a past that was simpler and more connected to nature. It is a sound of nostalgia and lost dreams.",
  },
  {
    name: 'The Car',
    description:
      "The car is a symbol of Willy's career as a traveling salesman and his supposed mobility and freedom. However, it also becomes a tool of his final, tragic escape.",
  },
];

// THEMES
export const THEMES: Theme[] = [
  {
    name: 'The American Dream',
    description:
      "The play critiques the idea that anyone can achieve financial success and material wealth through hard work and determination. Willy Loman's tragic pursuit of this dream, and his ultimate failure, exposes its flaws and the pressure it puts on individuals.",
  },
  {
    name: 'Betrayal',
    description:
      "Betrayal is a central theme, from Willy's affair which betrays Linda's love, to Biff feeling betrayed by Willy's hypocrisy. Willy also feels betrayed by the company he dedicated his life to and by his sons for not living up to his expectations.",
  },
  {
    name: 'Family & Father-Son Relationships',
    description:
      "The complex and strained relationships between Willy, Biff, and Happy are at the heart of the play. It explores themes of expectation, disappointment, and the difficulty of communicating love and an authentic self within a family.",
  },
  {
    name: 'Nature vs. The City',
    description:
      'Willy fantasizes about a life in the country, planting seeds and building with his hands. This contrasts sharply with his reality in a cramped, urban environment, symbolizing the conflict between his authentic desires and the artificial values of his society.',
  },
];

export const MAGIC_SENTENCE_FOCUS_AREAS: MagicSentenceFocusArea[] = [
  {
    id: 'focus-area-1',
    title: 'Focus Area 1: The Setting as a Trap',
    techniques: ['Symbolism', 'Imagery', 'Juxtaposition', 'Connotation'],
    textEvidence: [
      "Before us is the Salesman's house. We are aware of towering, angular shapes behind it, surrounding it on all sides.",
      "the surrounding area shows an angry glow of orange.",
      "we see a solid vault of apartment houses around the small, fragile-seeming home.",
      "The way they boxed us in here. Bricks and windows, windows and bricks.",
      "The grass don't grow any more, you can't raise a carrot in the back yard."
    ],
    modelSentences: [
      "Arthur Miller employs suffocating visual imagery to illustrate how the American Dream has become a nightmare, trapping the 'fragile' Loman family inside a 'vault' of 'bricks and windows'."
    ]
  },
  {
    id: 'focus-area-2',
    title: "Focus Area 2: Willy's Mental State",
    techniques: ['Contradiction', 'Dialogue', 'Flashback', 'Characterization'],
    textEvidence: [
      "I'm tired to the death.",
      "I suddenly couldn't drive any more... I can't seem to keep my mind to it.",
      "I have such thoughts, I have such strange thoughts.",
      "Biff is a lazy bum! ... he's not lazy.",
      "He forgets opening the windshield and drifts into a memory of his 1928 Chevvy."
    ],
    modelSentences: [
      "Arthur Miller uses Willy's contradictory dialogue to reveal his profound mental confusion and his desperate need to see Biff as both a failure ('a lazy bum') and a success ('he's not lazy')."
    ]
  },
  {
    id: 'focus-area-3',
    title: 'Focus Area 3: The "Lost" Sons (Biff & Happy)',
    techniques: ['Internal Conflict', 'Characterization', 'Dialogue'],
    textEvidence: [
      "(Biff) \"I don't know what I'm supposed to want.\"",
      "(Biff) \"To suffer fifty weeks of the year for the sake of a two-week vacation, when all you really desire is to be outdoors...\"",
      "(Biff) \"...everytime I come back here I know that all I've done is to waste my life.\"",
      "(Happy) \"I don't know what the hell I'm workin' for.\"",
      "(Happy) \"My own apartment, a car, and plenty of women. And still, goddammit, I'm lonely.\""
    ],
    modelSentences: [
      "Arthur Miller explores the deep internal conflict of Happy to criticize a society where achieving the supposed dream of an 'apartment, a car, and plenty of women' only leaves them feeling 'lonely' and unfulfilled.",
      "Arthur Miller utilizes the juxtaposition of Biff's desire for the outdoors with Happy's desire for professional status to expose how both sons are equally 'lost' and unfulfilled, proving that neither the rejection of the American Dream nor the pursuit of it has led to contentment.",
      "Arthur Miller employs confessional dialogue to demonstrate that both sons are 'lost', as Biff feels he has 'wasted' his life while Happy admits 'I don't know what the hell I'm workin' for'."
    ]
  },
  {
    id: 'focus-area-4',
    title: "Focus Area 4: Linda's Description and Interaction",
    techniques: ['Characterization', 'Dialogue', 'Diction'],
    textEvidence: [
      "Most often jovial, she has developed an iron repression of her exceptions to Willy's behavior - she more than loves him, she admires him...",
      "...as though his mercurial nature, his temper, his massive dreams and little cruelties, served her only as sharp reminders of the turbulent longings within him...",
      "\"Oh. Maybe it was the steering again.\"",
      "\"Well, you'll just have to take a rest, Willy, you can't continue this way.\"",
      "(with infinite patience): \"They're all open, dear.\""
    ],
    modelSentences: [
      "Arthur Miller utilizes diction (words like \"resigned\" and \"infinite patience\") to reveal Linda's role as Willy's primary support, showing she must absorb his 'massive dreams and little cruelties' with an 'iron repression' to maintain the family's stability."
    ]
  },
  {
    id: 'focus-area-5',
    title: 'Focus Area 5: The Recurring Sound of the Flute',
    techniques: ['Motif (a recurring sound/symbol)', 'Auditory Imagery', 'Symbolism'],
    textEvidence: [
      "A melody is heard, played upon a flute. It is small and fine, telling of grass and trees and the horizon.",
      "From the right, Willy Loman, the Salesman, enters... The flute plays on. He hears but is not aware of it.",
      "(He breaks off in amazement and fright as the flute is heard distantly.)"
    ],
    modelSentences: [
      "Arthur Miller uses the symbolic flute music to highlight the stark contrast between the natural, open world Willy craves ('grass and trees and the horizon') and the oppressive, 'boxed in' reality of his life."
    ]
  },
  {
    id: 'focus-area-6',
    title: "Focus Area 6: Happy's Dialogue",
    techniques: ['Irony', 'Characterization', 'Dialogue'],
    textEvidence: [
      "All I can do now is wait for the merchandise manager to die.",
      "I mean I can outbox, outrun, and outlift anybody in that store, and I have to take orders from those common, petty sons-of-bitches...",
      "...maybe I just have an overdeveloped sense of competition or something, but I went and ruined her...",
      "And to top it all, I go to their weddings!"
    ],
    modelSentences: [
      "Arthur Miller uses Happy's boastful dialogue to expose his deep-seated insecurity, revealing that his need to 'ruin' his superiors' fiancées is a pathetic attempt to gain the power he lacks in his professional life."
    ]
  }
];

// --- ACT 1, SCENE 1 ---
const ACT1_SCENE1_STEAL: StealData = {
  characters: [
    { 
      character: 'Willy Loman', 
      categories: [
        { category: 'Speech', sentence: 'He says, "I’m tired to the death," showing he is ___.', answer: 'Exhausted' },
        { category: 'Actions', sentence: "He can't keep the car on the road, showing he is mentally ___.", answer: 'Distracted' },
        { category: 'Thoughts', sentence: 'He drifts into daydreams about Biff\'s high school days, showing he is ___.', answer: 'Nostalgic' }
      ] 
    },
    { 
      character: 'Linda Loman', 
      categories: [
        { category: 'Actions', sentence: 'Despite Willy\'s difficult mood, she remains by his side, showing she is fiercely ___.', answer: 'Loyal' },
        { category: 'Speech', sentence: 'She encourages him to ask for a New York job, showing she is ___.', answer: 'Supportive' },
        { category: 'Effect on others', sentence: 'She carefully calculates his commission from the trip, showing she is ___.', answer: 'Pragmatic' }
      ] 
    },
  ],
  options: ['Exhausted', 'Loyal', 'Distracted', 'Supportive', 'Angry', 'Hopeful', 'Annoyed', 'Careless', 'Nostalgic', 'Pragmatic', 'Aggressive', 'Joyful'],
};
const ACT1_SCENE1_READING_COMP: ReadingCompQuestion[] = [
  {
    question: 'Why did Willy Loman return home early from his sales trip?',
    options: [
      { text: 'He made a big sale and finished his work.', isCorrect: false, feedback: "Not quite. Willy's sales have been very poor recently." },
      { text: 'He forgot his sample case at home.', isCorrect: false, feedback: 'Think about his mental state. Was it something physical he forgot?' },
      { text: 'His car ran out of gas.', isCorrect: false, feedback: 'His car was working, but his mind was not.' },
      { text: 'He kept driving off the road and was too exhausted to continue.', isCorrect: true },
    ],
    explanation: 'Willy tells Linda he couldn\'t concentrate on driving and nearly hit a child. This shows his mental exhaustion and distress at the start of the play.',
  },
  {
    question: "What is Linda's reaction to Willy's return and his state of mind?",
    options: [
        { text: 'She is angry that he did not finish his sales trip.', isCorrect: false, feedback: 'Linda is rarely angry with Willy, especially when he is struggling.' },
        { text: 'She is concerned and gentle, trying to soothe him.', isCorrect: true },
        { text: 'She ignores him and focuses on her own tasks.', isCorrect: false, feedback: 'Linda is very attentive to Willy and his needs.' },
        { text: 'She immediately calls their sons for help.', isCorrect: false, feedback: 'She tries to handle the situation herself first before involving Biff and Happy.' },
    ],
    explanation: 'Linda consistently shows patience and concern for Willy. She offers him comfort and tries to understand what happened on the road, highlighting her role as his emotional support.',
  }
];
const ACT1_SCENE1_GAME_DATA: GameData = {
  prompts: [
    { text: "These structures surround the Loman home, making it feel 'boxed in'.", answer: 'Towering, angular shapes' },
    { text: "This instrument's melody tells of 'grass and trees,' symbolizing a lost connection to nature.", answer: 'The Flute' },
    { text: "The Loman home is described with this word, symbolizing the family's vulnerability.", answer: 'Fragile' },
    { text: "The 'angry glow' surrounding the area is this color, suggesting conflict.", answer: 'Orange' },
    { text: "The stage directions describe the apartment houses as a 'solid vault,' creating a feeling of being ___.", answer: 'Trapped' },
    { text: "The flute music represents Willy's connection to his father and ___.", answer: 'The Past' },
  ],
  options: ['Towering, angular shapes', 'The Flute', 'Fragile', 'Orange', 'Trapped', 'The Past', 'The City', 'Success'],
};

// --- ACT 1, SCENE 2 ---
const ACT1_SCENE2_STEAL: StealData = {
    characters: [
      { 
        character: 'Willy Loman', 
        categories: [
          { category: 'Thoughts', sentence: "He praises Biff's potential then calls him a 'lazy bum,' showing he is ___.", answer: 'Contradictory' },
          { category: 'Speech', sentence: "He complains about being 'boxed in' by apartments, revealing his feeling of being ___.", answer: 'Trapped' },
          { category: 'Actions', sentence: 'He struggles to plant seeds in his dark yard, showing his desire for something ___.', answer: 'Tangible' }
        ] 
      }
    ],
    options: ['Contradictory', 'Trapped', 'Hopeful', 'Calm', 'Proud', 'Consistent', 'Peaceful', 'Tangible', 'Spacious'],
};
const ACT1_SCENE2_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "In his monologue, what does Willy complain about regarding his home and neighborhood?",
    options: [
      { text: 'The neighbors are too loud and disrespectful.', isCorrect: false, feedback: "While he has issues with his neighbors, his main complaint is more symbolic." },
      { text: 'He feels boxed in by the apartment buildings that have sprung up around them.', isCorrect: true },
      { text: 'The house is too old and needs too many repairs.', isCorrect: false, feedback: "He does make repairs, but his frustration is about the changing environment." },
      { text: 'He is proud of the additions he has made to the house.', isCorrect: false, feedback: "While he is proud of his handiwork, his main focus in the monologue is frustration." },
    ],
    explanation: 'Willy complains that "the sky is blocked out" and "the grass don\'t grow," symbolizing how the urban world has suffocated his dreams and his connection to nature.',
  },
  {
    question: "How does Willy contradict himself when talking about Biff in this scene?",
    options: [
      { text: 'He says Biff is hard-working, then says he never holds a job.', isCorrect: true },
      { text: 'He says Biff is good at math, then complains about his grades.', isCorrect: false, feedback: 'Willy is more concerned with Biff\'s personality than his grades in this scene.' },
      { text: 'He says Biff is shy, then says he is popular.', isCorrect: false, feedback: 'Willy consistently views Biff as having "personal attractiveness."' },
      { text: 'He says Biff should be a salesman, then tells him to work on a farm.', isCorrect: false, feedback: 'While this conflict exists, in this specific scene he calls Biff both a "lazy bum" and a hard worker.' },
    ],
    explanation: "Willy's internal conflict is on full display as he praises Biff's work ethic on the farm, then immediately undercuts it by calling him lazy for not pursuing a traditional career. This highlights Willy's confusing and contradictory expectations.",
  }
];
const ACT1_SCENE2_GAME_DATA: GameData = {
    prompts: [
        { text: "Willy says I am lost, despite having so much 'personal attractiveness.'", answer: 'Biff Loman' },
        { text: "Who complains that 'the sky is blocked out'?", answer: 'Willy Loman' },
        { text: "I am the younger brother, often trying to get my father's attention.", answer: 'Happy Loman' },
        { text: "Willy tries to plant these in his garden, seeking a tangible legacy.", answer: 'Seeds' },
        { text: "I am Willy's wife, who he has a contradictory conversation with about Biff.", answer: 'Linda Loman' },
    ],
    options: ['Biff Loman', 'Happy Loman', 'Willy Loman', 'Bernard', 'Linda Loman', 'The Car', 'Seeds', 'The Flute'],
};

// --- ACT 1, SCENE 3 ---
const ACT1_SCENE3_STEAL: StealData = {
  characters: [
    { 
      character: 'Biff Loman', 
      categories: [
        { category: 'Speech', sentence: 'He talks about feeling like a "farm hand," suggesting he is ___.', answer: 'Unfulfilled' },
        { category: 'Actions', sentence: 'He plans to ask his old boss for money, showing he is still somewhat ___.', answer: 'Optimistic' },
        { category: 'Thoughts', sentence: 'He recognizes that working in an office is a "slow death," showing he is ___.', answer: 'Self-aware' }
      ] 
    },
    { 
      character: 'Happy Loman', 
      categories: [
        { category: 'Speech', sentence: 'He admits to being lonely despite his success with women, showing he is ___.', answer: 'Insecure' },
        { category: 'Thoughts', sentence: "He thinks about getting married but continues his shallow lifestyle, showing he is ___.", answer: 'Irresolute' },
        { category: 'Actions', sentence: 'He constantly tries to get his brother\'s approval, showing a need for ___.', answer: 'Validation' }
      ] 
    },
  ],
  options: ['Unfulfilled', 'Insecure', 'Optimistic', 'Irresolute', 'Successful', 'Content', 'Confident', 'Lazy', 'Self-aware', 'Validation', 'Arrogant'],
};
const ACT1_SCENE3_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "What is Biff's plan to try and change his life?",
    options: [
      { text: 'To ask his former employer, Bill Oliver, for a loan to start a ranch.', isCorrect: true },
      { text: 'To move back home and help his father with his sales route.', isCorrect: false, feedback: "Biff wants to escape the life his father leads, not join it." },
      { text: 'To confront Willy about his past failures.', isCorrect: false, feedback: "The confrontation comes later; right now, he's focused on a business plan." },
      { text: 'To travel the world and find adventure.', isCorrect: false, feedback: 'That reflects his past, but his current plan is more about settling down.' },
    ],
    explanation: "Biff plans to visit Bill Oliver to get a loan, hoping to buy a ranch. This represents his attempt to find a path that is both financially viable and personally fulfilling.",
  },
  {
    question: "Which of the following best describes Happy's attitude towards his own life?",
    options: [
      { text: 'He is deeply content and proud of his accomplishments.', isCorrect: false, feedback: 'He expresses a lot of dissatisfaction and loneliness.' },
      { text: 'He is outwardly successful but feels empty and unfulfilled.', isCorrect: true },
      { text: 'He is ambitious and wants to become the top executive at his company.', isCorrect: false, feedback: 'While he wants success, he seems more focused on pleasure-seeking than true ambition.' },
      { text: 'He is resentful of Biff and wants to see him fail.', isCorrect: false, feedback: 'Happy seems to admire Biff and wants to team up with him.' },
    ],
    explanation: "Happy admits to his loneliness and the hollowness of his lifestyle (taking girls out, sleeping with his bosses' partners), despite having an apartment, a car, and women. This shows a deep sense of dissatisfaction beneath his confident exterior.",
  }
];
const ACT1_SCENE3_GAME_DATA: GameData = {
  prompts: [
    { text: "I'm Biff's old boss, who he plans to ask for a loan.", answer: 'Bill Oliver' },
    { text: 'I am the younger brother who works in a department store.', answer: 'Happy Loman' },
    { text: "Who says: '...every time I come back here I know that all I've done is waste my life.'?", answer: 'Biff Loman' },
    { text: "I feel like a 'farm hand' and am unfulfilled by my life.", answer: 'Biff Loman' },
    { text: "I admit to being lonely and taking my bosses' fiancées out.", answer: 'Happy Loman' },
    { text: "Biff and I propose a business idea together.", answer: 'Happy Loman' },
  ],
  options: ['Bill Oliver', 'Happy Loman', 'Biff Loman', 'Willy Loman', 'Charley', 'Ben', 'Linda Loman', 'Bernard'],
};

// --- ACT 1, SCENE 4 ---
const ACT1_SCENE4_STEAL: StealData = {
    characters: [
        { 
          character: 'Willy Loman', 
          categories: [
            { category: 'Speech', sentence: 'He tells his sons "Be liked and you will never want," making him seem ___.', answer: 'Superficial' },
            { category: 'Actions', sentence: "He encourages Biff's theft of a football, suggesting his moral compass is ___.", answer: 'Flawed' },
            { category: 'Effect on others', sentence: 'He makes Bernard feel small for being studious, showing Willy\'s ___ values.', answer: 'Misguided' }
          ] 
        },
        { 
          character: 'Bernard', 
          categories: [
            { category: 'Actions', sentence: 'He warns Biff about failing math, showing he is ___.', answer: 'Conscientious' },
            { category: 'Speech', sentence: 'He warns that the teacher "is gonna flunk" Biff, showing he is ___.', answer: 'Worried' }
          ] 
        },
    ],
    options: ['Superficial', 'Conscientious', 'Flawed', 'Angry', 'Humble', 'Strict', 'Careless', 'Misguided', 'Worried', 'Helpful'],
};
const ACT1_SCENE4_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "What is the primary piece of advice Willy gives to his teenage sons in the flashback?",
    options: [
      { text: 'To work hard in school to get good grades.', isCorrect: false, feedback: "No, he dismisses Bernard's academic concerns." },
      { text: 'To be well-liked and have personal charm.', isCorrect: true },
      { text: 'To save money and be frugal.', isCorrect: false, feedback: "Willy's philosophy is about popularity, not careful financial planning." },
      { text: 'To always be honest in business dealings.', isCorrect: false, feedback: 'Willy actually encourages Biff\'s theft, suggesting his views on honesty are complicated.'},
    ],
    explanation: 'Willy believes that being "well-liked" is the key to success in the business world, a core tenet of his flawed version of the American Dream.',
  },
  {
    question: "How does Willy react when he finds out Biff stole a football?",
    options: [
      { text: 'He gets angry and makes Biff return it immediately.', isCorrect: false, feedback: 'Consider Willy\'s values. Does he prioritize honesty or Biff\'s "initiative"?' },
      { text: 'He is secretly proud and dismisses it as a sign of initiative.', isCorrect: true },
      { text: 'He denies that Biff would ever do such a thing.', isCorrect: false, feedback: 'He acknowledges the theft but re-frames it.' },
      { text: 'He tells Bernard to mind his own business.', isCorrect: false, feedback: 'While he is dismissive of Bernard, his reaction to the theft itself is more complex.' },
    ],
    explanation: "Willy laughs off the theft, telling Biff to return it but complimenting his 'guts.' This shows how Willy's moral compass is skewed; he values personal charisma and daring over rules and honesty.",
  }
];
const ACT1_SCENE4_GAME_DATA: GameData = {
    prompts: [
        { text: 'Biff prints the name of this university on his sneakers.', answer: 'University of Virginia' },
        { text: "I am Charley's son and I worry about Biff's grades.", answer: 'Bernard' },
        { text: "Who advises: 'Be liked and you will never want.'?", answer: 'Willy Loman' },
        { text: "Willy encourages me to steal this from the locker room.", answer: 'A football' },
        { text: "I am the nerdy neighbor who Biff copies from in school.", answer: 'Bernard' },
        { text: "Willy is proud that I am well-liked by my teachers, even if I'm failing math.", answer: 'Biff Loman' },
    ],
    options: ['University of Virginia', 'Bernard', 'Charley', 'Willy Loman', 'Biff Loman', 'A football', 'Happy Loman', 'Linda Loman'],
};

// --- ACT 1, SCENE 5 ---
const ACT1_SCENE5_STEAL: StealData = {
    characters: [
      { 
        character: 'Willy Loman', 
        categories: [
          { category: 'Effect on others', sentence: 'He gets angry at Linda for mending stockings, revealing his deep-seated ___.', answer: 'Guilt' },
          { category: 'Speech', sentence: "He shouts at Linda about the stockings, showing he is emotionally ___.", answer: 'Volatile' },
          { category: 'Thoughts', sentence: 'His memory of The Woman\'s laughter intrudes on the present, showing he is ___.', answer: 'Haunted' }
        ] 
      },
      {
        character: 'Linda Loman',
        categories: [
            { category: 'Actions', sentence: 'She calmly continues mending her stockings despite his anger, showing her ___.', answer: 'Resilience' }
        ]
      }
    ],
    options: ['Guilt', 'Volatile', 'Pride', 'Joy', 'Calm', 'Indifferent', 'Haunted', 'Resilience', 'Fearful'],
};
const ACT1_SCENE5_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "In Willy's flashback, what event causes him to become angry and lash out at Linda?",
    options: [
      { text: "Biff getting into a fight with Bernard.", isCorrect: false, feedback: 'That happens, but it\'s not the trigger for his anger at Linda.' },
      { text: 'Seeing Linda mending her stockings.', isCorrect: true },
      { text: 'Happy boasting about his success with women.', isCorrect: false, feedback: 'Happy often does this, but it doesn\'t cause Willy\'s outburst in this scene.' },
      { text: 'Linda criticizing his sales performance.', isCorrect: false, feedback: 'Linda is consistently supportive of Willy, even when he is struggling.'},
    ],
    explanation: "Willy becomes enraged when he sees Linda mending her stockings because it reminds him of his affair with The Woman, to whom he gave new stockings. It's a powerful symbol of his guilt and betrayal.",
  },
  {
    question: "Who is 'The Woman' that appears in Willy's flashback?",
    options: [
        { text: 'A successful businesswoman Willy admires.', isCorrect: false, feedback: 'Their relationship is personal, not professional.' },
        { text: 'A woman from Boston with whom Willy had an affair.', isCorrect: true },
        { text: 'Linda\'s sister who disapproves of Willy.', isCorrect: false, feedback: 'The Woman is not related to the family.' },
        { text: 'An old girlfriend of Willy\'s from before he met Linda.', isCorrect: false, feedback: 'The affair happens while he is married to Linda and traveling for work.' },
    ],
    explanation: "The Woman is a secretary for one of Willy's buyers in Boston. Her laughter and her presence in his memories signify his infidelity and the deep-seated guilt he feels over betraying Linda.",
  }
];
const ACT1_SCENE5_GAME_DATA: GameData = {
  prompts: [
    { text: "I am a symbol of Willy's infidelity, especially when I am being mended.", answer: 'Stockings' },
    { text: "I am the woman Willy had an affair with in Boston.", answer: 'The Woman' },
    { text: "Who shouts: 'I won’t have you mending stockings in this house!'?", answer: 'Willy Loman' },
    { text: "My laughter haunts Willy's memories.", answer: 'The Woman' },
    { text: "Willy gets angry at me for mending my stockings.", answer: 'Linda Loman' },
    { text: "Willy feels guilty for giving new ones of these to his mistress.", answer: 'Stockings' },
  ],
  options: ['Stockings', 'The Woman', 'Linda Loman', 'Willy Loman', 'Seeds', 'Happy Loman', 'Biff Loman', 'The Flute'],
};

// --- ACT 1, SCENE 6 ---
const ACT1_SCENE6_STEAL: StealData = {
    characters: [
        { 
          character: 'Charley', 
          categories: [
            { category: 'Actions', sentence: 'He offers Willy a job, showing he is ___.', answer: 'Kind' },
            { category: 'Speech', sentence: "He offers practical advice and doesn't get offended by Willy, showing he is ___.", answer: 'Patient' },
            { category: 'Effect on others', sentence: 'His calm demeanor contrasts with Willy\'s agitation, making Charley seem ___.', answer: 'Stable' }
          ] 
        },
        { 
          character: 'Willy Loman', 
          categories: [
            { category: 'Speech', sentence: "He refuses Charley's offer out of __.", answer: 'Pride' },
            { category: 'Thoughts', sentence: "He hallucinates a conversation with Ben, indicating he is ___.", answer: 'Detached' }
          ] 
        },
    ],
    options: ['Kind', 'Pride', 'Patient', 'Detached', 'Jealousy', 'Cruel', 'Humble', 'Focused', 'Stable', 'Generous'],
};
const ACT1_SCENE6_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "What does Charley offer Willy during their card game?",
    options: [
      { text: 'A loan to cover his expenses.', isCorrect: false, feedback: 'While he does give Willy money, he makes a different offer in this scene.' },
      { text: 'A job at his company.', isCorrect: true },
      { text: 'Advice on how to be a better salesman.', isCorrect: false, feedback: 'Willy is not receptive to advice from Charley.' },
      { text: 'Help with fixing his refrigerator.', isCorrect: false, feedback: 'Willy prides himself on his ability to fix things around the house.' },
    ],
    explanation: "Charley, seeing Willy's distress and financial struggles, kindly offers him a salaried job. Willy's pride makes him incapable of accepting the offer.",
  },
  {
    question: "Why does Willy get so angry at Charley during the card game?",
    options: [
      { text: 'Charley is cheating and winning all the hands.', isCorrect: false, feedback: 'The game is casual; the conflict is not about the cards themselves.' },
      { text: 'Charley insults Biff and Happy.', isCorrect: false, feedback: 'Charley is generally patient and avoids direct insults.' },
      { text: "Charley's practical advice and job offer wound Willy's pride.", isCorrect: true },
      { text: "Charley tells Willy he should retire.", isCorrect: false, feedback: "Charley offers Willy work, not retirement." },
    ],
    explanation: "Willy is too proud to admit his failure. When Charley offers him a job, Willy sees it not as an act of kindness but as an admission of his own inadequacy. He becomes defensive and hostile because he cannot accept help.",
  }
];
const ACT1_SCENE6_GAME_DATA: GameData = {
    prompts: [
        { text: "I am Willy's neighbor who offers him a job.", answer: 'Charley' },
        { text: "Willy starts talking to me during his card game, even though I'm not really there.", answer: 'Ben' },
        { text: "Who says to Willy: 'A man who can't handle his tools is not a man.'?", answer: 'Charley' },
        { text: "I am Willy's only real friend, though he is too proud to admit it.", answer: 'Charley' },
        { text: "I offer Willy a job, but he is too proud to take it.", answer: 'Charley' },
        { text: "Willy argues with me while hallucinating about Ben.", answer: 'Charley' },
    ],
    options: ['Charley', 'Ben', 'Bernard', 'Willy Loman', 'Happy Loman', 'Linda Loman', 'Biff Loman', 'Seeds'],
};

// --- ACT 1, SCENE 7 ---
const ACT1_SCENE7_STEAL: StealData = {
    characters: [
        { 
          character: 'Ben', 
          categories: [
            { category: 'Speech', sentence: 'He boasts about walking into the jungle and coming out rich, showing his __ nature.', answer: 'Ruthless' },
            { category: 'Effect on others', sentence: "His success makes Willy question his own life choices, making Ben seem ___.", answer: 'Intimidating' },
            { category: 'Actions', sentence: 'He playfully trips Biff and warns him to be ruthless, showing he is ___.', answer: 'Aggressive' }
          ] 
        },
        { 
          character: 'Willy Loman', 
          categories: [
            { category: 'Thoughts', sentence: "He desperately seeks his dead brother's approval, showing he feels ___.", answer: 'Inadequate' },
            { category: 'Speech', sentence: 'He asks Ben "what\'s the answer," revealing his own deep ___ about his life.', answer: 'Uncertainty' }
          ] 
        },
    ],
    options: ['Ruthless', 'Inadequate', 'Intimidating', 'Validation', 'Kind', 'Gentle', 'Confident', 'Supportive', 'Aggressive', 'Uncertainty', 'Curious'],
};
const ACT1_SCENE7_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "Who is Ben, and what does he represent to Willy?",
    options: [
      { text: "Willy's father who was a successful inventor.", isCorrect: false, feedback: "Ben is Willy's brother, not his father." },
      { text: "Willy's older brother who achieved great wealth through ruthless means.", isCorrect: true },
      { text: "A successful salesman Willy used to admire.", isCorrect: false, feedback: "Ben's success came from adventure and exploitation, not sales." },
      { text: "Willy's imaginary friend who gives him bad advice.", isCorrect: false, feedback: "He appears in Willy's imagination, but he was a real person. This makes him a symbol, not just a friend." },
    ],
    explanation: 'Ben is the embodiment of a tangible, get-rich-quick version of the American Dream that Willy both admires and regrets not pursuing. He represents a missed opportunity for vast wealth.',
  },
  {
    question: "What specific advice does Ben give to Biff during the flashback?",
    options: [
      { text: 'To always be honest and fair in business.', isCorrect: false, feedback: 'Ben\'s philosophy is the opposite of this.' },
      { text: 'To never fight with a stranger.', isCorrect: true },
      { text: 'To study hard and get good grades.', isCorrect: false, feedback: 'Ben, like Willy, seems to value daring over studiousness.' },
      { text: 'To become a salesman like his father.', isCorrect: false, feedback: 'Ben represents a path completely different from sales.' },
    ],
    explanation: "After playfully fighting with Biff, Ben tells him, 'Never fight fair with a stranger, boy. You\'ll never get out of the jungle that way.' This advice encapsulates his ruthless, survival-of-the-fittest worldview.",
  }
];
const ACT1_SCENE7_GAME_DATA: GameData = {
  prompts: [
    { text: "I'm Willy's deceased older brother.", answer: 'Ben' },
    { text: "I walked into the jungle and found these, making me rich.", answer: 'Diamonds' },
    { text: "Who brags: 'When I was seventeen I walked into the jungle, and when I was twenty-one I walked out. And by God I was rich.'?", answer: 'Ben' },
    { text: "Ben tells a story about getting rich in this continent.", answer: 'Africa' },
    { text: "Ben playfully fights me to teach me a lesson.", answer: 'Biff Loman' },
    { text: "I am the character who asks Ben, 'what's the answer?'", answer: 'Willy Loman' },
  ],
  options: ['Ben', 'Diamonds', 'Willy Loman', 'Charley', 'Biff Loman', 'Africa', 'Linda Loman', 'The Jungle'],
};

// --- ACT 1, SCENE 8 ---
const ACT1_SCENE8_STEAL: StealData = {
    characters: [
      { 
        character: 'Linda Loman', 
        categories: [
          { category: 'Speech', sentence: 'She tells her sons "attention must be paid" to Willy, showing she is fiercely ___.', answer: 'Protective' },
          { category: 'Actions', sentence: "She reveals Willy's suicide attempts to her sons, showing her ___.", answer: 'Desperation' },
          { category: 'Thoughts', sentence: 'She knows about the rubber hose but removes it daily, showing her quiet ___.', answer: 'Intervention' }
        ] 
      },
      {
        character: 'Biff Loman',
        categories: [
            { category: 'Effect on others', sentence: "His initial lack of concern for his father makes him seem ___.", answer: 'Callous' },
            { category: 'Speech', sentence: 'He calls Willy "a fake," hinting at a past event that made him ___.', answer: 'Disillusioned' }
        ]
      },
      {
        character: 'Happy Loman',
        categories: [
            { category: 'Actions', sentence: 'He tries to downplay the seriousness of the situation, showing he is in ___.', answer: 'Denial' }
        ]
      }
    ],
    options: ['Protective', 'Desperation', 'Callous', 'Angry', 'Indifferent', 'Calm', 'Sensitive', 'Joyful', 'Intervention', 'Disillusioned', 'Denial', 'Honest'],
};
const ACT1_SCENE8_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "What shocking secret does Linda reveal to Biff and Happy about their father?",
    options: [
      { text: 'That he is planning to quit his job and move away.', isCorrect: false, feedback: "Willy is actually desperate to keep his job." },
      { text: 'That the car "accidents" have been suicide attempts.', isCorrect: true },
      { text: 'That he has a secret bank account.', isCorrect: false, feedback: "Their financial situation is dire; there is no secret account." },
      { text: 'That he lost all their savings in a bad investment.', isCorrect: false, feedback: "This would be a plausible reason for their money troubles, but it's not the secret she reveals." },
    ],
    explanation: "Linda reveals her discovery of a rubber hose near the gas pipe and her knowledge that Willy's car accidents are deliberate, showing the boys the true depth of their father's desperation.",
  },
  {
    question: "What is Biff's initial reaction when Linda tells him about Willy's condition?",
    options: [
      { text: 'He is immediately sympathetic and promises to help.', isCorrect: false, feedback: 'He becomes more sympathetic later, but what is his first reaction?' },
      { text: 'He is dismissive and calls Willy a "fake."', isCorrect: true },
      { text: 'He blames Linda for not being a better wife.', isCorrect: false, feedback: 'Biff\'s anger is directed at Willy, not Linda.' },
      { text: 'He doesn\'t believe her and thinks she is exaggerating.', isCorrect: false, feedback: 'He believes her, but his reaction is colored by his own past with Willy.' },
    ],
    explanation: "Biff's immediate response is anger and resentment, calling Willy a 'phoney' and a 'fake.' This shows that a deep-seated issue from the past is preventing him from feeling simple sympathy for his father.",
  }
];
const ACT1_SCENE8_GAME_DATA: GameData = {
  prompts: [
    { text: 'Linda found this item near the gas heater, revealing Willy\'s suicidal intentions.', answer: 'A rubber hose' },
    { text: 'I deliver the famous "attention must be paid" speech.', answer: 'Linda Loman' },
    { text: 'What is found near the gas heater as a sign of suicide attempts?', answer: 'A rubber hose'},
    { text: "I call my father a 'fake' and a 'phony'.", answer: 'Biff Loman' },
    { text: "I try to make excuses for my father's behavior and downplay the situation.", answer: 'Happy Loman' },
    { text: "I defend Willy, saying he's a human being and 'a terrible thing is happening to him'.", answer: 'Linda Loman' },
  ],
  options: ['A rubber hose', 'Linda Loman', 'Willy Loman', 'Stockings', 'Happy Loman', 'Biff Loman', 'Charley', 'Ben'],
};

// --- ACT 1, SCENE 9 ---
const ACT1_SCENE9_STEAL: StealData = {
  characters: [
    { 
      character: 'Happy Loman', 
      categories: [
        { category: 'Actions', sentence: 'He helps create the "Florida Idea" primarily to please his father, showing he is ___.', answer: 'Eager' }
      ] 
    },
    { 
      character: 'Willy Loman', 
      categories: [
        { category: 'Effect on others', sentence: 'He becomes overjoyed at the business plan, showing he is desperate for ___.', answer: 'Hope' },
        { category: 'Thoughts', sentence: "He immediately believes in the unrealistic 'Florida Idea,' showing he is ___.", answer: 'Gullible' },
        { category: 'Speech', sentence: 'He tells Biff that Bill Oliver "likes a boy with guts," showing his continued belief in ___.', answer: 'Personality' }
      ] 
    },
    {
      character: 'Biff Loman',
      categories: [
        { category: 'Speech', sentence: "He agrees to the business plan, partly to help his father, showing he is ___.", answer: 'Dutiful' },
        { category: 'Actions', sentence: 'He takes the rubber hose from the basement, showing he is now taking the situation ___.', answer: 'Seriously' }
      ]
    }
  ],
  options: ['Eager', 'Hope', 'Dutiful', 'Gullible', 'Sadness', 'Reluctant', 'Skeptical', 'Lazy', 'Seriously', 'Personality', 'Hard work'],
};
const ACT1_SCENE9_READING_COMP: ReadingCompQuestion[] = [
  {
    question: "What is the 'Florida Idea' or 'Loman Brothers' plan that the boys propose?",
    options: [
      { text: 'To move to Florida and start a farm.', isCorrect: false, feedback: "Farming is more Biff's personal dream; this plan is different." },
      { text: 'To use their charm and athletic background to sell sporting goods.', isCorrect: true },
      { text: 'To create a traveling sales team and take over their father\'s territory.', isCorrect: false, feedback: "They are trying to create a new venture, not follow directly in Willy's footsteps." },
      { text: 'To open a gym and train young athletes.', isCorrect: false, feedback: "This is related to their athletic background, but their plan is focused on sales." },
    ],
    explanation: 'Biff and Happy combine their skills to propose a business idea centered on selling sporting goods, leveraging their past as athletes. This idea brings a temporary sense of hope and excitement to Willy.',
  },
  {
    question: "What action does Biff take at the end of the scene that shows he is taking his mother's concerns seriously?",
    options: [
        { text: 'He calls Bill Oliver to schedule a meeting.', isCorrect: false, feedback: 'While he plans to do this, another action specifically addresses the suicide issue.' },
        { text: 'He apologizes to Willy for calling him a fake.', isCorrect: false, feedback: 'The reconciliation is still a long way off.' },
        { text: 'He removes the rubber hose from the basement.', isCorrect: true },
        { text: 'He promises Linda he will stay home and not go back to the West.', isCorrect: false, feedback: 'His plan still involves potentially starting a business, not necessarily staying home forever.' },
    ],
    explanation: 'After the fight and Willy going to bed, Biff goes down to the basement and removes the rubber hose Willy has hidden. This is a significant moment, showing he now understands the severity of the situation and is trying to protect his father.',
  }
];
const ACT1_SCENE9_GAME_DATA: GameData = {
    prompts: [
        { text: "It's the name of the business plan Biff and Happy propose.", answer: 'The Florida Idea' },
        { text: "Biff is scheduled to meet with this man the next day.", answer: 'Bill Oliver' },
        { text: "Who exclaims: 'That’s a one-million-dollar idea!'?", answer: 'Willy Loman'},
        { text: "I am the one who gets the idea for the 'Florida Idea'.", answer: 'Happy Loman' },
        { text: "At the end of the act, I go to the basement and remove the rubber hose.", answer: 'Biff Loman' },
        { text: "I get excited by my sons' business plan and give Biff advice for his meeting.", answer: 'Willy Loman' },
    ],
    options: ['The Florida Idea', 'Bill Oliver', 'The New York Idea', 'Willy Loman', 'Biff Loman', 'Charley', 'Happy Loman', 'Linda Loman', 'A rubber hose'],
};


export const ACT1_SCENES: Scene[] = [
  {
    id: 'act1-scene1',
    title: 'Scene 1: Willy and Linda Discuss His Trip',
    summary: "The play opens with Willy Loman returning home unexpectedly from a sales trip, exhausted and mentally strained. He tells his wife Linda that he was unable to continue driving. They discuss their financial worries and Willy's disappointment with their son, Biff.",
    themes: ['The American Dream', 'Family & Father-Son Relationships'],
    stealData: ACT1_SCENE1_STEAL,
    readingCompData: ACT1_SCENE1_READING_COMP,
    quote: "I’m tired to the death. I couldn’t make it. I just couldn’t make it, Linda.",
    gameData: ACT1_SCENE1_GAME_DATA,
    reflectionPrompt: "After seeing Willy's exhaustion and his conversation with Linda, what is your first impression of their relationship? Is it healthy? Why or why not?",
  },
  {
    id: 'act1-scene2',
    title: "Scene 2: Willy's Frustration and Contradictions",
    summary: "As Linda tries to comfort Willy, he gets lost in his thoughts, contradicting himself about Biff's character. He praises Biff's potential but then calls him a 'lazy bum.' This leads into a monologue where Willy reflects on his own feelings of being trapped by the city.",
    themes: ['The American Dream', 'Family & Father-Son Relationships', 'Nature vs. The City'],
    stealData: ACT1_SCENE2_STEAL,
    readingCompData: ACT1_SCENE2_READING_COMP,
    quote: "Biff Loman is lost. In the greatest country in the world a young man with such—personal attractiveness, gets lost.",
    gameData: ACT1_SCENE2_GAME_DATA,
    reflectionPrompt: "Willy contradicts himself, calling Biff a 'lazy bum' and then praising his 'personal attractiveness.' What does this reveal about Willy's internal conflict and his hopes for his son?",
  },
  {
    id: 'act1-scene3',
    title: "Scene 3: Biff and Happy's Bedroom Conversation",
    summary: "The scene shifts to Biff and Happy's bedroom. They discuss their father's deteriorating mental state, their own unfulfilling lives, and their dreams for the future. Biff shares his plan to ask his old boss, Bill Oliver, for a loan to start a ranch out West.",
    themes: ['The American Dream', 'Family & Father-Son Relationships'],
    stealData: ACT1_SCENE3_STEAL,
    readingCompData: ACT1_SCENE3_READING_COMP,
    quote: "I've always made a point of not wasting my life, and every time I come back here I know that all I've done is waste my life.",
    gameData: ACT1_SCENE3_GAME_DATA,
    reflectionPrompt: "Biff feels like he has 'wasted his life.' Do you think he's a failure? Compare Biff's definition of a successful life with Happy's.",
  },
  {
    id: 'act1-scene4',
    title: 'Scene 4: Flashback - Willy the Father',
    summary: "Willy, lost in memory, relives a time when Biff and Happy were teenagers. He is shown as a proud, boastful father, encouraging his sons, especially Biff, the football star. He ignores Biff's minor thefts and Bernard's warnings about Biff's academic struggles.",
    themes: ['Family & Father-Son Relationships', 'The American Dream'],
    stealData: ACT1_SCENE4_STEAL,
    readingCompData: ACT1_SCENE4_READING_COMP,
    quote: "Be liked and you will never want. You take me, for instance. I never have to wait in line to see a buyer.",
    gameData: ACT1_SCENE4_GAME_DATA,
    reflectionPrompt: "In the flashback, Willy tells his sons that being 'well-liked' is the key to success. Based on what you know so far, is this good advice? Why does Willy believe this so strongly?",
  },
  {
    id: 'act1-scene5',
    title: 'Scene 5: Flashback - The Woman and The Stockings',
    summary: "The flashback continues and blurs as Willy's memory is invaded by the laughter of The Woman from his affair in Boston. The memory of giving her new stockings clashes painfully with the present, where Linda is mending her own, causing Willy to lash out at his wife in guilt.",
    themes: ['Betrayal', 'Family & Father-Son Relationships'],
    stealData: ACT1_SCENE5_STEAL,
    readingCompData: ACT1_SCENE5_READING_COMP,
    quote: "I won’t have you mending stockings in this house! Now throw them out!",
    gameData: ACT1_SCENE5_GAME_DATA,
    reflectionPrompt: "Why do the stockings upset Willy so much? What do they symbolize in this scene, and what does his reaction tell us about his character?",
  },
  {
    id: 'act1-scene6',
    title: 'Scene 6: A Game of Cards with Charley',
    summary: "The flashback ends, and Willy is back in the present, playing cards with his neighbor, Charley. Willy is agitated and his mind continues to wander, talking to his long-dead brother Ben as if he's in the room. Charley, concerned, offers Willy a job, but Willy's pride forces him to refuse.",
    themes: ['The American Dream', 'Family & Father-Son Relationships'],
    stealData: ACT1_SCENE6_STEAL,
    readingCompData: ACT1_SCENE6_READING_COMP,
    quote: "A man who can't handle his tools is not a man. You're disgusting.",
    gameData: ACT1_SCENE6_GAME_DATA,
    reflectionPrompt: "Charley offers Willy a job, but Willy refuses to take it. Why do you think he does this, even though he desperately needs money? What does this show about his pride?",
  },
  {
    id: 'act1-scene7',
    title: 'Scene 7: Imaginary Conversation with Ben',
    summary: "Willy's conversation with the imaginary Ben continues. Ben, who became rich by finding diamonds in Africa, represents a tangible, ruthless success that Willy has never achieved. Willy seeks validation from Ben, desperate to prove that he made the right choices for his sons.",
    themes: ['The American Dream'],
    stealData: ACT1_SCENE7_STEAL,
    readingCompData: ACT1_SCENE7_READING_COMP,
    quote: "When I was seventeen I walked into the jungle, and when I was twenty-one I walked out. And by God I was rich.",
    gameData: ACT1_SCENE7_GAME_DATA,
    reflectionPrompt: "Willy's brother Ben represents a different, more adventurous path to success. Why is Willy so obsessed with his brother's approval? What does Ben symbolize to Willy?",
  },
  {
    id: 'act1-scene8',
    title: "Scene 8: Linda's Defense of Willy",
    summary: "Linda finds Willy outside and confronts her sons about his disturbing behavior. She reveals that Willy has been trying to commit suicide. She delivers her famous speech, demanding that Biff and Happy show their father respect, stating, 'Attention, attention must be finally paid to such a person.'",
    themes: ['Family & Father-Son Relationships'],
    stealData: ACT1_SCENE8_STEAL,
    readingCompData: ACT1_SCENE8_READING_COMP,
    quote: "He’s not the finest character that ever lived. But he’s a human being, and a terrible thing is happening to him. So attention must be paid.",
    gameData: ACT1_SCENE8_GAME_DATA,
    reflectionPrompt: "Linda says, 'Attention must be paid.' What does she mean by this? Do you agree with her that Biff and Happy are not paying enough attention to their father?",
  },
  {
    id: 'act1-scene9',
    title: "Scene 9: The 'Loman Brothers' Plan",
    summary: "Spurred by their mother's plea, Biff and Happy devise a plan to go into business together selling sporting goods. They present this 'Florida Idea' to Willy, giving him a moment of hope and excitement. The act ends with Willy feeling optimistic about Biff's meeting with Bill Oliver.",
    themes: ['The American Dream', 'Family & Father-Son Relationships'],
    stealData: ACT1_SCENE9_STEAL,
    readingCompData: ACT1_SCENE9_READING_COMP,
    quote: "That’s a one-million-dollar idea! ... Wonderful! Wonderful!",
    gameData: ACT1_SCENE9_GAME_DATA,
    reflectionPrompt: "The 'Florida Idea' gives Willy a huge sense of hope. Do you think this plan is realistic, or is it another one of the Lomans' illusions? Why does Willy get so excited about it?",
  },
];