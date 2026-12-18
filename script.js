// Här är alla defineringar
const textFields = document.querySelectorAll(".textfield");
const checkBox = document.getElementById("divStyle");
const removeButton = document.querySelector("#removeButton");
const boopDiv = document.querySelector("#boop");

// Denna hanterar input från textfälten och uppdaterar boopDiv med innehållet från fältet "content".
function handleTextFieldInput(event) {
  console.log(event.target);

  const id = event.target.id;
  const value = event.target.value;

  if (id === "content") {
    boopDiv.innerHTML = value;
  }
}

// Denna ska byta färg på boopdivs bakgrund när man skriver färgen i översta textfielded och rutan är ikryssad
// Notera att rutan måste kryssas ur och i för att få färgen att uppdatera
checkBox.addEventListener("change", function () {
  const color = textFields[0].value;
  boopDiv.style.backgroundColor = color;
});

// Denna lägger till en input-lyssnare på båda textfälten som kör handleTextFieldInput när användaren skriver.
textFields.forEach(function (textField) {
  textField.addEventListener("input", handleTextFieldInput);
});

// Denna tar bort boopdiv om man klickar på ta bort knappen
removeButton.addEventListener("click", function () {
  boopDiv.remove();
});
