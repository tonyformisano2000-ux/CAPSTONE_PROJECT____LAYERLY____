package CAPSTONE.controllers;

import CAPSTONE.dto.AuthResponse;
import CAPSTONE.dto.LoginRequest;
import CAPSTONE.dto.RegisterRequest;
import CAPSTONE.services.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    // @Valid: senza, le regole di LoginRequest venivano ignorate e i campi vuoti
    // finivano in un 401 generico invece di un 400 con il messaggio del campo
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }
}