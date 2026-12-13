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
		"content": `<style>.tpca0dg3b {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M21 2C21.5523 2 22 2.4477 22 3L22 21C22 21.5523 21.5523 22 21 22L3 22C2.4477 22 2 21.5523 2 21L2 3C2 2.4477 2.4477 2 3 2L21 2ZM6.5 7.5L6.5 9.5L9 9.5L9 16L11 16L11 9.5L13 9.5L13 14C13 15.3808 14.1194 16.5 15.5 16.5L16 16.5L16 14.5L15.5 14.5C15.2238 14.5 15 14.2762 15 14L15 9.5L17.5 9.5L17.5 7.5L6.5 7.5Z");
}
</style><path clip-rule="evenodd" class="tpca0dg3b"/>`,
		"fallback": "keyline-icons:square-pi-sharp-fill",
	});
}

export default Component;
