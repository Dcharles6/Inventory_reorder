// Coding Challenge 02

// Code goes here
const itemname= "container";
let unitcost=1.5;
let currentstock=200;
let reorderlevel=100;
let stocktarget=160;
let weeklydemand=85;
let supplytimeweeks=2;
// inventory metrics
let weeklycover= weeklydemand>0 ? (currentstock/weeklydemand).toFixed(1) : 0;
stockdeficit= Math.max(0, stocktarget - currentstock);
let reorderqty= (currentstock<=reorderlevel|| weeklycover< supplytimeweeks) ?Math.ceil(stockdeficit) : 0;
let reordercost= (reorderqty * unitcost).toFixed(2);
let reordercostestimate=reorderqty*unitcost;
let reordernow=currentstock<=reorderlevel || weeklycover< supplytimeweeks;
// output
console.log("Item name:" + itemname);
console.log("weeklycover:" + weeklycover + " weeks");
console.log("reordernow?:" + reordernow);
console.log("reorderqty recommended:" + reorderqty);
console.log("reordercostestimate:$" + reordercostestimate.toFixed(2));

