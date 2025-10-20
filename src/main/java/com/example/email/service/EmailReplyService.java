package com.example.email.service;

import com.example.email.client.OpenAIClient;
import com.example.email.dto.EmailReplyRequest;
import com.example.email.dto.EmailReplyResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class EmailReplyService {

    private final OpenAIClient openAIClient;

    @Autowired
    public EmailReplyService(OpenAIClient openAIClient) {
        this.openAIClient = openAIClient;
    }

    public EmailReplyResponse generateReply(EmailReplyRequest request) {
        try {
            String emailContent = request.getEmailContent();
            if (emailContent == null || emailContent.trim().isEmpty()) {
                return new EmailReplyResponse(false, "Email content cannot be empty");
            }
            String customPrompt = request.getCustomPrompt();
            String generatedReply = openAIClient.generateEmailReply(emailContent, customPrompt);
            if (generatedReply == null || generatedReply.trim().isEmpty()) {
                return new EmailReplyResponse(false, "Failed to generate a reply. Please try again.");
            }

            return new EmailReplyResponse(generatedReply);

        } catch (Exception e) {


            System.err.println("Error generating email reply: " + e.getMessage());
            e.printStackTrace();
            return new EmailReplyResponse(
                false,
                "Sorry, we couldn't generate a reply right now. Please try again later."
            );
        }
    }
}
