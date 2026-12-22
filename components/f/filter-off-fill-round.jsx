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
		"content": `<style>.n0eyfzb2r {
  fill: currentColor;
  d: path("m4.707 1.293l14 14a.999.999 0 1 1-1.414 1.414L15 14.414v2.35a3 3 0 0 1-1.658 2.683L12.236 20A2.234 2.234 0 0 1 9 18v-5.172a1 1 0 0 0-.293-.707L3.879 7.293A3 3 0 0 1 3 5.172V5c0-.677.341-1.308.909-1.677l-.616-.616a.999.999 0 1 1 1.414-1.414m11.414 8.586L9.243 3H19a2 2 0 0 1 2 2v.172a3 3 0 0 1-.879 2.121l-3.293 3.293Z");
}
</style><path class="n0eyfzb2r"/>`,
		"fallback": "coolicons:filter-off-fill-round",
	});
}

export default Component;
