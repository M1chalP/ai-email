package com.example.email.client;

import com.theokanning.openai.completion.chat.ChatCompletionRequest;
import com.theokanning.openai.completion.chat.ChatCompletionResult;
import com.theokanning.openai.completion.chat.ChatMessage;
import com.theokanning.openai.service.OpenAiService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

@Component
public class OpenAIClient {

    @Value("${openai.api.key}")
    private String apiKey;

    @Value("${openai.model:gpt-3.5-turbo}")
    private String model;

    public String generateEmailReply(String emailContent, String customPrompt) {
        OpenAiService service = new OpenAiService(apiKey, Duration.ofSeconds(60));
        List<ChatMessage> messages = new ArrayList<>();
        ChatMessage systemMessage = new ChatMessage();
        systemMessage.setRole("system");
        systemMessage.setContent(
            "You are a helpful email assistant. Generate a professional, friendly, " +
            "and appropriate reply to the email provided by the user. " +
            "Keep the reply concise and natural. Do not include subject line or greetings like 'Dear' unless necessary."
        );
        messages.add(systemMessage);
        ChatMessage userMessage = new ChatMessage();
        userMessage.setRole("user");

        StringBuilder userContent = new StringBuilder();

        if (customPrompt != null && !customPrompt.trim().isEmpty()) {
            userContent.append("Instructions: ").append(customPrompt).append("\n\n");
        }

        userContent.append("Please write a reply to this email:\n\n").append(emailContent);

        userMessage.setContent(userContent.toString());
        messages.add(userMessage);

        ChatCompletionRequest request = ChatCompletionRequest.builder()
            .model(model)
            .messages(messages)
            .temperature(0.7)
            .maxTokens(500)
            .build();

        ChatCompletionResult result = service.createChatCompletion(request);

        String reply = result.getChoices().get(0).getMessage().getContent();

        service.shutdownExecutor();

        return reply;
    }
}
