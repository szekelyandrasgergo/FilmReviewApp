package org.filmreview.web;

import lombok.RequiredArgsConstructor;
import org.filmreview.model.Film;
import org.filmreview.model.Review;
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
public class ReviewControllerImpl implements ReviewController{

    private static final Logger LOGGER = LoggerFactory.getLogger(ReviewControllerImpl.class);

    private final ReviewRepository reviewRepository;
    private final FilmRepository filmRepository;

    @Override
    public Review getOne(UUID id) {
        LOGGER.info("getOne({})", id);
        return reviewRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Review not found: " + id));
    }

    @Override
    public List<Review> getAll() {
        LOGGER.info("getAll()");
        return reviewRepository.findAll();
    }

    @Override
    public List<Review> getReviewsByFilm(String filmId) {
        LOGGER.info("getReviewsByFilm({})", filmId);
        return reviewRepository.findByFilmId(filmId);
    }

    @Override
    public Review createOne(Review review) {
        LOGGER.info("createOne({})", review);

        if (review.getFilm() == null || review.getFilm().getId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Film is required");
        }

        Film film = filmRepository.findById(review.getFilm().getId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Film doesn't exist: "+review.getFilm().getId()));

        return reviewRepository.save(review.withId(null).withFilm(film));
    }

    @Override
    public Review updateOne(UUID id, Review review) {
        LOGGER.info("updateOne({}, {})", id, review);
        return reviewRepository.findById(id)
                .map(r -> {
                    r.setRating(review.getRating());
                    r.setComment(review.getComment());
                    r.setAuthor(review.getAuthor());

                    if (review.getFilm() != null && review.getFilm().getId() != null) {
                        Film film = filmRepository.findById(review.getFilm().getId())
                                .orElseThrow(() -> new ResponseStatusException(
                                        HttpStatus.NOT_FOUND, "Film doesn't exist: "+review.getFilm().getId()));
                        r.setFilm(film);
                    }
                    return  reviewRepository.save(r);

                }).orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Review doesn't exist: "+id
                ));
    }

    @Override
    public void deleteOne(UUID id) {
        LOGGER.info("deleteOne({})", id);
        if (!reviewRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Review doesn't exist: "+id
            );
        }

        reviewRepository.deleteById(id);

    }
}
