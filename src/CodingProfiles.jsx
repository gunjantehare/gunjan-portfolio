
import { useEffect, useState } from 'react'


function calculateLeetCodeStreak(calendar) {
    if (!calendar) {
        return { currentStreak: 0, longestStreak: 0 }
    }

    try {
        const data = typeof calendar === 'string'
            ? JSON.parse(calendar)
            : calendar

        const activeDays = [...new Set(
            Object.entries(data)
                .filter(([, count]) => Number(count) > 0)
                .map(([timestamp]) =>
                    Math.floor(Number(timestamp) / 86400)
                )
        )].sort((a, b) => a - b)

        if (activeDays.length === 0) {
            return { currentStreak: 0, longestStreak: 0 }
        }

        let longestStreak = 1
        let streak = 1

        for (let i = 1; i < activeDays.length; i++) {
            if (activeDays[i] === activeDays[i - 1] + 1) {
                streak++
                longestStreak = Math.max(longestStreak, streak)
            } else {
                streak = 1
            }
        }

        const today = Math.floor(Date.now() / 86400000)
        const lastActiveDay = activeDays[activeDays.length - 1]

        let currentStreak = 0

        if (lastActiveDay >= today - 1) {
            currentStreak = 1

            for (let i = activeDays.length - 1; i > 0; i--) {
                if (activeDays[i] === activeDays[i - 1] + 1) {
                    currentStreak++
                } else {
                    break
                }
            }
        }

        return { currentStreak, longestStreak }

    } catch (error) {
        console.error('Streak calculation error:', error)
        return { currentStreak: null, longestStreak: null }
    }
}


