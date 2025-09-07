


import {simple} from "./ModuleSecond.mjs";
simple();

import {simple2 as simpi} from"./ModuleSecond.mjs";
simpi();

//* imports all function from module 
import * as a2 from "./ModuleSecond.mjs";
console.log(a2);

console.log(a2.simple());

