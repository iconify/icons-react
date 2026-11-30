import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b8_fsokki {
  d: path("M12 12V20.5C11.0001 20.5 10.0001 19.7295 8.96191 18.9111C8.68496 18.6928 8.39823 18.4719 8.10645 18.2471C5.29836 16.0835 2 13.5418 2 9.13671C2.00012 7.14153 2.92625 5.38466 4.3291 4.32909L12 12Z");
}

.tbt6j1hnv {
  d: path("M6.78027 3.32421C8.4257 3.11786 10.2854 3.71959 12 5.50097V8.54394L6.78027 3.32421Z");
}

.vwm4dkb6f {
  fill: currentColor;
  d: path("M1.46967 1.46973C1.76256 1.17684 2.23732 1.17684 2.53022 1.46973L22.5302 21.4697C22.8231 21.7626 22.8231 22.2374 22.5302 22.5303C22.2373 22.8232 21.7626 22.8231 21.4697 22.5303L16.6181 17.6787C16.0761 18.1033 15.5427 18.5133 15.038 18.9111C13.9999 19.7295 12.9999 20.5 11.9999 20.5V13.0606L1.46967 2.53028C1.17678 2.23738 1.17678 1.76262 1.46967 1.46973Z");
}

.xtpeb-edw {
  fill: currentColor;
  opacity: var(--svg-opacity--0-5, 0.5);
}

.z36h8-buz {
  fill: currentColor;
  d: path("M11.9999 5.50098C16.4997 0.825933 21.9997 4.27399 21.9999 9.13672C21.9999 11.8978 20.7035 13.9264 19.0449 15.5889L11.9999 8.54395V5.50098Z");
}
</style><g class="xtpeb-edw"><path class="b8_fsokki"/><path class="tbt6j1hnv"/></g><path class="vwm4dkb6f"/><path class="z36h8-buz"/>`,
		"fallback": "solar:heart-off-bold-duotone",
	});
}

export default Component;
