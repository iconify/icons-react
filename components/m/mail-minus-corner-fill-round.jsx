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
		"content": `<style>.ldtvegozr {
  fill: currentColor;
  d: path("M7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.73 9.854 14.762 10 14 10h-4c-.762 0-1.73-.146-2.293-.707l-4.03-4.03A4.98 4.98 0 0 1 7 4M2.469 6.883l3.824 3.824C7.256 11.668 8.678 12 10 12h4c1.322 0 2.744-.332 3.707-1.293l3.824-3.824c.31.664.47 1.384.469 2.117v4a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="ldtvegozr"/>`,
		"fallback": "coolicons:mail-minus-corner-fill-round",
	});
}

export default Component;
