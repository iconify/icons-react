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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oollnzbdv {
  stroke-opacity: 0.4;
  d: path("M12 3v6a3 3 0 0 1-3 3m3-3a3 3 0 0 0 3 3");
}

.qv2gbv4qj {
  d: path("M9 8v10a3 3 0 0 1-6 0c0-5 1-9 3-11c1-1 3-1 3 1m6 0v10a3 3 0 0 0 6 0c0-5-1-9-3-11c-1-1-3-1-3 1");
}
</style><g class="nrj6p8qat"><path class="oollnzbdv"/><path class="qv2gbv4qj"/></g>`,
		"fallback": "coolicons:lungs-duocolor-sharp",
	});
}

export default Component;
