const apiKey = 'demo';

// Function to fetch and display market overview
function getMarketOverview() {
    const url = `https://www.alphavantage.co/query?function=TOP_GAINERS_LOSERS&apikey=${apiKey}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const marketOverviewElement = document.getElementById('market-overview-data');
            let html = '<h3>Top 5 Gainers:</h3><ul>';
            if (data.top_gainers) {
                data.top_gainers.slice(0, 5).forEach(gainer => {
                    html += `<li>${gainer.ticker}: ${gainer.change_percentage}</li>`;
                });
            } else {
                html += '<li>Data not available</li>';
            }
            html += '</ul><h3>Top 5 Losers:</h3><ul>';
            if (data.top_losers) {
                data.top_losers.slice(0, 5).forEach(loser => {
                    html += `<li>${loser.ticker}: ${loser.change_percentage}</li>`;
                });
            } else {
                html += '<li>Data not available</li>';
            }
            html += '</ul>';
            marketOverviewElement.innerHTML = html;
        })
        .catch(error => {
            console.error('Error fetching market overview:', error);
            document.getElementById('market-overview-data').innerHTML = 'Failed to load market overview data. The demo API has limitations, please try again later.';
        });
}

// Function to fetch and display portfolio data
function getPortfolioData() {
    const portfolioElement = document.getElementById('portfolio-data');
    const symbols = ['IBM', 'AAPL', 'GOOG'];
    let portfolioHtml = '<ul>';
    let promises = symbols.map(symbol => {
        const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${apiKey}`;
        return fetch(url)
            .then(response => response.json())
            .then(data => {
                const quote = data['Global Quote'];
                if (quote && quote['01. symbol']) {
                    portfolioHtml += `<li>${quote['01. symbol']}: $${parseFloat(quote['05. price']).toFixed(2)} (${parseFloat(quote['10. change percent']).toFixed(2)}%)</li>`;
                }
            });
    });

    Promise.all(promises)
        .then(() => {
            portfolioHtml += '</ul>';
            portfolioElement.innerHTML = portfolioHtml;
        })
        .catch(error => {
            console.error('Error fetching portfolio data:', error);
            portfolioElement.innerHTML = 'Failed to load portfolio data. The demo API has limitations, please try again later.';
        });
}

// Function to fetch and display financial news
function getFinancialNews() {
    const url = `https://www.alphavantage.co/query?function=NEWS_SENTIMENT&apikey=${apiKey}`;
    fetch(url)
        .then(response => response.json())
        .then(data => {
            const newsElement = document.getElementById('news-data');
            let html = '<ul>';
            if (data.feed) {
                data.feed.slice(0, 5).forEach(article => {
                    html += `<li><a href="${article.url}" target="_blank">${article.title}</a></li>`;
                });
            } else {
                html += '<li>No news available</li>';
            }
            html += '</ul>';
            newsElement.innerHTML = html;
        })
        .catch(error => {
            console.error('Error fetching financial news:', error);
            document.getElementById('news-data').innerHTML = 'Failed to load financial news. The demo API has limitations, please try again later.';
        });
}

// Call all functions when the page loads
window.addEventListener('load', () => {
    getMarketOverview();
    getPortfolioData();
    getFinancialNews();
});
