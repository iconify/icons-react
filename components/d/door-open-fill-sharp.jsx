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
		"content": `<style>.ctr0u1usn {
  fill: currentColor;
  d: path("M13.757 2.03A.998.998 0 0 1 15 3v1h3a1 1 0 0 1 1 1v15h2a1 1 0 0 1 0 2h-3a1 1 0 0 1-1-1V6h-2v15a1 1 0 0 1-1 1H3a1 1 0 0 1 0-2h2V5a1 1 0 0 1 .757-.97ZM10 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Z");
}
</style><path class="ctr0u1usn"/>`,
		"fallback": "coolicons:door-open-fill-sharp",
	});
}

export default Component;
