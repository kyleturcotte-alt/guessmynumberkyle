let random_number = randint(1, 6)
let user_number = game.askForNumber("Pick a random number between 1-6")
forever(function () {
    if (user_number == random_number) {
        game.splash("You got the correct number!")
    }
    if (user_number != random_number) {
        game.splash("You got the wrong number!")
    }
    game.splash("The correct number was", random_number)
})
