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
		"content": `<style>.q5jtj3yrx {
  fill: currentColor;
  d: path("M21 12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zm-3.25-9A3.25 3.25 0 0 1 21 6.25V11h-1.5V8.5h-15v9.25c0 .966.784 1.75 1.75 1.75H11V21H6.25A3.25 3.25 0 0 1 3 17.75V6.25A3.25 3.25 0 0 1 6.25 3zM16 14a.5.5 0 0 0 0 1h3.293l-5.146 5.147a.5.5 0 1 0 .707.707L20 15.707V19a.5.5 0 0 0 1 0v-4.5a.5.5 0 0 0-.5-.5zM6.25 4.5A1.75 1.75 0 0 0 4.5 6.25V7h15v-.75a1.75 1.75 0 0 0-1.75-1.75z");
}
</style><path class="q5jtj3yrx"/>`,
		"fallback": "fluent:window-arrow-up-right-24-regular",
	});
}

export default Component;
