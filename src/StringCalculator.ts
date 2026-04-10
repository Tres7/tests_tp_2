export class StringCalculator {
    add (numbers: string): number {
        if (!numbers || numbers.length === 0) {
            return 0;
        }
        const { delimiter, numberString } = this.parseDelimiter(numbers);
        const parts = numberString.split(delimiter);
        let sum = 0;
        let negatives: any[] = [];

        for (let i = 0; i < parts.length; i++) {
            if(parseInt(parts[i]) < 0) {
                negatives.push(parts[i]);
            }
            if (parts[i].trim() === '') {
                continue;
            }
            sum += parseInt(parts[i]);
        }

        if (negatives.length > 0 ) {
            throw new Error(`Nombres negatifs interdits : ${negatives.join(', ')}`)
        }
        return sum;
    }

    private parseDelimiter(numbers: string): {delimiter: string, numberString: string} {
        if (numbers.startsWith('//')) {
            const delimiterEndIndex = numbers.indexOf('\n');
            const delimiter = numbers.substring(2, delimiterEndIndex);
            const numberString = numbers.substring(delimiterEndIndex + 1);
            return { delimiter, numberString };
        }
        return { delimiter: ',', numberString: numbers };
    }
}