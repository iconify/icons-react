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
		"content": `<style>.nckhz6idw {
  fill: currentColor;
  d: path("M3 2h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m6 19a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0Zm4-19h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M3 6h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m18 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M3 11h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m10 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M3 16h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m18 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M3 20h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m10 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2");
}
</style><path class="nckhz6idw"/>`,
		"fallback": "coolicons:border-vertical-fill-sharp",
	});
}

export default Component;
