package org.filmreview.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.*;
import org.hibernate.annotations.Formula;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@With
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
public class Film {

    @Id
    @EqualsAndHashCode.Include
    private String id;
    private String title;
    private int releaseYear;
    private String director;
    private String genre;
    private int runtime;
    @Formula("(SELECT AVG(r.rating) FROM review r WHERE r.film_id = id)")
    private Double averageRating;
}
