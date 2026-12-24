// var sassGraph = require('./sass-graph');
// import {sassGraph} from "sass-graph";
import pkg from 'sass-graph';
const {sassGraph} = pkg;
console.log(sassGraph.parseDir('./_sass/custom/'));