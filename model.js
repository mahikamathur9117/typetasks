let n = 1;
export const addTask = (t, title, status = "todo") => [...t, { id: n++, title, status }];
export const completeTask = (t, id) => t.map(x => x.id === id ? { ...x, status: "done" } : x);
export const filterByStatus = (t, s) => t.filter(x => x.status === s);
export const advanceTask = (t, id) => t.map(x => x.id === id ? { ...x, status: x.status === "todo" ? "in-progress" : "done" } : x);
export const deleteTask = (t, id) => t.filter(x => x.id !== id);
