import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.v7clsub8v {
  fill: currentColor;
  d: path("M4.5 6a.5.5 0 0 1 0 1H4v10h.5a.5.5 0 0 1 0 1h-2a.5.5 0 0 1 0-1H3V7h-.5a.5.5 0 0 1 0-1zm11 0A2.5 2.5 0 0 1 18 8.5v7a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 15.5v-7A2.5 2.5 0 0 1 8.5 6zm-7 1A1.5 1.5 0 0 0 7 8.5v7A1.5 1.5 0 0 0 8.5 17h7a1.5 1.5 0 0 0 1.5-1.5v-7A1.5 1.5 0 0 0 15.5 7zm9-5a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0V4H7v.5a.5.5 0 0 1-1 0v-2a.5.5 0 0 1 1 0V3h10v-.5a.5.5 0 0 1 .5-.5");
}
</style><path class="v7clsub8v"/>`,
		"fallback": "fluent:square-width-height-20-regular",
	});
}

export default Component;
