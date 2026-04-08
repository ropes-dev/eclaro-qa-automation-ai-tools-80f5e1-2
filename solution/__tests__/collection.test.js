const newman = require('newman');
const path = require('path');
const http = require('http');
const app = require('../server/server');

let server;
let baseUrl;

beforeAll((done) => {
  server = app.listen(0, '127.0.0.1', () => {
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
    done();
  });
});

afterAll((done) => {
  server.close(done);
});

function runNewman(collectionPath, envVars = {}) {
  return new Promise((resolve, reject) => {
    const envVarList = Object.entries(envVars).map(([key, value]) => ({ key, value }));

    newman.run(
      {
        collection: require(collectionPath),
        envVar: envVarList,
        reporters: [],
      },
      (err, summary) => {
        if (err) return reject(err);
        resolve(summary);
      }
    );
  });
}

describe('AutoTrack Newman Collection', () => {
  const collectionPath = path.resolve(__dirname, '../tests/autotrack_collection.json');

  test('all collection requests complete without errors', async () => {
    const summary = await runNewman(collectionPath, { baseUrl });
    expect(summary.run.failures.length).toBe(0);
  });

  test('Create Task request has at least one test assertion', async () => {
    const collection = require(collectionPath);
    const createItem = collection.item.find(i => i.name === 'Create Task');
    expect(createItem).toBeDefined();
    const testEvent = createItem.event && createItem.event.find(e => e.listen === 'test');
    expect(testEvent).toBeDefined();
    const script = testEvent.script.exec.join('\n');
    expect(script.trim().length).toBeGreaterThan(0);
  });

  test('Get All Tasks request has at least one test assertion', async () => {
    const collection = require(collectionPath);
    const getItem = collection.item.find(i => i.name === 'Get All Tasks');
    expect(getItem).toBeDefined();
    const testEvent = getItem.event && getItem.event.find(e => e.listen === 'test');
    expect(testEvent).toBeDefined();
    const script = testEvent.script.exec.join('\n');
    expect(script.trim().length).toBeGreaterThan(0);
  });

  test('Get Task Not Found request has at least one test assertion', async () => {
    const collection = require(collectionPath);
    const notFoundItem = collection.item.find(i => i.name === 'Get Task Not Found');
    expect(notFoundItem).toBeDefined();
    const testEvent = notFoundItem.event && notFoundItem.event.find(e => e.listen === 'test');
    expect(testEvent).toBeDefined();
    const script = testEvent.script.exec.join('\n');
    expect(script.trim().length).toBeGreaterThan(0);
  });

  test('POST /tasks returns 201 with id, title, and status', async () => {
    const summary = await runNewman(collectionPath, { baseUrl });
    const createRun = summary.run.executions.find(e => e.item.name === 'Create Task');
    expect(createRun).toBeDefined();
    expect(createRun.response.code).toBe(201);
    const body = JSON.parse(createRun.response.stream.toString());
    expect(body).toHaveProperty('id');
    expect(body).toHaveProperty('title');
    expect(body).toHaveProperty('status');
  });

  test('GET /tasks returns 200 with an array', async () => {
    const summary = await runNewman(collectionPath, { baseUrl });
    const getTasksRun = summary.run.executions.find(e => e.item.name === 'Get All Tasks');
    expect(getTasksRun).toBeDefined();
    expect(getTasksRun.response.code).toBe(200);
    const body = JSON.parse(getTasksRun.response.stream.toString());
    expect(Array.isArray(body)).toBe(true);
  });

  test('GET /tasks/:id for missing task returns 404 with message field', async () => {
    const summary = await runNewman(collectionPath, { baseUrl });
    const notFoundRun = summary.run.executions.find(e => e.item.name === 'Get Task Not Found');
    expect(notFoundRun).toBeDefined();
    expect(notFoundRun.response.code).toBe(404);
    const body = JSON.parse(notFoundRun.response.stream.toString());
    expect(body).toHaveProperty('message');
  });
});
