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
		"content": `<style>.ic139-b2z {
  fill: currentColor;
  d: path("M3 3h18a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m4 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m5.347 13H3a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h9.347a1 1 0 0 1 .662 1.749a2.9 2.9 0 0 0-.745 1.015c-.175.388-.265.81-.264 1.236c-.001.426.089.848.264 1.236c.172.388.426.734.745 1.015A.999.999 0 0 1 12.347 21M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0m7-1h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="ic139-b2z"/>`,
		"fallback": "coolicons:server-minus-corner-fill-sharp",
	});
}

export default Component;
