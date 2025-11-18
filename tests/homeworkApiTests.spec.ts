import { test, expect, request, APIRequestContext } from '@playwright/test';
import { connectToOracleDB } from "../connectionToDb";

test('API 11: POST To Create/Register User Account', async ({ request }) => {
    const response = await request.post('https://automationexercise.com/api/createAccount', {
        form: {
            name: 'john.doe27',
            email: 'john_doe27@gmail.com',
            password: '123456',
            title: 'Mr',
            birth_date: '26',
            birth_month: '11',
            birth_year: '1995',
            firstname: 'John',
            lastname: 'Doe',
            company: 'John Doe & Co.',
            address1: 'Plovdiv',
            address2: 'bul "Bulgaria 230"',
            country: 'Bulgaria',
            zipcode: '4000',
            state: 'Plovdiv',
            city: 'Plovdiv',
            mobile_number: '1234567890'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);
});

test('API 7: POST To Verify Login with valid details', async ({ request }) => {
    const response = await request.post('https://automationexercise.com/api/verifyLogin', {
        form: {
            email: 'john_doe27@gmail.com',
            password: '123456'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);
});

test('API 14: GET user account detail by email', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/getUserDetailByEmail', {
        params: {
            email: 'john_doe27@gmail.com'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);
});

test('API 13: PUT METHOD To Update User Account', async ({ request }) => {
    const response = await request.put('https://automationexercise.com/api/updateAccount', {
        form: {
            name: 'johnny.doe',
            email: 'john_doe27@gmail.com',
            password: '123456',
            title: 'Mr',
            birth_date: '26',
            birth_month: '11',
            birth_year: '1995',
            firstname: 'John',
            lastname: 'Doe',
            company: 'John Doe & Co.',
            address1: 'Plovdiv',
            address2: 'bul "Bulgaria 230"',
            country: 'Bulgaria',
            zipcode: '4000',
            state: 'Plovdiv',
            city: 'Plovdiv',
            mobile_number: '1234567890'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);
});

test('API 12: DELETE METHOD To Delete User Account', async ({ request }) => {
    const response = await request.delete('https://automationexercise.com/api/deleteAccount', {
        form: {
            email: 'john_doe27@gmail.com',
            password: '123456'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);
});

test('API 5: POST To Search Product', async ({ request }) => {
    const response = await request.post('https://automationexercise.com/api/searchProduct', {
        form: {
            search_product: 'shirt'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);

    expect(data).toHaveProperty('products');
    expect(Array.isArray(data.products)).toBeTruthy();
});