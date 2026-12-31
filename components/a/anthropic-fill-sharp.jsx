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
		"content": `<style>.j4nc93brp {
  fill: currentColor;
  d: path("m2.622 18.629l5.6-14a.998.998 0 0 1 1.856 0l3.9 9.749l.001.001l1.699 4.25a.998.998 0 1 1-1.856.742l-1.449-3.621H5.927l-1.449 3.621a.998.998 0 1 1-1.856-.742m13.156-14l5.6 14a.998.998 0 1 1-1.856.742l-5.6-14a.998.998 0 1 1 1.856-.742m-4.205 9.121L9.15 7.693L6.727 13.75Z");
}
</style><path class="j4nc93brp"/>`,
		"fallback": "coolicons:anthropic-fill-sharp",
	});
}

export default Component;
