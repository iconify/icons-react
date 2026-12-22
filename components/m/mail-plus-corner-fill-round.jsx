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
		"content": `<style>.vmmvn5bom {
  fill: currentColor;
  d: path("m4.386 5.972l-.709-.709A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.73 9.854 14.762 10 14 10h-4c-.762 0-1.73-.146-2.293-.707Zm-1.917.911l3.824 3.824C7.256 11.668 8.678 12 10 12h4a6.8 6.8 0 0 0 1.562-.171a4 4 0 0 1 1.73-.766q.221-.162.415-.356l3.824-3.824c.31.664.47 1.384.469 2.117v3.347a1 1 0 0 1-1.747.665a2.996 2.996 0 0 0-4.4-.114a2.95 2.95 0 0 0-.781 1.425a1 1 0 0 1-.749.749a3.007 3.007 0 0 0-2.233 3.678a1 1 0 0 1-.968 1.25H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="vmmvn5bom"/>`,
		"fallback": "coolicons:mail-plus-corner-fill-round",
	});
}

export default Component;
