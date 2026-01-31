function counter() {
    let count = 0;

    function increment() {
        count++;
        console.log(count);
    }

    return increment;
}


const myCounter = counter();
myCounter();
myCounter();
myCounter();