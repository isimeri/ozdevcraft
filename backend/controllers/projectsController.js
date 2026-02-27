const { body, validationResult, matchedData } = require("express-validator");
const {getAllProjects, getRecentProjects, getProjectById, createProject, updateProject, deleteProject} = require('../db/queries.js');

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
    .withMessage("Github URL is required.")
    .isURL()
    .withMessage("Must be an URL."),
  body("liveUrl")
    .trim()
    .notEmpty()
    .withMessage("Live URL is required.")
    .isURL()
    .withMessage("Must be an URL."),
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

exports.singleProjectGet = async (req, res) => {
  const pid = req.params.id;
  try {
    const proj = await getProjectById(pid);

    if(!proj){
      throw new Error("Could not get project data. Please try again later.");
    }

    const repoName = proj.github_url.split('/').pop();
    // marked - librarie de convertit markdown in html
    // dompurify - librarie pt sanitizare html
    const ghReadmeRes = await fetch(`https://raw.githubusercontent.com/isimeri/${repoName}/main/README.md`);
    const ghReadmeText = await ghReadmeRes.text();

    console.log(ghReadmeText);

    const response = {
      id: proj.id,
      title: proj.title,
      tags: proj.tags,
      description: proj.description,
      imageUrl: proj.image_url,
      githubUrl: proj.github_url,
      liveUrl: proj.live_url,
      createdAt: proj.created_at,
      updatedAt: proj.updated_at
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
    const { title, tags, description, githubUrl, liveUrl } = matchedData(req);
    const reqBody = { title, tags, description, githubUrl, liveUrl, imageUrl: imageName }
    const pid = await createProject(reqBody);

    // console.log(reqBody);
    
    result =  { success: true, message: "Project created successfully!" };
  } catch(err){
    console.error("Create error:", err);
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
    const { title, tags, description, githubUrl, liveUrl } = matchedData(req);
    const reqBody = { title, tags, description, githubUrl, liveUrl, imageUrl: imageName }
    await updateProject(pid, reqBody);

    // console.log(reqBody);
    
    result =  { success: true, message: "Project updated successfully!" };
  } catch(err){
    console.error("Create error:", err);
    result = { success: false, message: "Failed to update project." };
  }
  
  // console.log(req.body);
  // console.log(imageName);
  res.json(result);
}];

exports.projectsDelete = async (req, res) => {
  const pid = parseInt(req.params.id);
  if(isNaN(pid)) return res.json({success: false, message: "Failed to delete project."});

  let result;

  try{
    await deleteProject(pid);

    result = { success: true, message: "Project deleted successfully!" };
  } catch(err){
    console.error("Delete error:", err);
    result = { success: false, message: "Failed to delete project." };
  }

  res.json(result);
}