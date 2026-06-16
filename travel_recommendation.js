const btnSearch = document.getElementById('btnSearch');
function searchDestination() {
    document.getElementById('header').textContent = "Search Results";
    document.getElementById('subheader').textContent = '';
    const input = document.getElementById('searchInput').value.toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('travel_recommendation_api.json')
      .then(response => response.json())
      .then(data => {
        const country = data.countries.find(item => item.name.toLowerCase() === input);
        const temple = input === 'temple';
        const beach = input === 'beach';
        const allcountries = input === "country";

        if (country) {
            country.cities.forEach(city => {
                resultDiv.innerHTML += `
                    <article class="card">
                        <img src="${city.imageUrl}" alt="${city.name}">
                        <div class="card-content">
                            <h2>${city.name}</h2>
                            <p>${city.description}</p>
                        </div>
                    </article>
                `;
            });
        } else if (temple) {
            data.temples.forEach(temple => {
                resultDiv.innerHTML += `
                    <article class="card">
                        <img src="${temple.imageUrl}" alt="${temple.name}">
                        <div class="card-content">
                            <h2>${temple.name}</h2>
                            <p>${temple.description}</p>
                        </div>
                    </article>
                `;
            })
        } else if (beach) {
            data.beaches.forEach(beach => {
                resultDiv.innerHTML += `
                    <article class="card">
                        <img src="${beach.imageUrl}" alt="${beach.name}">
                        <div class="card-content">
                            <h2>${beach.name}</h2>
                            <p>${beach.description}</p>
                        </div>
                    </article>
                `;
            })
        } else if (allcountries) {
            data.countries.forEach(country => {
                country.cities.forEach(city => {
                    resultDiv.innerHTML += `
                        <article class="card">
                            <img src="${city.imageUrl}" alt="${city.name}">
                            <div class="card-content">
                                <h2>${city.name}</h2>
                                <p>${city.description}</p>
                            </div>
                        </article>
                    `;
                });
            });
        } else {
          resultDiv.innerHTML = 'Nothing Found';
        }
      })
      .catch(error => {
        console.error('Error:', error);
        resultDiv.innerHTML = 'An error occurred while fetching data.';
      });
}
btnSearch.addEventListener('click', searchDestination);
const btnReset = document.getElementById('btnReset');
function reset() {
    document.getElementById('searchInput').value = '';
    window.location.reload();
}
btnReset.addEventListener('click', reset);