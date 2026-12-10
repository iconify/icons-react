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
		"content": `<style>.o6z9nho3a {
  fill: currentColor;
  d: path("M15.485 2.15c.32-.2.72-.2 1.04 0C22.518 5.81 27.02 6.247 27.08 6.258c.52.04.92.48.92 1v8.748C28 26.12 16.784 29.8 16.314 29.95c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.11 4 16.006V7.258c0-.52.4-.95.92-1c.066-.001 4.559-.436 10.565-4.108M16 21.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3M16 8a1 1 0 0 0-1 1v9c0 .518.394.944.898.996L16 19a1 1 0 0 0 1-1V9a1 1 0 0 0-.898-.995z");
}
</style><path class="o6z9nho3a"/>`,
		"fallback": "fluent:shield-error-32-filled",
	});
}

export default Component;
