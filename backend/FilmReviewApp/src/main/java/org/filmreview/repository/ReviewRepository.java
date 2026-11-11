package org.filmreview.repository;

import org.filmreview.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface ReviewRepository
        extends JpaRepository<Review, UUID> {
    boolean existsByFilmId(String filmId);

    @Query("SELECT r FROM Review r WHERE r.film.id = :filmId")
    List<Review> findByFilmId(@Param("filmId") String filmId);
}
