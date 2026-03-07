const News = require('../models/News');

// @desc    Get all news
// @route   GET /api/news
// @access  Public
const getNews = async (req, res) => {
  try {
    const news = await News.find().sort({ date: -1 });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single news item
// @route   GET /api/news/:id
// @access  Public
const getNewsById = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (news) {
      res.json(news);
    } else {
      res.status(404).json({ message: 'News not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create news
// @route   POST /api/news
// @access  Private
const createNews = async (req, res) => {
  const { title, content, image, author, mins } = req.body;

  // Calculate reading time implicitly if not provided
  const readingTime = mins || (content ? Math.ceil(content.trim().split(/\s+/).length / 200) : 1);

  const news = new News({
    title,
    content,
    image,
    author: author || 'Admin', // Default author if not provided
    mins: readingTime,
  });

  try {
    const createdNews = await news.save();
    res.status(201).json(createdNews);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update news
// @route   PUT /api/news/:id
// @access  Private
const updateNews = async (req, res) => {
  const { title, content, image, author, mins } = req.body;

  try {
    const news = await News.findById(req.params.id);

    if (news) {
      news.title = title || news.title;
      news.content = content || news.content;
      news.image = image || news.image;
      news.author = author || news.author;

      if (mins) {
        news.mins = mins;
      } else if (content) {
        news.mins = Math.ceil(content.trim().split(/\s+/).length / 200);
      }

      const updatedNews = await news.save();
      res.json(updatedNews);
    } else {
      res.status(404).json({ message: 'News not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete news
// @route   DELETE /api/news/:id
// @access  Private
const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);

    if (news) {
      await news.deleteOne();
      res.json({ message: 'News removed' });
    } else {
      res.status(404).json({ message: 'News not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  getNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews,
};
