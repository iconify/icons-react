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

.p-5b0obyi {
  d: path("M3 13h3c1.28 0 2.36.36 3 1s1.72 1 3 1s2.36-.36 3-1s1.72-1 3-1h3v4a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4zm2-6l-2 6m16-6l2 6");
}

.qgwnkfc-h {
  stroke-opacity: 0.4;
  d: path("m15 6l-3-3l-3 3m3-3v8");
}
</style><g class="nrj6p8qat"><path class="qgwnkfc-h"/><path class="p-5b0obyi"/></g>`,
		"fallback": "coolicons:inbox-upload-duocolor-round",
	});
}

export default Component;
