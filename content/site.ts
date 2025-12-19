export const site = {
  person: {
    name: "Your Name",
    image: {
      src: "/images/profile.png",
      alt: "Your Name",
    },
  },
  links: {
    github: "https://github.com/yourname",
    linkedin: "https://www.linkedin.com/in/yourname/",
  },
  contact: {
    // Base64 for hello@example.com
    emailBase64: "aGVsbG9AZXhhbXBsZS5jb20=",
  },
  terminal: {
    promptTitle: "yourname \u2014 -zsh",
    help: "Available commands: help, whoami, pwd, ls, cat [file], clear",
    whoami: "Your Name - Your role. One sentence about your focus.",
    pwd: "/home/visitor",
    ls: ["skills.json", "contact.md", "projects.txt", "stack.txt"],
    contactLabels: {
      email: "Email",
      linkedin: "LinkedIn",
    },
    files: {
      skills: {
        backend: ["Node", "Go"],
        cloud: ["AWS", "K8s"],
        ci: ["GitHub Actions"],
      },
      projects: "Check out the projects section below!",
    },
  },
} as const;
