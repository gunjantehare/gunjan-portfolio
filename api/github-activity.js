
export default async function handler(req, res) {
    try {
        const response = await fetch(
            'https://githubstatss.vercel.app/api/stats?username=gunjantehare'
        )

        if (!response.ok) {
            throw new Error('GitHub activity API request failed')
        }

        const data = await response.json()

        res.status(200).json(data.contributions)
    } catch (error) {
        console.error('GitHub activity error:', error)

        res.status(500).json({
            message: 'Unable to fetch GitHub activity'
        })
    }
}
