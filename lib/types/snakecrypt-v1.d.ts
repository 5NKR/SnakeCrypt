export declare namespace V1 {
    /**
     * value encoder interface
     **/
    interface SnakeCryptEncoder<T, R> {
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
    interface SnakeCryptDecoder<T, R> {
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
    class SnakeCryptCodec
        implements
            SnakeCryptEncoder<string, string>,
            SnakeCryptDecoder<string, string>
    {
        /**
         * the instance for this codec
         */
        private static instance;
        /**
         * gets the instance for this codec
         *
         * @return this codec's instance
         */
        static getInstance(
            encoderMap?: Map<string, string>,
            decoderMap?: Map<string, string>,
        ): SnakeCryptCodec;
        /**
         * delimiter used to separate encoded data chunks
         **/
        static readonly SEPARATOR: string;
        /**
         * encoder map for encoding input
         **/
        private readonly encoderMap;
        /**
         * decoder map for decoding output
         **/
        private readonly decoderMap;
        /**
         * instance constructor
         *
         * @param encoderMap an optional encoder map to use
         * @param decoderMap an optional decoder map to use
         **/
        constructor(
            encoderMap?: Map<string, string>,
            decoderMap?: Map<string, string>,
        );
        /**
         * initializes codec maps
         **/
        private initialize;
        /**
         * adds an entry to the snakecrypt codec
         *
         * @param key the original character
         * @param value the character's encoded counterpart
         **/
        private put;
        /**
         * encodes a specified input
         *
         * @param text the input string to encode
         *
         * @return the encoded input string
         **/
        encode(text: string): string;
        /**
         * decodes the specified input
         *
         * @param text the encoded snakecrypt string to decode
         *
         * @return the decoded output string
         **/
        decode(text: string): string;
        /**
         * gets the encoder map
         *
         * @return the encoder map for encoding input
         **/
        getEncoderMap(): Map<string, string>;
        /**
         * gets the decoder map
         *
         * @return the decoder map for decoding output
         **/
        getDecoderMap(): Map<string, string>;
        /**
         * gets the target charset
         *
         * @return the target charset supported by snakecrypt
         **/
        getCharset(): string[];
    }
}
