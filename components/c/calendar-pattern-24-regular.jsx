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
		"content": `<style>.ibe8-mb7l {
  fill: currentColor;
  d: path("M17.75 3A3.25 3.25 0 0 1 21 6.25v11.5A3.25 3.25 0 0 1 17.75 21H6.25A3.25 3.25 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zm.31 12h1.44v-1.44zm.47-5.47L13.06 15h2.88l3.56-3.56V9.5h-.942zm-5 0L8.06 15h2.88l5.5-5.5h-2.882zm-5 0L4.5 13.56V15h1.44l5.5-5.5H8.558zM4.5 11.44L6.44 9.5H4.5zM6.25 4.5A1.75 1.75 0 0 0 4.5 6.25V8h15V6.25a1.75 1.75 0 0 0-1.75-1.75z");
}
</style><path class="ibe8-mb7l"/>`,
		"fallback": "fluent:calendar-pattern-24-regular",
	});
}

export default Component;
