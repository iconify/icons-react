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
		"content": `<style>.k1z94jbrx {
  fill: currentColor;
  d: path("M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12m7-4v8a1 1 0 0 0 2 0v-3h.382l1.724 3.447a1 1 0 1 0 1.788-.894l-1.458-2.918A3 3 0 0 0 12 7h-2a1 1 0 0 0-1 1m2 1h1a1 1 0 0 1 0 2h-1Z");
}
</style><path class="k1z94jbrx"/>`,
		"fallback": "coolicons:registered-fill-round",
	});
}

export default Component;
