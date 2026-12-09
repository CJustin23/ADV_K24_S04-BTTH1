// App Todo dòng lệnh theo HOP_DONG.md: add, list, done.
// Bản dựng lại cố định của Lần 0 (người soạn viết, qua 8/8 test lần 0), dùng khi không còn repo buổi 2.
const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function fail(message) {
  console.error(message);
  process.exit(1);
}

function isValidDueDate(text) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1 || month < 1 || month > 12) return false;
  const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInMonth = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day >= 1 && day <= daysInMonth[month - 1];
}

function add(args) {
  const titleParts = [];
  let due = null;
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === '--due') {
      if (due !== null) fail('Chỉ được truyền một tùy chọn --due.');
      if (i + 1 >= args.length) fail('Thiếu ngày hạn sau --due (định dạng YYYY-MM-DD).');
      due = args[i + 1];
      i += 1;
    } else {
      titleParts.push(args[i]);
    }
  }
  const title = titleParts.join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  if (due !== null && !isValidDueDate(due)) {
    fail(`Ngày hạn không hợp lệ: "${due}". Cần dạng YYYY-MM-DD và là ngày có thật trên lịch.`);
  }
  const data = load();
  const task = { id: data.nextId, title, done: false };
  if (due !== null) task.due = due;
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function list() {
  const data = load();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  for (const t of [...data.tasks].sort((a, b) => a.id - b.id)) {
    const duePart = t.due ? ` (hạn ${t.due})` : '';
    console.log(`#${t.id} [${t.done ? 'x' : ' '}] ${t.title}${duePart}`);
  }
}

function done(args) {
  const text = args[0] || '';
  if (!/^\d+$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.done = true;
  save(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function rename(args) {
  const text = args[0] || '';
  if (!/^[1-9]\d*$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const title = args.slice(1).join(' ').trim();
  if (title === '') fail('Tên việc không được rỗng.');
  const data = load();
  const task = data.tasks.find(t => t.id === Number(text));
  if (!task) fail(`Không có việc #${text}.`);
  task.title = title;
  save(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function deleteTask(args) {
  if (args.length === 0) fail('Thiếu số việc cần xóa.');
  if (args.length > 1) fail('Cách dùng: node todo.js delete <số>');
  const text = args[0];
  if (!/^[1-9]\d*$/.test(text)) fail(`Số việc không hợp lệ: "${text}".`);
  const data = load();
  const index = data.tasks.findIndex(t => t.id === Number(text));
  if (index === -1) fail(`Không có việc #${text}.`);
  const [removed] = data.tasks.splice(index, 1);
  save(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

const [command, ...args] = process.argv.slice(2);
const commands = { add, list, done, rename, delete: deleteTask };
if (!commands[command]) {
  fail('Cách dùng: node todo.js add "<tên việc>" | list | done <số> | rename <số> "<tên mới>" | delete <số>');
}
commands[command](args);
