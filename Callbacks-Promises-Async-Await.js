
// YT Video: https://www.youtube.com/watch?v=PoRJizFvM7s

// Callbacks

// Uncomment the below code to run callbacks example.

// const posts = [
//   { title: 'Post One', body: 'This is post one' },
//   { title: 'Post Two', body: 'This is post two' }
// ];

// function getPost() {
//   setTimeout(() => {
//     let output = ''
//     posts.forEach((post) => {
//       output += `<li>${post.title}</li>`;
//     })
//     document.body.innerHTML = output
//   }, 1000);
// }

// function createPost(post, callback) {
//   setTimeout(() => {
//     posts.push(post)
//     callback()
//   }, 2000);
// }

// createPost({ title: 'Post Three', body: 'This is post three' }, getPost);

// Promises

// Uncomment the below code to run promises example.

const posts = [
  { title: 'Post One', body: 'This is post one' },
  { title: 'Post Two', body: 'This is post two' }
];

function getPost() {
  setTimeout(() => {
    let output = ''
    posts.forEach((post) => {
      output += `<li>${post.title}</li>`;
    })
    document.body.innerHTML = output
  }, 1000);
}

function createPost(post) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Validation checks
      if (!post || typeof post !== "object") {
        return reject('Error: Invalid post');
      }
      if (!post.title || !post.body) {
        return reject("Error: Post must have both title and body");
      }
      if (posts.some(p => p.title === post.title)) {
        return reject(`Error: Post with title "${post.title}" already exists`);
      }

      posts.push(post);
      resolve();
    }, 2000);
  })
}

// createPost({ title: 'Post Three', body: 'This is post three' })
//   .then(getPost)
//   .catch(err => console.log(err))

// Async / Await
// async function init() {
//   await createPost({ title: 'Post Three', body: 'This is post three' });

//   getPost();
// }

// init();

// Async / Await / Fetch
async function fetchUser() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');

  const data = await res.json();

  console.log(data);
}

fetchUser();

// Promise.all

// Promise.all and other Promise methods in detail: https://chatgpt.com/c/68d17855-70bc-8326-8fbc-0db06e9274b5

// const promise1 = Promise.resolve('Hello World');
// const promise2 = 10;
// const promise3 = new Promise((resolve, reject) => setTimeout(resolve, 2000, 'Goodbye'));
// const promise4 = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());

// Promise.all([promise1, promise2, promise3, promise4]).then((values) => console.log(values))