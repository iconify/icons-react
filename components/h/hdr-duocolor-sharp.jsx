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
		"content": `<style>.v6dp13ftl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 8v8m4-8v8m-4-4h4m3-4v8m0-8h1a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-1m7-8v8m0-8h2a2 2 0 1 1 0 4h-2m2 0l2 4");
}
</style><path class="v6dp13ftl"/>`,
		"fallback": "coolicons:hdr-duocolor-sharp",
	});
}

export default Component;
