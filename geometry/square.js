class Square extends Retangle {
    constructor(side) {
        super(width, height);
        this.side = side;
    }
}
const retangle = new Retangle(5, 3);
const square = new Square(4);