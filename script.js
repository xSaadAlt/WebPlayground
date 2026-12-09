const themeModeButton = document.getElementById("_ThemeMode");

themeModeButton.addEventListener("click", function() {

    if (document.body.classList.contains("light-mode")) {
        document.body.classList.remove("light-mode");
        document.body.classList.add("dark-mode");
        themeModeButton.textContent = "Light Mode";
    }  else if (document.body.classList.contains("dark-mode")) {
        document.body.classList.remove("dark-mode");
        document.body.classList.add("light-mode");
        themeModeButton.textContent = "Dark Mode";
    }
});
