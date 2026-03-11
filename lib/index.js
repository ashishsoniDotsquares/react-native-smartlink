"use strict";
/**
 * React Native Smartlink
 *
 * Lightweight native deep linking SDK for React Native and Expo apps.
 * Uses React Native's native Linking module (no Expo Linking dependency).
 *
 * @packageDocumentation
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.resetConfig = exports.getConfig = exports.configure = exports.parseLink = exports.getInitialLink = exports.listenLink = exports.createLink = void 0;
var createLink_1 = require("./createLink");
Object.defineProperty(exports, "createLink", { enumerable: true, get: function () { return createLink_1.createLink; } });
var listenLink_1 = require("./listenLink");
Object.defineProperty(exports, "listenLink", { enumerable: true, get: function () { return listenLink_1.listenLink; } });
var getInitialLink_1 = require("./getInitialLink");
Object.defineProperty(exports, "getInitialLink", { enumerable: true, get: function () { return getInitialLink_1.getInitialLink; } });
var parseLink_1 = require("./parseLink");
Object.defineProperty(exports, "parseLink", { enumerable: true, get: function () { return parseLink_1.parseLink; } });
var config_1 = require("./config");
Object.defineProperty(exports, "configure", { enumerable: true, get: function () { return config_1.configure; } });
Object.defineProperty(exports, "getConfig", { enumerable: true, get: function () { return config_1.getConfig; } });
Object.defineProperty(exports, "resetConfig", { enumerable: true, get: function () { return config_1.resetConfig; } });
