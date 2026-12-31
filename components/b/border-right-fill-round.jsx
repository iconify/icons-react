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
		"content": `<style>.os9oqkb0m {
  fill: currentColor;
  d: path("M3 2h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2m5 19a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0ZM3 6h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m9 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m-9 5h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2M3 16h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m9 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m-9 4h.01a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m4 0h.01a1 1 0 0 1 0 2H7a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H12a1 1 0 0 1 0-2m5 0h.01a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2");
}
</style><path class="os9oqkb0m"/>`,
		"fallback": "coolicons:border-right-fill-round",
	});
}

export default Component;
