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
		"content": `<style>.elv70ob0s {
  fill: currentColor;
  d: path("m13.707 2.293l6 6A1 1 0 0 1 20 9v2a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293M13 4v3a2 2 0 0 0 2 2h3ZM5 16.197l1.168-1.752a1 1 0 0 1 1.664 1.11L6.202 18l1.63 2.445a1 1 0 0 1-1.664 1.11L5 19.803l-1.168 1.752a1 1 0 0 1-1.664-1.11L3.798 18l-1.63-2.445a1 1 0 0 1 1.664-1.11ZM11 20h3a1 1 0 0 1 0 2h-4a1 1 0 0 1-1-1v-6a1 1 0 0 1 2 0Zm8 2h-2a1 1 0 0 1 0-2h2c.292 0 .623-.037.855-.233c.191-.161.191-.373 0-.534c-.232-.196-.563-.233-.855-.233c-.772 0-1.546-.199-2.145-.704c-1.138-.961-1.138-2.631 0-3.592C17.454 14.199 18.228 14 19 14h2a1 1 0 0 1 0 2h-2c-.292 0-.623.037-.855.233c-.191.161-.191.373 0 .534c.232.196.563.233.855.233c.772 0 1.546.199 2.145.704c1.138.961 1.138 2.631 0 3.592c-.599.505-1.373.704-2.145.704");
}
</style><path class="elv70ob0s"/>`,
		"fallback": "coolicons:file-xls-fill-round",
	});
}

export default Component;
