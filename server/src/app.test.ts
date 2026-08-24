import { describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "./app.js";
import { TaskStore } from "./tasks.js";

function appWithStore() {
  return createApp(new TaskStore());
}

describe("Tasks API", () => {
  it("reports health", async () => {
    const res = await request(appWithStore()).get("/api/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });

  it("starts with no tasks", async () => {
    const res = await request(appWithStore()).get("/api/tasks");
    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  it("creates a task", async () => {
    const app = appWithStore();
    const res = await request(app)
      .post("/api/tasks")
      .send({ title: "Write tests" });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ title: "Write tests", done: false });
    expect(res.body.id).toBeTruthy();
  });

  it("rejects an empty title", async () => {
    const res = await request(appWithStore())
      .post("/api/tasks")
      .send({ title: "   " });
    expect(res.status).toBe(400);
  });

  it("toggles and deletes a task", async () => {
    const app = appWithStore();
    const created = await request(app)
      .post("/api/tasks")
      .send({ title: "Toggle me" });
    const id = created.body.id;

    const toggled = await request(app).patch(`/api/tasks/${id}/toggle`);
    expect(toggled.status).toBe(200);
    expect(toggled.body.done).toBe(true);

    const deleted = await request(app).delete(`/api/tasks/${id}`);
    expect(deleted.status).toBe(204);

    const missing = await request(app).patch(`/api/tasks/${id}/toggle`);
    expect(missing.status).toBe(404);
  });
});
