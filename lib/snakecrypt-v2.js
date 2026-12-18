// noinspection DuplicatedCode, SpellCheckingInspection
export var V2;
(function (V2) {
    /**
     * main codec class
     **/
    class Codec {
        /**
         * the instance for this codec
         */
        static instance;
        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        static getInstance() {
            return (this.instance ??= new Codec());
        }
        /**
         * delimiter used to separate encoded data chunks
         **/
        static DELIMITER = "//";
        /**
         * characters the snakecrypt codec supports (all UTF-8 chars)
         **/
        static TARGET_CHARSET = (() => {
            const chars = [];
            for (let i = 32; i <= 126; i++) {
                chars.push(String.fromCharCode(i));
            }
            return chars;
        })();
        /**
         * encoder map for encoding input
         **/
        encoder;
        /**
         * decoder map for decoding output
         **/
        decoder;
        /**
         * instance constructor
         **/
        constructor() {
            this.encoder = new Map();
            this.decoder = new Map();
            let offset = 1;
            for (let i = 0; i < Codec.TARGET_CHARSET.length; i++) {
                const char = Codec.TARGET_CHARSET[i];
                const base = offset.toString();
                let encoded = "";
                switch (i % 7) {
                    case 0: {
                        encoded = base.padStart(3, "0");
                        break;
                    }
                    case 1: {
                        encoded = `${base}0`;
                        break;
                    }
                    case 2: {
                        encoded = `${base}${base}`;
                        break;
                    }
                    case 3: {
                        encoded = `0${base}0`;
                        break;
                    }
                    case 4: {
                        encoded = `${base}0${base}`;
                        break;
                    }
                    case 5: {
                        encoded = `${base}${base}0`;
                        break;
                    }
                    case 6: {
                        encoded = `${base}${base}${base}`;
                        offset *= 2;
                        break;
                    }
                }
                this.encoder.set(char, encoded);
                this.decoder.set(encoded, char);
            }
        }
        /**
         * encodes a specified input
         *
         * @param input the input string to encode
         *
         * @return a new {@linkcode EncodedDataValue} instance with the encoded input
         *
         * @throws Error if the specified input is {@linkcode undefined}
         **/
        encode(input) {
            if (input) {
                const buffer = [];
                for (let i = 0; i < input.length; i++) {
                    const char = input.charAt(i);
                    const encodedChar = this.encoder.get(char);
                    if (encodedChar) {
                        buffer.push(encodedChar.toString());
                    } else {
                        buffer.push(char);
                    }
                }
                const built = buffer.join(Codec.DELIMITER);
                const decoded = this.decode(built);
                return {
                    input() {
                        return input;
                    },
                    output() {
                        return built;
                    },
                    chunks() {
                        return buffer;
                    },
                    base64() {
                        return btoa(built);
                    },
                    dataUrl(type = "text/plain") {
                        return `data:${type};base64,${btoa(built)}`;
                    },
                    decoded() {
                        return decoded;
                    },
                };
            }
            throw new Error("cannot encode an undefined input");
        }
        /**
         * decodes the specified input
         *
         * @param encoded the encoded snakecrypt string to decode
         *
         * @return the decoded output string
         *
         * @throws Error if the specified input is {@linkcode undefined}
         **/
        decode(encoded) {
            if (encoded) {
                const buffer = [];
                let stripped;
                if (typeof encoded !== "string") {
                    stripped = encoded.output().split(Codec.DELIMITER);
                } else {
                    stripped = encoded.split(Codec.DELIMITER);
                }
                for (let i = 0; i < stripped.length; i++) {
                    const chunk = stripped[i];
                    const decodedChar = this.decoder.get(chunk);
                    if (decodedChar) {
                        buffer.push(decodedChar);
                    } else {
                        buffer.push(chunk);
                    }
                }
                return buffer.join("");
            }
            throw new Error("cannot decode an undefined input");
        }
    }
    V2.Codec = Codec;
})(V2 || (V2 = {}));
/**
 * direct codec access
 *
 * @see {@linkcode V2.Codec.encode}
 **/
export const SnakeCrypt = (input) => new V2.Codec().encode(input);
