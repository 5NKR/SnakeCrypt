// noinspection DuplicatedCode, SpellCheckingInspection

export namespace V2 {
    /**
     * encoded snakecrypt value getter
     **/
    export interface EncodedDataValue {
        /**
         * the initial input used before encoding
         **/
        input(): string;
        /**
         * the encoded output
         **/
        output(): string;
        /**
         * the encoded output converted to a base64 string
         **/
        base64(): string;
        /**
         * the actual decoded output of the encoded input
         **/
        decoded(): string;
        /**
         * the encrypted output data array
         *
         * encoded chunks are split with {@linkcode Codec.DELIMITER}
         **/
        chunks(): string[];
        /**
         * the encoded output as a data url
         *
         * @param type the media type to use
         **/
        dataUrl(type: string): string;
    }

    /**
     * interface for direct codec access
     **/
    export interface Ctor {
        /**
         * encodes the specified input string
         *
         * @param input the input to encode
         *
         * @return a new {@linkcode V2.EncodedDataValue} instance with the encoded input
         **/
        (input: string): EncodedDataValue;
    }

    /**
     * main codec class
     **/
    export class Codec {
        /**
         * the instance for this codec
         */
        private static instance: Codec;

        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        public static getInstance(): Codec {
            return this.instance ??= new Codec();
        }

        /**
         * delimiter used to separate encoded data chunks
         **/
        public static readonly DELIMITER: string = '//';
        /**
         * characters the snakecrypt codec supports (all UTF-8 chars)
         **/
        public static readonly TARGET_CHARSET: string[] = ((): string[] => {
            const chars: string[] = [];
            for (let i: number = 32; i <= 126; i++) {
                chars.push(String.fromCharCode(i));
            }
            return chars;
        })();

        /**
         * encoder map for encoding input
         **/
        private readonly encoder: Map<string, string>;
        /**
         * decoder map for decoding output
         **/
        private readonly decoder: Map<string, string>;

        /**
         * instance constructor
         **/
        public constructor() {
            this.encoder = new Map();
            this.decoder = new Map();
            let offset: number = 1;
            for (let i: number = 0; i < Codec.TARGET_CHARSET.length; i++) {
                const char: string = Codec.TARGET_CHARSET[i]!;
                const base: string = offset.toString();
                let encoded: string = '';
                switch (i % 7) {
                    case 0: {
                        encoded = base.padStart(3, '0');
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
        public encode(input: string): EncodedDataValue {
            if (input) {
                const buffer: string[] = [];
                for (let i: number = 0; i < input.length; i++) {
                    const char: string = input.charAt(i);
                    const encodedChar: string | undefined = this.encoder.get(char);
                    if (encodedChar) {
                        buffer.push(encodedChar.toString());
                    } else {
                        buffer.push(char);
                    }
                }
                const built: string = buffer.join(Codec.DELIMITER);
                const decoded: string = this.decode(built);
                return {
                    input(): string {
                        return input;
                    },
                    output(): string {
                        return built;
                    },
                    chunks(): string[] {
                        return buffer;
                    },
                    base64(): string {
                        return btoa(built);
                    },
                    dataUrl(type: string = 'text/plain'): string {
                        return `data:${type};base64,${btoa(built)}`;
                    },
                    decoded(): string {
                        return decoded;
                    }
                };
            }
            throw new Error('cannot encode an undefined input');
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
        public decode(encoded: string | EncodedDataValue): string {
            if (encoded) {
                const buffer: string[] = [];
                let stripped: string[];
                if (typeof encoded !== 'string') {
                    stripped = encoded.output().split(Codec.DELIMITER);
                } else {
                    stripped = encoded.split(Codec.DELIMITER);
                }
                for (let i: number = 0; i < stripped.length; i++) {
                    const chunk: string = stripped[i]!;
                    const decodedChar: string | undefined = this.decoder.get(chunk);
                    if (decodedChar) {
                        buffer.push(decodedChar);
                    } else {
                        buffer.push(chunk);
                    }
                }
                return buffer.join('');
            }
            throw new Error('cannot decode an undefined input');
        }
    }
}

/**
 * direct codec access
 *
 * @see {@linkcode V2.Codec.encode}
 **/
export const SnakeCrypt: V2.Ctor =
        (input: string): V2.EncodedDataValue =>
                new V2.Codec().encode(input);