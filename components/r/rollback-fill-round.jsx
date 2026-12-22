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
		"content": `<style>.k8l4j0fej {
  fill: currentColor;
  d: path("M6.707 5.707L5.414 7H8a3 3 0 0 1 3 3v2a.997.997 0 0 0 1 1h2a3 3 0 0 1 3 3v2a1 1 0 0 0 1 1h3a1 1 0 0 1 0 2h-3a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1h-2a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1H5.414l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414");
}
</style><path class="k8l4j0fej"/>`,
		"fallback": "coolicons:rollback-fill-round",
	});
}

export default Component;
