const userCard = document.getElementById("userCard");
const userImage = document.getElementById("userImage");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userCountry = document.getElementById("userCountry");
const getUserBtn = document.getElementById("getUserBtn");

getUserBtn.addEventListener("click", async () => {
  try {
    userName.textContent = "Loading...";
    userEmail.textContent = "";
    userCountry.textContent = "";
    userImage.src = "";

    const response = await fetch("https://randomuser.me/api/");

    if (!response.ok) throw new Error("Connection error");

    const data = await response.json();
    const user = data.results[0];

    userName.textContent = `${user.name.first + " " + user.name.last}`;
    userEmail.textContent = user.email;
    userCountry.textContent = user.location.country;
    userImage.src = user.picture.large;
  } catch (error) {
    userName.textContent = "Could not load user 😢";
    console.error(error);
  }
});
