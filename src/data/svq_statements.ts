export interface SvqStatement {
  id: string;
  text: string;
  dimension: 'Self-Direction' | 'Stimulation' | 'Hedonism' | 'Achievement' | 'Power' | 'Security' | 'Conformity' | 'Tradition' | 'Benevolence' | 'Universalism';
  dimensionIndex: number;
}

export const SVQ_STATEMENTS: SvqStatement[] = [
  // 1-6: Self-Direction
  { id: "svq-1", text: "Thinking of new ideas and being creative is important to me.", dimension: "Self-Direction", dimensionIndex: 1 },
  { id: "svq-2", text: "I highly value making my own decisions about what I do in life.", dimension: "Self-Direction", dimensionIndex: 1 },
  { id: "svq-3", text: "Being independent and relying only on my own capabilities is crucial.", dimension: "Self-Direction", dimensionIndex: 1 },
  { id: "svq-4", text: "I constantly seek to learn new skills and discover how things work.", dimension: "Self-Direction", dimensionIndex: 1 },
  { id: "svq-5", text: "Having the freedom to plan my own activities is a core driver.", dimension: "Self-Direction", dimensionIndex: 1 },
  { id: "svq-6", text: "I prefer to choose my own path even if others disagree with it.", dimension: "Self-Direction", dimensionIndex: 1 },

  // 7-11: Stimulation
  { id: "svq-7", text: "I actively seek out novel adventures and exciting life experiences.", dimension: "Stimulation", dimensionIndex: 2 },
  { id: "svq-8", text: "Having a life full of change and unexpected surprises is vital.", dimension: "Stimulation", dimensionIndex: 2 },
  { id: "svq-9", text: "I enjoy taking calculated risks and testing my personal limits.", dimension: "Stimulation", dimensionIndex: 2 },
  { id: "svq-10", text: "I am energized by challenging tasks that push me out of comfort.", dimension: "Stimulation", dimensionIndex: 2 },
  { id: "svq-11", text: "I dislike routines and always look for fresh and exciting activities.", dimension: "Stimulation", dimensionIndex: 2 },

  // 12-16: Hedonism
  { id: "svq-12", text: "Seeking pleasure and enjoying physical comforts is key to my happiness.", dimension: "Hedonism", dimensionIndex: 3 },
  { id: "svq-13", text: "I make sure to treat myself and indulge in things I enjoy.", dimension: "Hedonism", dimensionIndex: 3 },
  { id: "svq-14", text: "Having a good time and spoiling myself makes life worth living.", dimension: "Hedonism", dimensionIndex: 3 },
  { id: "svq-15", text: "I prioritize lightheartedness, play, and personal enjoyment daily.", dimension: "Hedonism", dimensionIndex: 3 },
  { id: "svq-16", text: "Feeling satisfied and comfortable is one of my highest goals.", dimension: "Hedonism", dimensionIndex: 3 },

  // 17-22: Achievement
  { id: "svq-17", text: "It is important to me to show my abilities and be admired.", dimension: "Achievement", dimensionIndex: 4 },
  { id: "svq-18", text: "Being highly successful and achieving ambitious goals is key.", dimension: "Achievement", dimensionIndex: 4 },
  { id: "svq-19", text: "I strive to perform at my best and surpass others' standards.", dimension: "Achievement", dimensionIndex: 4 },
  { id: "svq-20", text: "I want people to recognize my competence and deep expertise.", dimension: "Achievement", dimensionIndex: 4 },
  { id: "svq-21", text: "Gaining influential achievements and leaving a mark matters to me.", dimension: "Achievement", dimensionIndex: 4 },
  { id: "svq-22", text: "I push myself to accomplish difficult tasks with absolute mastery.", dimension: "Achievement", dimensionIndex: 4 },

  // 23-27: Power
  { id: "svq-23", text: "Having authority over others and directing work is important to me.", dimension: "Power", dimensionIndex: 5 },
  { id: "svq-24", text: "I value holding a high social status and receiving public prestige.", dimension: "Power", dimensionIndex: 5 },
  { id: "svq-25", text: "Acquiring material wealth and financial resources is a major drive.", dimension: "Power", dimensionIndex: 5 },
  { id: "svq-26", text: "I like to be in charge of projects and lead people directly.", dimension: "Power", dimensionIndex: 5 },
  { id: "svq-27", text: "Having influence over corporate decisions and strategies is vital.", dimension: "Power", dimensionIndex: 5 },

  // 28-33: Security
  { id: "svq-28", text: "Living in secure surroundings and avoiding physical threats is key.", dimension: "Security", dimensionIndex: 6 },
  { id: "svq-29", text: "I prioritize having a stable job and guaranteed long-term safety.", dimension: "Security", dimensionIndex: 6 },
  { id: "svq-30", text: "Maintaining social order and stability in my community is crucial.", dimension: "Security", dimensionIndex: 6 },
  { id: "svq-31", text: "I avoid actions that could disrupt the safety of my organization.", dimension: "Security", dimensionIndex: 6 },
  { id: "svq-32", text: "Having healthy surroundings and clean safe environments is essential.", dimension: "Security", dimensionIndex: 6 },
  { id: "svq-33", text: "I value strong national security and protective societal measures.", dimension: "Security", dimensionIndex: 6 },

  // 34-39: Conformity
  { id: "svq-34", text: "I believe people should follow established rules and guidelines strictly.", dimension: "Conformity", dimensionIndex: 7 },
  { id: "svq-35", text: "I try never to annoy or irritate others with my actions.", dimension: "Conformity", dimensionIndex: 7 },
  { id: "svq-36", text: "Respecting authority and obeying supervisors is highly important.", dimension: "Conformity", dimensionIndex: 7 },
  { id: "svq-37", text: "I practice self-discipline and control my impulses at all times.", dimension: "Conformity", dimensionIndex: 7 },
  { id: "svq-38", text: "Behaving properly and maintaining politeness is a major duty.", dimension: "Conformity", dimensionIndex: 7 },
  { id: "svq-39", text: "I conform to team standards to preserve smooth cooperation.", dimension: "Conformity", dimensionIndex: 7 },

  // 40-45: Tradition
  { id: "svq-40", text: "Holding on to cultural values and family traditions is key.", dimension: "Tradition", dimensionIndex: 8 },
  { id: "svq-41", text: "I believe it is vital to accept things as they are.", dimension: "Tradition", dimensionIndex: 8 },
  { id: "svq-42", text: "Modesty and keeping oneself humble is highly valuable to me.", dimension: "Tradition", dimensionIndex: 8 },
  { id: "svq-43", text: "I honor traditional methods and standard historical practices.", dimension: "Tradition", dimensionIndex: 8 },
  { id: "svq-44", text: "I respect religious beliefs and spiritual practices deeply.", dimension: "Tradition", dimensionIndex: 8 },
  { id: "svq-45", text: "Being satisfied with my current portion in life is important.", dimension: "Tradition", dimensionIndex: 8 },

  // 46-51: Benevolence
  { id: "svq-46", text: "Helping people close to me and caring for friends is vital.", dimension: "Benevolence", dimensionIndex: 9 },
  { id: "svq-47", text: "Being loyal to my team and supporting them unconditionally.", dimension: "Benevolence", dimensionIndex: 9 },
  { id: "svq-48", text: "I value being forgiving, even when people make mistakes.", dimension: "Benevolence", dimensionIndex: 9 },
  { id: "svq-49", text: "I strive to be honest and direct with those I love.", dimension: "Benevolence", dimensionIndex: 9 },
  { id: "svq-50", text: "Working for the welfare of colleagues and peers matters most.", dimension: "Benevolence", dimensionIndex: 9 },
  { id: "svq-51", text: "Showing warm hospitality and sharing resources is important.", dimension: "Benevolence", dimensionIndex: 9 },

  // 52-57: Universalism
  { id: "svq-52", text: "I care deeply about protecting nature and the global environment.", dimension: "Universalism", dimensionIndex: 10 },
  { id: "svq-53", text: "Promoting social justice and treating everyone fairly is vital.", dimension: "Universalism", dimensionIndex: 10 },
  { id: "svq-54", text: "I seek to understand different cultures and unique backgrounds.", dimension: "Universalism", dimensionIndex: 10 },
  { id: "svq-55", text: "Protecting the weak and vulnerable in society is essential.", dimension: "Universalism", dimensionIndex: 10 },
  { id: "svq-56", text: "I believe in absolute equality for all human beings everywhere.", dimension: "Universalism", dimensionIndex: 10 },
  { id: "svq-57", text: "Maintaining world peace and harmony between all nations is key.", dimension: "Universalism", dimensionIndex: 10 }
];
