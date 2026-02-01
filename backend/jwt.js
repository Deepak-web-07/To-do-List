import jwt from "jsonwebtoken";

export const jwtAuthMiddleware = (req, res, next) => {
    const authentication = req.headers.authentication;
    if (!authentication) {
        return res.status(401).json({error: 'Token not found'})
    }

    const token = req.headers.authentication.split(' ')[1];
    if (!token) {
        return res.status(401).json({error: 'Unauthorized'})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next();
    } catch (err) {
        console.log(err);
        res.status(401).json({error: 'Invalid token'})
    }
}

export const generateToken = (user) => {
    return jwt.sign({user}, process.env.JWT_SECRET)
}