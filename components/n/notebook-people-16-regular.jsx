import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.c4-xgskkq {
  fill: currentColor;
  d: path("M11.4 12a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4A1.6 1.6 0 0 1 8.6 12zm-.15-11c.966 0 1.75.784 1.75 1.75v4.984q-.28.14-.51.348a2.8 2.8 0 0 0-.49-.717V2.75a.75.75 0 0 0-.75-.75h-7.5a.75.75 0 0 0-.75.75v10.5c0 .414.336.75.75.75h2.275c.039.336.123.675.27 1H3.75A1.75 1.75 0 0 1 2 13.25V2.75C2 1.784 2.784 1 3.75 1zm3.55 11a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 14 13.6a2.6 2.6 0 0 0-.55-1.6zM10 7.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5m.625-1.5c.207 0 .375.168.375.375v.361a2.24 2.24 0 0 0-1-.236V7zM10.25 3a.75.75 0 0 1 .75.75v1.5a.75.75 0 0 1-.75.75h-5.5A.75.75 0 0 1 4 5.25v-1.5A.75.75 0 0 1 4.75 3zm4.375 1c.207 0 .375.168.375.375v1.25a.375.375 0 0 1-.375.375H14V4zM5 5h5V4H5z");
}
</style><path class="c4-xgskkq"/>`,
		"fallback": "fluent:notebook-people-16-regular",
	});
}

export default Component;
