package com.simba.backend;

import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import jakarta.validation.Valid;

/**
 * Receives quote / contact requests from the AirTech website.
 *
 * <p>For now submissions are kept in memory and logged. Swap the in-memory
 * store for a database (or an email/SMS notification) when you're ready.
 */
@RestController
@RequestMapping("/api")
public class QuoteController {

	private static final Logger log = LoggerFactory.getLogger(QuoteController.class);

	private final AtomicLong counter = new AtomicLong();
	private final List<StoredQuote> quotes = new CopyOnWriteArrayList<>();

	public record StoredQuote(long id, Instant receivedAt, QuoteRequest request) {
	}

	@PostMapping("/quote")
	public Map<String, Object> submit(@Valid @RequestBody QuoteRequest request) {
		StoredQuote stored = new StoredQuote(counter.incrementAndGet(), Instant.now(), request);
		quotes.add(stored);
		log.info("New quote request #{} from {} <{}> phone={} service={} propertyType={}",
				stored.id(), request.name(), request.email(), request.phone(),
				request.service(), request.propertyType());
		return Map.of(
				"id", stored.id(),
				"status", "received",
				"message", "Thanks! AirTech will be in touch shortly.");
	}

	/** Simple admin view of submissions (no auth — add security before exposing publicly). */
	@GetMapping("/quotes")
	public List<StoredQuote> all() {
		return quotes;
	}

	@GetMapping("/health")
	public Map<String, String> health() {
		return Map.of("status", "UP");
	}
}
