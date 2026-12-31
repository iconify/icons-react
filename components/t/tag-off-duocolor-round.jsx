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

.vg_ivmd_w {
  d: path("m8 16l-3-3c-.64-.64-1-1.72-1-3V8a4 4 0 0 1 4-4h2c1.28 0 2.36.36 3 1l3 3m2.236 3.764A4.23 4.23 0 0 1 17 15l-2 2a4.23 4.23 0 0 1-3.236 1.236M8 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.wfztb1bqh {
  stroke-opacity: 0.4;
  d: path("M2 22L22 2");
}
</style><g class="nrj6p8qat"><path class="wfztb1bqh"/><path class="vg_ivmd_w"/></g>`,
		"fallback": "coolicons:tag-off-duocolor-round",
	});
}

export default Component;
