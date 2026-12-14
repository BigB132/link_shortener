let isCounting = false;

const outputdiv = document.getElementById('outputdiv');
const submitbutton = document.getElementById('count')
const urlinput = document.getElementById('url');
const viewcount = document.getElementById('clicks')

const urlerror = document.getElementById('urlerror')

async function countViews() {

    if(isCounting) return;
    isCounting = true;
    
    const url = urlinput.value;
    urlerror.textContent = "";
    outputdiv.style.display = 'none'

    try {

        const response = await fetch('/views', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url })
        })

        if (response.ok) {
            const data = await response.json();
            viewcount.textContent = data.views;
            outputdiv.style.display = 'block'
        } else if (response.status === 400) {
            const data = await response.json();
            urlerror.textContent = data.error;
        } else {
            urlerror.textContent = "Internal server error"
        }

    } catch (err) {
        urlerror.textContent = "Something went wrong while shortening your url. Please check your internet connection or try again later.";
        console.log("Error while counting views:", err);
    }

    isCounting = false;
    
}

outputdiv.style.display = 'none'
submitbutton.addEventListener('click', countViews)
urlinput.addEventListener('keydown', (event) => { if (event.key === "Enter") countViews() })

const url = new URL(window.location).searchParams.get('url');
if (url) {
    urlinput.value = url;
    submitbutton.click();
}