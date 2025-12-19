export const site = {
  person: {
    name: "Anonymous",
    image: {
      src: "/images/profile-placeholder.svg",
      alt: "Placeholder portrait",
    },
  },
  links: {
    github: "https://example.com",
    linkedin: "https://example.com",
  },
  contact: {
    // Base64 for contact@example.com
    emailBase64: "Y29udGFjdEBleGFtcGxlLmNvbQ==",
  },
  terminal: {
    promptTitle: "anonymous \u2014 -zsh",
    help: "Available commands: help, whoami, pwd, ls, cat [file], clear",
    whoami: "Anonymous profile - placeholder summary for this section.",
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
