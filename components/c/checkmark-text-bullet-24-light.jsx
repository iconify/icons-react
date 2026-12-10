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
		"content": `<style>.y8t9anb3c {
  fill: currentColor;
  d: path("M3 19a1 1 0 1 1 0 2a1 1 0 0 1 0-2m18.5.5a.5.5 0 0 1 0 1h-15a.5.5 0 0 1 0-1zM18.896 4.396a.5.5 0 1 1 .707.708l-10.25 10.25a.5.5 0 0 1-.707 0l-4.5-4.5a.5.5 0 1 1 .708-.707L9 14.293z");
}
</style><path class="y8t9anb3c"/>`,
		"fallback": "fluent:checkmark-text-bullet-24-light",
	});
}

export default Component;
