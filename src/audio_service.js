const SoundMixer = require("native-sound-mixer").default;
const { Device, DeviceType } = require("native-sound-mixer");
const { createHash } = require("crypto");

export class AudioService {
  constructor() {}

  getDevices() {
    return SoundMixer.devices.filter(
      (device) => device.type === DeviceType.RENDER
    );
  }

  getAudioSessions() {
    return this.getDevices().flatMap((device) => device.sessions);
  }

  getDevicesNames() {
    return this.getDevices().map((device) => {
      return { id: this.generateShortHash(device.name), name: device.name };
    });
  }

  getDefaultDevice() {
    return SoundMixer.getDefaultDevice(DeviceType.RENDER);
  }

  getDeviceVolume(deviceId) {
    const device = this.getDevices().find((device) => device.name === deviceId);
    return Math.round(device ? device.volume * 100 : 0);
  }

  setDeviceVolume(deviceId, volume) {
    console.log("Setting volume:", deviceId, volume);
    const device = this.getDevices().find(
      (device) => this.generateShortHash(device.name) === deviceId
    );
    device.volume = volume;
  }

  generateShortHash(inputString, length = 8) {
    // Create a SHA-256 hash
    const hash = createHash("sha256").update(inputString).digest("hex");

    // Return the first 'length' characters
    return hash.substring(0, length);
  }
}

// const handler = {
//   set(target, prop, value) {
//     console.log(`Property ${prop} changed from ${target[prop]} to ${value}`);
//     target[prop] = value; // Important: actually set the new value
//     return true; // Indicate success
//   }
// };

// const device = getDefaultDevice();

// const proxyUser = new Proxy(device, handler);

// // Log the volume every 1 second
// setInterval(() => {
//   console.log(`Current volume: ${device.volume}`);
// }, 1000);

// console.log(Mixer.getAudioSessions());
