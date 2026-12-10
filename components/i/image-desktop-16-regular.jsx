import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c_9-l8bzm {
  fill: currentColor;
  d: path("M15 8a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2v1h.5a.5.5 0 0 1 0 1h-4a.5.5 0 0 1 0-1h.5v-1H8a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1zm-4.5-7A2.5 2.5 0 0 1 13 3.5V7h-1V3.5A1.5 1.5 0 0 0 10.5 2h-7A1.5 1.5 0 0 0 2 3.5v7c0 .232.053.45.146.646l3.652-3.65a1.7 1.7 0 0 1 1.69-.428a2 2 0 0 0-1.46 1.61l-3.174 3.175c.195.094.414.147.646.147H6v1H3.5A2.5 2.5 0 0 1 1 10.5v-7A2.5 2.5 0 0 1 3.5 1zM9.498 3.5a1.002 1.002 0 1 1 0 2.004a1.002 1.002 0 0 1 0-2.004");
}
</style><path class="c_9-l8bzm"/>`,
		"fallback": "fluent:image-desktop-16-regular",
	});
}

export default Component;
