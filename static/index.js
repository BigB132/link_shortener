let shortening = false;
const urloutput = document.getElementById('urloutput');
const outputdiv = document.getElementById('outputdiv');

const maindiv = document.getElementById('maindiv');
const urldiv = document.getElementById('urlshortener');
const qrdiv = document.getElementById('qrcodegenerator');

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

    shortening = false;

}

function copy() {

  urloutput.select();
  urloutput.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(urloutput.value);

}

async function generateQRCode() {

    if(shortening) return;

    console.log("Generating QR Code")
    shortening = true;
    const url = document.getElementById('qrurl').value;
    
    try {

        const response = await fetch('/qrcode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url }),
        })

        if (response.ok) {
            const blob = await response.blob();
            const imageObjectURL = URL.createObjectURL(blob);
            console.log(imageObjectURL)
            document.getElementById('qrcode').src = imageObjectURL;

            console.log('Displaying qrcode');
        } else {
            console.log("Something went wrong while generating your qrcode.");
        }

    } catch (err) {
        console.log('Something went wrong:', err);
    }

    shortening = false;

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

document.getElementById('genqr').addEventListener('click', generateQRCode);

urlbtn.addEventListener('click', switchToURL);
qrbtn.addEventListener('click', switchToQR);