function CodingProfiles() {
    const [github, setGithub] = useState(null)
    const [githubStars, setGithubStars] = useState(0)
    const [githubLoading, setGithubLoading] = useState(true)
    const [githubActivity, setGithubActivity] = useState(null)

    const [leetcode, setLeetcode] = useState(null)
    const [leetcodeStreak, setLeetcodeStreak] = useState(null)
    const [contest, setContest] = useState(null)
    const [leetcodeLoading, setLeetcodeLoading] = useState(true)

    useEffect(() => {
        async function fetchGitHub() {
            try {
                const [profileResponse, reposResponse] = await Promise.all([
                    fetch('https://api.github.com/users/gunjantehare'),
                    fetch('https://api.github.com/users/gunjantehare/repos?per_page=100')
                ])

                if (!profileResponse.ok || !reposResponse.ok) {
                    throw new Error('GitHub request failed')
                }

                const profile = await profileResponse.json()
                const repos = await reposResponse.json()

                setGithub(profile)
                setGithubStars(
                    repos.reduce((total, repo) => total + repo.stargazers_count, 0)
                )
                try {
                    const activityResponse = await fetch(
                        import.meta.env.DEV
                            ? 'http://localhost:5000/api/github-activity'
                            : '/api/github-activity'
                    )

                    if (activityResponse.ok) {
                        const activityData = await activityResponse.json()

                        console.log('GitHub activity response:', activityData)

                        setGithubActivity(activityData)
                    }
                } catch (activityError) {
                    console.error('GitHub activity unavailable:', activityError)
                }
            } catch (error) {
                console.error('GitHub error:', error)
            } finally {
                setGithubLoading(false)
            }
        }

        fetchGitHub()
    }, [])


    useEffect(() => {
        async function fetchLeetCode() {
            try {
                const profileResponse = await fetch(
                    'https://leetinfo-api.vercel.app/api/user?username=gunjantehare07'
                )

                if (!profileResponse.ok) {
                    throw new Error('LeetCode request failed')
                }

                const profileData = await profileResponse.json()

                console.log("LeetCode profile data:", profileData)

                if (!profileData.matchedUser) {
                    throw new Error('LeetCode user not found')
                }

                setLeetcode(profileData.matchedUser)

                const calendar =
                    profileData.matchedUser.submissionCalendar

                console.log("Submission calendar:", calendar)

                const calculatedStreak = calculateLeetCodeStreak(calendar)

                console.log("Calculated streak:", calculatedStreak)

                setLeetcodeStreak(calculatedStreak)

            } catch (error) {
                console.error('LeetCode error:', error)
            }

            // Contest rating is fetched separately.
            try {
                const query = `
                query userContestRankingInfo($username: String!) {
                    userContestRanking(username: $username) {
                        rating
                        globalRanking
                        attendedContestsCount
                        topPercentage
                    }
                }
            `

                const params = new URLSearchParams({
                    query,
                    variables: JSON.stringify({ username: 'gunjantehare07' })
                })

                const response = await fetch(
                    `https://proxy.cors.dev/https://leetcode.com/graphql?${params}`
                )

                if (response.ok) {
                    const result = await response.json()
                    setContest(result.data?.userContestRanking || null)
                }

            } catch (error) {
                console.error('Contest rating unavailable:', error)

            } finally {
                setLeetcodeLoading(false)
            }
        }

        fetchLeetCode()
    }, [])

    const stats = leetcode?.submitStats?.acSubmissionNum || []

    const solved = (difficulty) =>
        stats.find((item) => item.difficulty === difficulty)?.count ?? 0

    const totalSolved = solved('All')
    const easySolved = solved('Easy')
    const mediumSolved = solved('Medium')
    const hardSolved = solved('Hard')

    const ranking = leetcode?.profile?.ranking

    const questions = [
        { name: 'Easy', solved: easySolved, color: '#10b981', total: 1000 },
        { name: 'Medium', solved: mediumSolved, color: '#eab308', total: 2200 },
        { name: 'Hard', solved: hardSolved, color: '#f472b6', total: 1000 }
    ]

    return (
        <section id="coding-profiles" className="content-section">
            <h2>Coding Stats</h2>
            <p className="coding-subtitle">
                A live look at my problem-solving and open-source activity
            </p>

            <div className="coding-dashboard">

                <div className="coding-card">
                    <div className="coding-card-header">
                        <div>
                            <h3>LeetCode</h3>
                            <p>gunjantehare07</p>
                        </div>

                        <a href="https://leetcode.com/u/gunjantehare07/"
                            target="_blank" rel="noreferrer">
                            View profile ↗
                        </a>
                    </div>

                    {leetcodeLoading && <p>Loading LeetCode stats...</p>}

                    {leetcode && (
                        <>
                            <div className="leetcode-overview">
                                <div className="solved-circle">
                                    <strong>{totalSolved}</strong>
                                    <span>solved</span>
                                </div>

                                <div className="difficulty-list">
                                    {questions.map((item) => (
                                        <div className="difficulty-item" key={item.name}>
                                            <div className="difficulty-label">
                                                <span>{item.name}</span>
                                                <span>{item.solved}</span>
                                            </div>
                                            <div className="progress-track">
                                                <div
                                                    className="progress-fill"
                                                    style={{
                                                        width: `${Math.min(
                                                            (item.solved / item.total) * 100,
                                                            100
                                                        )}%`,
                                                        background: item.color
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="coding-metrics">
                                <div className="metric-box">
                                    <span>Contest Rating</span>
                                    <strong>
                                        {contest ? Math.round(contest.rating) : 'Unavailable'}
                                    </strong>
                                </div>

                                <div className="metric-box">
                                    <span>Global Rank</span>
                                    <strong>{ranking || 'N/A'}</strong>
                                </div>

                                <div className="metric-box">
                                    <span>Current Streak</span>
                                    <strong>
                                        {leetcodeStreak?.currentStreak ?? 'N/A'} days
                                    </strong>
                                </div>

                                <div className="metric-box">
                                    <span>Longest Streak</span>
                                    <strong>
                                        {leetcodeStreak?.longestStreak ?? 'N/A'} days
                                    </strong>
                                </div>
                            </div>

                        </>
                    )}
                </div>

                <div className="coding-card">
                    <div className="coding-card-header">
                        <div>
                            <h3>GitHub</h3>
                            <p>gunjantehare</p>
                        </div>

                        <a href="https://github.com/gunjantehare"
                            target="_blank" rel="noreferrer">
                            View profile ↗
                        </a>
                    </div>

                    {githubLoading && <p>Loading GitHub stats...</p>}

                    {github && (
                        <>
                            <div className="github-metrics">
                                <div className="metric-box">
                                    <span>Repositories</span>
                                    <strong>{github.public_repos}</strong>
                                </div>

                                <div className="metric-box">
                                    <span>Followers</span>
                                    <strong>{github.followers}</strong>
                                </div>

                                <div className="metric-box">
                                    <span>Repository Stars</span>
                                    <strong>{githubStars}</strong>
                                </div>
                            </div>

                            <div className="github-activity">
                                <p>GitHub activity · Last 12 months</p>
                                <img
                                    src="https://ghchart.rshah.org/8fe3c0/gunjantehare"
                                    alt="GitHub contribution activity"
                                />
                            </div>

                            <div className="coding-metrics">
                                <div className="metric-box">
                                    <span>Current Streak 🔥</span>
                                    <strong>
                                        {githubActivity
                                            ? `${githubActivity.currentStreak} days`
                                            : 'Unavailable'}
                                    </strong>
                                </div>

                                <div className="metric-box">
                                    <span>Longest Streak 🏆</span>
                                    <strong>
                                        {githubActivity
                                            ? `${githubActivity.longestStreak} days`
                                            : 'Unavailable'}
                                    </strong>
                                </div>

                                <div className="metric-box">
                                    <span>Total Contributions</span>
                                    <strong>
                                        {githubActivity?.total ?? 'Unavailable'}
                                    </strong>
                                </div>

                                <div className="metric-box">
                                    <span>Active Days</span>
                                    <strong>
                                        {githubActivity?.activeDays ?? 'Unavailable'}
                                    </strong>
                                </div>
                            </div>
                        </>
                    )}
                </div>

            </div>
        </section>
    )
}

export default CodingProfiles
