require('dotenv').config();

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const USERNAME = process.env.GITHUB_USERNAME || 'coder';

async function fetchStats() {
    if (!GITHUB_TOKEN) {
        console.warn("No GITHUB_TOKEN found. Using mock data for preview.");
        return {
            username: USERNAME,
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

    const query = `
      query {
        viewer {
          login
          repositories(first: 100, ownerAffiliations: OWNER, isFork: false) {
            nodes {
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
        }
      }
    `;

    const res = await fetchImpl('https://api.github.com/graphql', {
        method: 'POST',
        headers,
        body: JSON.stringify({ query })
    });

    const json = await res.json();
    if (json.errors) throw new Error("GraphQL Error: " + JSON.stringify(json.errors));

    const viewer = json.data.viewer;
    const languageSizes = {};
    const IGNORED_LANGUAGES = ['Jupyter Notebook', 'HTML', 'CSS'];

    viewer.repositories.nodes.forEach(repo => {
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

    return { username: viewer.login, topLanguages };
}

module.exports = { fetchStats };
