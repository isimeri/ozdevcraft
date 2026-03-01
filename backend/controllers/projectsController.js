const {marked} = require("marked");
const { JSDOM } = require('jsdom');
const DOMPurify = require('dompurify');
const hljs = require("highlight.js");
const { body, validationResult, matchedData } = require("express-validator");
const {getAllProjects, getRecentProjects, getProjectById, createProject, updateProject, updateProjectReadme, deleteProject} = require('../db/queries.js');


marked.use({
  renderer: {
    code({ text, lang }) {
      const language = lang && hljs.getLanguage(lang) ? lang : null;

      const highlighted = language
        ? hljs.highlight(text, { language }).value
        : hljs.highlightAuto(text).value;

      return `
        <pre><code class="hljs ${language ? `language-${language}` : ''}">${highlighted}</code></pre>`;
    }
  }
});




const validateProject = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required."),
  body("tags")
    .trim()
    .notEmpty()
    .withMessage("Tags is required.")
    .isLowercase()
    .withMessage("Tags must be lowercase."),
  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description is required."),
  body("githubUrl")
    .trim()
    .notEmpty()
    .withMessage("Github URL is required."),
    // .isURL()
    // .withMessage("Must be an URL."),
  body("liveUrl")
    .trim()
    .notEmpty()
    .withMessage("Live URL is required."),
    // .isURL()
    // .withMessage("Must be an URL."),
  body("imageAlt")
    .trim()
    .notEmpty()
    .withMessage("Image alt text is required."),
  body("image").custom((value, { req }) => {
    if (!req.file && !req.body.image) {
      throw new Error("Image file is required.");
    }
    if (req.file && !["image/jpeg", "image/png"].includes(req.file.mimetype)) {
      throw new Error("Only .png or .jpg files are allowed.");
    }
    return true;
  })
];

exports.projectsGet = async (req, res, next) => {
  const {tag} = req.query;

  try{
    let projects;
    if(tag){
      projects = await getAllProjects(tag);
    } else {
      projects = await getAllProjects();
    }
    // projects = null;
    if(!projects){
      throw new Error("Could not get projects. Please try again later.");
    }

    const response = projects.map(p => {

      const newP = {
        id: p.id,
        title: p.title,
        tags: p.tags,
        description: p.description,
        imageUrl: p.image_url,
        imageAlt: p.image_alt,
        githubUrl: p.github_url,
        liveUrl: p.live_url,
        createdAt: p.created_at,
        updatedAt: p.updated_at
      }
      return newP;
    });
    
    res.json(response);
  } catch(err){
    next(err);
  }
}

exports.projectsGetRecent = async(req, res, next) => {
  let projects = null;

  try {
    projects = await getRecentProjects();

    // projects = null;

    if(!projects){
      throw new Error("Could not get projects. Please try again later.");
    }

    const response = projects.map(p => {
      const newP = {
        id: p.id,
        title: p.title,
        tags: p.tags,
        description: p.description,
        imageUrl: p.image_url,
        imageAlt: p.image_alt,
        githubUrl: p.github_url,
        liveUrl: p.live_url,
        createdAt: p.created_at,
        updatedAt: p.updated_at
      }
      return newP;
    });

    res.json(response);
  } catch (err) {
    next(err);
  }
}

exports.singleProjectGet = async (req, res, next) => {
  const pid = req.params.id;
  try {
    let proj = await getProjectById(pid);

    // proj = null;

    if(!proj){
      throw new Error("Could not get project data. Please try again later.");
    }

    // console.log(proj);

    const window = new JSDOM('').window;
    const purify = DOMPurify(window);
    const repoName = proj.github_url.split('/').pop();
    const ghReadmeUrl = `https://raw.githubusercontent.com/isimeri/${repoName}/main/README.md`

    let ghReadmeText,ghReadmeHtml;
    // const ghReadmeRes = await fetch(ghReadmeUrl);
    // // console.log(ghReadmeRes);

    // if(!ghReadmeRes.ok){
    //   ghReadmeHtml = null;
    // } else {
    //   ghReadmeText = await ghReadmeRes.text();
    //   const dirtyHtml = marked.parse(ghReadmeText);
    //   ghReadmeHtml = purify.sanitize(dirtyHtml);
    // }

    const headers = {};

    if (proj.readme_etag) {
      headers["If-None-Match"] = proj.readme_etag;
    }

    const ghReadmeRes = await fetch(ghReadmeUrl, { headers });

    if (ghReadmeRes.status === 304) {
      // console.log("using cached");
      // Not modified → use cached
      ghReadmeHtml = proj.readme_html;
    } else if (ghReadmeRes.ok) {
      // console.log("fetching from github");
      const newText = await ghReadmeRes.text();
      const newHtml = marked.parse(newText);
      const newEtag = ghReadmeRes.headers.get("etag");
    
      // Update DB
      await updateProjectReadme(pid, newHtml, newEtag);
    
      ghReadmeHtml = purify.sanitize(newHtml);
    } else {
      ghReadmeHtml = proj.readme_html; // fallback
    }


    // console.log("res", ghReadmeRes);
    // console.log(ghReadmeHtml);

    const response = {
      id: proj.id,
      title: proj.title,
      tags: proj.tags,
      description: proj.description,
      imageUrl: proj.image_url,
      imageAlt: proj.image_alt,
      githubUrl: proj.github_url,
      liveUrl: proj.live_url,
      createdAt: proj.created_at,
      updatedAt: proj.updated_at,
      readme: ghReadmeHtml
    }

    res.json(response);
  } catch (err) {
    next(err);
  }


}

exports.projectsPost = [validateProject, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({validationErrors: errors.array()});
  }

  const imageName = req.file ? `/api/uploads/images/${req.file.filename}` : req.body.image;
  let result;

  try{
    const { title, tags, description, githubUrl, liveUrl, imageAlt } = matchedData(req);
    const reqBody = { title, tags, description, githubUrl, liveUrl, imageUrl: imageName, imageAlt }
    const pid = await createProject(reqBody);

    // console.log(reqBody);
    
    result =  { success: true, message: "Project created successfully!" };
  } catch(err){
    // console.error("Create error:", err);
    result = { success: false, message: "Failed to create project." };
  }

  // console.log(req.body);
  // console.log(imageName);

  res.json(result);

}];

exports.projectsPut = [validateProject, async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({validationErrors: errors.array()});
  }

  const pid = parseInt(req.params.id);
  if(isNaN(pid)) return res.end();

  const imageName = req.file ? `/api/uploads/images/${req.file.filename}` : req.body.image;
  let result;

  try{
    const { title, tags, description, githubUrl, liveUrl, imageAlt } = matchedData(req);
    const reqBody = { title, tags, description, githubUrl, liveUrl, imageUrl: imageName, imageAlt }
    await updateProject(pid, reqBody);

    // console.log(reqBody);
    
    result =  { success: true, message: "Project updated successfully!" };
  } catch(err){
    // console.error("Create error:", err);
    result = { success: false, message: "Failed to update project." };
  }
  
  // console.log(req.body);
  // console.log(imageName);
  res.json(result);
}];

exports.projectsDelete = async (req, res, next) => {
  const pid = parseInt(req.params.id);
  if(isNaN(pid)) return res.json({success: false, message: "Failed to delete project."});

  let result;

  try{
    await deleteProject(pid);

    result = { success: true, message: "Project deleted successfully!" };
    res.json(result);
  } catch(err){
    // console.error("Delete error:", err);
    next(err);
  }
}