async function concurrentRequests() {
  const url1 = "https://jsonplaceholder.typicode.com/todos/1";
  const url2 = "https://jsonplaceholder.typicode.com/todos/2";

  const [res1, res2] = await Promise.all([fetch(url1), fetch(url2)]);
  const [data1, data2] = await Promise.all([res1.json(), res2.json()]);

  console.log({ data1, data2 });
}

concurrentRequests().catch((error) => {
  console.error("Erreur lors des requetes :", error);
});
