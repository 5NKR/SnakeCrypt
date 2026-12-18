export var V1;
(function (V1) {
    /**
     * main codec class
     **/
    class SnakeCryptCodec {
        /**
         * the instance for this codec
         */
        static instance;
        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        static getInstance(encoderMap, decoderMap) {
            return (this.instance ??= new SnakeCryptCodec(
                encoderMap,
                decoderMap,
            ));
        }
        /**
         * delimiter used to separate encoded data chunks
         **/
        static SEPARATOR = "//";
        /**
         * encoder map for encoding input
         **/
        encoderMap;
        /**
         * decoder map for decoding output
         **/
        decoderMap;
        /**
         * instance constructor
         *
         * @param encoderMap an optional encoder map to use
         * @param decoderMap an optional decoder map to use
         **/
        constructor(encoderMap, decoderMap) {
            this.encoderMap = encoderMap ? encoderMap : new Map();
            this.decoderMap = decoderMap ? decoderMap : new Map();
            this.initialize();
        }
        /**
         * initializes codec maps
         **/
        initialize() {
            const charset = this.getCharset();
            let base = 1;
            for (let i = 0; i < charset.length; i++) {
                const character = charset[i];
                const value = base.toString();
                const position = i % 7;
                let encoded = "";
                switch (position) {
                    case 0: {
                        encoded = value.padStart(3, "0");
                        break;
                    }
                    case 1: {
                        encoded = `${value}0`;
                        break;
                    }
                    case 2: {
                        encoded = `${value}${value}`;
                        break;
                    }
                    case 3: {
                        encoded = `0${value}0`;
                        break;
                    }
                    case 4: {
                        encoded = `${value}0${value}`;
                        break;
                    }
                    case 5: {
                        encoded = `${value}${value}0`;
                        break;
                    }
                    case 6: {
                        encoded = `${value}${value}${value}`;
                        base *= 2;
                        break;
                    }
                }
                this.put(character, encoded);
            }
        }
        /**
         * adds an entry to the snakecrypt codec
         *
         * @param key the original character
         * @param value the character's encoded counterpart
         **/
        put(key, value) {
            this.getEncoderMap().set(key, value);
            this.getDecoderMap().set(value, key);
        }
        /**
         * encodes a specified input
         *
         * @param text the input string to encode
         *
         * @return the encoded input string
         **/
        encode(text) {
            const buffer = [];
            for (let i = 0; i < text.length; i++) {
                const character = text.charAt(i);
                const encodedChar = this.getEncoderMap().get(character);
                if (encodedChar) {
                    buffer.push(encodedChar.toString());
                } else {
                    buffer.push(character);
                }
            }
            return buffer.join(SnakeCryptCodec.SEPARATOR);
        }
        /**
         * decodes the specified input
         *
         * @param text the encoded snakecrypt string to decode
         *
         * @return the decoded output string
         **/
        decode(text) {
            const buffer = [];
            const stripped = text.split(SnakeCryptCodec.SEPARATOR);
            for (let i = 0; i < stripped.length; i++) {
                const chunk = stripped[i];
                const decodedChar = this.getDecoderMap().get(chunk);
                if (decodedChar) {
                    buffer.push(decodedChar);
                } else {
                    buffer.push(chunk);
                }
            }
            return buffer.join("");
        }
        /**
         * gets the encoder map
         *
         * @return the encoder map for encoding input
         **/
        getEncoderMap() {
            return this.encoderMap;
        }
        /**
         * gets the decoder map
         *
         * @return the decoder map for decoding output
         **/
        getDecoderMap() {
            return this.decoderMap;
        }
        /**
         * gets the target charset
         *
         * @return the target charset supported by snakecrypt
         **/
        getCharset() {
            return "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~ ".split(
                "",
            );
        }
    }
    V1.SnakeCryptCodec = SnakeCryptCodec;
})(V1 || (V1 = {}));
