package org.filmreview.model;

import jakarta.persistence.*;
import lombok.*;

import java.util.UUID;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@With
@EqualsAndHashCode(onlyExplicitlyIncluded = true)
@Entity
public class Review {

    @Id
    @EqualsAndHashCode.Include
    @GeneratedValue (strategy = GenerationType.UUID)
    private UUID id;
    @ManyToOne
    @JoinColumn(name = "film_id")
    private Film film;
    private int rating;
    @Column(length = 500)
    private String comment;
    private String author;
}
