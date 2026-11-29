import { AdvancedDynamicTexture} from "@babylonjs/gui/2D/advancedDynamicTexture";
import {TextBlock} from "@babylonjs/gui/2D/controls/textBlock";
import {Container} from "@babylonjs/gui/2D/controls/container";

import createStartScene from "./startscene";
import logger from "./logger";

class SpaceTruckerLoadingScreen {
    get progressAvailable() {
        return this._progressAvailable;
    }
    get currentAmountLoaded() {
        return this._currentAmountLoaded;
    }
    get totalToLoad() {
        return this._totalToLoad;
    }
 

    get loadingUIText() {
        return this._loadingText;
    }
    set loadingUIText(text) {
        this._loadingText = text;
        if (this._textBlock) {
            this._textBlock.text = text;
        }
    }
    constructor(engine) {
        this._totalToLoad = 0.00;
        this._loadingText = "Loading Space-Truckers: The Video Game...";
        this._currentAmountLoaded = 0.00;
        this._engine = engine;
        this._startScene = createStartScene(engine);
        this._textContainer = AdvancedDynamicTexture.CreateFullscreenUI("loadingUI", true, this._startScene.scene);

        const textBlock = new TextBlock("textBlock", this.loadingUIText);
        textBlock.fontSize = "62pt";
        textBlock.color = "antiquewhite";
        textBlock.verticalAlignment = Container.VERTICAL_ALIGNMENT_BOTTOM;
        textBlock.paddingTop = "15%";

        this._textBlock = textBlock;
        this._textContainer.addControl(textBlock);
        this._active = false;
        this._renderLoop = () => {
            if (this._startScene && this._active === true) {
                this._startScene.scene.render();
            }
        };
    }

    displayLoadingUI() {
        if (!this._active) {
            this._active = true;        
            logger.logInfo("Showing loading UI");
            this._engine.runRenderLoop(this._renderLoop);
        }
    }

    hideLoadingUI() {
        if (this._active) {
            logger.logInfo("Hiding loading UI");
            this._active = false;
            this._engine.stopRenderLoop(this._renderLoop);
        }
    }

    onProgressHandler(evt) {
        this._progressAvailable = evt.lengthComputable === true;
        this._currentAmountLoaded = evt.loaded || this.currentAmountLoaded;
        this._totalToLoad = evt.total || this.currentAmountLoaded;
        if (this._progressAvailable) {
            this.loadingUIText = "Loading Space-Truckers: The Video Game... " + ((this._currentAmountLoaded / this._totalToLoad) * 100).toFixed(2) + "%";
        }
        
    }
}

export default SpaceTruckerLoadingScreen;