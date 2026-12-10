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
		"content": `<style>.n84_13bkn {
  fill: currentColor;
  d: path("M13.342 7.025c1.617-.539 2.984-.297 3.842.495c.856.792 1.088 2.031.633 3.215l-1.344 3.926a.5.5 0 0 1-.97-.191a3.9 3.9 0 0 1-1.959.53A2.544 2.544 0 0 1 11 12.456v-.206a2.75 2.75 0 0 1 2.75-2.75h3.295a1.72 1.72 0 0 0-.54-1.245c-.513-.475-1.465-.741-2.847-.28a.5.5 0 0 1-.316-.95M8.089 3.508a.5.5 0 0 1 .406.422l1.5 10.5a.5.5 0 0 1-.99.14L8.638 12h-4.45l-1.5 2.74a.5.5 0 1 1-.876-.48l5.75-10.5l.043-.067a.5.5 0 0 1 .484-.185M13.75 10.5A1.75 1.75 0 0 0 12 12.25v.206c0 .853.691 1.544 1.544 1.544a2.91 2.91 0 0 0 2.758-1.988l.504-1.512zm-9.014.5h3.76l-.78-5.443z");
}
</style><path class="n84_13bkn"/>`,
		"fallback": "fluent:text-rich-20-regular",
	});
}

export default Component;
