package com.portal.market.controller;

import com.portal.market.model.HouseRecord;
import com.portal.market.model.MarketStats;
import com.portal.market.service.MarketDataService;
import com.portal.market.service.ExportService;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpHeaders;
import org.springframework.web.bind.annotation.*;

import java.io.OutputStream;
import java.util.List;

@RestController
@RequestMapping("/market")
@CrossOrigin(origins = "*")
public class MarketController {

    private final MarketDataService dataService;
    private final ExportService exportService;

    public MarketController(MarketDataService dataService, ExportService exportService) {
        this.dataService = dataService;
        this.exportService = exportService;
    }

    @GetMapping("/stats")
    public MarketStats getStats() {
        return dataService.getStats();
    }

    @GetMapping("/data")
    public List<HouseRecord> getData() {
        return dataService.getAllRecords();
    }

    @GetMapping("/export")
    public void export(@RequestParam String format, HttpServletResponse response) throws Exception {
        List<HouseRecord> data = dataService.getAllRecords();
        if ("csv".equalsIgnoreCase(format)) {
            response.setContentType("text/csv");
            response.setHeader(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=market-data.csv");
            try (OutputStream out = response.getOutputStream()) {
                exportService.exportCsv(data, out);
            }
        } else if ("pdf".equalsIgnoreCase(format)) {
            response.setContentType("application/pdf");
            response.setHeader(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=market-data.pdf");
            try (OutputStream out = response.getOutputStream()) {
                exportService.exportPdf(data, out);
            }
        } else {
            throw new IllegalArgumentException("Unsupported format: " + format);
        }
    }
}
