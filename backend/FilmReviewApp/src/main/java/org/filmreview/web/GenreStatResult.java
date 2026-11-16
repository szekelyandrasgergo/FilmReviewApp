package org.filmreview.web;

public record GenreStatResult(
        String genre,
        Long count,
        Double averageRating,
        Double averageRuntime
) {}
