const { plugin, logger } = require("@eniac/flexdesigner");

class VolumeSlider {

    constructor(audioService) {
        this.audioService = audioService;
    }

    getName() {
        return "com.lab.toolkit.volumeslider";
    }

    onInit(payload) {
        const keyUid = payload.data.key.uid
        logger.info('Calling onInit inside ' + this.getName(), logger.isDebugEnabled() ? payload : keyUid)
        // this.plugin.set(payload.serialNumber, payload.data.key, {
        //     value: defaultRenderDevice.volume * 100
        // })
    }

    onPress(payload) {
        const keyUid = payload.data.key.uid
        logger.info('Calling onPress inside ' + this.getName(), logger.isDebugEnabled() ? payload : keyUid)
    }
    
    onMessage(payload) {
        logger.info('Calling onMessage inside ' + this.getName())

        if (payload.action == "getDeviceNames") {
            return this.audioService.getDevicesNames();
        }
    }
}

module.exports = { VolumeSlider };