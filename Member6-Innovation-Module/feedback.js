// ===== 1. Load saved reviews from localStorage =====
let reviews = JSON.parse(localStorage.getItem("reviews")) || [];
let selectedRating = 0;

// ===== 2. Get elements from the page =====
const form = document.getElementById("feedbackForm");
const nameInput = document.getElementById("name");
const projectInput = document.getElementById("project");
const commentInput = document.getElementById("comment");
const message = document.getElementById("message");
const filter = document.getElementById("filter");
const starButtons = document.querySelectorAll("#stars button");

// ===== 3. Star rating =====
function showStars(rating) {
  starButtons.forEach(function (button) {
    button.classList.toggle("selected", Number(button.dataset.value) <= rating);
  });
}

starButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    selectedRating = Number(button.dataset.value);
    showStars(selectedRating);
  });
});

// Make 4 become "★★★★☆"
function starText(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

// ===== 4. Submit a review =====
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop page reload

  const name = nameInput.value.trim();
  const project = projectInput.value.trim();
  const comment = commentInput.value.trim();

  if (!name || !project || !comment || selectedRating === 0) {
    message.textContent = "Please fill all fields and select a rating.";
    message.className = "message";
    return;
  }

  reviews.unshift({
    id: Date.now(),
    name: name,
    project: project,
    rating: selectedRating,
    comment: comment,
    date: new Date().toLocaleDateString("en-IN")
  });

  localStorage.setItem("reviews", JSON.stringify(reviews));

  form.reset();
  selectedRating = 0;
  showStars(0);
  message.textContent = "Thank you! Your review is saved.";
  message.className = "message success";
  showReviews();
});

// ===== 5. Show reviews and summary =====
function showReviews() {
  const list = reviews.filter(function (r) {
    return r.project.toLowerCase().includes(filter.value.trim().toLowerCase());
  });

  // Average rating
  let sum = 0;
  list.forEach(function (r) {
    sum += r.rating;
  });
  const average = list.length ? sum / list.length : 0;

  document.getElementById("average").textContent = average.toFixed(1);
  document.getElementById("averageStars").textContent = starText(Math.round(average));
  document.getElementById("total").textContent = list.length + " review(s)";

  // Rating bars (like Amazon)
  const bars = document.getElementById("bars");
  bars.innerHTML = "";

  for (let star = 5; star >= 1; star--) {
    const count = list.filter(function (r) { return r.rating === star; }).length;
    const percent = list.length ? (count / list.length) * 100 : 0;

    bars.innerHTML +=
      '<div class="bar-row"><span>' + star + ' ★</span>' +
      '<div class="bar"><div style="width:' + percent + '%"></div></div>' +
      '<span>' + count + '</span></div>';
  }

  // Review cards. textContent keeps user typing safe (no HTML runs).
  const reviewList = document.getElementById("reviewList");
  reviewList.innerHTML = "";

  if (list.length === 0) {
    reviewList.innerHTML = '<div class="card">No reviews found.</div>';
  }

  list.forEach(function (r) {
    const card = document.createElement("div");
    card.className = "card";

    addLine(card, "h4", r.name + " • " + r.project, "");
    addLine(card, "p", starText(r.rating), "gold");
    addLine(card, "p", r.comment, "");
    addLine(card, "p", r.date, "date");

    reviewList.appendChild(card);
  });
}

// Small helper: create an element and add it to a card
function addLine(parent, tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  parent.appendChild(element);
}

filter.addEventListener("input", showReviews);
showReviews();