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
		"content": `<style>.bj802d29d {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M6 19H3v-7h5v5Zm13-7h2v7h-5v-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.sf1od8bkp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 12a7 7 0 0 1 12.425-4.425M6 19H3v-7h5v5m11-5h2v7h-5v-4M3 22L22 3");
}
</style><g class="ft5dv1b6b"><path class="bj802d29d"/><path class="sf1od8bkp"/></g>`,
		"fallback": "coolicons:headphones-off-duotone-sharp",
	});
}

export default Component;
