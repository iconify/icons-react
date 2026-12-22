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
		"content": `<style>.zy_9dqelj {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0m11.5 7a.5.5 0 0 1 0 1H18a3 3 0 0 0-2.126.876l-3.999 3.999A3 3 0 0 0 11 17.998V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-7ZM13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="zy_9dqelj"/>`,
		"fallback": "coolicons:calendar-edit-corner-fill-round",
	});
}

export default Component;
