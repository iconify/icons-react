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
		"content": `<style>.mk1vlr6hl {
  fill: currentColor;
  d: path("m3.382 7l1.724-3.447A1 1 0 0 1 6 3h12c.379 0 .725.214.894.553L20.618 7ZM11 18v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9h18v1.529a1 1 0 0 1-1.499.867a3.01 3.01 0 0 0-3.626.479l-4 4A3 3 0 0 0 11 18m2 3v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="mk1vlr6hl"/>`,
		"fallback": "coolicons:package-edit-corner-fill-sharp",
	});
}

export default Component;
