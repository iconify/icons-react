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
		"content": `<style>.c-gb2wa2n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V5a2 2 0 0 1 2-2h6m6 6v2m-6-8l6 6m-6-6v4a2 2 0 0 0 2 2h4M3 21v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2H3m7-4v6m4-6v6m-4-3h4m3 3v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2");
}
</style><path class="c-gb2wa2n"/>`,
		"fallback": "coolicons:file-php",
	});
}

export default Component;
