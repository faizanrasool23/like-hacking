function demoLogin() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    alert(
        "⚠️ EDUCATION MESSAGE ⚠️\n\n" +
        "If this web is real,\n" +
        "so your data was hacked.\n\n" +
        "don't login unknown websites!"
    );

    // Data kahin save ya send NAHI ho raha
}
