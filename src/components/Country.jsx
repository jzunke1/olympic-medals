import { useState } from 'react'

function Country() {
    const [name] = useState('United States')
    const [gold, setGold] = useState(0)

    function handleClick() {
        setGold((currentGold) => currentGold + 1)
    }

    return (
        <div className="country-card">
            <p>
                {name} Gold Medals: {gold}
                <button type="button" onClick={handleClick}>
                    +
                </button>
            </p>
        </div>
    )
}

export default Country