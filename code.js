function Submit() 
{
    //Find the name input field and get the value
    let field = document.querySelector("#name-input");
    let villainName = field.value;

    //Find the last seen input field and get the value
    field = document.querySelector("#last-seen-input");
    let lastSeen = field.value;

    //Find the reward amount input field and get the value
    field = document.querySelector("#reward-amount");
    let rewardAmount = field.value;

    //Update the wanted poster with the captured information
    document.querySelector("#villains-name").textContent = villainName;
    document.querySelector("#last-seen").textContent = lastSeen;
    document.querySelector("#reward-amount").textContent = rewardAmount;

    let poster = document.querySelector("div");
    poster.classList.remove("hidden");
    poster.querySelector("img").src = `images/${villainName}.png`;
}