// CCT360 Project 2: main.js
// This one file is used by index.html, detail.html and contact.html.
// Code for just one page is inside an if, because querySelector
// gives back null when that page doesn't have the element.

// ---------- Cards from data (index.html) ----------
const savedIds = [];
const savedCount = document.querySelector("#savedCount");
const cardList = document.querySelector("#cardList");

// Makes the HTML for one card, plus its Details pop-up
function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100">
        <img src="${item.image}" class="card-img-top" alt="${item.alt}">
        <div class="card-body d-flex flex-column">
          <h3>${item.title}</h3>
          <p class="mb-1">${item.category} · ${item.role}</p>
          <p>${item.description}</p>
          <div class="d-flex gap-2 mt-auto">
            <button type="button" class="btn-outline theme-primary"
              data-bs-toggle="dialog" data-bs-target="#dialog-${item.id}">Details</button>
            <button type="button" class="btn-solid theme-primary save-btn"
              data-id="${item.id}" aria-pressed="false">Save</button>
          </div>
        </div>
      </div>
      <dialog class="dialog" id="dialog-${item.id}" aria-labelledby="dialogTitle-${item.id}">
        <div class="dialog-header">
          <h2 class="dialog-title" id="dialogTitle-${item.id}">${item.title}</h2>
          <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
        </div>
        <div class="dialog-body">
          <p><strong>${item.role}</strong></p>
          <p>${item.focus}</p>
        </div>
      </dialog>
    </div>`;
}

if (cardList) {
  // Make a card for every item in data.js and put them on the page
  cardList.innerHTML = items.map(cardHTML).join("");
}