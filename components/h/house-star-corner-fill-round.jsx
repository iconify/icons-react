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
		"content": `<style>.xm4yivb-x {
  fill: currentColor;
  d: path("M8 22a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499A5 5 0 0 1 21 11.815v.015a1 1 0 0 1-1.499.867a3 3 0 0 0-1.139-.38a3 3 0 0 0-1.196.097c-.389.111-.75.3-1.064.556a3 3 0 0 0-.761.929a1 1 0 0 1-.755.525l-.023.003a3.005 3.005 0 0 0-1.688 5.098l.049.049c.213.213.319.511.288.811q-.028.27-.009.54A1 1 0 0 1 12.206 22Zm10.894-7.147l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0");
}
</style><path class="xm4yivb-x"/>`,
		"fallback": "coolicons:house-star-corner-fill-round",
	});
}

export default Component;
