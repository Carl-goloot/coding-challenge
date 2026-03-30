import {getUserProfiles} from "./wrong";
import path from "path";

const filePath = path.join(__dirname, 'users.json');

getUserProfiles(filePath)
