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
		"content": `<style>.iuoowjb9f {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0m11.5 7a.5.5 0 0 1 0 1H18a3 3 0 0 0-2.126.876l-3.999 3.999A3 3 0 0 0 11 17.998V21a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-9ZM13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="iuoowjb9f"/>`,
		"fallback": "coolicons:calendar-edit-corner-fill",
	});
}

export default Component;
