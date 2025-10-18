const list = document.querySelector(".list");
const sort = document.querySelector(".sort");
const input = document.querySelector(".input__in");
const elOvoz = document.querySelector(".ovoz");
const record = new webkitSpeechRecognition();

function renderFilmsList(arr, parent) {
  parent.innerHTML = "";
  for (let i = 0; i < arr.length; i++) {
    parent.insertAdjacentHTML(
      "beforeend",
      `
        <a href="./secnd.html?id=${arr[i].id}" class="product-link">
          <li class="item">
            <img class="film-img" src="${arr[i].poster}" alt="${arr[i].title}">
            <p class="item__title">${arr[i].overview}</p>
            <h2 class="item__title title1">${arr[i].id}</h2>
            <h2 class="item__title">${arr[i].title}</h2>
          </li>
        </a>
      `
    );
  }
}

renderFilmsList(films, list);

input.addEventListener("input", () => {
  let filterByInput = films.filter((el) => {
    return el.title.toLowerCase().includes(input.value.toLowerCase());
  });

  renderFilmsList(filterByInput, list);
});


elOvoz.onclick = function () {
  record.start();
};

record.onend = () => {
  console.log("end");
}

record.onresult = function (event) {
  let result = event.results[0][0].transcript;
  input.value = result;

  let filterByInput = films.filter((el) => {
    return el.title.toLowerCase().includes(result.toLowerCase());
  });

  renderFilmsList(filterByInput, list)
}

sort.addEventListener("input", () => {
  if (sort.value == "a-z") {
    films.sort((a, b) => a.title.localeCompare(b.title));
    renderFilmsList(films, list);
  }

  if (sort.value == "z-a") {
    films.sort((a, b) => b.title.localeCompare(a.title));
    renderFilmsList(films, list);
  }

  if (sort.value == "inc") {
    films.sort((a, b) => b.id - a.id);
    renderFilmsList(films, list);
  }

  if (sort.value == "dec") {
    films.sort((a, b) => a.id - b.id);
    renderFilmsList(films, list);
  }
});
