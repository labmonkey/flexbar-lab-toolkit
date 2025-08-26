class VolumeSlider {

    constructor(plugin, logger, audioService) {
        this.plugin = plugin;
        this.logger = logger;
        this.audioService = audioService;
    }

    getName() {
        return "com.lab.toolkit.volumeslider";
    }

    onInit(payload) {
        this.logger.info('Calling onInit inside ' + this.getName(), payload)
        // this.plugin.set(payload.serialNumber, payload.data.key, {
        //     value: defaultRenderDevice.volume * 100
        // })
    }

    onPress(payload) {
        this.logger.info('Calling onPress inside ' + this.getName())
    }
    
    onMessage(payload) {
        this.logger.info('Calling onMessage inside ' + this.getName())

        if (payload.action == "getDeviceNames") {
            return this.audioService.getDevicesNames();
        }
    }
}

module.exports = { VolumeSlider };