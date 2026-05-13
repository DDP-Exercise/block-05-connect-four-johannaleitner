"use strict";

//TODO: Think of this model as the game-logic.
//      The model knows everything that is neccessary to manage
//      the game. It knows the players, know who's turn it is,
//      knows all the stones and where they are, knows if the
//      game is over and if so, why (draw or winner). It knows
//      which stones are the winning stones. The model also has
//      sovereignty over the battlefield.
//      First step: Create your model-object with all the properties
//      necessary to store that information.

export let Barbie = {
    name: "Barbie",
    color: "pink",
    coin: "Barbie-head",
    class: "player1"
};

export let Heart = {
    name: "Heart",
    color: "purple",
    coin: "Heart",
    class: "player2"
};

export let modelObject = {
    board: [],
    currentPlayer: Barbie,
    isGameOver: false,
    winningStones: [],

//TODO: Prepare some customEvents. The model should dispatch events when
//      - The Player Changes
//      - A stone was inserted
//      - The Game is over (Draw or Winner)
//      Don't forget to give your events a namespace.
//      For each customEvent, just make a >method< for your model-object,
//      that, when called, dispatches the event. Nothing else should
//      happen in those methods.

//DONE:
//      - Added c4:playerChanged event
//      - Added c4:stoneInserted event
//      - Added c4:gameOver event

    dispatchPlayerChanged() {
        window.dispatchEvent(new CustomEvent("c4:playerChanged", {
            detail: {
                player: this.currentPlayer
            }
        }));
    },

    dispatchStoneInserted(row, col, player) {
        window.dispatchEvent(new CustomEvent("c4:stoneInserted", {
            detail: {
                row,
                col,
                player
            }
        }));
    },

    dispatchGameOver(result, winner = null, winningStones = []) {
        window.dispatchEvent(new CustomEvent("c4:gameOver", {
            detail: {
                result,
                winner,
                winningStones
            }
        }));
    },

//TODO: Initiate the battlefield. Your model needs a representation of the
//      battlefield as data (two-dimensional array). Obviously, there are
//      no stones yet in the field.

    init() {
        this.isGameOver = false;
        this.currentPlayer = Barbie;
        this.winningStones = [];

        this.board = [
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0],
        ];
    },

//TODO: The model should offer a method to insert a stone at a given column.
//      If the stone can be inserted, the model should insert the stone,
//      dispatch an event to let the world know that the battlefield has changed
//      and check if the game is over now.
//      Hint: This method will be called later by your controller, when the
//      user makes an according input.

//DONE:
//      - Added insertStone(column)
//      - Prevented moves after game over
//      - Prevented insertion into full columns
//      - Dispatches events after inserting stones

    insertStone(column) {
        if (this.isGameOver) return;
        for (let row = 5; row >= 0; row--) {
            if (this.board[row][column] === 0) {
                this.board[row][column] = this.currentPlayer;
                this.dispatchStoneInserted(row, column, this.currentPlayer);
                if (this.checkWinner(row, column)) {
                    this.isGameOver = true;
                    this.dispatchGameOver(
                        "win",
                        this.currentPlayer,
                        this.winningStones
                    );
                    return;
                }

                if (this.checkDraw()) {
                    this.isGameOver = true;
                    this.dispatchGameOver("draw");
                    return;
                }
                this.changePlayer();
                return;
            }
        }

        alert("This column is already full!");
    },

//TODO: Methods to check if the game is over, either by draw or a win.
//      Let the world know in both cases what happend. If it's a win,
//      Don't forget to store the winning stones and add this >detail<
//      to your custom event.

//DONE:
//      - Added winner detection
//      - Added draw detection
//      - Stores winning stones

    checkDraw() {
        return this.board.every(row =>
            row.every(cell => cell !== 0)
        );
    },

    checkWinner(row, col) {

        let directions = [
            [0, 1],
            [1, 0],
            [1, 1],
            [1, -1]
        ];

        for (let [dx, dy] of directions) {
            let stones = [[row, col]];
            let count = 1;
            for (let dir = -1; dir <= 1; dir += 2) {
                let r = row + dx * dir;
                let c = col + dy * dir;

                while (
                    r >= 0 &&
                    r < 6 &&
                    c >= 0 &&
                    c < 7 &&
                    this.board[r][c] === this.currentPlayer
                    ) {

                    stones.push([r, c]);
                    count++;

                    r += dx * dir;
                    c += dy * dir;
                }
            }

            if (count >= 4) {
                this.winningStones = stones;
                return true;
            }
        }
        return false;
    },

//TODO: Method to change the current player (and dispatch the according event).

//DONE:
//      - Added player switching
//      - Dispatches playerChanged event

    changePlayer() {

        this.currentPlayer =
            this.currentPlayer === Barbie
                ? Heart
                : Barbie;

        this.dispatchPlayerChanged();
    }

};