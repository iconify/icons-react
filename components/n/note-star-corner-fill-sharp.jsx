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
		"content": `<style>.sbyvbrb3p {
  fill: currentColor;
  d: path("M20 3a1 1 0 0 1 1 1v7.83a1 1 0 0 1-1.499.867a3 3 0 0 0-1.139-.38a3 3 0 0 0-1.196.097c-.389.111-.75.3-1.064.556a3 3 0 0 0-.761.929a1 1 0 0 1-.755.525l-.023.003a3.004 3.004 0 0 0-1.85 4.922A1 1 0 0 1 11.954 21H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm-1.106 11.853l.666 1.331l1.581.226a1.001 1.001 0 0 1 .566 1.697l-1.136 1.136l.215 1.293a1 1 0 0 1-.392.968a1 1 0 0 1-1.041.09L18 20.918l-1.353.676a1 1 0 0 1-1.041-.09a1 1 0 0 1-.392-.968l.215-1.293l-1.136-1.136a1.001 1.001 0 0 1 .566-1.697l1.581-.226l.666-1.331a.998.998 0 0 1 1.788 0");
}
</style><path class="sbyvbrb3p"/>`,
		"fallback": "coolicons:note-star-corner-fill-sharp",
	});
}

export default Component;
