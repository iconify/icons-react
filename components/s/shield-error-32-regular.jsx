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
		"content": `<style>.jtiizc5-s {
  fill: currentColor;
  d: path("M15.485 2.15c.32-.2.72-.2 1.04 0C22.518 5.81 27.02 6.246 27.08 6.258c.52.04.92.48.92 1v8.747C28 26.122 16.784 29.8 16.314 29.95c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.112 4 16.005V7.258c0-.52.4-.95.92-1c.066-.001 4.559-.436 10.565-4.108m.51 2.03C11.357 6.917 7.648 7.827 6 8.126v7.878c0 7.787 8.297 11.296 9.996 11.936c1.71-.64 9.996-4.139 9.996-11.936V8.127c-1.65-.29-5.358-1.209-9.996-3.948M16 21.5a1.5 1.5 0 1 1 0 3a1.5 1.5 0 0 1 0-3m.102-13.495A1 1 0 0 1 17 9v9a1 1 0 0 1-1 1l-.102-.004A1 1 0 0 1 15 18V9a1 1 0 0 1 1-1z");
}
</style><path class="jtiizc5-s"/>`,
		"fallback": "fluent:shield-error-32-regular",
	});
}

export default Component;
