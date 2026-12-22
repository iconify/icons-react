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
		"content": `<style>.an6bi_bjf {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2m3 7l-3-3l-3 3m3-3v6");
}

.ft5dv1b6b {
  fill: none;
}

.uvsa1gbwm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 11h-.012c-1.058 0-2.072.42-2.82 1.168l-3 3A4 4 0 0 0 11.12 19H7A5 5 0 0 1 7 9c2-7 11-6 11 2");
}
</style><g class="ft5dv1b6b"><path class="uvsa1gbwm"/><path class="an6bi_bjf"/></g>`,
		"fallback": "coolicons:cloud-upload-corner-duotone-round",
	});
}

export default Component;
