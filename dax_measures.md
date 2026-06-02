# Power BI DAX Measures for RCB IPL Project

Use these measures after importing cleaned season-level or match-level data.

```DAX
Total Matches = COUNTROWS(matches)

Total Wins =
CALCULATE(
    COUNTROWS(matches),
    matches[winner] IN {"Royal Challengers Bangalore", "Royal Challengers Bengaluru"}
)

Total Losses = [Total Matches] - [Total Wins]

Win Percentage =
DIVIDE([Total Wins], [Total Matches], 0) * 100

Total Runs = SUM(deliveries[total_runs])

Total Wickets =
CALCULATE(
    COUNTROWS(deliveries),
    deliveries[is_wicket] = 1
)

Average Runs Per Match =
DIVIDE([Total Runs], DISTINCTCOUNT(deliveries[match_id]), 0)

Strike Rate =
DIVIDE(SUM(deliveries[batsman_runs]), COUNTROWS(deliveries), 0) * 100

Economy Rate =
DIVIDE(SUM(deliveries[total_runs]) * 6, COUNTROWS(deliveries), 0)

Best Season =
VAR TopSeason =
    TOPN(
        1,
        SUMMARIZE(matches, matches[season], "Wins", [Total Wins]),
        [Wins],
        DESC
    )
RETURN
    CONCATENATEX(TopSeason, matches[season], ", ")
```

## Useful Power BI Visuals
- KPI Cards
- Line chart
- Clustered bar chart
- Donut chart
- Matrix table
- Slicer
- Tooltip page
- Drill-through player page
