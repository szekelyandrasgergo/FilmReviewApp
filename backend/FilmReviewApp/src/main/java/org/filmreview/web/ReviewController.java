package org.filmreview.web;

import org.filmreview.model.Film;
import org.filmreview.model.Review;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

public interface ReviewController {
    @RequestMapping(
            path = "/api/review/{id}",
            method = RequestMethod.GET,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    Review getOne(
            @PathVariable UUID id);

    @GetMapping("/api/review")
    List<Review> getAll();

    @GetMapping("/api/review/film/{filmId}")
    List<Review> getReviewsByFilm(@PathVariable String filmId);

    @PostMapping("/api/review")
    Review createOne(
            @RequestBody Review review);

    @PutMapping("/api/review/{id}")
    Review updateOne(
            @PathVariable UUID id,
            @RequestBody Review review);

    @DeleteMapping("/api/review/{id}")
    void deleteOne(
            @PathVariable UUID id);
}
