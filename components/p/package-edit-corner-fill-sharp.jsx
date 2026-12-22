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
		"content": `<style>.iawjvtbuj {
  fill: currentColor;
  d: path("M18 3c.379 0 .725.214.894.553l2 3.999v.001c.07.139.106.292.106.447v2.127a1 1 0 0 1-2 0V9H5v10h5a1 1 0 0 1 0 2H4a1 1 0 0 1-1-1V8c0-.155.036-.308.106-.447l2-4A1 1 0 0 1 6 3Zm-5 18v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="iawjvtbuj"/>`,
		"fallback": "coolicons:package-edit-corner-fill-sharp",
	});
}

export default Component;
