const express = require('express');
const morgan = require('morgan');

const mongoose = require('mongoose');
require('dotenv').config();

const path = require('path');
const Entry = require('./dbmodel');

const app = express();

app.use(morgan('dev'));
app.use(express.json({ limit: '10kb' }));

mongoose.connect(process.env.DB_URI).then(() => {
    console.log('MongoDB connected successfully')
})

app.use(express.static(path.join(__dirname, 'static')))

app.listen(process.env.PORT, () => {
    console.log('Server running on port ' + process.env.PORT);
})

const { randomInt } = require('crypto')
const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"

function generateCode( length = 6 ) {
    return Array.from({ length }, () => chars[randomInt(chars.length)]).join('');
}

const validator = require('validator');

function validateUrl(input) {
    let url = input;
    console.log(url);
    if (!url.startsWith('https://') && !url.startsWith('http://')) {
        url = "https://" + url;
    }
    console.log(url)

    if(!validator.isURL(url)) {
        console.log("Not a valid url")
        return false;
    }

    return url;
}


app.post('/shorten', async (req, res) => {

    console.log(req.body)

    async function generateShortened() {
        const shortened = generateCode();
        const entry = await Entry.findOne({ shortened });
        if(entry) return generateShortened();
        return shortened;
    }

    const url = validateUrl(req.body.url);
    if(!url) return res.status(400).json({ error: 'Please provide an valid url.'});

    const shortened = await generateShortened();

    let expireAfter = 0;
    if (req.body.expireAfter) expireAfter = req.body.expireAfter; 
    
    const entry = { url, shortened, expireAfter }
    
    if(req.body.password) {
        console.log('Adding password:', req.body.password)
        entry.password = req.body.password;
    }

    const newEntry = new Entry(entry)
    await newEntry.save()

    console.log("New entry:", newEntry);

    return res.status(200).json({ shortened, longurl: url })

})

app.get('/:shortened', async (req, res) => {
    const shortened = req.params.shortened;
    if (shortened.length != 6) return;

    const entry = await Entry.findOne({ shortened });

    if(entry) {
        console.log(entry);
        if (!entry.password) {
            res.redirect(entry.url);

            entry.views += 1;
            if(await entryExpired(entry)) return;
            entry.save();
            return 
        } else {
            return res.sendFile(path.join(__dirname, 'passwordpage.html'))
        }
    } else {
        return res.sendFile(path.join(__dirname, "notfound.html"));
    }
})

app.post('/unshorten', async (req, res) => {

    const shortened = req.body.shortened;
    const password = req.body.password;

    if(!shortened) return res.status(400).json({ error: 'Missing code' });

    try {
        const entry = await Entry.findOne({ shortened });
        
        if(!entry) return res.status(400).json({ error: 'Code invalid/expired' });

        if(entry.password) {
            if(!password) return res.status(400).json({ error: 'Please provide a password.' });

            if (entry.password === password) {
                res.status(200).json({ url: entry.url });

                entry.views += 1;
                if(await entryExpired(entry)) return;
                entry.save();
                return;
            } else {
                return res.status(400).json({ error: 'Incorrect password'});
            }
        } else {
            return res.status(200).json({ url: entry.url });
        }
    } catch (err) {
        console.log("Error while unshortening:", err);
        return res.status(400).json({ error: 'Internal server error' });
    }

})

app.post('/views', async (req, res) => {
    const url = req.body.url;
    if(!url) return res.status(400).json({ error: 'Please enter an URL!' })
    const shortened = url.split('/')[3];
    if(!shortened || shortened.length !== 6) return res.status(400).json({ error: 'Please enter an valid URL'})
    const entry = await Entry.findOne({ shortened });
    if(entry) {
        res.status(200).json({ views: entry.views })
    } else {
        res.status(400).json({ error: 'This url is invalid/expired'})
    }
})

async function entryExpired(entry) {
    if(entry.expireAfter === 0) return;
    if(entry.views >= entry.expireAfter) {
        await entry.deleteOne();
        return true;
    }
    return;
}

const qrcode = require('qrcode');

app.post('/qrcode', async (req, res) => {
    
    const url = validateUrl(req.body.url);
    if(!url) return res.status(400).json({ error: 'Please provide an valid url.' })
    const buffer = await qrcode.toBuffer(url);

    res.setHeader('Content-Type', 'image/png');
    res.send(buffer);

})
