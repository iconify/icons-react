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
		"content": `<style>.nnq8hcczt {
  fill: currentColor;
  d: path("m13.702 15.288l-4.995-4.995a1 1 0 0 0-1.414 0L2 15.586V3a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v9.347a1 1 0 0 1-1.747.665a2.97 2.97 0 0 0-1.37-.884a3.007 3.007 0 0 0-3.811 2.195a1 1 0 0 1-.749.749a3 3 0 0 0-.621.216m-2.544-8.067a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558M8 12.414l3.981 3.981a.03.03 0 0 0-.002.031a.95.95 0 0 1 .151.6a.03.03 0 0 0 .017.026a3 3 0 0 0-.075.264h.002a3.01 3.01 0 0 0 .938 2.937A1.002 1.002 0 0 1 12.347 22H3a1 1 0 0 1-1-1v-2.676a1 1 0 0 0 .293-.203ZM19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="nnq8hcczt"/>`,
		"fallback": "coolicons:image-plus-corner-fill-sharp",
	});
}

export default Component;
