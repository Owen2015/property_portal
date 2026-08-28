package com.portal.market.model;

public record HouseRecord(
    int id,
    int squareFootage,
    int bedrooms,
    double bathrooms,
    int yearBuilt,
    int lotSize,
    double distanceToCityCenter,
    double schoolRating,
    int price
) {}
