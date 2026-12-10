import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":12,"height":12};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.kmqkbxb_z {
  fill: currentColor;
  d: path("M2 9a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-1 0v-1A.5.5 0 0 1 2 9m2.5-2a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5M7 8a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 7 8m2.5-2a.5.5 0 0 1 .5.5v4a.5.5 0 0 1-1 0v-4a.5.5 0 0 1 .5-.5m1-5a.5.5 0 0 1 .5.5V4a.5.5 0 0 1-1 0V2.707L6.854 5.854a.5.5 0 0 1-.708 0L5 4.707L2.354 7.354a.5.5 0 1 1-.708-.708l3-3A.54.54 0 0 1 5 3.5a.5.5 0 0 1 .354.146L6.5 4.793L9.293 2H8a.5.5 0 0 1 0-1z");
}
</style><path class="kmqkbxb_z"/>`,
		"fallback": "fluent:arrow-trending-lines-12-regular",
	});
}

export default Component;
