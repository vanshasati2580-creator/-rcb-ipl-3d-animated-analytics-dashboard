-- RCB IPL Analytics SQL Portfolio Queries
-- Adjust table and column names based on your real IPL dataset.

-- TABLE ASSUMPTIONS:
-- matches(match_id, season, date, team1, team2, winner, venue, player_of_match)
-- deliveries(match_id, inning, batting_team, bowling_team, batter, bowler, batsman_runs, total_runs, is_wicket, over)

-- 1. RCB total matches, wins, losses and win percentage
SELECT
    COUNT(*) AS total_matches,
    SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS wins,
    COUNT(*) - SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS losses,
    ROUND(
        100.0 * SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) / COUNT(*),
        2
    ) AS win_percentage
FROM matches
WHERE team1 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
   OR team2 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru');


-- 2. Season-wise RCB performance
SELECT
    season,
    COUNT(*) AS matches_played,
    SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS wins,
    COUNT(*) - SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS losses,
    ROUND(
        100.0 * SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) / COUNT(*),
        2
    ) AS win_percentage
FROM matches
WHERE team1 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
   OR team2 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
GROUP BY season
ORDER BY season;


-- 3. RCB opponent-wise performance
SELECT
    CASE
        WHEN team1 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN team2
        ELSE team1
    END AS opponent,
    COUNT(*) AS matches_played,
    SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS wins,
    ROUND(
        100.0 * SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) / COUNT(*),
        2
    ) AS win_percentage
FROM matches
WHERE team1 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
   OR team2 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
GROUP BY opponent
ORDER BY win_percentage DESC;


-- 4. Top RCB run scorers
SELECT
    batter,
    SUM(batsman_runs) AS total_runs,
    COUNT(DISTINCT match_id) AS matches_played,
    ROUND(SUM(batsman_runs) * 100.0 / COUNT(*), 2) AS strike_rate
FROM deliveries
WHERE batting_team IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
GROUP BY batter
ORDER BY total_runs DESC
LIMIT 10;


-- 5. Top RCB wicket takers
SELECT
    bowler,
    SUM(CASE WHEN is_wicket = 1 THEN 1 ELSE 0 END) AS wickets,
    COUNT(DISTINCT match_id) AS matches_played,
    ROUND(SUM(total_runs) * 6.0 / COUNT(*), 2) AS economy_rate
FROM deliveries
WHERE bowling_team IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
GROUP BY bowler
ORDER BY wickets DESC
LIMIT 10;


-- 6. Venue-wise RCB performance
SELECT
    venue,
    COUNT(*) AS matches_played,
    SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) AS wins,
    ROUND(
        100.0 * SUM(CASE WHEN winner IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru') THEN 1 ELSE 0 END) / COUNT(*),
        2
    ) AS win_percentage
FROM matches
WHERE team1 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
   OR team2 IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
GROUP BY venue
HAVING COUNT(*) >= 2
ORDER BY win_percentage DESC;


-- 7. Death overs batting performance
SELECT
    season,
    SUM(total_runs) AS death_over_runs,
    ROUND(SUM(total_runs) * 1.0 / COUNT(DISTINCT match_id), 2) AS avg_death_over_runs
FROM deliveries d
JOIN matches m ON d.match_id = m.match_id
WHERE batting_team IN ('Royal Challengers Bangalore', 'Royal Challengers Bengaluru')
  AND over BETWEEN 16 AND 20
GROUP BY season
ORDER BY season;
