package com.example.email.dto;

public class EmailReplyResponse {

    private String reply;

    private boolean success;

    private String errorMessage;

    public EmailReplyResponse() {
    }

    public EmailReplyResponse(String reply) {
        this.reply = reply;
        this.success = true;
        this.errorMessage = null;
    }

    public EmailReplyResponse(boolean success, String errorMessage) {
        this.reply = null;
        this.success = success;
        this.errorMessage = errorMessage;
    }

    public String getReply() {
        return reply;
    }

    public void setReply(String reply) {
        this.reply = reply;
    }

    public boolean isSuccess() {
        return success;
    }

    public void setSuccess(boolean success) {
        this.success = success;
    }

    public String getErrorMessage() {
        return errorMessage;
    }

    public void setErrorMessage(String errorMessage) {
        this.errorMessage = errorMessage;
    }
}
