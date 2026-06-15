package com.campusgpt.controller;

import com.campusgpt.config.JwtTokenProvider;
import com.campusgpt.dto.ApiResponse;
import com.campusgpt.dto.AuthRequest;
import com.campusgpt.dto.AuthResponse;
import com.campusgpt.dto.RegisterRequest;
import com.campusgpt.dto.RefreshTokenRequest;
import com.campusgpt.entity.GrowthProfile;
import com.campusgpt.entity.User;
import com.campusgpt.repository.GrowthProfileRepository;
import com.campusgpt.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    private final UserRepository userRepository;
    private final GrowthProfileRepository growthProfileRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;

    public AuthController(UserRepository userRepository, 
                          GrowthProfileRepository growthProfileRepository,
                          PasswordEncoder passwordEncoder, 
                          JwtTokenProvider jwtTokenProvider, 
                          AuthenticationManager authenticationManager,
                          UserDetailsService userDetailsService) {
        this.userRepository = userRepository;
        this.growthProfileRepository = growthProfileRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<String>> register(@Valid @RequestBody RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(ApiResponse.error("Email is already registered"));
        }

        // Create new user
        User user = new User(
                request.getName(),
                request.getEmail(),
                passwordEncoder.encode(request.getPassword()),
                "STUDENT"
        );
        user = userRepository.save(user);

        // Pre-create empty Growth Profile for the student
        GrowthProfile growthProfile = new GrowthProfile(user, "Not Set Yet", 0, 0, 0);
        growthProfileRepository.save(growthProfile);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Registration successful! You can now login.", user.getEmail()));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AuthResponse>> login(@Valid @RequestBody AuthRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found after authentication"));

        String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole());
        String refreshToken = jwtTokenProvider.generateRefreshToken(user.getEmail());

        AuthResponse response = new AuthResponse(
                token,
                refreshToken,
                user.getName(),
                user.getEmail(),
                user.getRole()
        );

        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/refresh")
    public ResponseEntity<ApiResponse<AuthResponse>> refresh(@Valid @RequestBody RefreshTokenRequest request) {
        String refreshToken = request.getRefreshToken();
        String email = jwtTokenProvider.extractUsername(refreshToken);

        if (email != null) {
            UserDetails userDetails = userDetailsService.loadUserByUsername(email);
            if (jwtTokenProvider.validateToken(refreshToken, userDetails)) {
                User user = userRepository.findByEmail(email)
                        .orElseThrow(() -> new RuntimeException("User not found"));

                String newAccessToken = jwtTokenProvider.generateToken(user.getEmail(), user.getRole());
                String newRefreshToken = jwtTokenProvider.generateRefreshToken(user.getEmail());

                AuthResponse response = new AuthResponse(
                        newAccessToken,
                        newRefreshToken,
                        user.getName(),
                        user.getEmail(),
                        user.getRole()
                );
                return ResponseEntity.ok(ApiResponse.success("Tokens refreshed successfully", response));
            }
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.error("Invalid or expired refresh token"));
    }
}
