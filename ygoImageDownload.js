import axios from 'axios';
import fs from 'fs';
import http from 'http';
import https from 'https';


async function cardLoader() {
    try {
        const res = await axios.get('https://db.ygoprodeck.com/api/v7/cardinfo.php');
        return res.data.data;
    } catch (error) {
        throw new Error(error.message || "Failed to get cards.");
    }
}

const data = await cardLoader();

const imageDownload = (card, image, index) => {
    const fileName = `./images/${card.id}_${index}.jpg`;
    return downloadImageFile(image.image_url, fileName);
}

const axiosInstance = axios.create({
    httpAgent: new http.Agent({ keepAlive: true}),
    httpsAgent: new https.Agent({ keepAlive: true}),
    timeout: 15000,
})

async function downloadImageFile(url, destination, retries = 3, attempt = 1){

    if(fs.existsSync(destination)){
        console.log(`Skipping ${destination} already exists`);
        return;
    }

    try{
        const response = await axiosInstance({
            url,
            method: 'GET',
            responseType: 'stream',
        });
        
        return new Promise((resolve, reject) => {
            const writer = fs.createWriteStream(destination);

            response.data.pipe(writer);

            writer.on('finish', resolve);
            writer.on('error', err => {
                if(existsSync(destination)){
                    unlinkSync(destination);
                }
                reject(err);
            })

        })  
    } catch (err){
        const status = err.response?.status;

        const shouldRetry = attempt <= retries && (!status || status === 429 || status  >= 500);

        if(!shouldRetry) throw err;

        const delay = Math.pow(2, attempt) * 500;

        console.log(`Retry ${attempt} for ${url} in ${delay}ms`);

        await new Promise(r => setTimeout(r, delay));

        return downloadImageFile(url, destination, retries, attempt + 1);
    }
};

function createQueue({ maxConcurrent = 3, minTime = 400 }){
    let active = 0;
    let queue = [];
    let lastStart = 0;

    const next = () => {
        if(!queue.length) return;
        if(active >= maxConcurrent) return;

        const now = Date.now();
        const diff = now - lastStart;

        if(diff < minTime){
            setTimeout(next, minTime - diff);
            return;
        }

        const { task, resolve, reject } = queue.shift();
        active++;
        lastStart = Date.now();

        task()
            .then(resolve)
            .catch(reject)
            .finally(() => {
                active--;
                next();
            });
    };

    return task => new Promise((resolve, reject) => {
        queue.push({ task, resolve, reject });
        next();
    });
}

const schedule = createQueue({
    maxConcurrent: 8,
    minTime: 250,
})

const cards = data;

const totalImages = cards.reduce((sum, card) => sum + card.card_images.length, 0);

let completed = 0;

const jobs = [];

for(const card of cards){
    card.card_images.forEach((img, i) => {
        jobs.push(
            schedule( async () => {
                await imageDownload(card, img, i);
                
                completed++;
                const percent = ((completed / totalImages) * 100).toFixed(1);
                process.stdout.write(`Downloaded ${completed}/${totalImages} (${percent}%)\r`);
            })
        );
    })
}

await Promise.allSettled(jobs);

console.log('\nAll downloads finished');