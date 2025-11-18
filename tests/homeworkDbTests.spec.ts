import { test, expect } from "@playwright/test";
import { connectToOracleDB } from "../connectionToDb";

// Select order and user details where user_id < 3
test('DB Test 1', async ({ page }) => {
    const query = "SELECT o.ORDER_ID, o.START_ADDRESS, o.END_ADDRESS, o.ORDER_DATE, u.USER_ID, u.FIRST_NAME, u.LAST_NAME, u.PHONE FROM APP_ORDER o JOIN APP_USER u ON o.USER_ID = u.USER_ID WHERE u.USER_ID < 3";
    const rows = await connectToOracleDB(query);
    console.log("Query result:", rows);

    expect(rows).toBeDefined();
});

// Select city and country details where country_id > 4
test('DB Test 2', async ({ page }) => {
    const query = "select ci.city_id, ci.city_name, ci.city_desc, co.country_name, co.country_id from app_city ci join app_country co on ci.country_id = co.country_id WHERE ci.country_id > 4";
    const rows = await connectToOracleDB(query);
    console.log("Query result:", rows);

    expect(rows).toBeDefined();
});

// Select driver details from specific countries
test('DB Test 3', async ({ page }) => {
    const query = "SELECT d.FIRST_NAME, d.LAST_NAME, d.CREATED_AT, c.COUNTRY_NAME, c.COUNTRY_ID FROM APP_DRIVER d JOIN APP_COUNTRY c ON d.COUNTRY_ID = c.COUNTRY_ID WHERE c.COUNTRY_NAME = 'Mexico' OR c.COUNTRY_NAME = 'Canada' OR c.COUNTRY_NAME = 'Japan'";
    const rows = await connectToOracleDB(query);
    console.log("Query result:", rows);

    expect(rows).toBeDefined();
});

// Select orders with status id less than or equal to 2 along with user and city details
test('DB Test 4', async ({ page }) => {
    const query = "SELECT o.START_ADDRESS, o.END_ADDRESS, o.ORDER_DATE, u.FIRST_NAME, u.LAST_NAME, c.CITY_NAME, o.ORDER_STATUS_ID FROM APP_ORDER o JOIN APP_USER u ON o.USER_ID = u.USER_ID JOIN APP_CITY c ON o.CITY_ID = c.CITY_ID WHERE o.ORDER_STATUS_ID <= 2";
    const rows = await connectToOracleDB(query);
    console.log("Query result:", rows);

    expect(rows).toBeDefined();
});