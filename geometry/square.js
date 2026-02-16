import { Rectangle } from './rectangle.js';

class Square extends Rectangle {
    constructor(side) {
        this.side = side;
        super(this.width, this.height) = side;
    }
}
const rectangle = new Rectangle(5, 3);
const square = new Square(4);