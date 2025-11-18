import { test, expect } from "@playwright/test";
import { connectToOracleDB } from "../connectionToDb";
import oracledb from "oracledb";

// oracledb.initOracleClient({ libDir: "C:\\oracle\\instantclient_23_9" });

test('Test Oracle DB Connection and Query Execution', async ({ page }) => {
    const query = "SELECT * FROM APP_CITY";
    const rows = await connectToOracleDB(query);
    console.log("Query result:", rows);
    // expect(rows?.some(r => r[1] === 'Sofia'));

    expect(rows).toBeDefined();
});