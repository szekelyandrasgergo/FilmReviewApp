package org.filmreview.web;

import lombok.RequiredArgsConstructor;
import org.filmreview.model.Film;
import org.filmreview.repository.FilmRepository;
import org.filmreview.repository.ReviewRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
public class FilmControllerImpl implements FilmController{

    private static final Logger LOGGER = LoggerFactory
            .getLogger(FilmControllerImpl.class);

    private final FilmRepository repository;
    private final ReviewRepository reviewRepository;

    @Override
    public Film getOne(String id) {
        LOGGER.info("getOne({})", id);
        return repository.findById(id)
                .orElseThrow();
    }

    @Override
    public List<Film> getAll() {
        LOGGER.info("getAll");
        return repository.findAll();
    }

    @Override
    public Film createOne(Film film) {
        LOGGER.info("createOne({})",film);
        return repository.save(film);
    }

    @Override
    public Film updateOne(String id, Film film) {
        LOGGER.info("updateOne({}, {})",id, film);
        return repository.findById(id)
                .map(f ->{
                    f.setTitle(film.getTitle());
                    f.setReleaseYear(film.getReleaseYear());
                    f.setDirector(film.getDirector());
                    f.setGenre(film.getGenre());
                    f.setRuntime(film.getRuntime());
                    return repository.save(f);
                }).orElseThrow();
    }

    @Override
    public void deleteOne(String id) {
        LOGGER.info("deleteOne({})", id);

        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Film not found: " + id);
        }

        if (reviewRepository.existsByFilmId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Cannot delete film with reviews: " + id);
        }

        repository.deleteById(id);
    }

    @Override
    public List<Film> getTopRated() {
        return repository.findAllOrderByAverageRatingDesc();
    }

    @Override
    public List<Film> getWorstRated() {
        return repository.findAllOrderByAverageRatingAsc();
    }

    @Override
    public List<Film> getLongest() {
        return repository.findAllOrderByRuntimeDesc();
    }

    @Override
    public List<Film> getShortest() {
        return repository.findAllOrderByRuntimeAsc();
    }

    @Override
    public List<GenreStatResult> getGenreStats() {
        return repository.getGenreStatistics();
    }
}
