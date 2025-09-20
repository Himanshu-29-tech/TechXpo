const newsListEl = document.getElementById('news-list');
const languageSelect = document.getElementById('language-select');
let currentArticles = []; // store current fetched articles

// Replace with your actual API keys
const OPEN_CAGE_API_KEY = 'd7e885c977404920a3914c2523905763';
const NEWS_API_KEY = '0f78806fcd014b88bdb581d3a3066ad4';

// Step 1: Get user coordinates using Geolocation API
function fetchUserLocation() {
    if (!navigator.geolocation) {
        newsListEl.innerHTML = '<p>Geolocation is not supported by your browser.</p>';
        return;
    }

    navigator.geolocation.getCurrentPosition(
        position => {
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            reverseGeocode(lat, lon);
        },
        error => {
            newsListEl.innerHTML = `<p>Unable to retrieve your location: ${error.message}</p>`;
        }
    );
}

// Step 2: Reverse geocode to get state name
function reverseGeocode(lat, lon) {
    const url = `https://api.opencagedata.com/geocode/v1/json?q=${lat}+${lon}&key=${OPEN_CAGE_API_KEY}&no_annotations=1&language=en`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.results && data.results.length > 0) {
                let state = null;
                const components = data.results[0].components;
                state = components.state || components.region || components.county;

                if (state) {
                    fetchNews(state);
                } else {
                    newsListEl.innerHTML = '<p>Could not determine your state from location.</p>';
                }
            } else {
                newsListEl.innerHTML = '<p>No location data found.</p>';
            }
        })
        .catch(err => {
            newsListEl.innerHTML = '<p>Error while determining your state.</p>';
        });
}

// Step 3: Fetch agriculture news for the state
function fetchNews(state) {
    newsListEl.innerHTML = `<p>Fetching agriculture news for ${state}...</p>`;

    const query = encodeURIComponent(`agriculture AND ${state}`);
    const url = `https://newsapi.org/v2/everything?q=${query}&language=en&sortBy=publishedAt&pageSize=10&apiKey=${NEWS_API_KEY}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.articles && data.articles.length > 0) {
                currentArticles = data.articles;
                displayNews(currentArticles); // show English initially
            } else {
                newsListEl.innerHTML = `<p>No recent agriculture news found for ${state}.</p>`;
            }
        })
        .catch(err => {
            newsListEl.innerHTML = `<p>Failed to fetch news: ${err.message}</p>`;
        });
}

// Step 4: Display news articles in the sidebar
function displayNews(articles) {
    newsListEl.innerHTML = '';
    articles.forEach(article => {
        const item = document.createElement('div');
        item.className = 'news-item';

        const title = document.createElement('a');
        title.href = article.url;
        title.target = '_blank';
        title.rel = 'noopener noreferrer';
        title.textContent = article.title;

        const desc = document.createElement('p');
        desc.textContent = article.description || '';

        item.appendChild(title);
        item.appendChild(desc);
        newsListEl.appendChild(item);
    });
}

// Translate a single news article title and description using LibreTranslate API
async function translateNewsItem(title, description, targetLang) {
    const apiUrl = 'https://libretranslate.de/translate'; // public free instance
    const translateText = async (text) => {
        if (!text) return '';
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                q: text,
                source: 'en',
                target: targetLang,
                format: 'text'
            }),
        });

        if (!response.ok) {
            throw new Error('Translation API error');
        }

        const data = await response.json();
        return data.translatedText;
    };

    const translatedTitle = await translateText(title);
    const translatedDescription = await translateText(description);

    return { title: translatedTitle, description: translatedDescription };
}

// Translate an array of articles dynamically
async function translateArticles(articles, targetLang) {
    const translatedArticles = [];
    for (const article of articles) {
        try {
            const translated = await translateNewsItem(article.title, article.description, targetLang);
            translated.url = article.url; // preserve original URL
            translatedArticles.push(translated);
        } catch (err) {
            // On error fallback to original English text
            translatedArticles.push({
                title: article.title,
                description: article.description,
                url: article.url
            });
        }
    }
    return translatedArticles;
}

// Handle language selection changes
languageSelect.addEventListener('change', async () => {
    const lang = languageSelect.value;
    if (lang === 'en') {
        displayNews(currentArticles); // show original English text
    } else {
        newsListEl.innerHTML = '<p>Translating news, please wait...</p>';
        const translated = await translateArticles(currentArticles, lang);
        displayNews(translated);
    }
});

// Initialize the app
fetchUserLocation();