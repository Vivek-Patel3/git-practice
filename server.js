const http = require("http");

const APP_NAME = "Task API";
const PORT = 3000;

const tasks = [
  { id: 1, title: "Learn Git", done: false },
];

function handle(req, res) {
  let body;
  if (req.url === "/") body = { message: APP_NAME };
  else if (req.url === "/tasks/count") body = { count: tasks.length };
  else if (req.url === "/tasks") body = tasks;
  else {
    res.statusCode = 404;
    body = { error: "Not found" };
  }
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
}

http.createServer(handle).listen(PORT, () => console.log(`${APP_NAME} on ${PORT}`));