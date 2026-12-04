
const express = require('express')
const cors = require('cors')

const app = express()
const PORT = 5000

app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json())

app.get('/', (req, res) => {
    res.send('Portfolio backend is running!')
})

app.get('/api/github-activity', async (req, res) => {
    try {
        const response = await fetch(
            'https://githubstatss.vercel.app/api/stats?username=gunjantehare'
        )

        if (!response.ok) {
            throw new Error('GitHub activity API request failed')
        }

        const data = await response.json()

        res.json(data.contributions)
    } catch (error) {
        console.error('GitHub activity error:', error)
        res.status(500).json({
            message: 'Unable to fetch GitHub activity'
        })
    }
})

app.listen(PORT, () => {
    console.log(`Backend server running at http://localhost:${PORT}`)
})
