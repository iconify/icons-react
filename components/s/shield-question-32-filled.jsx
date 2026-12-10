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
		"content": `<style>.m_dv4nboc {
  fill: currentColor;
  d: path("M15.485 2.15c.32-.2.72-.2 1.04 0C22.518 5.81 27.02 6.247 27.08 6.258c.52.04.92.48.92 1v8.748C28 26.12 16.784 29.8 16.314 29.95c-.1.03-.2.05-.3.05h-.019c-.1 0-.2-.02-.3-.05C15.215 29.8 4 26.11 4 16.006V7.258c0-.52.4-.95.92-1c.066-.001 4.559-.436 10.565-4.108M16 21.002a1.25 1.25 0 1 0 0 2.5a1.25 1.25 0 0 0 0-2.5m0-12a4 4 0 0 0-4 4a1 1 0 0 0 2 0a2 2 0 0 1 4 0c0 .731-.416 1.201-1.213 2.011l-.046.047c-.719.73-1.741 1.768-1.741 3.442a1 1 0 0 0 2 0c0-.79.434-1.294 1.213-2.086l.084-.084c.701-.71 1.703-1.725 1.703-3.33a4 4 0 0 0-4-4");
}
</style><path class="m_dv4nboc"/>`,
		"fallback": "fluent:shield-question-32-filled",
	});
}

export default Component;
