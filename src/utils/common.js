const { logger } = require("@eniac/flexdesigner");

class PlatformService {
  constructor(platform) {
    this.platform = platform;
    logger.info("Initialized Platform with", this.platform);
  }

  isWindows() {
    return this.platform === "win32";
  }

  isMacos() {
    return this.platform === "darwin";
  }

  isLinux() {
    return this.platform === "linux";
  }
}

var platform;

module.exports = { PlatformService, platform};