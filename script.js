function createGreeting() {

    let userName = document.getElementById("nameInput").value;
    let magicWord = document.getElementById("magicWordInput").value;

    let greetingMessage = `Greetings, ${userName}! May the power of ${magicWord} be with you!`;

    document.getElementById("greetingOutput").innerHTML = greetingMessage;

    alert(greetingMessage);
}
