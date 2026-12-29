package com.wipro.sms.result.dto;

import java.util.List;

public record StudentReport(Long studentId, List<ResultResponse> results, double averageTotal, String overallGrade) {}
