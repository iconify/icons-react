import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":48,"height":48};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jlcp9xbab {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  d: path("M24.92 6.524c1.527.08 3.038.36 4.492.833M41.48 24.92a17.5 17.5 0 0 1-.832 4.492M23.08 41.48a17.5 17.5 0 0 1-4.492-.832M6.524 23.08c.08-1.527.36-3.037.833-4.492M25 7l-5.5 4.5L21 8c-7.535 1.577-10.16 6.243-11.5 11.5L3 16c3.61-5.921 8.276-10.44 17.5-10.5L19.2 2zm16 18l-4.714-5.5l3.5 1.5c-1.577-7.535-6.243-10.16-11.5-11.5l3.5-6.5c5.921 3.61 10.44 8.276 10.5 17.5l3.5-1.3zM23 41l5.5-4.5L27 40c7.535-1.577 10.16-6.243 11.5-11.5L45 32c-3.61 5.921-8.276 10.44-17.5 10.5l1.3 3.5zM7 23l4.714 5.5l-3.5-1.5c1.577 7.535 6.243 10.16 11.5 11.5l-3.5 6.5c-5.921-3.61-10.44-8.276-10.5-17.5l-3.5 1.3zm13.5 3c0 3.5 2.5 3.75 4 1.5c0 1.75 3.25 3 3.5-1.5m1-4c.25 3 1.5 6 3.5 5.5c2.25-.5 2.25-2.75 1.5-6M14 21c-1.25 3.75-.5 6.25 1.5 6.5c2 0 3.25-.75 3.5-6");
}
</style><path class="jlcp9xbab"/>`,
		"fallback": "arcticons:continuwuity",
	});
}

export default Component;
