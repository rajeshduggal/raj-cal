package com.rajcal;

import java.time.LocalDate;
import java.time.YearMonth;
import java.time.format.TextStyle;
import java.util.Locale;
import java.util.Map;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class CalendarController {
    @GetMapping("/api/calendar/current")
    public Map<String, Object> currentMonth() {
        LocalDate today = LocalDate.now();
        YearMonth month = YearMonth.from(today);
        return Map.of(
                "year", month.getYear(),
                "month", month.getMonthValue(),
                "monthName", month.getMonth().getDisplayName(TextStyle.FULL, Locale.ENGLISH),
                "today", today.toString(),
                "daysInMonth", month.lengthOfMonth(),
                "firstDayOfWeek", month.atDay(1).getDayOfWeek().getValue());
    }
}
