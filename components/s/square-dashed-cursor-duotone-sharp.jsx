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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.q3gzrwbmd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m11 11l9 3l-4 2l-2 4Z");
}

.wfhay8b_n {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 6V3h3m12 0h3v3M6 21H3v-3m7-15h4M3 14v-4m8 1l9 3l-4 2l-2 4z");
}
</style><g class="ft5dv1b6b"><path class="q3gzrwbmd"/><path class="wfhay8b_n"/></g>`,
		"fallback": "coolicons:square-dashed-cursor-duotone-sharp",
	});
}

export default Component;
