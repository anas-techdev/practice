const url = "https://jsonplaceholder.typicode.com/postss";
const what = fetch(url)
  .then((res) => {
    if (res.ok) {
      return res.json();
    } else {
      console.log("something went wrong");
    }
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error);
  });
