package org.filmreview.web;

import org.filmreview.model.Film;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

public interface FilmController {

    @RequestMapping(
            path = "/api/film/{id}",
            method = RequestMethod.GET,
            produces = MediaType.APPLICATION_JSON_VALUE
    )
    Film getOne(
            @PathVariable String id);

    @GetMapping("/api/film")
    List<Film> getAll();

    @PostMapping("/api/film")
    Film createOne(
            @RequestBody Film film);

    @PutMapping("/api/film/{id}")
    Film updateOne(
            @PathVariable String id,
            @RequestBody Film film);

    @DeleteMapping("/api/film/{id}")
    void deleteOne(
            @PathVariable String id);

    @GetMapping("/api/film/top-rated")
    List<Film> getTopRated();

    @GetMapping("/api/film/worst-rated")
    List<Film> getWorstRated();

    @GetMapping("/api/film/longest")
    List<Film> getLongest();

    @GetMapping("/api/film/shortest")
    List<Film> getShortest();

    @GetMapping("/api/film/stats/genres")
    List<GenreStatResult> getGenreStats();
}
