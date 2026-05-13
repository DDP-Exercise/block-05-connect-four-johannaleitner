"use strict";

//TODO: Think of this view as your game board.
//      Your view should listen to various custom events of your model.
//      For each event of your model, there should be a clear visual
//      representation of what's going on.

export let view = {

    init() {

        document.body.innerHTML = `
            <h1 class="title">Barbie Connect Four</h1>
            <div id="currentPlayer">
                Barbie's Turn 
            </div>
            <div id="board"></div>
            <div id="message"></div>
        `;

        let board = document.getElementById("board");

        for (let row = 0; row < 6; row++) {

            for (let col = 0; col < 7; col++) {

                let slot = document.createElement("div");

                slot.classList.add("slot");

                slot.dataset.row = row;
                slot.dataset.col = col;

                board.appendChild(slot);
            }
        }
    },

//TODO: Update the field. Show the whole battlefield with all the stones
//      that are already played.

//DONE:
//      - Added renderStone()

    renderStone(row, col, playerClass) {

        let slot = document.querySelector(
            `.slot[data-row="${row}"][data-col="${col}"]`
        );

        let coin = document.createElement("div");

        coin.classList.add("coin");
        coin.classList.add(playerClass);

        slot.appendChild(coin);
    },

//TODO: Show the current player

//DONE:
//      - Added updateActivePlayer()

    updateActivePlayer(playerClass) {
        console.log(playerClass);

        let playerText = document.getElementById("currentPlayer");
        document.body.classList.remove("player1turn", "player2turn");

        if (playerClass === "player1") {
            playerText.textContent = "Barbie's Turn";
            document.body.classList.add("player1turn");
        } else {
            playerText.textContent = "Heart's Turn";
            document.body.classList.add("player1turn");
        }
    },

//TODO: Notify the player when the game is over. Make it clear how the
//      Game ended. If it's a win, show the winning stones.

//DONE:
//      - Added end screen
//      - Highlights winning stones

    showEndScreen(message) {

        document.getElementById("message").textContent = message;
    },

    highlightWinningStones(stones) {

        stones.forEach(([row, col]) => {

            let slot = document.querySelector(
                `.slot[data-row="${row}"][data-col="${col}"]`
            );

            slot.classList.add("winner");
        });
    }

};