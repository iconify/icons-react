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
		"content": `<style>.q45lgwbvp {
  fill: currentColor;
  d: path("M7 4h10c1.228 0 2.406.445 3.323 1.263l-4.03 4.03C15.73 9.854 14.762 10 14 10h-4c-.762 0-1.73-.146-2.293-.707l-4.03-4.03A4.98 4.98 0 0 1 7 4m15 5v3a1 1 0 0 1-1 1q-.222-.002-.441.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H7a5 5 0 0 1-5-5V9c0-.733.158-1.453.469-2.117l3.824 3.824C7.256 11.668 8.678 12 10 12h4c1.322 0 2.744-.332 3.707-1.293l3.824-3.824c.31.664.47 1.384.469 2.117m-6.293 8.293L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="q45lgwbvp"/>`,
		"fallback": "coolicons:mail-check-corner-fill-round",
	});
}

export default Component;
