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
		"content": `<style>.nrjk0wbyq {
  fill: currentColor;
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m1 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m5.347 13H6a4 4 0 0 1 0-8h6.347a1 1 0 0 1 .662 1.749a2.9 2.9 0 0 0-.745 1.015c-.175.388-.265.81-.264 1.236c-.001.426.089.848.264 1.236c.172.388.426.734.745 1.015A.999.999 0 0 1 12.347 21M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0m13-1a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}
</style><path class="nrjk0wbyq"/>`,
		"fallback": "coolicons:server-minus-corner-fill-round",
	});
}

export default Component;
