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
		"content": `<style>.kzah5bcbs {
  fill: currentColor;
  d: path("M13 11h8a1 1 0 0 1 0 2h-8v8a1 1 0 0 1-2 0v-8H3a1 1 0 0 1 0-2h8V3a1 1 0 0 1 2 0Z");
}
</style><path class="kzah5bcbs"/>`,
		"fallback": "coolicons:plus-large-bulk-round",
	});
}

export default Component;
