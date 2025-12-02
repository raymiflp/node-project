import { Router } from "express";
import { title } from "process";

const router = Router();

router.get("/", (req, res) => res.render("index",{title: 'Primera pagina node'}));

router.get("/about", (req, res) => res.render("about",{title: "About me"}));

router.get("/contact", (req, res) => res.render("contact",{title: "Contact me"}));

export default router;