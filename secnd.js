let url = new URLSearchParams(window.location.search);
let filmBox = document.querySelector(".film-box");
let filmId = url.get("id");
let film = films.find((el) => el.id == filmId);
let arr = [film];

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
