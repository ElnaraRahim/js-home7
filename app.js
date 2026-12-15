function numCounter(text) {
    let count = 0;
    let i = 0;

    while (i < text.length) {
        if (/[a-zA-Z]/i.test(text[i])) {
            count++;
        }

        i++;
    }

    return count;
}

console.log(numCounter("congratulations"));