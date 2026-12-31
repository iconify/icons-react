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
		"content": `<style>.fbi-3hr9u {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 7H3v10h4m8-10h3v10h-3m6-7v4M11 7v6m0 4h.01");
}

.ft5dv1b6b {
  fill: none;
}

.lm7v5i1iw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 7h15v10H3Z");
}
</style><g class="ft5dv1b6b"><path class="lm7v5i1iw"/><path class="fbi-3hr9u"/></g>`,
		"fallback": "coolicons:battery-warning-duotone-sharp",
	});
}

export default Component;
