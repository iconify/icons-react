import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ylrakobsb {
  fill: currentColor;
  d: path("M23 15.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 0 1 0-15M15.485 2.15c.32-.2.72-.2 1.04 0c5.998 3.663 10.501 4.098 10.555 4.11c.52.04.92.479.92.999v8.257a9 9 0 0 0-2.009-1.005V8.13c-1.65-.29-5.358-1.21-9.996-3.95C11.357 6.92 7.648 7.83 6 8.13v7.877c0 7.002 6.71 10.543 9.298 11.651a9 9 0 0 0 1.7 2.048c-.378.146-.621.226-.683.246c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.801 4 26.111 4 16.006V7.259c0-.52.4-.95.92-1c.065 0 4.558-.437 10.565-4.109m8.795 16.07a.75.75 0 0 0-1.06 1.06L25.94 22h-7.69a.75.75 0 0 0 0 1.5h7.69l-2.72 2.72a.75.75 0 0 0 1.06 1.06l4-4a.75.75 0 0 0 0-1.06z");
}
</style><path class="ylrakobsb"/>`,
		"fallback": "fluent:shield-arrow-right-32-regular",
	});
}

export default Component;
