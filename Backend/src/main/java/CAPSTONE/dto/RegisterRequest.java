package CAPSTONE.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public class RegisterRequest {
    // solo lettere (anche accentate, \p{L}), con spazi, apostrofi e trattini interni:
    // "D'Angelo", "Anna-Maria", "De Luca". La stessa regola e' in RegisterMode.tsx
    private static final String NAME_PATTERN = "^\\p{L}+(?:[ '\\-]\\p{L}+)*$";

    @NotBlank(message = "First name is required")
    @Pattern(regexp = NAME_PATTERN, message = "First name can contain only letters")
    private String firstName;

    @NotBlank(message = "Last name is required")
    @Pattern(regexp = NAME_PATTERN, message = "Last name can contain only letters")
    private String lastName;

    @NotBlank(message = "Email is required")
    @Email(message = "Email must be valid")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 6, message = "Password must be at least 6 characters")
    private String password;

    @NotBlank(message = "Role is required")
    private String role;


    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}