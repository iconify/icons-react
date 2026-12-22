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
		"content": `<style>.o6pjvfb3y {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M3 21v-6l2 3l2-3v6m3-6h1q3 0 3 3t-3 3h-1Zm7 0l4 6m0-6l-4 6");
}
</style><path class="o6pjvfb3y"/>`,
		"fallback": "coolicons:file-mdx-sharp",
	});
}

export default Component;
