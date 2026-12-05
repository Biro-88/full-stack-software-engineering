interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Biro Okwory",
  location: "Kerugoya, Kenya", // change if this isn't right
  goals: [
    "become a confident full-stack software engineer",
    "build useful web apps that solve real problems",
    "contribute to open-source projects",
  ],
  githubUrl: "https://github.com/Biro-88",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goal is to ${member.goals[0]}.`;
}

console.log(introduce(me));
