document.querySelector("#load").addEventListener("click", load);

function load() {
  const url = "https://jsonplaceholder.typicode.com/users";

  fetch(url)
    .then(function (responce) {
      return responce.json();
    })
    .then(function (users) {
      const ul = document.querySelector("#list");
      const html = users.map(function (item) {
        // пробежимся по массиву data с помощью метода map, который преобразовывает каждый элемент списка в зависимости от того, как это мы укажем. Внутри мы получаем некоторый объект item
        // дальше формируем сам элемент - возвращаем строку:
        return (
          "<li>" + item.id + " " + item.name + " (" + item.email + ")" + item.address.street + " </li>"
        );
      });
      //console.log(html.join(' '));
      ul.insertAdjacentHTML("afterbegin", html.join(" ")); // мы формируем именно HTML, поэтому и используем insertAdjacentHTML
    });
}
