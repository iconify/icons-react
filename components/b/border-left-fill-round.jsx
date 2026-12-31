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
		"content": `<style>.vznz5abmf {
  fill: currentColor;
  d: path("M4 3v18a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m3-1h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2m-9 2h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m9 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M7 11h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2m-9 3h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m9 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2M7 20h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m4 2h-.01a1 1 0 0 1 0-2H21a1 1 0 0 1 0 2");
}
</style><path class="vznz5abmf"/>`,
		"fallback": "coolicons:border-left-fill-round",
	});
}

export default Component;
