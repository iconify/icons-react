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
		"content": `<style>.l4s3pvbmo {
  fill: currentColor;
  d: path("M7.035 6.401a5.001 5.001 0 0 1 9.93 0A4.99 4.99 0 0 1 20 11v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 15 22H9a5 5 0 0 1-5-5v-6a4.99 4.99 0 0 1 3.035-4.599M9.17 6h5.66a3.002 3.002 0 0 0-5.66 0M12 12.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414L10.586 14l-1.293 1.293a.999.999 0 1 0 1.414 1.414L12 15.414l1.293 1.293a.999.999 0 1 0 1.414-1.414L13.414 14l1.293-1.293a.999.999 0 1 0-1.414-1.414Z");
}
</style><path class="l4s3pvbmo"/>`,
		"fallback": "coolicons:shopping-bag-close-fill-round",
	});
}

export default Component;
