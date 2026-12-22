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
		"content": `<style>.jfe6hnbph {
  fill: currentColor;
  d: path("m4.386 5.972l-.709-.709A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.735 9.849 14.782 10 14 10h-4c-.762 0-1.73-.146-2.293-.707Zm-1.917.911l3.824 3.824C7.256 11.668 8.678 12 10 12h3.527a6 6 0 0 1 4.874-1.987l3.13-3.13c.31.664.47 1.384.469 2.117v1.797a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.003-.644a5 5 0 0 0-5.107 3.031a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178l.607 1.517A1 1 0 0 1 12.886 20H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117M15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="jfe6hnbph"/>`,
		"fallback": "coolicons:mail-help-corner-fill-round",
	});
}

export default Component;
