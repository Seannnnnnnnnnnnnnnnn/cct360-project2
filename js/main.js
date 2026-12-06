// CCT360 Project 2: main.js
// This one file is used by index.html, detail.html and contact.html.
// Code for just one page is inside an if, because querySelector
// gives back null when that page doesn't have the element.

// ---------- Cards from data and Feature 2: saved counter (index.html) ----------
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
  
    // One click listener on the whole list covers every Save button
    cardList.addEventListener("click", event => {
      const btn = event.target.closest(".save-btn");
      if (!btn) return;
      const id = Number(btn.dataset.id);
      // toggle gives back true when the class was just added
      const isSaved = btn.classList.toggle("is-saved");
      btn.textContent = isSaved ? "Saved" : "Save";
      btn.setAttribute("aria-pressed", isSaved);
      if (isSaved) {
        savedIds.push(id);
      } else {
        savedIds.splice(savedIds.indexOf(id), 1);
      }
      savedCount.textContent = savedIds.length;
    });
  }
  
  // ---------- Feature 1: dark mode toggle (every page) ----------
  const themeBtn = document.querySelector("#themeBtn");
  themeBtn.addEventListener("click", () => {
    // data-bs-theme sits on the <html> tag, so Bootstrap switches every colour at once
    const root = document.documentElement;
    const goDark = root.getAttribute("data-bs-theme") !== "dark";
    root.setAttribute("data-bs-theme", goDark ? "dark" : "light");
    themeBtn.textContent = goDark ? "Light mode" : "Dark mode";
    themeBtn.setAttribute("aria-pressed", goDark);
  });


// ---------- Feature 3: Read more / Show less (detail.html) ----------
const moreBtn = document.querySelector("#moreBtn");
const moreText = document.querySelector("#moreText");

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    // toggle gives back true when d-none was just added, meaning the text is hidden again
    const isHidden = moreText.classList.toggle("d-none");
    moreBtn.textContent = isHidden ? "Read more" : "Show less";
    moreBtn.setAttribute("aria-expanded", !isHidden);
  });
}

// ---------- Feature 4: live character counter and form check (contact.html) ----------
const contactForm = document.querySelector("#contactForm");
const message = document.querySelector("#message");
const charCount = document.querySelector("#charCount");

// Shows how many characters are typed so far, out of the max
function updateCharCount() {
  charCount.textContent = `${message.value.length} / ${message.maxLength} characters`;
}

// Puts a red error message under one field
function showError(input, text) {
  input.classList.add("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = text;
}

// Takes the error message off one field
function clearError(input) {
  input.classList.remove("is-invalid");
  document.querySelector(`#${input.id}Feedback`).textContent = "";
}

// Checks one field and gives back true if it is okay
function checkField(input) {
  clearError(input);
  if (input.validity.valueMissing) {
    showError(input, input.type === "checkbox" ? "Please tick this box." : "This field is required.");
    return false;
  }
  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }
  if (input.validity.tooShort) {
    showError(input, `Please write at least ${input.minLength} characters.`);
    return false;
  }
  return true;
}

if (contactForm) {
  updateCharCount();
  message.addEventListener("input", updateCharCount);

  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    let allGood = true;
    contactForm.querySelectorAll("[required]").forEach(field => {
      if (!checkField(field)) allGood = false;
    });
    if (!allGood) {
      contactForm.querySelector(".is-invalid").focus();
      return;
    }
    const firstName = document.querySelector("#firstName");
    const confirmBox = document.querySelector("#confirmBox");
    confirmBox.textContent = `Thanks, ${firstName.value}! I will reply soon.`;
    confirmBox.classList.remove("d-none");
    contactForm.reset();
    updateCharCount();
  });

  // Check the field again as soon as the visitor starts fixing it
  contactForm.addEventListener("input", event => {
    if (event.target.classList.contains("is-invalid")) {
      checkField(event.target);
    }
  });
}