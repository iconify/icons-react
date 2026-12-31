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
		"content": `<style>.ihmz0m7ad {
  fill: currentColor;
  d: path("m4.386 5.972l-.709-.709A4.98 4.98 0 0 1 7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.735 9.849 14.782 10 14 10h-4c-.762 0-1.73-.146-2.293-.707Zm-1.917.911l3.824 3.824C7.256 11.668 8.678 12 10 12h3.527a6 6 0 0 1 4.874-1.987l3.13-3.13c.31.664.47 1.384.469 2.117v1.797a1 1 0 0 1-1.5.866a4.9 4.9 0 0 0-2.432-.668a4.9 4.9 0 0 0-2.45.603a4.9 4.9 0 0 0-1.845 1.722a4.94 4.94 0 0 0-.775 2.404a1 1 0 0 1-.165.496A5 5 0 0 0 12 19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117M19 22h-2a3 3 0 0 1-2-5.236V16a3 3 0 1 1 6 0v.764A3 3 0 0 1 19 22m0-6a1 1 0 0 0-2 0Zm-2 4h2a1 1 0 0 0 0-2h-2a1 1 0 0 0 0 2");
}
</style><path class="ihmz0m7ad"/>`,
		"fallback": "coolicons:mail-lock-corner-fill-round",
	});
}

export default Component;
