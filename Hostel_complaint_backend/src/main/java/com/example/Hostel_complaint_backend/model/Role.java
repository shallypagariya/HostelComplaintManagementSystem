package com.example.Hostel_complaint_backend.model;


import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;



import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum Role {
    STUDENT,

    ADMIN;

    @JsonCreator
    public static Role fromString(String value) {
        if (value == null) {
            throw new IllegalArgumentException("Role cannot be null");
        }
        return Role.valueOf(value.toUpperCase());
    }

    @JsonValue
    public String getValue() {
        return this.name();
    }
}
