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
		"content": `<style>.h_py8bc3y {
  fill: currentColor;
  d: path("m4.386 5.972l-.709-.709A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.73 9.854 14.762 10 14 10h-4c-.762 0-1.73-.146-2.293-.707Zm-1.917.911l3.824 3.824C7.256 11.668 8.678 12 10 12h4c1.32 0 2.747-.334 3.707-1.293l3.824-3.824c.31.664.47 1.384.469 2.117v3.121a1 1 0 0 1-1.249.969a3 3 0 0 0-.747-.09h-3.995A2.985 2.985 0 0 0 13 16.009V19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117m14.238 8.41L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="h_py8bc3y"/>`,
		"fallback": "coolicons:mail-close-corner-fill-round",
	});
}

export default Component;
