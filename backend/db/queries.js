const db = require("./pool");

async function createUser({username, password, isAdmin}){
  const queryString = "insert into users (username, password, is_admin) values ($1, $2, $3)"
  await db.query(queryString, [username, password, isAdmin]);
}

async function getUserIdByUsername(username){
  const queryString = "select id from users where username = $1"
  const result = await db.query(queryString, [username]);
  return result.rows[0];
}

async function getAllProjects(tag = null) {

  let queryString = "select * from projects ";

  if(tag){
    const taglike = `%${tag}%`; //%; delete from projects where id = 16; --
    queryString +=  'where tags like $1';
    const { rows } = await db.query(queryString, [taglike]);
    return rows;
  }

  const { rows } = await db.query(queryString);
  return rows;
}

async function getRecentProjects() {
  let queryString = "select * from projects order by created_at desc limit 3";
  const { rows } = await db.query(queryString);
  return rows;
}

async function getProjectById(pid){
  const queryString = "select * from projects where id = $1"
  const result = await db.query(queryString, [pid]);
  return result.rows[0];
}

async function createProject({title, tags, description, imageUrl, imageAlt, githubUrl, liveUrl}) {
  await db.query("INSERT INTO projects (title, tags, description, image_url, image_alt, github_url, live_url) VALUES ($1, $2, $3, $4, $5, $6, $7)", [title, tags, description, imageUrl, imageAlt, githubUrl, liveUrl]);
  // 'the lannisters send their regards', 1); delete from users where id = 2; --
}

async function updateProject(pid, reqBody){
  // console.log(reqBody); return;

  await db.query("update projects set title = coalesce($2, title), tags = coalesce($3, tags), description = coalesce($4, description), image_url = coalesce($5, image_url), image_alt = coalesce($6, image_alt), github_url = coalesce($7, github_url), live_url = coalesce($8, live_url), updated_at = NOW() where id = $1", [pid, reqBody.title, reqBody.tags, reqBody.description, reqBody.imageUrl, reqBody.imageAlt, reqBody.githubUrl, reqBody.liveUrl]);
}

async function updateProjectReadme(pid, html, etag) {
  await db.query("update projects set readme_html = coalesce($2, readme_html), readme_etag = coalesce($3, readme_etag) where id = $1", [pid, html, etag]);
}

async function deleteProject(pid){
  await db.query("delete from projects where id = $1", [pid]);
}

// =================================================================
// ============================ ERRORS =============================
// =================================================================
async function getAllErrors(){
  const { rows } = await db.query("select * from errors order by id asc");
  return rows;
}

async function getErrorByHash(hash){
  const { rows } = await db.query("select * from errors where hash = $1", [hash]);
  return rows[0];
}
async function getErrorById(id){
  const { rows } = await db.query("select * from errors where id = $1", [id]);
  return rows[0];
}

async function createError(err){
  await db.query("insert into errors (message, type, stack, name, hash, status_code, route, method, user_id, ip, user_agent, source, lineno, colno, component_stack, url) values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)", [err.message, err.type, err.stack, err.name, err.hash, err.statusCode, err.route, err.method, err.userId, err.ip, err.userAgent, err.source, err.lineno, err.colno, err.componentStack, err.url]);
}

async function updateErrorCount(id, count) {
  await db.query("update errors set count = $2, last_seen = NOW() where id = $1", [id, count]);
}

async function updateErrorIsResolved(id, isResolved){
  await db.query("update errors set is_resolved = $2 where id = $1", [id, isResolved]);
}

// =================================================================
// ============================ CONTACTS =============================
// =================================================================

async function getAllContacts(){
  const { rows } = await db.query("select * from contacts");
  return rows;
}

async function createContact(c){
  await db.query("insert into contacts (name, email, contact_text) values ($1, $2, $3)", [c.name, c.email, c.contactText]);
}

async function testQuery(c){
  const postRes = await db.query("insert into contacts (name, email, contact_text) values ($1, $2, $3)", [c.name, c.email, c.contactText]);
  const upd1Res = await db.query("update errors set name = 'pinux' where id = 1");
  const upd2Res = await db.query("update errors set name = 'pinux' where id = 69");
  const del1Res = await db.query("delete from errors where id = 1");
  const del2Res = await db.query("delete from errors where id = 69");

  // toate queryurile intorc un response object inapoi care avea method? sau operation?
  // dar avea si rowCount: 1 pt o operatiune de succes e.g. a fost updatat sau creat sau sters un entry
  // si rowCount: 0 cand operatiunea nu a facut nimic, e.g. nu s-a gasit id-ul de updatat sau sters

  console.log("post res", postRes);
  console.log("upd found res", upd1Res);
  console.log("upd foundn't res", upd2Res);
  console.log("del found res", del1Res);
  console.log("del foundn't res", del2Res);
}

// CREATE TABLE contacts (
//   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
//   name VARCHAR(255) NOT NULL,
//   email VARCHAR(255) NOT NULL,
//   contact_text TEXT NOT NULL
// );

// CREATE TABLE errors (
//   id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
//   message TEXT NOT NULL,
//   stack TEXT,
//   name TEXT,
//   hash TEXT NOT NULL UNIQUE,
//   count INTEGER DEFAULT 1,
//   status_code INTEGER,
//   route TEXT,
//   method VARCHAR(255),
//   user_id INTEGER,
//   ip VARCHAR(255),
//   user_agent TEXT,
//   source TEXT,
//   lineno INTEGER,
//   colno INTEGER,
//   component_stack TEXT,
//   url TEXT,
//   created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   last_seen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
//   is_resolved BOOLEAN DEFAULT false
// );

module.exports = {
  createUser, getUserIdByUsername, 
  getAllProjects, getRecentProjects, getProjectById, 
  createProject, 
  updateProject, updateProjectReadme, 
  deleteProject,
  getAllErrors, getErrorByHash, getErrorById,
  createError,
  updateErrorCount,
  updateErrorIsResolved,
  getAllContacts,
  createContact,
  testQuery
};