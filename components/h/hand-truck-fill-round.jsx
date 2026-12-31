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
		"content": `<style>.ecpm37b8c {
  fill: currentColor;
  d: path("M3.614 2a3 3 0 0 1 2.809 1.947l4.52 12.054a3 3 0 0 1 2.355 1.069l6.714-2.518a1 1 0 1 1 .702 1.873l-6.715 2.518a3 3 0 0 1-5.671 1.421a3 3 0 0 1 .742-3.662L4.55 4.649A1 1 0 0 0 3.614 4H3a1 1 0 0 1 0-2Zm11.951 12.084a3 3 0 0 1-3.863-1.755l-1.404-3.746a3 3 0 0 1 .078-2.294a3 3 0 0 1 1.677-1.568l3.746-1.405a3 3 0 0 1 3.862 1.756l1.405 3.745a3 3 0 0 1-1.756 3.863Zm-4.916 3.98a1 1 0 1 0 .702 1.872a1 1 0 0 0-.702-1.872");
}
</style><path class="ecpm37b8c"/>`,
		"fallback": "coolicons:hand-truck-fill-round",
	});
}

export default Component;
