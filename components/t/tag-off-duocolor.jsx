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

.wfztb1bqh {
  stroke-opacity: 0.4;
  d: path("M2 22L22 2");
}

.xbtn55bqe {
  d: path("m8 16l-3-3c-.64-.64-1-1.36-1-2V6a2 2 0 0 1 2-2h5c.64 0 1.36.36 2 1l3 3m3 3a1.414 1.414 0 0 1 0 2l-6 6a1.414 1.414 0 0 1-2 0M8 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><g class="nrj6p8qat"><path class="wfztb1bqh"/><path class="xbtn55bqe"/></g>`,
		"fallback": "coolicons:tag-off-duocolor",
	});
}

export default Component;
