package com.example.email.dto;

public class EmailReplyRequest {

    private String emailContent;

    private String customPrompt;

    public EmailReplyRequest() {
    }

    public EmailReplyRequest(String emailContent) {
        this.emailContent = emailContent;
    }

    public EmailReplyRequest(String emailContent, String customPrompt) {
        this.emailContent = emailContent;
        this.customPrompt = customPrompt;
    }

    public String getEmailContent() {
        return emailContent;
    }

    public void setEmailContent(String emailContent) {
        this.emailContent = emailContent;
    }

    public String getCustomPrompt() {
        return customPrompt;
    }

    public void setCustomPrompt(String customPrompt) {
        this.customPrompt = customPrompt;
    }
}
