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

.sykws1-4a {
  d: path("M4 16c6-3 10 3 16 0V4C14 7 10 1 4 4Zm0 0v5");
}

.vu_mukbdk {
  stroke-opacity: 0.4;
  d: path("m9 10l2 2l4-4");
}
</style><g class="nrj6p8qat"><path class="vu_mukbdk"/><path class="sykws1-4a"/></g>`,
		"fallback": "coolicons:flag-check-duocolor-round",
	});
}

export default Component;
