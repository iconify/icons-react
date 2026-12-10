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
		"content": `<style>.inhujwbjk {
  fill: currentColor;
  d: path("M16.75 2A3.25 3.25 0 0 1 20 5.25v13.5A3.25 3.25 0 0 1 16.75 22h-9.5A3.25 3.25 0 0 1 4 18.75V5.25A3.25 3.25 0 0 1 7.25 2zM6.444 20.303c.242.125.515.197.806.197h9.5a1.75 1.75 0 0 0 1.75-1.75V5.25q-.001-.15-.026-.295zM7.25 3.5A1.75 1.75 0 0 0 5.5 5.25v13.5q.001.15.025.292L17.554 3.696a1.74 1.74 0 0 0-.804-.196z");
}
</style><path class="inhujwbjk"/>`,
		"fallback": "fluent:rectangle-portrait-slash-24-regular",
	});
}

export default Component;
