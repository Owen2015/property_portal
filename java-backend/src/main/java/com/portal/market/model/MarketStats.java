package com.portal.market.model;

import java.util.List;
import java.util.Map;

public record MarketStats(
    double avgPrice,
    double medianPrice,
    double avgSqft,
    double pricePerSqft,
    int totalProperties,
    Map<String, Integer> byBedrooms,
    List<PriceDistribution> priceDistribution,
    List<YearDistribution> yearBuiltDistribution
) {
    public record PriceDistribution(String range, int count) {}
    public record YearDistribution(String decade, int count, double avgPrice) {}
}
