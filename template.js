function renderHtml(stats) {
    const colors = ['var(--primary-color)', 'var(--success-color)', 'var(--warning-color)', 'var(--purple-color)', 'var(--cyan-color)'];
    const languagesHtml = stats.topLanguages.map((lang, i) => {
        const color = colors[i % colors.length];
        const name = lang.name.padEnd(10, ' ').replace(/ /g, '&nbsp;');
        const pctText = lang.percent.toFixed(1).padStart(5, ' ').replace(/ /g, '&nbsp;');

        const length = 20;
        const filled = Math.round((lang.percent / 100) * length);
        const empty = length - filled;

        const filledBar = `<span style="color: ${color}">${'█'.repeat(filled)}</span>`;
        const emptyBar = `<span style="color: #3e4451">${'█'.repeat(empty)}</span>`;

        return `<div class="language-row">${name} <span class="language-meter">[${filledBar}${emptyBar}] <span style="color: ${color}">${pctText}%</span></span></div>`;
    }).join('');

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <link rel="stylesheet" href="https://unpkg.com/terminal.css@0.7.4/dist/terminal.min.css" />
    <style>
        :root {
            --global-font-size: 14px;
            --global-line-height: 1.4em;
            --background-color: #282c34;
            --page-width: 60em;
            --font-color: #abb2bf;
            --invert-font-color: #282c34;

            --secondary-color: #5c6370;
            --tertiary-color: #7f848e;

            --primary-color: #82BAF5;
            --error-color: #e06c75;
            --progress-color: #9BCF8C;
            --success-color: #9BCF8C;
            --warning-color: #e5c07b;
            --purple-color: #B69AE8;
            --cyan-color: #56b6c2;

            --mark-background-color: #e06c75;
            --marked-color: #282c34;
        }

        * { box-sizing: border-box; }
        body {
            margin: 0;
            padding: 0;
            background-color: var(--background-color);
        }

        #capture {
            width: 560px;
            padding: 18px 28px;
            background-color: var(--background-color);
            display: flex;
            justify-content: center;
        }

        .terminal-container {
            width: 100%;
        }

        .chat-block {
            margin-bottom: 14px;
        }

        .prompt {
            color: var(--success-color);
            font-weight: bold;
        }

        .chat-block .prompt {
            margin-bottom: 8px;
        }

        .prompt span.cmd {
            color: var(--font-color);
        }

        .terminal-card > header {
            padding: 6px 14px;
            background-color: #303744;
            color: #E5EBF3;
            font-weight: 600;
        }

        .terminal-card > div:first-of-type {
            padding: 8px 14px;
        }

        .profile-rows {
            display: grid;
            gap: 4px;
        }

        .profile-row {
            display: flex;
            justify-content: space-between;
            border-bottom: 1px dotted var(--secondary-color);
            padding-bottom: 2px;
        }
        .profile-label {
            color: var(--font-color);
            display: flex;
            align-items: center;
            gap: 6px;
        }
        .profile-label svg {
            flex: none;
            transform: translateY(-0.125em);
        }
        .profile-value { color: var(--primary-color); font-weight: bold; }

        .stats-card {
            margin-top: 8px;
        }

        .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            column-gap: 16px;
        }

        .language-row {
            font-family: var(--font-stack);
            white-space: pre-wrap;
            overflow-wrap: anywhere;
            margin-bottom: 3px;
        }

        .language-meter {
            white-space: nowrap;
        }
    </style>
</head>
<body class="terminal">
    <div id="capture">
        <div class="terminal-container">
            <div class="chat-block">
                <div class="prompt"><span class="user-host">${stats.username}@github:~$</span> <span class="cmd">whoami</span></div>
                <div class="terminal-card">
                    <header>Personal Information</header>
                    <div>
                        <div class="profile-rows">
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                    Name
                                </span>
                                <span class="profile-value">Jaeyoung Shin</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="var(--purple-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                                    </svg>
                                    School
                                </span>
                                <span class="profile-value">KAIST</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 -1 24 26" fill="none" stroke="#F09399" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                    Location
                                </span>
                                <span class="profile-value">Daejeon</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="var(--warning-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                    </svg>
                                    Current Job
                                </span>
                                <span class="profile-value">Data Engineer @ ROKAF (~2027.10)</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#80D2AB" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                    Email
                                </span>
                                <span class="profile-value" style="text-transform: none;">limepencil@kaist.ac.kr</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="var(--cyan-color)">
                                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                                    </svg>
                                    LinkedIn
                                </span>
                                <span class="profile-value" style="text-transform: none;">/in/limepencil</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="terminal-card stats-card">
                    <header>GitHub Statistics</header>
                    <div>
                        <div class="profile-rows stats-grid">
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#7ADDE8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="12" cy="12" r="4"></circle>
                                        <line x1="1.05" y1="12" x2="7" y2="12"></line>
                                        <line x1="17.01" y1="12" x2="22.96" y2="12"></line>
                                    </svg>
                                    Total Commits
                                </span>
                                <span class="profile-value">${stats.totalCommits}</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#F0A9DD" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="9" cy="7" r="4"></circle>
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                                    </svg>
                                    Followers
                                </span>
                                <span class="profile-value">${stats.followers}</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="var(--success-color)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <circle cx="18" cy="18" r="3"></circle>
                                        <circle cx="6" cy="6" r="3"></circle>
                                        <path d="M13 6h3a2 2 0 0 1 2 2v7"></path>
                                        <line x1="6" y1="9" x2="6" y2="21"></line>
                                    </svg>
                                    Pull Requests
                                </span>
                                <span class="profile-value">${stats.pullRequests}</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#F5A36C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"></path>
                                    </svg>
                                    Current Streak
                                </span>
                                <span class="profile-value">${stats.currentStreak} d</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#F1D467" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                                    </svg>
                                    Stars Earned
                                </span>
                                <span class="profile-value">${stats.stars}</span>
                            </div>
                            <div class="profile-row">
                                <span class="profile-label">
                                    <svg width="16" height="16" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#A6A8FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                        <line x1="16" y1="2" x2="16" y2="6"></line>
                                        <line x1="8" y1="2" x2="8" y2="6"></line>
                                        <line x1="3" y1="10" x2="21" y2="10"></line>
                                    </svg>
                                    Busiest Day
                                </span>
                                <span class="profile-value">${stats.busiestDay}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="chat-block">
                <div class="prompt"><span class="user-host">${stats.username}@github:~$</span> <span class="cmd">/extract_tech_stack</span></div>
                <div class="terminal-card">
                    <header>Top Languages</header>
                    <div>
                        ${languagesHtml}
                    </div>
                </div>
            </div>

            <div class="prompt"><span class="user-host">${stats.username}@github:~$</span> <span id="cursor" aria-hidden="true">█</span></div>
        </div>
    </div>
</body>
</html>
    `;
}

module.exports = { renderHtml };
