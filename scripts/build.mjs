// Usage: GITHUB_TOKEN=... node scripts/build.mjs   (no dependencies, Node 20+)
import { writeFileSync } from 'node:fs';
import { header } from './header.mjs';
import { garden } from './garden.mjs';

const LOGIN = process.env.PROFILE_LOGIN ?? 'Firecoding888';
const token = process.env.GITHUB_TOKEN;
if (!token) throw new Error('Set GITHUB_TOKEN');
const headers = { authorization: `Bearer ${token}`, 'user-agent': 'profile-readme', 'content-type': 'application/json' };

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST', headers, signal: AbortSignal.timeout(20000),
  body: JSON.stringify({
    variables: { login: LOGIN },
    query: `query($login:String!){user(login:$login){login createdAt
      contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}}
      repositories(privacy:PUBLIC,ownerAffiliations:OWNER){totalCount}
      leet:repository(name:"LEETOCODE"){object(expression:"HEAD:"){... on Tree{entries{name type}}}}}}`,
  }),
});
const json = await res.json();
if (!res.ok || json.errors || !json.data?.user) throw new Error(`GitHub API: ${res.status} ${JSON.stringify(json.errors ?? json)}`);
const u = json.data.user, cal = u.contributionsCollection.contributionCalendar;

const weeks = cal.weeks.map((w) => w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
const busiest = weeks.flat().reduce((a, b) => (b.count > a.count ? b : a));
const data = {
  login: u.login, createdAt: u.createdAt, repos: u.repositories.totalCount, total: cal.totalContributions, weeks,
  busiest: busiest.count ? busiest : null,
  leetcode: (u.leet?.object?.entries ?? []).filter((e) => e.type === 'tree' && /^\d+-/.test(e.name)).length,
};

const files = { banner: header(), garden: garden(data) };
for (const [name, svg] of Object.entries(files)) {
  writeFileSync(new URL(`../assets/${name}.svg`, import.meta.url), svg);
  console.log(`${name}.svg ${(svg.length / 1024).toFixed(1)} KB`);
}
console.log(JSON.stringify({ ...data, weeks: weeks.length }));
