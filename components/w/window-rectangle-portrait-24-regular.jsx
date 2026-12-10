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
		"content": `<style>.hbhw31byx {
  fill: currentColor;
  d: path("M17.75 2A3.25 3.25 0 0 1 21 5.25v13.5A3.25 3.25 0 0 1 17.75 22h-7.5a3.25 3.25 0 0 1-3.24-3h1.51c.121.848.848 1.5 1.73 1.5h7.5a1.75 1.75 0 0 0 1.75-1.75V5.25a1.75 1.75 0 0 0-1.75-1.75h-7.5A1.75 1.75 0 0 0 8.5 5.25V6H7v-.75A3.25 3.25 0 0 1 10.25 2zm-7 5A2.25 2.25 0 0 1 13 9.25v6.5A2.25 2.25 0 0 1 10.75 18h-6.5A2.25 2.25 0 0 1 2 15.75v-6.5A2.25 2.25 0 0 1 4.25 7zM3.5 15.75c0 .414.336.75.75.75h6.5a.75.75 0 0 0 .75-.75V11.5h-8zm.75-7.25a.75.75 0 0 0-.75.75V10h8v-.75a.75.75 0 0 0-.75-.75z");
}
</style><path class="hbhw31byx"/>`,
		"fallback": "fluent:window-rectangle-portrait-24-regular",
	});
}

export default Component;
