package com.portal.market.service;

import com.portal.market.model.HouseRecord;
import com.portal.market.model.MarketStats;
import jakarta.annotation.PostConstruct;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVParser;
import org.apache.commons.csv.CSVRecord;

import java.io.InputStreamReader;
import java.io.Reader;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class MarketDataService {

    private List<HouseRecord> records = new ArrayList<>();

    @PostConstruct
    public void loadData() throws Exception {
        ClassPathResource resource = new ClassPathResource("house_data.csv");
        try (Reader reader = new InputStreamReader(resource.getInputStream());
             CSVParser parser = new CSVParser(reader, CSVFormat.DEFAULT.withFirstRecordAsHeader())) {

            for (CSVRecord r : parser) {
                records.add(new HouseRecord(
                    Integer.parseInt(r.get("id")),
                    Integer.parseInt(r.get("square_footage")),
                    Integer.parseInt(r.get("bedrooms")),
                    Double.parseDouble(r.get("bathrooms")),
                    Integer.parseInt(r.get("year_built")),
                    Integer.parseInt(r.get("lot_size")),
                    Double.parseDouble(r.get("distance_to_city_center")),
                    Double.parseDouble(r.get("school_rating")),
                    Integer.parseInt(r.get("price"))
                ));
            }
        }
    }

    public List<HouseRecord> getAllRecords() {
        return records;
    }

    @Cacheable("marketStats")
    public MarketStats getStats() {
        List<Integer> prices = records.stream().map(HouseRecord::price).sorted().toList();
        double avgPrice = prices.stream().mapToInt(Integer::intValue).average().orElse(0);
        double medianPrice = prices.size() % 2 == 0
            ? (prices.get(prices.size() / 2 - 1) + prices.get(prices.size() / 2)) / 2.0
            : prices.get(prices.size() / 2);
        double avgSqft = records.stream().mapToInt(HouseRecord::squareFootage).average().orElse(0);
        double pricePerSqft = avgPrice / avgSqft;

        Map<String, Integer> byBedrooms = records.stream()
            .collect(Collectors.groupingBy(r -> String.valueOf(r.bedrooms()), Collectors.summingInt(x -> 1)));

        List<MarketStats.PriceDistribution> priceDist = List.of(
            new MarketStats.PriceDistribution("< $200k", (int) records.stream().filter(r -> r.price() < 200000).count()),
            new MarketStats.PriceDistribution("$200k - $300k", (int) records.stream().filter(r -> r.price() >= 200000 && r.price() < 300000).count()),
            new MarketStats.PriceDistribution("$300k - $400k", (int) records.stream().filter(r -> r.price() >= 300000 && r.price() < 400000).count()),
            new MarketStats.PriceDistribution("> $400k", (int) records.stream().filter(r -> r.price() >= 400000).count())
        );

        Map<String, List<HouseRecord>> byDecade = records.stream()
            .collect(Collectors.groupingBy(r -> (r.yearBuilt() / 10) * 10 + "s"));

        List<MarketStats.YearDistribution> yearDist = byDecade.entrySet().stream()
            .map(e -> new MarketStats.YearDistribution(
                e.getKey(),
                e.getValue().size(),
                e.getValue().stream().mapToInt(HouseRecord::price).average().orElse(0)
            ))
            .sorted(Comparator.comparing(MarketStats.YearDistribution::decade))
            .toList();

        return new MarketStats(avgPrice, medianPrice, avgSqft, pricePerSqft, records.size(), byBedrooms, priceDist, yearDist);
    }
}
