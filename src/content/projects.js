export const curatedProjects = [
    {
        repoName: 'Paze-Showcase',
        displayName: 'Paze',
        icon: 'https://raw.githubusercontent.com/YuvalAnteby/Paze-Showcase/main/docs/paze.png',
        description: 'Waze style routing simulation on real OpenStreetMap data, with cars rerouting live around congestion.',
        highlights: [
            'Over 120x faster routing on 8 cores than a single threaded baseline: using graph reduction, parallel A*, caching and deduplication',
            'Go engine streams the simulation to a React canvas over WebSockets',
        ],
    },
    {
        repoName: 'Can-I-Run-It',
        displayName: 'Can I Run It?',
        icon: 'https://i.imgur.com/nHVAmPm.png',
        description: 'Predicts how a PC game will run on your hardware, from real benchmarks or an AI estimate when none exist.',
        highlights: [
            '3 tier lookup: database → Gemini → heuristic fallback, with AI answers cached so each one is paid for once',
            'Runs on Azure for about $6/month: Terraform, private Postgres, scale-to-zero at night, keyless deploys from GitHub Actions',
        ],
    },
    {
        repoName: 'Gmail-AdvancedSystemProgramming',
        displayName: 'Gmail-like Mail System',
        icon: 'https://raw.githubusercontent.com/YuvalAnteby/Gmail-AdvancedSystemProgramming/main/frontend/public/favicon.ico',
        description: 'Mail system with web and Android clients kept in sync, including offline mode on Android.',
        highlights: [
            'Spam links blocked by a C++ Bloom-filter service the Express backend talks to over TCP',
            'Built by a team of 3 following TDD and Agile practices, with CI on every PR',
        ],
    }
];

export const projectFallbacks = (username) => curatedProjects.map((project) => ({
    ...project,
    id: project.repoName,
    name: project.repoName,
    html_url: `https://github.com/${username}/${project.repoName}`,
    homepage: '',
    topics: [],
    updated_at: null,
}));
