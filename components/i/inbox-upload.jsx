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
		"content": `<style>.n7bs7q3uf {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13h4c.64 0 1.36.36 2 1s1.36 1 2 1h2c.64 0 1.36-.36 2-1s1.36-1 2-1h4v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zm2-6l-2 6m16-6l2 6m-6-7l-3-3l-3 3m3-3v8");
}
</style><path class="n7bs7q3uf"/>`,
		"fallback": "coolicons:inbox-upload",
	});
}

export default Component;
