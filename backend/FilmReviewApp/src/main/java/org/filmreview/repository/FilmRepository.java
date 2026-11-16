package org.filmreview.repository;

import org.filmreview.model.Film;
import org.filmreview.web.GenreStatResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface FilmRepository extends JpaRepository<Film, String> {

    @Query("SELECT f FROM Film f ORDER BY f.averageRating DESC NULLS LAST")
    List<Film> findAllOrderByAverageRatingDesc();

    @Query("SELECT f FROM Film f ORDER BY f.averageRating ASC NULLS FIRST")
    List<Film> findAllOrderByAverageRatingAsc();

    @Query("SELECT f FROM Film f ORDER BY f.runtime ASC NULLS FIRST")
    List<Film> findAllOrderByRuntimeAsc();

    @Query("SELECT f FROM Film f ORDER BY f.runtime DESC NULLS LAST")
    List<Film> findAllOrderByRuntimeDesc();

    @Query("SELECT new org.filmreview.web.GenreStatResult(f.genre, COUNT(f), AVG(f.averageRating), AVG(f.runtime)) " +
            "FROM Film f GROUP BY f.genre ORDER BY COUNT(f) DESC")
    List<GenreStatResult> getGenreStatistics();
}