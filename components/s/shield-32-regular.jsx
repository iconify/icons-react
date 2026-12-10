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
		"content": `<style>.m0dw-nbto {
  fill: currentColor;
  d: path("M15.995 30c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.111 4 16.005V7.258c0-.52.4-.95.92-1c.05 0 4.548-.43 10.565-4.108c.32-.2.72-.2 1.04 0C22.532 5.819 27.04 6.248 27.08 6.258c.52.04.92.48.92 1v8.747C28 26.121 16.785 29.8 16.315 29.95c-.1.03-.2.05-.3.05zM5.999 8.128v7.877c0 7.787 8.297 11.296 9.996 11.936c1.71-.64 9.996-4.139 9.996-11.936V8.128c-1.65-.29-5.358-1.21-9.996-3.949c-4.638 2.74-8.347 3.649-9.996 3.949");
}
</style><path class="m0dw-nbto"/>`,
		"fallback": "fluent:shield-32-regular",
	});
}

export default Component;
