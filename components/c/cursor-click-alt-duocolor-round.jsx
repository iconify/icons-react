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

.p8mqwqb3u {
  stroke-opacity: 0.4;
  d: path("M6 11H3m8-5V3M7 7L5 5m10 2l2-2M7 15l-2 2");
}

.rvucr2bvs {
  d: path("m11 11l9 3l-2 1l2 2a1.414 1.414 0 0 1 0 2l-1 1a1.414 1.414 0 0 1-2 0l-2-2l-1 2z");
}
</style><g class="nrj6p8qat"><path class="p8mqwqb3u"/><path class="rvucr2bvs"/></g>`,
		"fallback": "coolicons:cursor-click-alt-duocolor-round",
	});
}

export default Component;
