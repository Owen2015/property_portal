package com.portal.market.service;

import com.portal.market.model.HouseRecord;
import com.itextpdf.text.*;
import com.itextpdf.text.pdf.PdfPCell;
import com.itextpdf.text.pdf.PdfPTable;
import com.itextpdf.text.pdf.PdfWriter;
import org.apache.commons.csv.CSVFormat;
import org.apache.commons.csv.CSVPrinter;
import org.springframework.stereotype.Service;

import java.io.OutputStream;
import java.io.OutputStreamWriter;
import java.util.List;

@Service
public class ExportService {

    public void exportCsv(List<HouseRecord> data, OutputStream out) throws Exception {
        try (CSVPrinter printer = new CSVPrinter(new OutputStreamWriter(out), CSVFormat.DEFAULT.withHeader(
                "id", "square_footage", "bedrooms", "bathrooms", "year_built", 
                "lot_size", "distance_to_city_center", "school_rating", "price"))) {
            for (HouseRecord r : data) {
                printer.printRecord(r.id(), r.squareFootage(), r.bedrooms(), r.bathrooms(),
                        r.yearBuilt(), r.lotSize(), r.distanceToCityCenter(), r.schoolRating(), r.price());
            }
        }
    }

    public void exportPdf(List<HouseRecord> data, OutputStream out) throws Exception {
        Document document = new Document();
        PdfWriter.getInstance(document, out);
        document.open();

        Font titleFont = new Font(Font.FontFamily.HELVETICA, 18, Font.BOLD);
        document.add(new Paragraph("Property Market Data", titleFont));
        document.add(new Paragraph(" "));

        PdfPTable table = new PdfPTable(9);
        table.setWidthPercentage(100);
        String[] headers = {"ID", "Sq Ft", "Bed", "Bath", "Year", "Lot", "Dist", "School", "Price"};
        for (String h : headers) {
            PdfPCell cell = new PdfPCell(new Phrase(h));
            cell.setBackgroundColor(BaseColor.LIGHT_GRAY);
            table.addCell(cell);
        }

        for (HouseRecord r : data) {
            table.addCell(String.valueOf(r.id()));
            table.addCell(String.valueOf(r.squareFootage()));
            table.addCell(String.valueOf(r.bedrooms()));
            table.addCell(String.valueOf(r.bathrooms()));
            table.addCell(String.valueOf(r.yearBuilt()));
            table.addCell(String.valueOf(r.lotSize()));
            table.addCell(String.valueOf(r.distanceToCityCenter()));
            table.addCell(String.valueOf(r.schoolRating()));
            table.addCell("$" + r.price());
        }

        document.add(table);
        document.close();
    }
}
