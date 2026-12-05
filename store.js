// In-memory data store. Data is cleared when the server restarts.
const students = [];
let nextId = 1;

module.exports = {
  all: () => students,
  findById: (id) => students.find((s) => s.id === id),
  findByEmail: (email) => students.find((s) => s.email === email),
  add(data) {
    const student = { id: nextId++, ...data, registeredAt: new Date().toISOString() };
    students.push(student);
    return student;
  }
};
