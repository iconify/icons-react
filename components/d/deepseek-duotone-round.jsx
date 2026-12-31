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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.izdpeob8n {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M16 6.6c.333-1.114-.557-2.357-1.3-3.1c1.997 1.576 4.352 2.34 6.3.2c-.3 2.6-1.5 4.5-2.6 5.5c1.552 1.279 2.599 3.052 2.6 5.1c-.003 3.367-2.616 5.125-5.7 5.5c-.436-1.523-1.213-2.749-2.4-3.8c-2.519-2.201-6.677-2.699-9.9-2.7c0-3.5 2.4-5.7 5.5-5.7c2 0 3.5.4 4.7.4c1.113 0 2.34-.251 2.8-1.4");
}

.wpzil9bui {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 13.3c0-3.5 2.4-5.7 5.5-5.7c2 0 3.5.4 4.7.4c1.4 0 2.4-.4 2.8-1.4c.3-1-.4-2.2-1.3-3.1C16.6 5 19 5.9 21 3.7c-.3 2.6-1.5 4.5-2.6 5.5c1.7 1.4 2.6 3.2 2.6 5.1c0 3.2-2.4 5.1-5.7 5.5c-1.49.18-3.3.2-4.8.2C6 20 3 17.4 3 13.3m9.5-2.3h.01M3 13.3c3.5 0 7.5.6 9.9 2.7c1.3 1.15 2 2.4 2.4 3.8");
}
</style><g class="ft5dv1b6b"><path class="izdpeob8n"/><path class="wpzil9bui"/></g>`,
		"fallback": "coolicons:deepseek-duotone-round",
	});
}

export default Component;
