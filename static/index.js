let isShortening = false;
const maindiv = document.getElementById('maindiv');

const urlinput = document.getElementById('url');

const urlpassword = document.getElementById('urlpassword')
const expireAfterAmount = document.getElementById('expireafter')

const advancedSettingsCheckbox = document.getElementById('advancedsettingsbox')
const advancedSettings = document.getElementById('advancedsettings')
const expireAfterEnabled = document.getElementById('expireaftercheckbox');

const outputdiv = document.getElementById('outputdiv')
const resURL = document.getElementById('res_url');
const resLongURL = document.getElementById('res_longurl');
const resClickCounter = document.getElementById('res_clickcounter');


async function shorten() {

    if(isShortening) return;

    console.log("Shortening...")
    isShortening = true;
    const url = urlinput.value;
    urlerror.textContent = "";

    let password;
    let expireAfter;
    if(advancedSettingsCheckbox.checked) {
        password = urlpassword.value;
        if(expireAfterEnabled.checked) expireAfter = expireAfterAmount.value;
    }


    
    try {
        const response = await fetch('/shorten', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ 
                url,
                password,
                expireAfter,
             }),
        })

        if (response.ok) {
            const data = await response.json();
            console.log(data.shortened);

            outputdiv.style.display = 'block';
            
            resURL.value = window.location + data.shortened;
            resLongURL.href = data.longurl;
            resLongURL.textContent = data.longurl;
            resClickCounter.href = window.location + "tool/clickcounter?url=" + window.location + data.shortened;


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

    isShortening = false;

}

async function copy() {

  resURL.select();
  resURL.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(resURL.value);
  document.getElementById('res_copy').textContent = 'Copied!'
  await new Promise((resolve) => setTimeout(resolve, 1000));
  document.getElementById('res_copy').textContent = 'Copy'

}

function switchAdvancedSettings() {
    if(advancedSettings.style.display === 'none') {
        advancedSettings.style.display = 'block';
    } else {
        advancedSettings.style.display = 'none';
    }
}

advancedSettings.style.display = 'none';
outputdiv.style.display = 'none';

document.getElementById('shorten').addEventListener('click', shorten);
document.getElementById('res_copy').addEventListener('click', copy);

advancedSettingsCheckbox.addEventListener('change', switchAdvancedSettings)

urlinput.addEventListener('keydown', (event) => { if (event.key === "Enter") shorten() })