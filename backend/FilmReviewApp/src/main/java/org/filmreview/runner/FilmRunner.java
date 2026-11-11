package org.filmreview.runner;

import com.fasterxml.jackson.databind.MappingIterator;
import com.fasterxml.jackson.dataformat.csv.CsvMapper;
import com.fasterxml.jackson.dataformat.csv.CsvSchema;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.apache.commons.text.StringEscapeUtils;
import org.filmreview.model.Film;
import org.filmreview.repository.FilmRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.annotation.Order;
import org.springframework.stereotype.Component;

import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
@Order(1)
public class FilmRunner implements CommandLineRunner {

    private final FilmRepository repository;
    private final CsvMapper csvMapper = new CsvMapper();

    @Override
    public void run(String... args) throws Exception {
        CsvSchema schema = CsvSchema.emptySchema().withHeader();

        try (var reader = new InputStreamReader(
                getClass().getResourceAsStream("/refined_movie_dataset.csv"),
                StandardCharsets.UTF_8)) {

            try (MappingIterator<Map<String, String>> it = csvMapper
                    .readerFor(Map.class)
                    .with(schema)
                    .readValues(reader)) {

                int count = 0;
                while (it.hasNext() && count < 500) {
                    Map<String, String> row = it.next();

                    String id = row.get("id");
                    String title = row.get("title");
                    String dateStr = row.get("release_date");
                    String genres = row.get("genres");
                    String director = row.get("director");
                    String runtimeStr = row.get("runtime");

                    if (director != null) {
                        director = StringEscapeUtils.unescapeJava(director);
                    }

                    int runtime = 0;

                    if(runtimeStr != null && !runtimeStr.isBlank()) {
                        runtime = Integer.parseInt(runtimeStr);
                    }

                    int year = 0;
                    if (dateStr != null && !dateStr.isBlank()) {
                        long excelDate = Long.parseLong(dateStr);
                        year = LocalDate.of(1899, 12, 30).plusDays(excelDate).getYear();
                    }

                    Film film = Film.builder()
                            .id(id)
                            .title(title)
                            .releaseYear(year)
                            .genre(genres)
                            .director(director)
                            .runtime(runtime)
                            .build();

                    repository.save(film);
                    log.info("Film inserted: {}", film.getTitle());
                    count++;
                }
            }
        }
    }
}