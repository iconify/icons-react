import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.j3s9ivbxi {
  width: 37px;
  height: 37px;
  x: 5.5px;
  y: 5.5px;
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  rx: 4px;
  ry: 4px;
}

.krgny30xh {
  d: path("m11.408 11.004l7.016.676c.445.043.927.42 1.075.842l8.433 24.096c.074.21-.048.382-.271.382h-6.873c-.447 0-.933-.342-1.085-.762l-8.828-24.55c-.151-.42.087-.727.532-.684");
}

.npu3dkc2e {
  d: path("M20.788 37h6.83c.223 0 .466-.17.542-.381l.042-.118l8.923-24.812c.151-.421-.087-.728-.532-.685l-7.017.676c-.445.043-.926.42-1.073.843L24.08 25.218");
}

.y9tr6bcfx {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
}
</style><g class="y9tr6bcfx"><path class="npu3dkc2e"/><path class="krgny30xh"/></g><rect class="j3s9ivbxi"/>`,
		"fallback": "arcticons:v-lang",
	});
}

export default Component;
