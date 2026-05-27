package com.urlshortener.urlshortener.util;

public class ShortUrlUtil {

    private static final String CHARACTERS =
            "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

    private static final int BASE = CHARACTERS.length();

    public static String encode(Long num) {

        StringBuilder sb = new StringBuilder();

        while (num > 0) {
            sb.append(CHARACTERS.charAt((int) (num % BASE)));
            num /= BASE;
        }

        return sb.reverse().toString();
    }
}