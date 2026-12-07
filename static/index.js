let shortening = false;
const urloutput = document.getElementById('urloutput');
const outputdiv = document.getElementById('outputdiv');

const maindiv = document.getElementById('maindiv');
const urldiv = document.getElementById('urlshortener');
const qrdiv = document.getElementById('qrcode');

const urlbtn = document.getElementById('urlbtn');
const qrbtn = document.getElementById('qrbtn');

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

            outputdiv.style.display = 'block';
            
            urloutput.value = window.location + data.shortened;

        } else {
            console.log("Something went wrong while shortening your url.");
        }

    } catch (err) {
        console.log('Something went wrong:', err);
    }

}

function copy() {

  urloutput.select();
  urloutput.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(urloutput.value);

}

function switchToQR() {
    urlbtn.className = "row-button";
    qrbtn.className = "row-button selected";

    urldiv.style.display = 'none';
    qrdiv.style.display = 'block'
}

function switchToURL() {
    urlbtn.className = "row-button selected";
    qrbtn.className = "row-button";

    urldiv.style.display = 'block';
    qrdiv.style.display = 'none';
}

// outputdiv.style.display = 'none'
qrdiv.style.display = 'none';
document.getElementById('shorten').addEventListener('click', shorten);
document.getElementById('copy').addEventListener('click', copy);

urlbtn.addEventListener('click', switchToURL);
qrbtn.addEventListener('click', switchToQR);