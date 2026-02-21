
const postsContainer = document.getElementById("posts");
const newPostBtn = document.getElementById("new-post-btn");
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("close-modal");
const savePostBtn = document.getElementById("save-post");
const postTitle = document.getElementById("post-title");
const postContent = document.getElementById("post-content");
const postCategory = document.getElementById("post-category");
const searchInput = document.getElementById("search");
const toggleDarkBtn = document.getElementById("toggle-dark");

let posts = JSON.parse(localStorage.getItem("posts")) || [];

function renderPosts(filter="") {
  postsContainer.innerHTML = "";
  posts
    .filter(post => post.title.toLowerCase().includes(filter.toLowerCase()) || post.content.toLowerCase().includes(filter.toLowerCase()))
    .forEach((post, index) => {
      const postEl = document.createElement("div");
      postEl.classList.add("post");
      postEl.innerHTML = `
        <h3>${post.title}</h3>
        ${post.category ? `<div class="category">${post.category}</div>` : ""}
        <p>${post.content}</p>
        <button onclick="deletePost(${index})">Delete</button>
      `;
      postsContainer.appendChild(postEl);
    });
}

// Save posts
function savePosts() {
  localStorage.setItem("posts", JSON.stringify(posts));
}

// Delete post
window.deletePost = function(index) {
  posts.splice(index, 1);
  savePosts();
  renderPosts(searchInput.value);
}

// Open/close modal
newPostBtn.addEventListener("click", () => modal.classList.remove("hidden"));
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  postTitle.value = "";
  postContent.value = "";
  postCategory.value = "";
});

// Save new post
savePostBtn.addEventListener("click", () => {
  const title = postTitle.value.trim();
  const content = postContent.value.trim();
  const category = postCategory.value.trim();
  if (title && content) {
    posts.unshift({ title, content, category });
    savePosts();
    renderPosts(searchInput.value);
    modal.classList.add("hidden");
    postTitle.value = "";
    postContent.value = "";
    postCategory.value = "";
  } else {
    alert("Please enter both title and content!");
  }
});

// Search posts
searchInput.addEventListener("input", () => renderPosts(searchInput.value));

// Dark mode toggle
toggleDarkBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

// Initial render
renderPosts();