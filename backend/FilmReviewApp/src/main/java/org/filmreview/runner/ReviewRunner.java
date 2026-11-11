package org.filmreview.runner;

import com.github.javafaker.Faker;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.filmreview.model.Film;
import org.filmreview.model.Review;
import org.filmreview.repository.FilmRepository;
import org.filmreview.repository.ReviewRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Locale;
import java.util.Random;

@Component
@RequiredArgsConstructor
@Slf4j
@Order(2)
public class ReviewRunner implements CommandLineRunner {

    private final ReviewRepository reviewRepository;
    private final FilmRepository filmRepository;

    private static final Faker FAKER = new Faker(Locale.ENGLISH);
    private static final Random RANDOM = new Random();

    private static final String[] POSITIVE_COMMENTS = {
            "An absolute masterpiece. The cinematography was stunning.",
            "I was on the edge of my seat the whole time!",
            "The acting was phenomenal, especially the lead role.",
            "A classic that I could watch over and over again.",
            "The plot twist completely caught me off guard!",
            "A perfect blend of action and emotion. Highly recommend!",
            "A visual feast with a deep and moving story.",
            "One of the best movies I have ever seen. Truly unforgettable."
    };

    private static final String[] NEGATIVE_COMMENTS = {
            "A bit slow for my taste, but the ending made up for it.",
            "Not my cup of tea, but I can see why people love it.",
            "Visually breathtaking, but the story felt a bit lacking.",
            "It had its moments, but overall it was a bit disappointing.",
            "The script felt weak, and the characters were shallow.",
            "I expected more. It was quite boring in the middle.",
            "A forgettable experience. I wouldn't watch it again."
    };

    @Override
    public void run(String... args) throws Exception {
        List<Film> films = filmRepository.findAll();

        for (Film film : films) {
            int reviewCount = RANDOM.nextInt(4) + 2;

            for (int i = 0; i < reviewCount; i++) {
                int rating = RANDOM.nextInt(10) + 1;

                String comment;
                if (rating >= 6) {
                    comment = POSITIVE_COMMENTS[RANDOM.nextInt(POSITIVE_COMMENTS.length)];
                } else {
                    comment = NEGATIVE_COMMENTS[RANDOM.nextInt(NEGATIVE_COMMENTS.length)];
                }

                Review review = Review.builder()
                        .film(film)
                        .rating(rating)
                        .comment(comment)
                        .author(FAKER.name().fullName())
                        .build();

                reviewRepository.save(review);
            }

            log.info("Generated {} reviews for film: {}", reviewCount, film.getTitle());
        }

        log.info("Review generation completed. Total reviews: {}", reviewRepository.count());
    }
}