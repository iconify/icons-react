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
		"content": `<style>.q6jpuwgbg {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-2.597-2.596a3 3 0 0 1-.79 1.397l-.199.199a2.157 2.157 0 0 1-3.324-.329l-2.66-3.991L10 17.535v1.758c.001.355-.069.708-.206 1.036a2.7 2.7 0 0 1-.587.878a1.577 1.577 0 0 1-2.431-.241l-1.497-2.245l-2.245-1.497a1.577 1.577 0 0 1-.241-2.431c.251-.252.549-.451.878-.587A2.7 2.7 0 0 1 4.707 14h1.758l1.148-1.723l-3.991-2.66a2.163 2.163 0 0 1-.329-3.324l.199-.199a3 3 0 0 1 1.397-.79L2.293 2.707a.999.999 0 1 1 1.414-1.414m12.414 9.586l-3.707-3.707l2.879-2.879c.77-.771 1.784-1.678 2.886-1.899c.99-.197 1.836.207 2.528.899c1.951 1.952.536 3.878-1 5.414l-2.879 2.879Z");
}
</style><path class="q6jpuwgbg"/>`,
		"fallback": "coolicons:plane-off-fill-round",
	});
}

export default Component;
