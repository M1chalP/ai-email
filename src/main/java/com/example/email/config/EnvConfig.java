package com.example.email.config;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.context.annotation.Configuration;

import java.util.Objects;

@Configuration
public class EnvConfig {

    static {
        Dotenv dotenv = Dotenv.load();
        System.setProperty("openai.api.key", Objects.requireNonNull(dotenv.get("OPENAI_API_KEY")));
    }
}
