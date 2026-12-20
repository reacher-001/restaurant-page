/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/assets/biriyani.png"
/*!*********************************!*\
  !*** ./src/assets/biriyani.png ***!
  \*********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "679f10dc9ce1415305e6.png";

/***/ },

/***/ "./src/assets/butterChicken.png"
/*!**************************************!*\
  !*** ./src/assets/butterChicken.png ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "cf6dd16e673b658c9e8b.png";

/***/ },

/***/ "./src/assets/diningIcon.png"
/*!***********************************!*\
  !*** ./src/assets/diningIcon.png ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "d57c26d8518c5ab78d25.png";

/***/ },

/***/ "./src/assets/gulabJamun.png"
/*!***********************************!*\
  !*** ./src/assets/gulabJamun.png ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "85ebf78db6bc09f67425.png";

/***/ },

/***/ "./src/assets/heroImage.jpg"
/*!**********************************!*\
  !*** ./src/assets/heroImage.jpg ***!
  \**********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "5a4cb799752a32c3d4b7.jpg";

/***/ },

/***/ "./src/assets/paneerTikka.png"
/*!************************************!*\
  !*** ./src/assets/paneerTikka.png ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "eeb015619518af59e3a4.png";

/***/ },

/***/ "./src/assets/spicyFoodIcon.png"
/*!**************************************!*\
  !*** ./src/assets/spicyFoodIcon.png ***!
  \**************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "dc541eba3cdc4e266023.png";

/***/ },

/***/ "./src/assets/tandoorChicken.png"
/*!***************************************!*\
  !*** ./src/assets/tandoorChicken.png ***!
  \***************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "2db38324ea3470ade7e0.png";

/***/ },

/***/ "./src/assets/tandoorIcon.png"
/*!************************************!*\
  !*** ./src/assets/tandoorIcon.png ***!
  \************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "f6983fe369caa3c70c61.png";

/***/ },

