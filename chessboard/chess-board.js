function initializeChessboard() {
    const chessboard = document.createElement("div");
    chessboard.classList.add("chessboard");

    let selectedSquare = null; // viimane ruut, millele vajutati

    for (let row = 1; row <= 8; row++) { // loob ise read ja tulbad
        for (let col = 1; col <= 8; col++) {

            const square = document.createElement("div");
            square.classList.add("square");
            square.id = `square-${row}-${col}`; // loob ise ruudud õige nummerdusega

            if ((row + col) % 2 === 0) { // sest paarisarvud peavad olema valged, nt rida 1 + tulp 1
                square.classList.add("white");
            } else {
                square.classList.add("black");
            }

            square.addEventListener("click", function () {

                if (selectedSquare === square) { // kui vajutad uuesti samale ruudule, mis on juba punane
                    square.classList.remove("red");
                    selectedSquare = null;
                    return;
                }

                if (selectedSquare) {
                    selectedSquare.classList.remove("red"); // kui juba oli vajutatud, võtab eelmiselt punase ära
                }

                square.classList.add("red"); // vajutusel teeb punaseks
                selectedSquare = square;
            });

            chessboard.appendChild(square); // lisab ruudud mängulauale
        }
    }

    document.body.appendChild(chessboard);
}

