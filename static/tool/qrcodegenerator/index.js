let isGenerating = false;

const urlinput = document.getElementById('url');
const outputdiv = document.getElementById('outputdiv')
const error = document.getElementById('error')

const advancedSettings = document.getElementById('advancedsettings')
const advancedSettingsBox = document.getElementById('advancedsettingsbox')

const shortenURLBox = document.getElementById('shortenqrcode')

let imageBlob;

async function generateQRCode() {

    if(isGenerating) return;
    isGenerating = true;

    let url = urlinput.value;
    error.textContent = ""

    outputdiv.style.display = 'none';
    
    try {

        if(advancedSettingsBox.checked && shortenURLBox.checked) {
            const response = await fetch('/shorten', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ url }),
            })

            if (response.ok) {
                const data = await response.json();
                url = window.location.host + "/" + data.shortened;
            } else if (response.status == 400) {
                const data = await response.json();
                const error = data.error;
                urlerror.textContent = error;
            } else {
                console.log("error")
                urlerror.textContent = "Internal server error. Please try again."
            }
        }

        const response = await fetch('/qrcode', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ url }),
        })

        if (response.ok) {
            const blob = await response.blob();
            imageBlob = blob;
            const imageObjectURL = URL.createObjectURL(blob);
            document.getElementById('qrcode').src = imageObjectURL;
            outputdiv.style.display = 'flex';
        } else if (response.status == 400) {
            const data = await response.json();
            const error = data.error;
            error.textContent = error;
        } else {
            error.textContent = "Internal server error."
            console.log("Something went wrong while generating your qrcode.");
        }

    } catch (err) {
        error.textContent = "Something went wrong while generating your QR-Code. Please check your internet connection or try again later."
        console.log('Something went wrong:', err);
    }

    isGenerating = false;

}

async function copy() {
    await navigator.clipboard.write([
        new ClipboardItem({ "image/png": imageBlob })
    ]);
    document.getElementById('copybtn').textContent = 'Copied!'
    await new Promise((resolve) => setTimeout(resolve, 1000));
    document.getElementById('copybtn').textContent = 'Copy QR-Code'
}

function download() {
    const url = URL.createObjectURL(imageBlob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "image.png";
    document.body.appendChild(link);
    link.click();
    link.remove();
}

function switchAdvancedSettings() {
    if(advancedSettings.style.display === 'none') {
        advancedSettings.style.display = 'block';
    } else {
        advancedSettings.style.display = 'none';
    }
}

outputdiv.style.display = 'none';
advancedSettings.style.display = 'none';
document.getElementById('generate').addEventListener("click", generateQRCode)
urlinput.addEventListener("keydown", (event) => { if (event.key === "Enter") generateQRCode() })
advancedSettingsBox.addEventListener('change', switchAdvancedSettings)