/***/ "./src/about.js"
/*!**********************!*\
  !*** ./src/about.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadAbout)\n/* harmony export */ });\n/* harmony import */ var _domHelper_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./domHelper.js */ \"./src/domHelper.js\");\n/* harmony import */ var _assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/heroImage.jpg */ \"./src/assets/heroImage.jpg\");\n\n\n\nfunction loadAbout() {\n    const aboutContainer = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"div\", {className: \"about-container\"});\n    aboutContainer.style.backgroundImage = `url(${_assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_1__})`;\n\n    let main_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"h1\");\n    main_heading.textContent = \"About Us\";\n    \n    const story = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"div\", {className: \"story-container\"});\n    const story_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"h2\");\n    story_heading.textContent = \"Our Story\";\n    const story_content = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"p\");\n    story_content.textContent = \"Born from a love of slow-cooked heritage recipes and warm Indian hospitality, Angaar & Elaichi brings the flavours of royal kitchens and classic tandoor cooking to the modern table. Every dish begins with whole spices roasted and ground in-house each morning, paired with time-honoured techniques—from overnight yoghurt marinades blistered inside our clay tandoor to aromatic biryanis sealed and steamed over gentle heat.\";\n    story.append(story_heading, story_content);\n\n    const phil = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"div\", {className: \"philosophy-container\"});\n    const phil_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"h2\");\n    phil_heading.textContent = \"Our Philosophy\";\n    const phil_content = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"p\");\n    phil_content.textContent = \"We believe a great meal is meant to be unhurried. Whether you are gathering with family over a comforting handi of Butter Chicken or savouring a smoky plate of Tandoori Chicken fresh from the embers, our kitchen balances bold regional spices with a refined, comforting finish. Every plate is prepared fresh to order, honouring tradition while welcoming every palate.\";\n    phil.append(phil_heading, phil_content);\n\n    const contactUs = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"div\", {className: \"contact-container\"});\n    const contact_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"h2\");\n    contact_heading.textContent = \"Visit & Contact Us\";\n    const contact_content = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"ul\");\n    const l1 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    l1.textContent = \"Address: 42 Heritage Lane, Park Street Extension, Kolkata – 700016, West Bengal\";\n    const l2 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    l2.textContent = \"Phone: +91 33 0123 4567\";\n    const l3 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    l3.textContent = \"Email: reservations@khamruidining.example\";\n    const l4 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    l4.textContent = \"Website: www.KhamruisDining.example\";\n    const l5 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    l5.textContent = \"Socials: @khamruisDining (Instagram & Facebook)\";\n    contact_content.append(l1, l2, l3, l4, l5);\n    contactUs.append(contact_heading, contact_content);\n\n    const timings = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"div\", {className: \"timings-contianer\"});\n    const timings_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"h2\");\n    timings_heading.textContent = \"Opening Hours\";\n    const timings_content = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"ul\");\n    const p1 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    p1.textContent = \"Tuesday - Friday: 12:30 PM - 3:30 PM | 7:00 PM - 11:00 PM\";\n    const p2 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    p2.textContent = \"Saturday - Sunday: 12:00 PM - 11:30 PM\";\n    const p3 = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_0__.createElement)(\"li\");\n    p3.textContent = \"Monday: Closed (Kitchen Maintenance)\";\n    timings_content.append(p1, p2, p3);\n    timings.append(timings_heading, timings_content);\n\n    aboutContainer.append(main_heading, story, phil, contactUs, timings);\n    const content = document.getElementById(\"content\");\n    content.appendChild(aboutContainer);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvYWJvdXQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQStDO0FBQ0E7O0FBRWhDO0FBQ2YsMkJBQTJCLDREQUFhLFNBQVMsNkJBQTZCO0FBQzlFLGtEQUFrRCxrREFBUyxDQUFDOztBQUU1RCx1QkFBdUIsNERBQWE7QUFDcEM7QUFDQTtBQUNBLGtCQUFrQiw0REFBYSxTQUFTLDZCQUE2QjtBQUNyRSwwQkFBMEIsNERBQWE7QUFDdkM7QUFDQSwwQkFBMEIsNERBQWE7QUFDdkM7QUFDQTs7QUFFQSxpQkFBaUIsNERBQWEsU0FBUyxrQ0FBa0M7QUFDekUseUJBQXlCLDREQUFhO0FBQ3RDO0FBQ0EseUJBQXlCLDREQUFhO0FBQ3RDO0FBQ0E7O0FBRUEsc0JBQXNCLDREQUFhLFNBQVMsK0JBQStCO0FBQzNFLDRCQUE0Qiw0REFBYTtBQUN6QztBQUNBLDRCQUE0Qiw0REFBYTtBQUN6QyxlQUFlLDREQUFhO0FBQzVCO0FBQ0EsZUFBZSw0REFBYTtBQUM1QjtBQUNBLGVBQWUsNERBQWE7QUFDNUI7QUFDQSxlQUFlLDREQUFhO0FBQzVCO0FBQ0EsZUFBZSw0REFBYTtBQUM1QjtBQUNBO0FBQ0E7O0FBRUEsb0JBQW9CLDREQUFhLFNBQVMsK0JBQStCO0FBQ3pFLDRCQUE0Qiw0REFBYTtBQUN6QztBQUNBLDRCQUE0Qiw0REFBYTtBQUN6QyxlQUFlLDREQUFhO0FBQzVCO0FBQ0EsZUFBZSw0REFBYTtBQUM1QjtBQUNBLGVBQWUsNERBQWE7QUFDNUI7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2Fib3V0LmpzP2YxNjQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlRWxlbWVudCB9IGZyb20gXCIuL2RvbUhlbHBlci5qc1wiO1xuaW1wb3J0IGhlcm9JbWFnZSBmcm9tIFwiLi9hc3NldHMvaGVyb0ltYWdlLmpwZ1wiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBsb2FkQWJvdXQoKSB7XG4gICAgY29uc3QgYWJvdXRDb250YWluZXIgPSBjcmVhdGVFbGVtZW50KFwiZGl2XCIsIHtjbGFzc05hbWU6IFwiYWJvdXQtY29udGFpbmVyXCJ9KTtcbiAgICBhYm91dENvbnRhaW5lci5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBgdXJsKCR7aGVyb0ltYWdlfSlgO1xuXG4gICAgbGV0IG1haW5faGVhZGluZyA9IGNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBtYWluX2hlYWRpbmcudGV4dENvbnRlbnQgPSBcIkFib3V0IFVzXCI7XG4gICAgXG4gICAgY29uc3Qgc3RvcnkgPSBjcmVhdGVFbGVtZW50KFwiZGl2XCIsIHtjbGFzc05hbWU6IFwic3RvcnktY29udGFpbmVyXCJ9KTtcbiAgICBjb25zdCBzdG9yeV9oZWFkaW5nID0gY3JlYXRlRWxlbWVudChcImgyXCIpO1xuICAgIHN0b3J5X2hlYWRpbmcudGV4dENvbnRlbnQgPSBcIk91ciBTdG9yeVwiO1xuICAgIGNvbnN0IHN0b3J5X2NvbnRlbnQgPSBjcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBzdG9yeV9jb250ZW50LnRleHRDb250ZW50ID0gXCJCb3JuIGZyb20gYSBsb3ZlIG9mIHNsb3ctY29va2VkIGhlcml0YWdlIHJlY2lwZXMgYW5kIHdhcm0gSW5kaWFuIGhvc3BpdGFsaXR5LCBBbmdhYXIgJiBFbGFpY2hpIGJyaW5ncyB0aGUgZmxhdm91cnMgb2Ygcm95YWwga2l0Y2hlbnMgYW5kIGNsYXNzaWMgdGFuZG9vciBjb29raW5nIHRvIHRoZSBtb2Rlcm4gdGFibGUuIEV2ZXJ5IGRpc2ggYmVnaW5zIHdpdGggd2hvbGUgc3BpY2VzIHJvYXN0ZWQgYW5kIGdyb3VuZCBpbi1ob3VzZSBlYWNoIG1vcm5pbmcsIHBhaXJlZCB3aXRoIHRpbWUtaG9ub3VyZWQgdGVjaG5pcXVlc+KAlGZyb20gb3Zlcm5pZ2h0IHlvZ2h1cnQgbWFyaW5hZGVzIGJsaXN0ZXJlZCBpbnNpZGUgb3VyIGNsYXkgdGFuZG9vciB0byBhcm9tYXRpYyBiaXJ5YW5pcyBzZWFsZWQgYW5kIHN0ZWFtZWQgb3ZlciBnZW50bGUgaGVhdC5cIjtcbiAgICBzdG9yeS5hcHBlbmQoc3RvcnlfaGVhZGluZywgc3RvcnlfY29udGVudCk7XG5cbiAgICBjb25zdCBwaGlsID0gY3JlYXRlRWxlbWVudChcImRpdlwiLCB7Y2xhc3NOYW1lOiBcInBoaWxvc29waHktY29udGFpbmVyXCJ9KTtcbiAgICBjb25zdCBwaGlsX2hlYWRpbmcgPSBjcmVhdGVFbGVtZW50KFwiaDJcIik7XG4gICAgcGhpbF9oZWFkaW5nLnRleHRDb250ZW50ID0gXCJPdXIgUGhpbG9zb3BoeVwiO1xuICAgIGNvbnN0IHBoaWxfY29udGVudCA9IGNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgIHBoaWxfY29udGVudC50ZXh0Q29udGVudCA9IFwiV2UgYmVsaWV2ZSBhIGdyZWF0IG1lYWwgaXMgbWVhbnQgdG8gYmUgdW5odXJyaWVkLiBXaGV0aGVyIHlvdSBhcmUgZ2F0aGVyaW5nIHdpdGggZmFtaWx5IG92ZXIgYSBjb21mb3J0aW5nIGhhbmRpIG9mIEJ1dHRlciBDaGlja2VuIG9yIHNhdm91cmluZyBhIHNtb2t5IHBsYXRlIG9mIFRhbmRvb3JpIENoaWNrZW4gZnJlc2ggZnJvbSB0aGUgZW1iZXJzLCBvdXIga2l0Y2hlbiBiYWxhbmNlcyBib2xkIHJlZ2lvbmFsIHNwaWNlcyB3aXRoIGEgcmVmaW5lZCwgY29tZm9ydGluZyBmaW5pc2guIEV2ZXJ5IHBsYXRlIGlzIHByZXBhcmVkIGZyZXNoIHRvIG9yZGVyLCBob25vdXJpbmcgdHJhZGl0aW9uIHdoaWxlIHdlbGNvbWluZyBldmVyeSBwYWxhdGUuXCI7XG4gICAgcGhpbC5hcHBlbmQocGhpbF9oZWFkaW5nLCBwaGlsX2NvbnRlbnQpO1xuXG4gICAgY29uc3QgY29udGFjdFVzID0gY3JlYXRlRWxlbWVudChcImRpdlwiLCB7Y2xhc3NOYW1lOiBcImNvbnRhY3QtY29udGFpbmVyXCJ9KTtcbiAgICBjb25zdCBjb250YWN0X2hlYWRpbmcgPSBjcmVhdGVFbGVtZW50KFwiaDJcIik7XG4gICAgY29udGFjdF9oZWFkaW5nLnRleHRDb250ZW50ID0gXCJWaXNpdCAmIENvbnRhY3QgVXNcIjtcbiAgICBjb25zdCBjb250YWN0X2NvbnRlbnQgPSBjcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgY29uc3QgbDEgPSBjcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgbDEudGV4dENvbnRlbnQgPSBcIkFkZHJlc3M6IDQyIEhlcml0YWdlIExhbmUsIFBhcmsgU3RyZWV0IEV4dGVuc2lvbiwgS29sa2F0YSDigJMgNzAwMDE2LCBXZXN0IEJlbmdhbFwiO1xuICAgIGNvbnN0IGwyID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGwyLnRleHRDb250ZW50ID0gXCJQaG9uZTogKzkxIDMzIDAxMjMgNDU2N1wiO1xuICAgIGNvbnN0IGwzID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGwzLnRleHRDb250ZW50ID0gXCJFbWFpbDogcmVzZXJ2YXRpb25zQGtoYW1ydWlkaW5pbmcuZXhhbXBsZVwiO1xuICAgIGNvbnN0IGw0ID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGw0LnRleHRDb250ZW50ID0gXCJXZWJzaXRlOiB3d3cuS2hhbXJ1aXNEaW5pbmcuZXhhbXBsZVwiO1xuICAgIGNvbnN0IGw1ID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIGw1LnRleHRDb250ZW50ID0gXCJTb2NpYWxzOiBAa2hhbXJ1aXNEaW5pbmcgKEluc3RhZ3JhbSAmIEZhY2Vib29rKVwiO1xuICAgIGNvbnRhY3RfY29udGVudC5hcHBlbmQobDEsIGwyLCBsMywgbDQsIGw1KTtcbiAgICBjb250YWN0VXMuYXBwZW5kKGNvbnRhY3RfaGVhZGluZywgY29udGFjdF9jb250ZW50KTtcblxuICAgIGNvbnN0IHRpbWluZ3MgPSBjcmVhdGVFbGVtZW50KFwiZGl2XCIsIHtjbGFzc05hbWU6IFwidGltaW5ncy1jb250aWFuZXJcIn0pO1xuICAgIGNvbnN0IHRpbWluZ3NfaGVhZGluZyA9IGNyZWF0ZUVsZW1lbnQoXCJoMlwiKTtcbiAgICB0aW1pbmdzX2hlYWRpbmcudGV4dENvbnRlbnQgPSBcIk9wZW5pbmcgSG91cnNcIjtcbiAgICBjb25zdCB0aW1pbmdzX2NvbnRlbnQgPSBjcmVhdGVFbGVtZW50KFwidWxcIik7XG4gICAgY29uc3QgcDEgPSBjcmVhdGVFbGVtZW50KFwibGlcIik7XG4gICAgcDEudGV4dENvbnRlbnQgPSBcIlR1ZXNkYXkgLSBGcmlkYXk6IDEyOjMwIFBNIC0gMzozMCBQTSB8IDc6MDAgUE0gLSAxMTowMCBQTVwiO1xuICAgIGNvbnN0IHAyID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIHAyLnRleHRDb250ZW50ID0gXCJTYXR1cmRheSAtIFN1bmRheTogMTI6MDAgUE0gLSAxMTozMCBQTVwiO1xuICAgIGNvbnN0IHAzID0gY3JlYXRlRWxlbWVudChcImxpXCIpO1xuICAgIHAzLnRleHRDb250ZW50ID0gXCJNb25kYXk6IENsb3NlZCAoS2l0Y2hlbiBNYWludGVuYW5jZSlcIjtcbiAgICB0aW1pbmdzX2NvbnRlbnQuYXBwZW5kKHAxLCBwMiwgcDMpO1xuICAgIHRpbWluZ3MuYXBwZW5kKHRpbWluZ3NfaGVhZGluZywgdGltaW5nc19jb250ZW50KTtcblxuICAgIGFib3V0Q29udGFpbmVyLmFwcGVuZChtYWluX2hlYWRpbmcsIHN0b3J5LCBwaGlsLCBjb250YWN0VXMsIHRpbWluZ3MpO1xuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5nZXRFbGVtZW50QnlJZChcImNvbnRlbnRcIik7XG4gICAgY29udGVudC5hcHBlbmRDaGlsZChhYm91dENvbnRhaW5lcik7XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/about.js\n\n}");

