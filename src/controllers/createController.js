const createController = (Model, options = {}) => ({
  getAll: async (req, res, next) => {
    try {
      const query = Model.find();
      if (options.populate) query.populate(options.populate);
      const items = await query;
      res.json(items);
    } catch (error) {
      next(error);
    }
  },

  getById: async (req, res, next) => {
    try {
      const query = Model.findById(req.params.id);
      if (options.populate) query.populate(options.populate);
      const item = await query;
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      return res.json(item);
    } catch (error) {
      return next(error);
    }
  },

  create: async (req, res, next) => {
    try {
      if (options.validateCreate) {
        const validationError = await options.validateCreate(req.body);
        if (validationError) return res.status(validationError.status || 400).json({ message: validationError.message });
      }
      const payload = options.normalize ? await options.normalize(req.body) : req.body;
      const item = await Model.create(payload);
      const populated = options.populate ? await item.populate(options.populate) : item;
      return res.status(201).json(populated);
    } catch (error) {
      if (error.code === 11000) return res.status(409).json({ message: 'Duplicated value' });
      return next(error);
    }
  },

  update: async (req, res, next) => {
    try {
      const payload = options.normalize ? await options.normalize(req.body) : req.body;
      const item = await Model.findByIdAndUpdate(req.params.id, payload, {
        new: true,
        runValidators: true,
      });
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      const populated = options.populate ? await item.populate(options.populate) : item;
      return res.json(populated);
    } catch (error) {
      return next(error);
    }
  },

  remove: async (req, res, next) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: `${Model.modelName} not found` });
      return res.json(item);
    } catch (error) {
      return next(error);
    }
  },
});

module.exports = createController;
