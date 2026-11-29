require('dotenv').config();

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const USERNAME = process.env.GITHUB_USERNAME || 'coder';

async function fetchStats() {
    if (!GITHUB_TOKEN) {
        console.warn("No GITHUB_TOKEN found. Using mock data for preview.");
        return {
            username: USERNAME,
            totalCommits: 5337,
            stars: 42,
            currentStreak: 14,
            busiestDay: "Tuesday",
            followers: 128,
            pullRequests: 56,
            topLanguages: [
                { name: 'Python', percent: 65.5 },
                { name: 'Rust', percent: 20.0 },
                { name: 'C++', percent: 14.5 }
            ]
        };
    }

    const fetchImpl = typeof fetch !== 'undefined' ? fetch : require('node-fetch');
    const headers = {
        'Authorization': `bearer ${GITHUB_TOKEN}`,
        'Content-Type': 'application/json'
    };

    const yearQuery = `
      query {
        viewer {
          contributionsCollection {
            contributionYears
          }
        }
      }
    `;
    const yearRes = await fetchImpl('https://api.github.com/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query: yearQuery })
    });
    const yearJson = await yearRes.json();
    if (yearJson.errors) throw new Error("GraphQL Error: " + JSON.stringify(yearJson.errors));

    const years = yearJson.data.viewer.contributionsCollection.contributionYears;

    const calendarQueries = years.map(y => {
        const from = `${y}-01-01T00:00:00Z`;
        const to = `${y}-12-31T23:59:59Z`;
        return `
          year${y}: contributionsCollection(from: "${from}", to: "${to}") {
            contributionCalendar {
              totalContributions
              weeks {
                contributionDays {
                  contributionCount
                  date
                  weekday
                }
              }
            }
          }
        `;
    }).join('\n');

    const fullQuery = `
      query {
        viewer {
          login
          followers { totalCount }
          pullRequests { totalCount }
          repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
            nodes {
              stargazerCount
              languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
                edges {
                  size
                  node {
                    name
                  }
                }
              }
            }
          }
          ${calendarQueries}
        }
      }
    `;

    const res = await fetchImpl('https://api.github.com/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query: fullQuery })
    });

    const json = await res.json();
    if (json.errors) throw new Error("GraphQL Error: " + JSON.stringify(json.errors));

    const viewer = json.data.viewer;
    const username = viewer.login;
    const followers = viewer.followers.totalCount;
    const pullRequests = viewer.pullRequests.totalCount;

    let totalCommits = 0;
    const allDays = [];

    years.forEach(y => {
        const cal = viewer[`year${y}`].contributionCalendar;
        totalCommits += cal.totalContributions;

        const daysInYear = cal.weeks.flatMap(w => w.contributionDays);
        allDays.push(...daysInYear);
    });

    allDays.sort((a, b) => new Date(a.date) - new Date(b.date));

    let stars = 0;
    const languageSizes = {};
    const IGNORED_LANGUAGES = ['Jupyter Notebook', 'HTML', 'CSS'];

    viewer.repositories.nodes.forEach(repo => {
        stars += repo.stargazerCount;
        repo.languages.edges.forEach(edge => {
            const name = edge.node.name;
            const size = edge.size;
            if (IGNORED_LANGUAGES.includes(name)) return;
            languageSizes[name] = (languageSizes[name] || 0) + size;
        });
    });

    const totalSize = Object.values(languageSizes).reduce((a, b) => a + b, 0);
    const topLanguages = Object.entries(languageSizes)
        .map(([name, size]) => ({
            name,
            percent: totalSize > 0 ? (size / totalSize) * 100 : 0
        }))
        .sort((a, b) => b.percent - a.percent)
        .slice(0, 3);

    let currentStreak = 0;
    const dayCounts = Array(7).fill(0);

    let streakActive = true;
    for (let i = allDays.length - 1; i >= 0; i--) {
        const day = allDays[i];

        if (new Date(day.date) > new Date()) continue;

        if (day.contributionCount > 0) {
            if (streakActive) currentStreak++;
        } else {
            const isToday = (new Date(day.date).toDateString() === new Date().toDateString());
            const isLatestCalendarEntry = i === allDays.length - 1;
            if (!isToday && !isLatestCalendarEntry) {
                streakActive = false;
            }
        }
        dayCounts[day.weekday] += day.contributionCount;
    }

    const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let busiestDayIndex = 0;
    let maxCount = -1;
    for (let i = 0; i < 7; i++) {
        if (dayCounts[i] > maxCount) {
            maxCount = dayCounts[i];
            busiestDayIndex = i;
        }
    }
    const busiestDay = daysOfWeek[busiestDayIndex];

    return {
        username,
        totalCommits,
        stars,
        currentStreak,
        busiestDay,
        followers,
        pullRequests,
        topLanguages
    };
}

module.exports = { fetchStats };
