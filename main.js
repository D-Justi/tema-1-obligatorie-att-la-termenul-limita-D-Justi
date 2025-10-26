const textProcessor = (algorithm, shouldEncode, data, opts) => {
    const isText = (val) => typeof val === "string" || val instanceof String;
    if (!isText(data)) throw new Error("InvalidType");
    if (typeof shouldEncode !== "boolean") throw new Error("InvalidType");

    data = data.valueOf();

    switch (algorithm) {
        case "rle": {
            if (shouldEncode) {

                if (/[0-9]/.test(data)) throw new Error("InvalidInput");

                let encoded = "";
                let run = 1;

                for (let i = 0; i < data.length; i++) {
                    if (data[i] === data[i + 1]) {
                        run++;
                    } else {
                        encoded += run + data[i];
                        run = 1;
                    }
                }

                return encoded;
            } else {

                if (data.length === 0) return "";

                if (/^[A-Za-z]/.test(data)) {
                    if (!/^[A-Za-z]+$/.test(data)) throw new Error("InvalidInput");
                    return data;
                }

                let decoded = "";
                let idx = 0;

                while (idx < data.length) {
                    let num = "";

                    while (idx < data.length && /[0-9]/.test(data[idx])) {
                        num += data[idx++];
                    }

                    if (!num) throw new Error("InvalidInput");
                    if (idx >= data.length || !/[A-Za-z]/.test(data[idx])) throw new Error("InvalidInput");

                    const count = parseInt(num, 10);
                    const char = data[idx++];
                    decoded += char.repeat(count);
                }

                return decoded;
            }
        }

        case "caesar": {
            if (typeof opts !== "object" || opts === null || typeof opts.shift !== "number") {
                throw new Error("InvalidInput");
            }

            const shift = opts.shift % 26;
            if (data.length === 0) return "";
            if (!/^[A-Za-z\s]*$/.test(data)) throw new Error("InvalidInput");

            const shiftText = (str, amount) => {
                return str.split("").map(ch => {
                    if (/[A-Za-z]/.test(ch)) {
                        const base = ch === ch.toUpperCase() ? 65 : 97;
                        const shifted = (ch.charCodeAt(0) - base + amount + 26) % 26;
                        return String.fromCharCode(base + shifted);
                    }
                    return ch;
                }).join("");
            };

            return shouldEncode ? shiftText(data, shift) : shiftText(data, -shift);
        }

        default:
            throw new Error("InvalidInput");
    }
};

module.exports = { textProcessor };