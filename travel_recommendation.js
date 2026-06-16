const btnSearch = document.getElementById('btnSearch');
function searchDestination() {
    const input = document.getElementById('searchInput').value.toLowerCase();
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = '';

    fetch('travel_recommendation_api.json')
      .then(response => response.json())
      .then(data => {
        const country = data.countries.find(item => item.name.toLowerCase() === input);
        const temple = input === 'temple';
        const beach = input === 'beach';

        if (country) {
            country.cities.forEach(city => {
                resultDiv.innerHTML += `<h2>${city.name}</h2>`;
                resultDiv.innerHTML += `<img src="${city.imageUrl}" alt="hjh">`;
                resultDiv.innerHTML += `<p>${city.description}</p>`;
            });
        } else if (temple) {
            data.temples.forEach(temple => {
                resultDiv.innerHTML += `<h2>${temple.name}</h2>`;
                resultDiv.innerHTML += `<img src="${temple.imageUrl}" alt="hjh">`;
                resultDiv.innerHTML += `<p>${temple.description}</p>`;
            })
        } else if (beach) {
            data.beaches.forEach(beach => {
                resultDiv.innerHTML += `<h2>${beach.name}</h2>`;
                resultDiv.innerHTML += `<img src="${beach.imageUrl}" alt="hjh">`;
                resultDiv.innerHTML += `<p>${beach.description}</p>`;
            })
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