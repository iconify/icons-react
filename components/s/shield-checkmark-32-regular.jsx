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
		"content": `<style>.df5tstyqm {
  fill: currentColor;
  d: path("M23 15.5a7.5 7.5 0 1 1 0 15a7.5 7.5 0 0 1 0-15M15.485 2.15c.32-.2.72-.2 1.04 0C22.52 5.812 27.022 6.247 27.08 6.258c.52.04.92.48.92 1v8.257a9 9 0 0 0-2.009-1.005V8.128c-1.65-.29-5.358-1.21-9.996-3.949C11.357 6.92 7.648 7.828 6 8.128v7.877c0 7.002 6.71 10.543 9.298 11.65a9 9 0 0 0 1.7 2.049c-.378.146-.621.226-.683.246c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.11 4 16.005V7.258c0-.52.4-.95.92-1c.065-.001 4.558-.436 10.565-4.108M27.53 20.22a.75.75 0 0 0-1.06 0l-4.72 4.72l-1.97-1.97a.75.75 0 0 0-1.06 1.06l2.5 2.5a.75.75 0 0 0 1.06 0l5.25-5.25a.75.75 0 0 0 0-1.06");
}
</style><path class="df5tstyqm"/>`,
		"fallback": "fluent:shield-checkmark-32-regular",
	});
}

export default Component;
