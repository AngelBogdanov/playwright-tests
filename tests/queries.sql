-- Queries for the homework database tests:

-- For DB Test 1:
SELECT o.ORDER_ID, o.START_ADDRESS, o.END_ADDRESS, o.ORDER_DATE, u.FIRST_NAME, u.LAST_NAME, u.PHONE 
FROM APP_ORDER o 
JOIN APP_USER u 
ON o.USER_ID = u.USER_ID 
WHERE u.USER_ID < 3;

-- For DB Test 2:
select ci.city_id, ci.city_name, ci.city_desc, co.country_name, co.country_id
from app_city ci
join app_country co
on ci.country_id = co.country_id
WHERE ci.country_id > 4;

-- For DB Test 3:
SELECT d.FIRST_NAME, d.LAST_NAME, d.CREATED_AT ,c.COUNTRY_NAME, c.COUNTRY_ID
FROM APP_DRIVER d
JOIN APP_COUNTRY c
ON d.COUNTRY_ID = c.COUNTRY_ID
WHERE c.COUNTRY_NAME = 'Mexico'
OR c.COUNTRY_NAME = 'Canada'
OR c.COUNTRY_NAME = 'Japan';

-- For DB Test 4:
SELECT o.start_address, o.end_address, o.order_date, u.first_name, u.last_name, c.city_name, o.order_status_id
FROM app_order o
JOIN app_user u
ON o.user_id = u.user_id
JOIN app_city c
ON o.city_id = c.city_id
WHERE o.order_status_id <= 2;

SELECT d.FIRST_NAME, d.LAST_NAME, d.CREATED_AT, c.COUNTRY_NAME, c.COUNTRY_ID 
FROM APP_DRIVER d 
JOIN APP_COUNTRY c 
ON d.COUNTRY_ID = c.COUNTRY_ID;