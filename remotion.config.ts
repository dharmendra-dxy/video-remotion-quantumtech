/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// Workaround for Remotion 4.0.551 macOS ARM64 crash in default chrome-headless-shell
// (icudtl.dat not found / GPU exit code 6 -> "Target closed").
Config.setChromeMode("chrome-for-testing");
Config.setChromiumOpenGlRenderer("angle");
