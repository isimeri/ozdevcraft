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
    const taglike = `%${tag}%`;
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

module.exports = {
  createUser, getUserIdByUsername, getAllProjects, getRecentProjects, getProjectById, createProject, updateProject, updateProjectReadme, deleteProject
};