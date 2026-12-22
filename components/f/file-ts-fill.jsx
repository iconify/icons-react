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
		"content": `<style>.drbqsx_cx {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3Zm-3 12H9v5a1 1 0 0 1-2 0v-5H6a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m6 0c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592c-.599.505-1.373.704-2.145.704h-2a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534c-.232-.196-.563-.233-.855-.233c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C14.454 14.199 15.228 14 16 14h2a1 1 0 0 1 0 2Z");
}
</style><path class="drbqsx_cx"/>`,
		"fallback": "coolicons:file-ts-fill",
	});
}

export default Component;
