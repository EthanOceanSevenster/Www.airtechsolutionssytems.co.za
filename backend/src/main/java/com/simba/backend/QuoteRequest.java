package com.simba.backend;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

/**
 * A quote / contact request submitted from the AirTech website contact form.
 */
public record QuoteRequest(
		@NotBlank(message = "Name is required") String name,
		@NotBlank(message = "Phone is required") String phone,
		@Email(message = "A valid email is required") String email,
		String service,
		String propertyType,
		@NotBlank(message = "Please tell us about the job") String message) {
}
