export namespace V1 {
    /**
     * value encoder interface
     **/
    export interface SnakeCryptEncoder<T, R> {
        /**
         * encodes a specified input
         *
         * @param type the input to encode
         **/
        encode(type: T): R;

        /**
         * value encoder map
         **/
        getEncoderMap(): Map<T, R>;
    }

    /**
     * value decoder interface
     **/
    export interface SnakeCryptDecoder<T, R> {
        /**
         * decodes a specified input
         *
         * @param type the input to decode
         **/
        decode(type: T): R;

        /**
         * value decoder map
         **/
        getDecoderMap(): Map<T, R>;
    }

    /**
     * main codec class
     **/
    export class SnakeCryptCodec implements SnakeCryptEncoder<string, string>, SnakeCryptDecoder<string, string> {
        /**
         * the instance for this codec
         */
        private static instance: SnakeCryptCodec;

        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        public static getInstance(encoderMap?: Map<string, string>, decoderMap?: Map<string, string>): SnakeCryptCodec {
            return this.instance ??= new SnakeCryptCodec(encoderMap, decoderMap);
        }

        /**
         * delimiter used to separate encoded data chunks
         **/
        public static readonly SEPARATOR: string = '//';

        /**
         * encoder map for encoding input
         **/
        private readonly encoderMap: Map<string, string>;
        /**
         * decoder map for decoding output
         **/
        private readonly decoderMap: Map<string, string>;

        /**
         * instance constructor
         *
         * @param encoderMap an optional encoder map to use
         * @param decoderMap an optional decoder map to use
         **/
        public constructor(encoderMap?: Map<string, string>, decoderMap?: Map<string, string>) {
            this.encoderMap = encoderMap ? encoderMap:new Map();
            this.decoderMap = decoderMap ? decoderMap:new Map();
            this.initialize();
        }

        /**
         * initializes codec maps
         **/
        private initialize(): void {
            const charset: string[] = this.getCharset();
            let base: number = 1;
            for (let i: number = 0; i < charset.length; i++) {
                const character: string = charset[i];
                const value: string = base.toString();
                const position: number = i % 7;
                let encoded: string = '';
                switch (position) {
                    case 0: {
                        encoded = value.padStart(3, '0');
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
        private put(key: string, value: string): void {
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
        public encode(text: string): string {
            const buffer: string[] = [];
            for (let i: number = 0; i < text.length; i++) {
                const character: string = text.charAt(i);
                const encodedChar: string | undefined = this.getEncoderMap().get(character);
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
        public decode(text: string): string {
            const buffer: string[] = [];
            const stripped: string[] = text.split(SnakeCryptCodec.SEPARATOR);
            for (let i: number = 0; i < stripped.length; i++) {
                const chunk: string = stripped[i];
                const decodedChar: string | undefined = this.getDecoderMap().get(chunk);
                if (decodedChar) {
                    buffer.push(decodedChar);
                } else {
                    buffer.push(chunk);
                }
            }
            return buffer.join('');
        }

        /**
         * gets the encoder map
         *
         * @return the encoder map for encoding input
         **/
        public getEncoderMap(): Map<string, string> {
            return this.encoderMap;
        }

        /**
         * gets the decoder map
         *
         * @return the decoder map for decoding output
         **/
        public getDecoderMap(): Map<string, string> {
            return this.decoderMap;
        }

        /**
         * gets the target charset
         *
         * @return the target charset supported by snakecrypt
         **/
        public getCharset(): string[] {
            return '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!"#$%&\'()*+,-./:;<=>?@[\\]^_`{|}~ '.split('');
        }
    }
}