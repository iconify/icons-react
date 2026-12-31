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
		"content": `<style>.c4z5j5bfz {
  fill: currentColor;
  d: path("M17.547 9.71a6 6 0 0 1-7.837 7.837l-.533 2.669A1.535 1.535 0 0 1 6.586 21L3 17.414a1.535 1.535 0 0 1 .784-2.591l2.669-.533a6 6 0 0 1 7.837-7.837l.533-2.669A1.535 1.535 0 0 1 17.414 3L21 6.586a1.535 1.535 0 0 1-.784 2.591Z");
}
</style><path class="c4z5j5bfz"/>`,
		"fallback": "coolicons:candy-fill-round",
	});
}

export default Component;
