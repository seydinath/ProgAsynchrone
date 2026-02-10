async function parallelCalls(urls) {
  const responses = await Promise.all(urls.map((url) => fetch(url)));
  const data = await Promise.all(responses.map((res) => res.json()));

  console.log(data);
}

const urls = [
  "https://jsonplaceholder.typicode.com/posts/1",
  "https://jsonplaceholder.typicode.com/posts/2",
  "https://jsonplaceholder.typicode.com/posts/3",
];

parallelCalls(urls).catch((error) => {
  console.error("Erreur lors des appels paralleles :", error);
});
