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
		"content": `<style>.eooxxab7e {
  fill: currentColor;
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m8.875 13.125l.168.168A1 1 0 0 1 12.336 22H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .895-3.425a6.9 6.9 0 0 1 2.457-2.549a6.9 6.9 0 0 1 3.393-1.021a6.9 6.9 0 0 1 3.459.769a1 1 0 0 1 .344 1.489a3.004 3.004 0 0 0 .327 3.862m2.832-2.832L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="eooxxab7e"/>`,
		"fallback": "coolicons:user-check-corner-fill-sharp",
	});
}

export default Component;
