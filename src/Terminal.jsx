
import { useState } from 'react'

function Terminal() {
    const [command, setCommand] = useState('')
    const [history, setHistory] = useState([
        'Welcome to Gunjan\'s Developer Terminal!',
        'Type "help" to see available commands.'
    ])

    const handleCommand = (e) => {
        e.preventDefault()

        const input = command.trim().toLowerCase()

        if (!input) return

        let output = ''

        switch (input) {
            case 'help':
                output = 'Available commands: about, skills, projects, contact, clear'
                break

            case 'about':
                output = 'I am Gunjan, an IT student and aspiring software developer.'
                break

            case 'skills':
                output = 'Java, C++, JavaScript, React, Spring Boot, HTML, CSS, DSA'
                break

            case 'projects':
                output = 'My projects: NextCart, Smart Study App, Code Pulse.'
                break

            case 'contact':
                output = 'GitHub: gunjantehare | LinkedIn: gunjan-tehare-504821318'
                break

            case 'clear':
                setHistory([])
                setCommand('')
                return

            default:
                output = `Command not found: ${input}. Type "help" for commands.`
        }

        setHistory((previous) => [
            ...previous,
            `> ${input}`,
            output
        ])

        setCommand('')
    }

    return (
        <div className="terminal">
            <div className="terminal-header">
                <span></span>
                <span></span>
                <span></span>
                <p>gunjan@portfolio:~</p>
            </div>

            <div className="terminal-body">
                {history.map((line, index) => (
                    <p key={index}>{line}</p>
                ))}

                <div className="terminal-commands">
                    {['help', 'about', 'skills', 'projects', 'contact'].map((cmd) => (
                        <button
                            key={cmd}
                            type="button"
                            onClick={() => {
                                setCommand(cmd)
                                handleCommand({
                                    preventDefault: () => { },
                                    target: { value: cmd }
                                })
                            }}
                        >
                            {cmd}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleCommand}>
                    <span>guest@gunjan:~$</span>

                    <input
                        type="text"
                        value={command}
                        onChange={(e) => setCommand(e.target.value)}
                        placeholder="Try typing help..."
                    />
                </form>
            </div>
        </div>
    )
}

export default Terminal
