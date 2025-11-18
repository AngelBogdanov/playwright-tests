import { test, expect, request, APIRequestContext } from '@playwright/test';

// link to API testing website
// https://automationexercise.com/api_list

test('GET products list from automationexercise API', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/productsList');

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);

    // Basic structure checks
    expect(data).toHaveProperty('products');
    expect(Array.isArray(data.products)).toBeTruthy();
    expect(data.products.length).toBeGreaterThan(0);
});

test('GET brand list from automationexercise API', async ({ request }) => {
    const response = await request.get('https://automationexercise.com/api/brandsList');

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();

    // Ways to filter the response:
    // const limited = data.brands.slice(0, 5);
    // console.log('Response:', limited);

    // const filtered = data.brands.filter((brands: any) => brands.brand === 'Polo');
    // console.log('Response:', filtered);

    console.log('Response:', data);

    // Basic structure checks
    expect(data).toHaveProperty('brands');
    expect(Array.isArray(data.brands)).toBeTruthy();
    expect(data.brands.length).toBeGreaterThan(0);
    expect(data.brands).toContainEqual({ id: 1, brand: 'Polo' });
});

test('POST search product by keyword', async ({ request }) => {
    const response = await request.post('https://automationexercise.com/api/searchProduct', {
        form: {
            search_product: 'jeans'
        }
    });

    console.log('Status:', response.status());
    expect(response.status()).toBe(200);

    const data = await response.json();
    console.log('Response:', data);

    // Check that (if) products exist in response
    expect(data).toHaveProperty('products');
    expect(Array.isArray(data.products)).toBeTruthy();

    const searchedProducts = data.products.filter((p: any) => p.name.toLowerCase().includes('jeans'));

    console.log('Products containing "Keyword"', searchedProducts);
    expect(searchedProducts.length).toBeGreaterThan(0);
});