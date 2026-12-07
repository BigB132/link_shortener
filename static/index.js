let shortening = false;

async function shorten() {

    if(shortening) return;

    console.log("Shortening... ")
    shortening = true;
    const url = document.getElementById('url').value;
    
    try {

        const response = await fetch('/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url }),
        })

        if (response.ok) {
            const data = await response.json();
            console.log(data.shortened);
        } else {
            console.log("Something went wrong while shortening your url.");
        }

    } catch (err) {
        console.log('Something went wrong:', err);
    }

}

document.getElementById('shorten').addEventListener('click', shorten);