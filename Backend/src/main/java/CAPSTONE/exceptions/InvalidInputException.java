package CAPSTONE.exceptions;

// dati in ingresso non validi che non passano da un DTO con @Valid
// (es. i campi multipart di POST /designs): il GlobalExceptionHandler risponde 400
public class InvalidInputException extends RuntimeException {
    public InvalidInputException(String message) {
        super(message);
    }
}
