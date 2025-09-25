class Cipher {
    constructor() {
        this.messages = [];
    }

    addMessage(msg) {
        this.messages.push(msg);
    }

    shiftText(text, key) {
        const result = [];
        for (let char of text) {
            if (char >= 'А' && char <= 'Я') {
                const code = char.charCodeAt(0);
                const shifted = ((code - 1040 + key) % 32 + 32) % 32 + 1040;
                result.push(String.fromCharCode(shifted));
            }
            else if (char >= 'а' && char <= 'я') {
                const code = char.charCodeAt(0);
                const shifted = ((code - 1072 + key) % 32 + 32) % 32 + 1072;
                result.push(String.fromCharCode(shifted));
            }
            else if (char >= 'A' && char <= 'Z') {
                const code = char.charCodeAt(0);
                const shifted = ((code - 65 + key) % 26 + 26) % 26 + 65;
                result.push(String.fromCharCode(shifted));
            }
            else if (char >= 'a' && char <= 'z') {
                const code = char.charCodeAt(0);
                const shifted = ((code - 97 + key) % 26 + 26) % 26 + 97;
                result.push(String.fromCharCode(shifted));
            }
            else {
                result.push(char);
            }
        }
        return result.join('');
    }

    encodeAll(key) {
        this.messages = this.messages.map(msg => this.shiftText(msg, key));
    }

    decodeAll(key) {
        this.messages = this.messages.map(msg => this.shiftText(msg, -key));
    }
}


const cipher = new Cipher();

cipher.addMessage("Привіт!");
cipher.addMessage("Секретне повідомлення");
cipher.addMessage("Hello World!");

console.log("До шифрування:", cipher.messages);

cipher.encodeAll(2);
console.log("Після шифрування:", cipher.messages);

cipher.decodeAll(2);
console.log("Після розшифрування:", cipher.messages);
