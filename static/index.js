let shortening = false;
const maindiv = document.getElementById('maindiv');

const urloutput = document.getElementById('urloutput');
const urldiv = document.getElementById('urlshortener');
const urlbtn = document.getElementById('urlbtn');
const urlerror = document.getElementById('urlerror');
const urlpassworddiv = document.getElementById('urlpassworddiv')
const urlpasswordcheckbox = document.getElementById('urlpasswordcheckbox');
const urlpassword = document.getElementById('urlpassword');

const outputdiv = document.getElementById('outputdiv');
const qrdiv = document.getElementById('qrcodegenerator');
const qrbtn = document.getElementById('qrbtn');
const qrerror = document.getElementById('qrerror')



async function shorten() {

    if(shortening) return;

    console.log("Shortening... ")
    shortening = true;
    const url = document.getElementById('url').value;
    urlerror.textContent = "";

    let password;
    if (urlpasswordcheckbox.checked) password = urlpassword.value;
    
    try {

        const response = await fetch('/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                url,
                password
             }),
        })

        if (response.ok) {
            console.log("response ok")
            const data = await response.json();
            console.log(data.shortened);

            outputdiv.style.display = 'block';
            
            urloutput.value = window.location + data.shortened;

        } else if (response.status == 400) {
            console.log("response not ok")
            const data = await response.json();
            const error = data.error;
            urlerror.textContent = error;
        } else {
            console.log("error")
            urlerror.textContent = "Internal server error. Please try again."
        }

    } catch (err) {
        urlerror.textContent = "Something went wrong while shortening your url. Please check your internet connection or try again later."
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
    qrerror.textContent = ""
    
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
        } else if (response.status == 400) {
            const data = await response.json();
            const error = data.error;
            qrerror.textContent = error;
        } else {
            qrerror.textContent = "Internal server error."
            console.log("Something went wrong while generating your qrcode.");
        }

    } catch (err) {
        qrerror.textContent = "Something went wrong while generating your QR-Code. Please check your internet connection or try again later."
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

function switchURLPassword() {
    console.log('switch')
    if (urlpassworddiv.style.display == 'none') {
        urlpassworddiv.style.display = 'block';
    } else {
        urlpassworddiv.style.display = 'none';
    }
}


qrdiv.style.display = 'none';
document.getElementById('shorten').addEventListener('click', shorten);
document.getElementById('copy').addEventListener('click', copy);

document.getElementById('genqr').addEventListener('click', generateQRCode);

urlbtn.addEventListener('click', switchToURL);
qrbtn.addEventListener('click', switchToQR);

urlpassworddiv.style.display = 'none';