const restroService = require('../services/restroService');

// ==========================================
// RESTAURANT CONTROLLERS
// ==========================================

const createRestroController = async (req, res, next) => {
    try {
        const restro = await restroService.createRestroService(req.body);
        res.status(201).json({ success: true, message: `Restro created successfully`, restro_id: restro.restro_id });
    }
    catch (error) {
        console.error('Error creating restro in controller:', error);
        next(error);
    }
}

const editRestroController = async (req, res, next) => {
    try {
        const restro = await restroService.editRestroService(req.params, req.body);
        res.status(200).json({ success: true, message: `Restro ${req.params.restro_id} edited successfully`, restro: restro });
    }
    catch (error) {
        console.error('Error editing restro in controller:', error);
        next(error);
    }
}

const getRestroController = async (req, res, next) => {
    try {
        const restro = await restroService.getRestroService(req.params);
        if (!restro) return res.status(404).json({ success: false, message: 'Restaurant not found' });
        res.status(200).json({ success: true, restro: restro });
    }
    catch (error) {
        console.error(`Error retrieving restro ${req.params.restro_id} in controller:`, error);
        next(error);
    }
}

const getMyRestroController = async (req, res, next) => {
    try {
        if (!req.user?.user_id) {
            return res.status(401).json({ success: false, message: 'Authentication required' });
        }
        const restro = await restroService.getRestroByOwnerService(req.user.user_id);
        if (!restro) return res.status(404).json({ success: false, message: 'Restaurant not found' });
        res.status(200).json({ success: true, restro: restro });
    }
    catch (error) {
        console.error('Error retrieving my restro in controller:', error);
        next(error);
    }
}

const getAllRestrosController = async (req, res, next) => {
    try {
        const restros = await restroService.getAllRestrosService();
        res.status(200).json({ success: true, restros: restros });
    }
    catch (error) {
        console.error('Error retrieving restros in controller:', error);
        next(error);
    }
}

const deleteRestroController = async (req, res, next) => {
    try {
        const restro = await restroService.deleteRestroService(req.params);
        res.status(200).json({ success: true, message: `Restro ${req.params.restro_id} deleted successfully`, restro: restro });
    }
    catch (error) {
        console.error('Error deleting restro in controller:', error);
        next(error);
    }
}

// ==========================================
// MENU ITEM CONTROLLERS
// ==========================================

const createMenuItemController = async (req, res, next) => {
    try {
        // Use restro_id from body if provided, otherwise derive from logged-in merchant
        let restro_id = req.body.restro_id;
        if (!restro_id && req.user?.user_id) {
            const restro = await restroService.getRestroByOwnerService(req.user.user_id);
            if (!restro) return res.status(404).json({ success: false, message: 'Restaurant not found' });
            restro_id = restro.restro_id;
        }
        const menuItem = await restroService.createMenuItemService({ ...req.body, restro_id });
        res.status(201).json({ success: true, message: `Menu item ${menuItem.item_id} created successfully`, menuItem: menuItem });
    }
    catch (error) {
        console.error('Error creating menu item in controller:', error);
        next(error);
    }
}

const editMenuItemController = async (req, res, next) => {
    try {
        const menuItem = await restroService.editMenuItemService(req.params, req.body);
        res.status(200).json({ success: true, message: `Menu item ${req.params.item_id} edited successfully`, menuItem: menuItem });
    }
    catch (error) {
        console.error('Error editing menu item in controller:', error);
        next(error);
    }
}

const getMenuItemController = async (req, res, next) => {
    try {
        const menuItem = await restroService.getMenuItemService(req.params);
        if (!menuItem) return res.status(404).json({ success: false, message: 'Menu item not found' });
        res.status(200).json({ success: true, menuItem: menuItem });
    }
    catch (error) {
        console.error(`Error retrieving menu item ${req.params.item_id} in controller:`, error);
        next(error);
    }
}

const getAllMenuItemsController = async (req, res, next) => {
    try {
        const menuItems = await restroService.getAllMenuItemsService(req.params);
        res.status(200).json({ success: true, menuItems: menuItems });
    }
    catch (error) {
        console.error('Error retrieving menu items in controller:', error);
        next(error);
    }
}

// For merchant: derive restro_id from logged-in user
const getMyMenuItemsController = async (req, res, next) => {
    try {
        if (!req.user?.user_id) {
            return res.status(401).json({ success: false, message: 'Authentication required' });
        }
        const restro = await restroService.getRestroByOwnerService(req.user.user_id);
        if (!restro) return res.status(404).json({ success: false, message: 'Restaurant not found' });
        const menuItems = await restroService.getAllMenuItemsService({ restro_id: restro.restro_id });
        res.status(200).json({ success: true, menuItems: menuItems });
    }
    catch (error) {
        console.error('Error retrieving my menu items in controller:', error);
        next(error);
    }
}

const deleteMenuItemController = async (req, res, next) => {
    try {
        const menuItem = await restroService.deleteMenuItemService(req.params);
        res.status(200).json({ success: true, message: `Menu item ${req.params.item_id} deleted successfully`, menuItem: menuItem });
    }
    catch (error) {
        console.error('Error deleting menu item in controller:', error);
        next(error);
    }
}

module.exports = {
    createRestroController,
    editRestroController,
    getRestroController,
    getMyRestroController,
    getAllRestrosController,
    deleteRestroController,
    createMenuItemController,
    editMenuItemController,
    getMenuItemController,
    getAllMenuItemsController,
    getMyMenuItemsController,
    deleteMenuItemController
}
