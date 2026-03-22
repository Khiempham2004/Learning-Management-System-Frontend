export const isAdmin = async (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            message: "Chi admin moi duoc truy cap"
        });
    }
    next();
}   