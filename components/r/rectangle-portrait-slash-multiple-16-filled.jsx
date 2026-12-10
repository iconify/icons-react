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
		"content": `<style>.kwui04bbz {
  fill: currentColor;
  d: path("M13.463 2.956c.335.425.537.96.537 1.544v8a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-.942-.185zM11.5 2c.433 0 .84.11 1.195.304L4.725 14.26A2.5 2.5 0 0 1 4 12.5v-8A2.5 2.5 0 0 1 6.5 2zm-3-2a4.48 4.48 0 0 1 2.827 1H6.5A3.5 3.5 0 0 0 3 4.5v7.827A4.48 4.48 0 0 1 2 9.5v-5A4.5 4.5 0 0 1 6.5 0z");
}
</style><path class="kwui04bbz"/>`,
		"fallback": "fluent:rectangle-portrait-slash-multiple-16-filled",
	});
}

export default Component;
