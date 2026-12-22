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
		"content": `<style>.exunl7b-d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M3 15h1q3 0 3 3t-3 3H3Zm7 2c0-1.1.9-2 2-2s2 .9 2 2v2c0 1.1-.9 2-2 2s-2-.9-2-2Zm11-2h-2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2");
}
</style><path class="exunl7b-d"/>`,
		"fallback": "coolicons:file-doc-sharp",
	});
}

export default Component;
