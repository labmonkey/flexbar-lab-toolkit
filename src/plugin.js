const { SoundMixer } = require("native-sound-mixer");
const { Device, DeviceType } = require("native-sound-mixer");
const { plugin, logger } = require("@eniac/flexdesigner");
const { path } = require("path");
const { createCanvas } = require("@napi-rs/canvas");

const { OnOffScript }  = require("./plugin/onoffscript");
const { MediaPlayer }  = require("./plugin/mediaplayer");
const { VolumeSlider } = require("./plugin/volumeslider");
const { AudioService } = require("./audio_service");
const { PlatformService } = require("./utils/common");
const common = require("./utils/common");

logger.level = 'info'

const plugins = [
  new OnOffScript(),
  new MediaPlayer(plugin, logger),
  new VolumeSlider(plugin, logger, new AudioService()),
];

async function testAPIs() {
  logger.info("Test plugin API calls");
  logger.info(
    "showSnackbarMessage",
    await plugin.showSnackbarMessage("info", "Hello from plugin!")
  );
  logger.info("getAppInfo", await plugin.getAppInfo());
//   logger.info("setConfig", await plugin.setConfig({ test: "Hello" }));
//   logger.info("getConfig", await plugin.getConfig());
//   logger.info(
//     "saveFile",
//     await plugin.saveFile(
//       path.resolve(pluginPath, "test.txt"),
//       "Hello world!!!"
//     )
//   );
//   logger.info(
//     "openFile",
//     await plugin.openFile(path.resolve(pluginPath, "test.txt"))
//   );
  logger.info("getOpenedWindows", await plugin.getOpenedWindows());
//   logger.info("getDeviceStatus", await plugin.getDeviceStatus());
//   logger.info(
//     "dialog.showOpenDialog",
//     await plugin.electronAPI("dialog.showOpenDialog", {
//       properties: ["openDirectory"],
//     })
//   );
//   logger.info(
//     "dialog.showSaveDialog",
//     await plugin.electronAPI("dialog.showSaveDialog", {
//       properties: ["openFile"],
//     })
//   );
//   logger.info(
//     "dialog.showMessageBox",
//     await plugin.electronAPI("dialog.showMessageBox", {
//       type: "info",
//       message: "Hello from plugin!",
//     })
//   );
//   logger.info(
//     "dialog.showErrorBox",
//     await plugin.electronAPI(
//       "dialog.showErrorBox",
//       "Error",
//       "This is an error message"
//     )
//   );
   logger.info("app.getAppPath", await plugin.electronAPI("app.getAppPath"));
   logger.info("app.getPath", await plugin.electronAPI("app.getPath", "temp"));
//   logger.info(
//     "screen.getCursorScreenPoint",
//     await plugin.electronAPI("screen.getCursorScreenPoint")
//   );
//   logger.info(
//     "screen.getPrimaryDisplay",
//     await plugin.electronAPI("screen.getPrimaryDisplay")
//   );
//   logger.info(
//     "screen.getAllDisplays",
//     await plugin.electronAPI("screen.getAllDisplays")
//   );
}


/**
 * Called when plugin config is updated
 * @param {object} payload plugin config
 * {
 *  config: {}
 * }
 */
plugin.on("plugin.config.updated", (payload) => {
  logger.info("Plugin config updated:", payload);
});

/**
 * Called when received message from UI send by this.$fd.sendToBackend
 * @param {object} payload message sent from UI
 */
plugin.on("ui.message", async (payload) => {
  logger.info("Received ui.message:", payload);

  const plugin = plugins.find((plugin) => plugin.getName() == payload.cid);

  if (plugin) {
    return await plugin.onMessage(payload);
  }
});

/**
 * Called when device status changes
 * @param {object} devices device status data
 * [
 *  {
 *    serialNumber: '',
 *    deviceData: {
 *       platform: '',
 *       profileVersion: '',
 *       firmwareVersion: '',
 *       deviceName: '',
 *       displayName: ''
 *    }
 *  }
 * ]
 */
// plugin.on("device.status", (devices) => {
//   logger.info("Device status changed:", devices);
//   for (let device of devices) {
//     logger.info("Device status:", device);
//     if (device.status === "connected") {
//       logger.info("setDeviceConfig");
//       plugin.setDeviceConfig(device.serialNumber, {
//         sleepTime: 1000,
//         brightness: 100,
//         screenFlip: true,
//         vibrate: "full",
//         autoSleep: true,
//         deviceName: "Flexbar Plugin Test",
//         cdcMode: true,
//         color: "space black",
//       });
//     }
//   }
// });

/**
 * Called when a plugin key is loaded
 * @param {Object} payload alive key data
 * {
 *  serialNumber: '',
 *  keys: [
 *  {
 *      "data": {},
 *      "cid": "com.lab.toolkit.wheel",
 *      "bg": 0,
 *      "width": 360,
 *      "pluginID": "com.lab.toolkit",
 *      "typeOverride": "plugin",
 *      "wheel": {
 *      "step": 5
 *      },
 *      "cfg": {
 *      "keyType": "wheel",
 *      "sendKey": true
 *      },
 *      "uid": 0,
 *      "sz": 2309
 *  }
 *  ]
 * }
 */
plugin.on("plugin.alive", async (payload) => {
  logger.info("Received plugin.alive:", logger.isDebugEnabled() ? payload : payload.keys.length + ' keys');

  if (!common.platform) {
    const appInfo = await plugin.getAppInfo();
    common.platform = new PlatformService(appInfo.platform);
  }

  for (const key of payload.keys) {
    const targetPlugin = plugins.find((p) => p.getName() == key.cid);
    await targetPlugin.onInit({
      serialNumber: payload.serialNumber,
      data: {
        key: key
      },
    })
  }
});

/**
 * Called when user interacts with a key
 * @param {object} payload key data
 * {
 *  serialNumber,
 *  data
 * }
 */
plugin.on("plugin.data", async (payload) => {
  logger.info("Received plugin.data:", logger.isDebugEnabled() ? payload : payload.data.key.uid);

  const targetPlugin = plugins.find((plugin) => plugin.getName() == payload.data.key.cid);

  if (targetPlugin && targetPlugin.onPress) {
    await targetPlugin.onPress(payload);
  }
    
  logger.debug("Finished plugin.data");
  return {
    // status: "",
    message: ""
  };
});

plugin.start();


// periodic status check
// system.exit based status