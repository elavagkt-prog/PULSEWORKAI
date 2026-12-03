import jwt from "jsonwebtoken";
export const authMiddleware = (req,res,next) => {
    //Get token from cookie
    const token = req.cookies.token;
    if(!token) {
        return res.status(401).json({
            message: "Please Login First"
        });
    }

    try {
        //verify jwt token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        //Store student info
        req.user = decoded;
        next();
    } catch(error) {
        res.status(401).json({
            message: "Invalid token"
    });
    }
};