/***/ },

/***/ "./src/domHelper.js"
/*!**************************!*\
  !*** ./src/domHelper.js ***!
  \**************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   createElement: () => (/* binding */ createElement),\n/* harmony export */   createIcon: () => (/* binding */ createIcon)\n/* harmony export */ });\nfunction createElement(tagName, options = {}, children = []) {\n    //check if tag is a string\n    if(typeof tagName != \"string\") {\n        console.log(\"incorrect type of data for DOM element name\");\n        return null;\n    }\n    //create element of tag type\n    const element = document.createElement(tagName);\n    if(\"className\" in options) {\n        element.classList.add(options.className);\n    }\n    //set optional htmls attributes from the options object\n    if(\"id\" in options) {\n        element.id = options.id;\n    }\n    if(\"textContent\" in options) {\n        element.textContent = options.textContent;\n    }\n    if(\"attributes\" in options) {\n        for (const [key, value] of Object.entries(options.attributes)) {\n            element.setAttribute(key, value);\n        }\n    }\n    //append any children in the children array\n    children.forEach((child) => {\n        if(child instanceof Node) {\n            element.append(child);\n        }\n    });\n    return element;\n} \n//function to create icon\nfunction createIcon(svgSrc, alt = \"\") {\n    //uses create element to create an image icon\n    return createElement(\"img\", {\n        className: \"icon\",\n        attributes: {\n            src: svgSrc,\n            alt: alt,\n        }\n    });\n}\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvZG9tSGVscGVyLmpzIiwibWFwcGluZ3MiOiI7Ozs7O0FBQUEsNENBQTRDO0FBQzVDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEtBQUs7QUFDTDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvZG9tSGVscGVyLmpzP2VhNzkiXSwic291cmNlc0NvbnRlbnQiOlsiZnVuY3Rpb24gY3JlYXRlRWxlbWVudCh0YWdOYW1lLCBvcHRpb25zID0ge30sIGNoaWxkcmVuID0gW10pIHtcbiAgICAvL2NoZWNrIGlmIHRhZyBpcyBhIHN0cmluZ1xuICAgIGlmKHR5cGVvZiB0YWdOYW1lICE9IFwic3RyaW5nXCIpIHtcbiAgICAgICAgY29uc29sZS5sb2coXCJpbmNvcnJlY3QgdHlwZSBvZiBkYXRhIGZvciBET00gZWxlbWVudCBuYW1lXCIpO1xuICAgICAgICByZXR1cm4gbnVsbDtcbiAgICB9XG4gICAgLy9jcmVhdGUgZWxlbWVudCBvZiB0YWcgdHlwZVxuICAgIGNvbnN0IGVsZW1lbnQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KHRhZ05hbWUpO1xuICAgIGlmKFwiY2xhc3NOYW1lXCIgaW4gb3B0aW9ucykge1xuICAgICAgICBlbGVtZW50LmNsYXNzTGlzdC5hZGQob3B0aW9ucy5jbGFzc05hbWUpO1xuICAgIH1cbiAgICAvL3NldCBvcHRpb25hbCBodG1scyBhdHRyaWJ1dGVzIGZyb20gdGhlIG9wdGlvbnMgb2JqZWN0XG4gICAgaWYoXCJpZFwiIGluIG9wdGlvbnMpIHtcbiAgICAgICAgZWxlbWVudC5pZCA9IG9wdGlvbnMuaWQ7XG4gICAgfVxuICAgIGlmKFwidGV4dENvbnRlbnRcIiBpbiBvcHRpb25zKSB7XG4gICAgICAgIGVsZW1lbnQudGV4dENvbnRlbnQgPSBvcHRpb25zLnRleHRDb250ZW50O1xuICAgIH1cbiAgICBpZihcImF0dHJpYnV0ZXNcIiBpbiBvcHRpb25zKSB7XG4gICAgICAgIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIE9iamVjdC5lbnRyaWVzKG9wdGlvbnMuYXR0cmlidXRlcykpIHtcbiAgICAgICAgICAgIGVsZW1lbnQuc2V0QXR0cmlidXRlKGtleSwgdmFsdWUpO1xuICAgICAgICB9XG4gICAgfVxuICAgIC8vYXBwZW5kIGFueSBjaGlsZHJlbiBpbiB0aGUgY2hpbGRyZW4gYXJyYXlcbiAgICBjaGlsZHJlbi5mb3JFYWNoKChjaGlsZCkgPT4ge1xuICAgICAgICBpZihjaGlsZCBpbnN0YW5jZW9mIE5vZGUpIHtcbiAgICAgICAgICAgIGVsZW1lbnQuYXBwZW5kKGNoaWxkKTtcbiAgICAgICAgfVxuICAgIH0pO1xuICAgIHJldHVybiBlbGVtZW50O1xufSBcbi8vZnVuY3Rpb24gdG8gY3JlYXRlIGljb25cbmZ1bmN0aW9uIGNyZWF0ZUljb24oc3ZnU3JjLCBhbHQgPSBcIlwiKSB7XG4gICAgLy91c2VzIGNyZWF0ZSBlbGVtZW50IHRvIGNyZWF0ZSBhbiBpbWFnZSBpY29uXG4gICAgcmV0dXJuIGNyZWF0ZUVsZW1lbnQoXCJpbWdcIiwge1xuICAgICAgICBjbGFzc05hbWU6IFwiaWNvblwiLFxuICAgICAgICBhdHRyaWJ1dGVzOiB7XG4gICAgICAgICAgICBzcmM6IHN2Z1NyYyxcbiAgICAgICAgICAgIGFsdDogYWx0LFxuICAgICAgICB9XG4gICAgfSk7XG59XG5leHBvcnQge2NyZWF0ZUVsZW1lbnQsIGNyZWF0ZUljb259OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/domHelper.js\n\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   loadHome: () => (/* binding */ loadHome)\n/* harmony export */ });\n/* harmony import */ var _assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/heroImage.jpg */ \"./src/assets/heroImage.jpg\");\n/* harmony import */ var _assets_spicyFoodIcon_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/spicyFoodIcon.png */ \"./src/assets/spicyFoodIcon.png\");\n/* harmony import */ var _assets_tandoorIcon_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/tandoorIcon.png */ \"./src/assets/tandoorIcon.png\");\n/* harmony import */ var _assets_diningIcon_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/diningIcon.png */ \"./src/assets/diningIcon.png\");\n/* harmony import */ var _domHelper_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./domHelper.js */ \"./src/domHelper.js\");\n\n\n\n\n\n\nlet homeData = {\n    title: \"Khamrui's Dining\",\n    subtitle: \"Seasonal Coastal & Regional Indian Kitchen\",\n    welcomePara: \"Rooted in heritage recipes and fresh local harvests, our kitchen brings slow-simmered gravies, wood-fired flatbreads, and warm hospitality together under one roof.\",\n    highlights: [\n        {\n            icon: _assets_spicyFoodIcon_png__WEBPACK_IMPORTED_MODULE_1__,\n            heading: \"Indian Spicy Food\",\n            description: \"Small-batch spices roasted and ground daily for vibrant, aromatic flavors.\"\n        },\n        {\n            icon: _assets_tandoorIcon_png__WEBPACK_IMPORTED_MODULE_2__,\n            heading: \"Wood-Fired Tandoor\",\n            description: \"Hand-stretched breads and marinated skewers blistered over natural charcoal.\"\n        },\n        {\n            icon: _assets_diningIcon_png__WEBPACK_IMPORTED_MODULE_3__,\n            heading: \"Locally Sourced\",\n            description: \"Fresh produce and seafood partnered directly from regional farms and coastal markets.\"\n        }\n    ],\n};\n\nfunction loadHome() {\n    const content = document.getElementById(\"content\");\n    const homeContainer = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_4__.createElement)(\"div\", {\n        className: \"home-container\"\n    }); \n    homeContainer.style.backgroundImage = `url(${_assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_0__})`;\n    const hp_heading = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_4__.createElement)(\"h1\", {\n        textContent: homeData.title\n    });\n    const hp_subtitle = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_4__.createElement)(\"h3\", {\n        textContent: homeData.subtitle\n    });\n    const hp_welcomePara = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_4__.createElement)(\"p\", {\n        textContent: homeData.welcomePara\n    });\n    const hp_image = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_4__.createIcon)(_assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_0__, \"Home Page Background\");\n    homeContainer.append(hp_heading, hp_subtitle, hp_welcomePara);\n    content.appendChild(homeContainer);\n}\n;//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7QUFBNkM7QUFDVTtBQUNKO0FBQ0Y7QUFDVTs7QUFFM0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0Esa0JBQWtCLHNEQUFhO0FBQy9CO0FBQ0E7QUFDQSxTQUFTO0FBQ1Q7QUFDQSxrQkFBa0Isb0RBQVc7QUFDN0I7QUFDQTtBQUNBLFNBQVM7QUFDVDtBQUNBLGtCQUFrQixtREFBVTtBQUM1QjtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQSwwQkFBMEIsNERBQWE7QUFDdkM7QUFDQSxLQUFLO0FBQ0wsaURBQWlELGtEQUFPLENBQUM7QUFDekQsdUJBQXVCLDREQUFhO0FBQ3BDO0FBQ0EsS0FBSztBQUNMLHdCQUF3Qiw0REFBYTtBQUNyQztBQUNBLEtBQUs7QUFDTCwyQkFBMkIsNERBQWE7QUFDeEM7QUFDQSxLQUFLO0FBQ0wscUJBQXFCLHlEQUFVLENBQUMsa0RBQU87QUFDdkM7QUFDQTtBQUNBO0FBQ0EiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaG9tZS5qcz9lMjI1Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBoZXJvSW1nIGZyb20gXCIuL2Fzc2V0cy9oZXJvSW1hZ2UuanBnXCI7XG5pbXBvcnQgc3BpY3lGb29kSWNvbiBmcm9tIFwiLi9hc3NldHMvc3BpY3lGb29kSWNvbi5wbmdcIjtcbmltcG9ydCB0YW5kb29ySWNvbiBmcm9tIFwiLi9hc3NldHMvdGFuZG9vckljb24ucG5nXCI7XG5pbXBvcnQgZGluaW5nSWNvbiBmcm9tIFwiLi9hc3NldHMvZGluaW5nSWNvbi5wbmdcIjtcbmltcG9ydCB7IGNyZWF0ZUVsZW1lbnQsIGNyZWF0ZUljb24gfSBmcm9tIFwiLi9kb21IZWxwZXIuanNcIjtcblxubGV0IGhvbWVEYXRhID0ge1xuICAgIHRpdGxlOiBcIktoYW1ydWkncyBEaW5pbmdcIixcbiAgICBzdWJ0aXRsZTogXCJTZWFzb25hbCBDb2FzdGFsICYgUmVnaW9uYWwgSW5kaWFuIEtpdGNoZW5cIixcbiAgICB3ZWxjb21lUGFyYTogXCJSb290ZWQgaW4gaGVyaXRhZ2UgcmVjaXBlcyBhbmQgZnJlc2ggbG9jYWwgaGFydmVzdHMsIG91ciBraXRjaGVuIGJyaW5ncyBzbG93LXNpbW1lcmVkIGdyYXZpZXMsIHdvb2QtZmlyZWQgZmxhdGJyZWFkcywgYW5kIHdhcm0gaG9zcGl0YWxpdHkgdG9nZXRoZXIgdW5kZXIgb25lIHJvb2YuXCIsXG4gICAgaGlnaGxpZ2h0czogW1xuICAgICAgICB7XG4gICAgICAgICAgICBpY29uOiBzcGljeUZvb2RJY29uLFxuICAgICAgICAgICAgaGVhZGluZzogXCJJbmRpYW4gU3BpY3kgRm9vZFwiLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246IFwiU21hbGwtYmF0Y2ggc3BpY2VzIHJvYXN0ZWQgYW5kIGdyb3VuZCBkYWlseSBmb3IgdmlicmFudCwgYXJvbWF0aWMgZmxhdm9ycy5cIlxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgICBpY29uOiB0YW5kb29ySWNvbixcbiAgICAgICAgICAgIGhlYWRpbmc6IFwiV29vZC1GaXJlZCBUYW5kb29yXCIsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJIYW5kLXN0cmV0Y2hlZCBicmVhZHMgYW5kIG1hcmluYXRlZCBza2V3ZXJzIGJsaXN0ZXJlZCBvdmVyIG5hdHVyYWwgY2hhcmNvYWwuXCJcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgICAgaWNvbjogZGluaW5nSWNvbixcbiAgICAgICAgICAgIGhlYWRpbmc6IFwiTG9jYWxseSBTb3VyY2VkXCIsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogXCJGcmVzaCBwcm9kdWNlIGFuZCBzZWFmb29kIHBhcnRuZXJlZCBkaXJlY3RseSBmcm9tIHJlZ2lvbmFsIGZhcm1zIGFuZCBjb2FzdGFsIG1hcmtldHMuXCJcbiAgICAgICAgfVxuICAgIF0sXG59O1xuXG5mdW5jdGlvbiBsb2FkSG9tZSgpIHtcbiAgICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpO1xuICAgIGNvbnN0IGhvbWVDb250YWluZXIgPSBjcmVhdGVFbGVtZW50KFwiZGl2XCIsIHtcbiAgICAgICAgY2xhc3NOYW1lOiBcImhvbWUtY29udGFpbmVyXCJcbiAgICB9KTsgXG4gICAgaG9tZUNvbnRhaW5lci5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBgdXJsKCR7aGVyb0ltZ30pYDtcbiAgICBjb25zdCBocF9oZWFkaW5nID0gY3JlYXRlRWxlbWVudChcImgxXCIsIHtcbiAgICAgICAgdGV4dENvbnRlbnQ6IGhvbWVEYXRhLnRpdGxlXG4gICAgfSk7XG4gICAgY29uc3QgaHBfc3VidGl0bGUgPSBjcmVhdGVFbGVtZW50KFwiaDNcIiwge1xuICAgICAgICB0ZXh0Q29udGVudDogaG9tZURhdGEuc3VidGl0bGVcbiAgICB9KTtcbiAgICBjb25zdCBocF93ZWxjb21lUGFyYSA9IGNyZWF0ZUVsZW1lbnQoXCJwXCIsIHtcbiAgICAgICAgdGV4dENvbnRlbnQ6IGhvbWVEYXRhLndlbGNvbWVQYXJhXG4gICAgfSk7XG4gICAgY29uc3QgaHBfaW1hZ2UgPSBjcmVhdGVJY29uKGhlcm9JbWcsIFwiSG9tZSBQYWdlIEJhY2tncm91bmRcIik7XG4gICAgaG9tZUNvbnRhaW5lci5hcHBlbmQoaHBfaGVhZGluZywgaHBfc3VidGl0bGUsIGhwX3dlbGNvbWVQYXJhKTtcbiAgICBjb250ZW50LmFwcGVuZENoaWxkKGhvbWVDb250YWluZXIpO1xufVxuZXhwb3J0IHtsb2FkSG9tZX07Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/home.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _about_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./about.js */ \"./src/about.js\");\n\n\n\n\n\n//initial load\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome)();\n\nconst navbar = document.querySelector(\"nav\");\n\nnavbar.addEventListener(\"click\", (e) => {\n    const target = e.target.closest('button');\n    //click doesn't generate from inside of button\n    if(!target) {\n        return;\n    }\n    //proper click registered\n    const content = document.querySelector(\"#content\");\n    content.textContent = \"\";\n    if(target.id === \"home-btn\") {\n        (0,_home_js__WEBPACK_IMPORTED_MODULE_0__.loadHome)();\n    }\n    else if(target.id === \"menu-btn\") {\n        (0,_menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"])();\n    }\n    else if(target.id === \"about-btn\") {\n        (0,_about_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"])();\n    }\n});//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFtQztBQUNGO0FBQ0U7QUFDYjs7QUFFdEI7QUFDQSxrREFBUTs7QUFFUjs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFFBQVEsa0RBQVE7QUFDaEI7QUFDQTtBQUNBLFFBQVEsb0RBQVE7QUFDaEI7QUFDQTtBQUNBLFFBQVEscURBQVM7QUFDakI7QUFDQSxDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vcmVzdGF1cmFudC1wYWdlLy4vc3JjL2luZGV4LmpzPzhjNjQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtsb2FkSG9tZX0gZnJvbSBcIi4vaG9tZS5qc1wiO1xuaW1wb3J0IGxvYWRNZW51IGZyb20gXCIuL21lbnUuanNcIjtcbmltcG9ydCBsb2FkQWJvdXQgZnJvbSBcIi4vYWJvdXQuanNcIjtcbmltcG9ydCBcIi4vc3R5bGVzLmNzc1wiO1xuXG4vL2luaXRpYWwgbG9hZFxubG9hZEhvbWUoKTtcblxuY29uc3QgbmF2YmFyID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIm5hdlwiKTtcblxubmF2YmFyLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCAoZSkgPT4ge1xuICAgIGNvbnN0IHRhcmdldCA9IGUudGFyZ2V0LmNsb3Nlc3QoJ2J1dHRvbicpO1xuICAgIC8vY2xpY2sgZG9lc24ndCBnZW5lcmF0ZSBmcm9tIGluc2lkZSBvZiBidXR0b25cbiAgICBpZighdGFyZ2V0KSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgLy9wcm9wZXIgY2xpY2sgcmVnaXN0ZXJlZFxuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG4gICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiXCI7XG4gICAgaWYodGFyZ2V0LmlkID09PSBcImhvbWUtYnRuXCIpIHtcbiAgICAgICAgbG9hZEhvbWUoKTtcbiAgICB9XG4gICAgZWxzZSBpZih0YXJnZXQuaWQgPT09IFwibWVudS1idG5cIikge1xuICAgICAgICBsb2FkTWVudSgpO1xuICAgIH1cbiAgICBlbHNlIGlmKHRhcmdldC5pZCA9PT0gXCJhYm91dC1idG5cIikge1xuICAgICAgICBsb2FkQWJvdXQoKTtcbiAgICB9XG59KTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ loadMenu)\n/* harmony export */ });\n/* harmony import */ var _assets_tandoorChicken_png__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assets/tandoorChicken.png */ \"./src/assets/tandoorChicken.png\");\n/* harmony import */ var _assets_butterChicken_png__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./assets/butterChicken.png */ \"./src/assets/butterChicken.png\");\n/* harmony import */ var _assets_paneerTikka_png__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./assets/paneerTikka.png */ \"./src/assets/paneerTikka.png\");\n/* harmony import */ var _assets_gulabJamun_png__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./assets/gulabJamun.png */ \"./src/assets/gulabJamun.png\");\n/* harmony import */ var _assets_biriyani_png__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./assets/biriyani.png */ \"./src/assets/biriyani.png\");\n/* harmony import */ var _assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./assets/heroImage.jpg */ \"./src/assets/heroImage.jpg\");\n/* harmony import */ var _domHelper_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./domHelper.js */ \"./src/domHelper.js\");\n\n\n\n\n\n\n\n\n//factory function for returning an object containing dish details\nfunction item(name, description, price, image) {\n    return {name, description, price, image};\n}\n//main array containing all dishes\nlet menu = [\n        item(\"Tandoori Chicken\",\n            \"Bone-in chicken marinated overnight in hung curd, Kashmiri red chilli, ginger-garlic, and roasted spices, then charred to a smoky finish inside a traditional clay tandoor. Served with mint-coriander chutney, pickled red onions, and lemon wedges\",\n            \"₹380\",\n            _assets_tandoorChicken_png__WEBPACK_IMPORTED_MODULE_0__\n        ),\n        item(\"Butter Chicken\",\n            \"Succulent tandoor-grilled chicken simmered in a velvety tomato, butter, and cashew gravy infused with kasuri methi and mild aromatic spices. Finished with a swirl of fresh cream and chopped coriander\",\n            \"₹440\",\n            _assets_butterChicken_png__WEBPACK_IMPORTED_MODULE_1__\n        ),\n        item(\"Paneer Tikka Masala\",\n            \"Soft cottage cheese cubes marinated in spiced yoghurt, blistered over charcoal, and folded into a rich, slow-cooked onion-tomato masala with hints of roasted cumin and cardamom\",\n            \"₹360\",\n            _assets_paneerTikka_png__WEBPACK_IMPORTED_MODULE_2__\n        ),\n        item(\"Hyderabadi Chicken Dum Biryani\",\n            \"Long-grain aged basmati rice layered with spiced chicken, saffron milk, caramelised onions, and fresh mint, slow-cooked under a sealed handi pot (dum). Served hot with cool roasted-cumin raita\",\n            \"₹420\",\n            _assets_biriyani_png__WEBPACK_IMPORTED_MODULE_4__\n        ),\n        item(\"Warm Gulab Jamun\",\n            \"Golden-fried khoya dumplings soaked in fragrant cardamom and rose-water sugar syrup, served warm and topped with slivered pistachios and saffron strands\",\n            \"₹180\",\n            _assets_gulabJamun_png__WEBPACK_IMPORTED_MODULE_3__\n        )\n    ];\n//helper to create a card for a menu item\nfunction createItemCard(item) {\n    const card = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"div\", {className: \"item-card\"});\n    const itemName = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"h3\");\n    itemName.textContent = item.name;\n    const itemDesc = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"p\");\n    itemDesc.textContent = item.description;\n    const itemPrice = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"span\");\n    itemPrice.textContent = item.price;\n    const itemImg = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createIcon)(item.image);\n    card.append(itemName, itemPrice, itemDesc, itemImg);\n    return card;   \n}\nfunction loadMenu() {\n    const content = document.getElementById(\"content\");\n    const menuContainer = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"div\", {className: \"menu-container\"});\n    const menuGrid = (0,_domHelper_js__WEBPACK_IMPORTED_MODULE_6__.createElement)(\"div\", {className: \"menu-grid\"});\n    menu.forEach((item) => {\n        let dish_card =  createItemCard(item);\n        menuGrid.appendChild(dish_card);\n    });\n    menuContainer.style.backgroundImage = `url(${_assets_heroImage_jpg__WEBPACK_IMPORTED_MODULE_5__})`;\n    menuContainer.appendChild(menuGrid);\n    content.appendChild(menuContainer);\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7OztBQUF5RDtBQUNGO0FBQ0o7QUFDRjtBQUNKO0FBQ0U7QUFDVzs7QUFFMUQ7QUFDQTtBQUNBLFlBQVk7QUFDWjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxZQUFZLHVEQUFjO0FBQzFCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsWUFBWSxzREFBYTtBQUN6QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLFlBQVksb0RBQVc7QUFDdkI7QUFDQTtBQUNBO0FBQ0E7QUFDQSxZQUFZLGlEQUFRO0FBQ3BCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsWUFBWSxtREFBVTtBQUN0QjtBQUNBO0FBQ0E7QUFDQTtBQUNBLGlCQUFpQiw0REFBYSxTQUFTLHVCQUF1QjtBQUM5RCxxQkFBcUIsNERBQWE7QUFDbEM7QUFDQSxxQkFBcUIsNERBQWE7QUFDbEM7QUFDQSxzQkFBc0IsNERBQWE7QUFDbkM7QUFDQSxvQkFBb0IseURBQVU7QUFDOUI7QUFDQTtBQUNBO0FBQ2U7QUFDZjtBQUNBLDBCQUEwQiw0REFBYSxTQUFTLDRCQUE0QjtBQUM1RSxxQkFBcUIsNERBQWEsU0FBUyx1QkFBdUI7QUFDbEU7QUFDQTtBQUNBO0FBQ0EsS0FBSztBQUNMLGlEQUFpRCxrREFBUyxDQUFDO0FBQzNEO0FBQ0E7QUFDQSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9tZW51LmpzPzg2MTUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHRhbmRvb3JDaGlja2VuIGZyb20gXCIuL2Fzc2V0cy90YW5kb29yQ2hpY2tlbi5wbmdcIjtcbmltcG9ydCBidXR0ZXJDaGlja2VuIGZyb20gXCIuL2Fzc2V0cy9idXR0ZXJDaGlja2VuLnBuZ1wiO1xuaW1wb3J0IHBhbmVlclRpa2thIGZyb20gXCIuL2Fzc2V0cy9wYW5lZXJUaWtrYS5wbmdcIjtcbmltcG9ydCBndWxhYkphbXVuIGZyb20gXCIuL2Fzc2V0cy9ndWxhYkphbXVuLnBuZ1wiO1xuaW1wb3J0IGJpcml5YW5pIGZyb20gXCIuL2Fzc2V0cy9iaXJpeWFuaS5wbmdcIjtcbmltcG9ydCBoZXJvSW1hZ2UgZnJvbSBcIi4vYXNzZXRzL2hlcm9JbWFnZS5qcGdcIjtcbmltcG9ydCB7IGNyZWF0ZUVsZW1lbnQsY3JlYXRlSWNvbiB9IGZyb20gXCIuL2RvbUhlbHBlci5qc1wiO1xuXG4vL2ZhY3RvcnkgZnVuY3Rpb24gZm9yIHJldHVybmluZyBhbiBvYmplY3QgY29udGFpbmluZyBkaXNoIGRldGFpbHNcbmZ1bmN0aW9uIGl0ZW0obmFtZSwgZGVzY3JpcHRpb24sIHByaWNlLCBpbWFnZSkge1xuICAgIHJldHVybiB7bmFtZSwgZGVzY3JpcHRpb24sIHByaWNlLCBpbWFnZX07XG59XG4vL21haW4gYXJyYXkgY29udGFpbmluZyBhbGwgZGlzaGVzXG5sZXQgbWVudSA9IFtcbiAgICAgICAgaXRlbShcIlRhbmRvb3JpIENoaWNrZW5cIixcbiAgICAgICAgICAgIFwiQm9uZS1pbiBjaGlja2VuIG1hcmluYXRlZCBvdmVybmlnaHQgaW4gaHVuZyBjdXJkLCBLYXNobWlyaSByZWQgY2hpbGxpLCBnaW5nZXItZ2FybGljLCBhbmQgcm9hc3RlZCBzcGljZXMsIHRoZW4gY2hhcnJlZCB0byBhIHNtb2t5IGZpbmlzaCBpbnNpZGUgYSB0cmFkaXRpb25hbCBjbGF5IHRhbmRvb3IuIFNlcnZlZCB3aXRoIG1pbnQtY29yaWFuZGVyIGNodXRuZXksIHBpY2tsZWQgcmVkIG9uaW9ucywgYW5kIGxlbW9uIHdlZGdlc1wiLFxuICAgICAgICAgICAgXCLigrkzODBcIixcbiAgICAgICAgICAgIHRhbmRvb3JDaGlja2VuXG4gICAgICAgICksXG4gICAgICAgIGl0ZW0oXCJCdXR0ZXIgQ2hpY2tlblwiLFxuICAgICAgICAgICAgXCJTdWNjdWxlbnQgdGFuZG9vci1ncmlsbGVkIGNoaWNrZW4gc2ltbWVyZWQgaW4gYSB2ZWx2ZXR5IHRvbWF0bywgYnV0dGVyLCBhbmQgY2FzaGV3IGdyYXZ5IGluZnVzZWQgd2l0aCBrYXN1cmkgbWV0aGkgYW5kIG1pbGQgYXJvbWF0aWMgc3BpY2VzLiBGaW5pc2hlZCB3aXRoIGEgc3dpcmwgb2YgZnJlc2ggY3JlYW0gYW5kIGNob3BwZWQgY29yaWFuZGVyXCIsXG4gICAgICAgICAgICBcIuKCuTQ0MFwiLFxuICAgICAgICAgICAgYnV0dGVyQ2hpY2tlblxuICAgICAgICApLFxuICAgICAgICBpdGVtKFwiUGFuZWVyIFRpa2thIE1hc2FsYVwiLFxuICAgICAgICAgICAgXCJTb2Z0IGNvdHRhZ2UgY2hlZXNlIGN1YmVzIG1hcmluYXRlZCBpbiBzcGljZWQgeW9naHVydCwgYmxpc3RlcmVkIG92ZXIgY2hhcmNvYWwsIGFuZCBmb2xkZWQgaW50byBhIHJpY2gsIHNsb3ctY29va2VkIG9uaW9uLXRvbWF0byBtYXNhbGEgd2l0aCBoaW50cyBvZiByb2FzdGVkIGN1bWluIGFuZCBjYXJkYW1vbVwiLFxuICAgICAgICAgICAgXCLigrkzNjBcIixcbiAgICAgICAgICAgIHBhbmVlclRpa2thXG4gICAgICAgICksXG4gICAgICAgIGl0ZW0oXCJIeWRlcmFiYWRpIENoaWNrZW4gRHVtIEJpcnlhbmlcIixcbiAgICAgICAgICAgIFwiTG9uZy1ncmFpbiBhZ2VkIGJhc21hdGkgcmljZSBsYXllcmVkIHdpdGggc3BpY2VkIGNoaWNrZW4sIHNhZmZyb24gbWlsaywgY2FyYW1lbGlzZWQgb25pb25zLCBhbmQgZnJlc2ggbWludCwgc2xvdy1jb29rZWQgdW5kZXIgYSBzZWFsZWQgaGFuZGkgcG90IChkdW0pLiBTZXJ2ZWQgaG90IHdpdGggY29vbCByb2FzdGVkLWN1bWluIHJhaXRhXCIsXG4gICAgICAgICAgICBcIuKCuTQyMFwiLFxuICAgICAgICAgICAgYmlyaXlhbmlcbiAgICAgICAgKSxcbiAgICAgICAgaXRlbShcIldhcm0gR3VsYWIgSmFtdW5cIixcbiAgICAgICAgICAgIFwiR29sZGVuLWZyaWVkIGtob3lhIGR1bXBsaW5ncyBzb2FrZWQgaW4gZnJhZ3JhbnQgY2FyZGFtb20gYW5kIHJvc2Utd2F0ZXIgc3VnYXIgc3lydXAsIHNlcnZlZCB3YXJtIGFuZCB0b3BwZWQgd2l0aCBzbGl2ZXJlZCBwaXN0YWNoaW9zIGFuZCBzYWZmcm9uIHN0cmFuZHNcIixcbiAgICAgICAgICAgIFwi4oK5MTgwXCIsXG4gICAgICAgICAgICBndWxhYkphbXVuXG4gICAgICAgIClcbiAgICBdO1xuLy9oZWxwZXIgdG8gY3JlYXRlIGEgY2FyZCBmb3IgYSBtZW51IGl0ZW1cbmZ1bmN0aW9uIGNyZWF0ZUl0ZW1DYXJkKGl0ZW0pIHtcbiAgICBjb25zdCBjYXJkID0gY3JlYXRlRWxlbWVudChcImRpdlwiLCB7Y2xhc3NOYW1lOiBcIml0ZW0tY2FyZFwifSk7XG4gICAgY29uc3QgaXRlbU5hbWUgPSBjcmVhdGVFbGVtZW50KFwiaDNcIik7XG4gICAgaXRlbU5hbWUudGV4dENvbnRlbnQgPSBpdGVtLm5hbWU7XG4gICAgY29uc3QgaXRlbURlc2MgPSBjcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICBpdGVtRGVzYy50ZXh0Q29udGVudCA9IGl0ZW0uZGVzY3JpcHRpb247XG4gICAgY29uc3QgaXRlbVByaWNlID0gY3JlYXRlRWxlbWVudChcInNwYW5cIik7XG4gICAgaXRlbVByaWNlLnRleHRDb250ZW50ID0gaXRlbS5wcmljZTtcbiAgICBjb25zdCBpdGVtSW1nID0gY3JlYXRlSWNvbihpdGVtLmltYWdlKTtcbiAgICBjYXJkLmFwcGVuZChpdGVtTmFtZSwgaXRlbVByaWNlLCBpdGVtRGVzYywgaXRlbUltZyk7XG4gICAgcmV0dXJuIGNhcmQ7ICAgXG59XG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBsb2FkTWVudSgpIHtcbiAgICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQuZ2V0RWxlbWVudEJ5SWQoXCJjb250ZW50XCIpO1xuICAgIGNvbnN0IG1lbnVDb250YWluZXIgPSBjcmVhdGVFbGVtZW50KFwiZGl2XCIsIHtjbGFzc05hbWU6IFwibWVudS1jb250YWluZXJcIn0pO1xuICAgIGNvbnN0IG1lbnVHcmlkID0gY3JlYXRlRWxlbWVudChcImRpdlwiLCB7Y2xhc3NOYW1lOiBcIm1lbnUtZ3JpZFwifSk7XG4gICAgbWVudS5mb3JFYWNoKChpdGVtKSA9PiB7XG4gICAgICAgIGxldCBkaXNoX2NhcmQgPSAgY3JlYXRlSXRlbUNhcmQoaXRlbSk7XG4gICAgICAgIG1lbnVHcmlkLmFwcGVuZENoaWxkKGRpc2hfY2FyZCk7XG4gICAgfSk7XG4gICAgbWVudUNvbnRhaW5lci5zdHlsZS5iYWNrZ3JvdW5kSW1hZ2UgPSBgdXJsKCR7aGVyb0ltYWdlfSlgO1xuICAgIG1lbnVDb250YWluZXIuYXBwZW5kQ2hpbGQobWVudUdyaWQpO1xuICAgIGNvbnRlbnQuYXBwZW5kQ2hpbGQobWVudUNvbnRhaW5lcik7XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
