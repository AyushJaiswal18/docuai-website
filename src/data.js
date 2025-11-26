export const projectData = {
  project: {
    name: "DocuAI",
    tagline: "AI-Powered Code Documentation & Analysis",
    description: "Generate comprehensive documentation and analyze code quality for Python, JavaScript, TypeScript, and React projects using GPT-4o.",
    github: "https://github.com/AyushJaiswal18/DocuAI",
    pypi: "https://pypi.org/project/docuai/",
    version: "0.3.1"
  },
  hero: {
    title: "AI-Powered Code Documentation",
    subtitle: "Generate comprehensive documentation and analyze code quality instantly with GPT-4o",
    features: [
      "Multi-language support (Python, JS, TS, React)",
      "Auto-saves to .md files",
      "GitHub repository analysis",
      "Recursive directory traversal"
    ]
  },
  features: [
    {
      title: "AI-Powered",
      description: "Uses OpenAI's GPT-4o to generate intelligent, comprehensive documentation"
    },
    {
      title: "Lightning Fast",
      description: "Analyze entire codebases in seconds with recursive directory traversal"
    },
    {
      title: "Multi-Language",
      description: "Supports Python, JavaScript, TypeScript, JSX, and TSX files"
    },
    {
      title: "Auto-Save",
      description: "All documentation and analysis automatically saved to .md files"
    },
    {
      title: "Code Analysis",
      description: "Identifies code smells, security vulnerabilities, and architectural issues"
    },
    {
      title: "GitHub Integration",
      description: "Clone and analyze repositories directly from GitHub URLs"
    }
  ],
  installation: {
    title: "Installation",
    steps: [
      {
        step: 1,
        title: "Install DocuAI",
        command: "pip install docuai"
      },
      {
        step: 2,
        title: "Set Your API Key",
        command: "export OPENAI_API_KEY='your-api-key-here'",
        note: "Add to ~/.bashrc or ~/.zshrc for persistence"
      },
      {
        step: 3,
        title: "Start Using",
        command: "docuai generate script.py"
      }
    ]
  },
  usage_examples: [
    {
      title: "Generate Documentation for a File",
      description: "Auto-saves to filename_docs.md",
      command: "docuai generate app.py"
    },
    {
      title: "Analyze Code Quality",
      description: "Auto-saves to filename_analysis.md",
      command: "docuai analyze app.py"
    },
    {
      title: "Document Entire Project",
      description: "Recursively processes all files, saves to dirname_documentation.md",
      command: "docuai generate ."
    },
    {
      title: "Analyze GitHub Repository",
      description: "Clone and analyze any public repository",
      command: "docuai analyze https://github.com/username/repo --output analysis.md"
    },
    {
      title: "Custom Output File",
      description: "Specify your own output filename",
      command: "docuai generate . --output my_docs.md"
    }
  ],
  links: {
    github: "https://github.com/AyushJaiswal18/DocuAI",
    pypi: "https://pypi.org/project/docuai/",
    issues: "https://github.com/AyushJaiswal18/DocuAI/issues",
    discussions: "https://github.com/AyushJaiswal18/DocuAI/discussions"
  }
}

