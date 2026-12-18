export declare namespace V2 {
    /**
     * encoded snakecrypt value getter
     **/
    interface EncodedDataValue {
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
    interface Ctor {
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
    class Codec {
        /**
         * the instance for this codec
         */
        private static instance;
        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        static getInstance(): Codec;
        /**
         * delimiter used to separate encoded data chunks
         **/
        static readonly DELIMITER: string;
        /**
         * characters the snakecrypt codec supports (all UTF-8 chars)
         **/
        static readonly TARGET_CHARSET: string[];
        /**
         * encoder map for encoding input
         **/
        private readonly encoder;
        /**
         * decoder map for decoding output
         **/
        private readonly decoder;
        /**
         * instance constructor
         **/
        constructor();
        /**
         * encodes a specified input
         *
         * @param input the input string to encode
         *
         * @return a new {@linkcode EncodedDataValue} instance with the encoded input
         *
         * @throws Error if the specified input is {@linkcode undefined}
         **/
        encode(input: string): EncodedDataValue;
        /**
         * decodes the specified input
         *
         * @param encoded the encoded snakecrypt string to decode
         *
         * @return the decoded output string
         *
         * @throws Error if the specified input is {@linkcode undefined}
         **/
        decode(encoded: string | EncodedDataValue): string;
    }
}
/**
 * direct codec access
 *
 * @see {@linkcode V2.Codec.encode}
 **/
export declare const SnakeCrypt: V2.Ctor;
