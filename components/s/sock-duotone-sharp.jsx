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

.gnyuhl22r {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 7v2l4 4c4 4-2 10-6 6l-6-6V7m0 0V3h8v4Z");
}

.pgkj9_nmk {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M13 3v6l4 4c3.994 4.006-1.994 9.994-6 6l-6-6V3Z");
}
</style><g class="ft5dv1b6b"><path class="pgkj9_nmk"/><path class="gnyuhl22r"/></g>`,
		"fallback": "coolicons:sock-duotone-sharp",
	});
}

export default Component;
