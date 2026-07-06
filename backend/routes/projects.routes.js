const express = require('express');
const requireApiKey = require('../middleware/apiKey');
const {
  getAllProjects, getProjectById, createProject, updateProject, deleteProject,
} = require('../controllers/projects.controller');

const router = express.Router();

router.get('/', getAllProjects);
router.get('/:id', getProjectById);
router.post('/', requireApiKey, createProject);
router.put('/:id', requireApiKey, updateProject);
router.delete('/:id', requireApiKey, deleteProject);

module.exports = router;
