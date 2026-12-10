import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.jrztlvb5h {
  fill: currentColor;
  d: path("M14.4 15a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4a1.6 1.6 0 0 1 1.6-1.6zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 17 16.6a2.6 2.6 0 0 0-.55-1.6zm-.804-5.995c1.377 0 2.29 1.332 1.918 2.567a2.246 2.246 0 0 0-3.424-.49a2.75 2.75 0 1 0-4.54 3A2.6 2.6 0 0 0 9 16.6q.001.199.025.4h-5.02c-1.54 0-2.501-1.667-1.732-3l2.163-3.745A2.5 2.5 0 0 1 6.6 9.005zM13 10.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M7.087 3a1.5 1.5 0 0 1 1.06.44L9.708 5h3.793a2.5 2.5 0 0 1 2.5 2.5v.505h-9.4a3.5 3.5 0 0 0-3.032 1.75l-1.568 2.717V5.5a2.5 2.5 0 0 1 2.5-2.5z");
}
</style><path class="jrztlvb5h"/>`,
		"fallback": "fluent:folder-open-people-20-filled",
	});
}

export default Component;
