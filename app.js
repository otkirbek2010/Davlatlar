// Malumotlarni Apidan olib kelish
// Api asosida templatega uzatish
// Filtratsiya qismi qilamiz
// Search qismini qilamiz
// tungi rejim

let countries = document.querySelector('.countries');

async function getCountry() {
  try {
    const url = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,region,flags,population,borders');
    const res = await url.json();

    res.forEach((element) => {
      showCountry(element);
    });
  } catch (error) {
    console.error('API dan maʼlumot olishda xatolik:', error);
  }
}

getCountry();

function showCountry(data) {
  let country = document.createElement('div');
  country.classList.add('country');

  country.innerHTML = `
    <div class="country-img">
        <img src="${data.flags.png}" alt="${data.name.common}">
    </div>
    <div class="country-info">
        <h5 class="countryName">${data.name.common}</h5>
        <p class="regionName"><strong>Region: </strong>${data.region}</p>
        <p><strong>Population: </strong>${data.population.toLocaleString()}</p>
        <p><strong>Capital: </strong>${data.capital ? data.capital[0] : 'N/A'}</p>
        <p><strong>Borders: </strong>${data.borders ? data.borders.join(', ') : 'No Borders'}</p>
    </div>`;
  countries.append(country);
}

// === Region filter ===
let dropDown = document.querySelector('.dropDown');
let drop = document.querySelector('.drop');
let region = document.querySelectorAll('.region');
let regionName = document.getElementsByClassName('regionName');

region.forEach((element) => {
  element.addEventListener('click', (e) => {
    drop.classList.add('showDropDown');
    Array.from(regionName).forEach((item) => {
      if (item.innerHTML.includes(element.innerHTML) || element.innerHTML === 'All') {
        item.parentElement.parentElement.style.display = "grid";
      } else {
        item.parentElement.parentElement.style.display = "none";
      }
    });
  });
});

dropDown.addEventListener('click', () => {
  drop.classList.toggle('showDropDown');
});

// === Search filter ===
let search = document.querySelector('.search');
let countryName = document.getElementsByClassName('countryName');

search.addEventListener('input', (e) => {
  let element = (e.target.value).toLowerCase();
//   console.log(element);
  Array.from(countryName).forEach((item) => {
    let data = (item.innerHTML).toLowerCase();
    if (data.includes(element)) {
      item.parentElement.parentElement.style.display = "grid";
    } else {
      item.parentElement.parentElement.style.display = "none";
    }
  });
});

// === Dark mode ===
let toggle = document.querySelector('.toggle');
let moon = document.querySelector('.moon');

toggle.addEventListener('click', () => {
  moon.classList.toggle('fas');
  document.body.classList.toggle('dark');
});