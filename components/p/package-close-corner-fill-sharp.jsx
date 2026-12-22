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
		"content": `<style>.m0-2fcbzk {
  fill: currentColor;
  d: path("M6 3h12c.379 0 .725.214.894.553l2 3.999v.001c.07.139.106.292.106.447v4a1 1 0 0 1-2 0V9H5v10h7a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1V8c0-.155.036-.308.106-.447l2-4A1 1 0 0 1 6 3m10.707 12.293L18 16.586l1.293-1.293a.999.999 0 1 1 1.414 1.414L19.414 18l1.293 1.293a.999.999 0 1 1-1.414 1.414L18 19.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414L16.586 18l-1.293-1.293a.999.999 0 1 1 1.414-1.414");
}
</style><path class="m0-2fcbzk"/>`,
		"fallback": "coolicons:package-close-corner-fill-sharp",
	});
}

export default Component;
