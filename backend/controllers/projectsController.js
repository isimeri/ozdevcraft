const {getAllProjects, getProjectById} = require('../db/queries.js');


exports.projectsGet = async (req, res) => {
  const {tag} = req.query;

  let projects;
  if(tag){
    projects = await getAllProjects(tag);
  } else {
    projects = await getAllProjects();
  }

  const response = projects.map(p => {
    tagsArr = p.tags.split(', ').map((tag, index) => {
      return {index, tag}
    });

    const newP = {
      id: p.id,
      title: p.title,
      tags: tagsArr,
      description: p.description,
      imageUrl: p.image_url,
      githubUrl: p.github_url,
      liveUrl: p.live_url,
      createdAt: p.created_at,
      updatedAt: p.updated_at
    }
    return newP;
  });

  console.log(response);
  res.json(response);
}

exports.singleProjectGet = async (req, res) => {
  const pid = req.params.id;
  const proj = await getProjectById(pid)

  res.json(proj);
}