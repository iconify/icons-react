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

.leg1tsbzd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M21 11.535h-.99A4 4 0 0 0 18 11h-.018c-1.056 0-2.068.42-2.814 1.168l-3 3a4.01 4.01 0 0 0-.633 4.844V21H3V3h18Z");
}

.x_le4hlck {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.535 21H3V3h18v8.535M3 16l5-5l4.172 4.172M12 8a1 1 0 1 0 2 0a1 1 0 0 0-2 0m3 10l3 3l3-3m-3 3v-6");
}
</style><g class="ft5dv1b6b"><path class="leg1tsbzd"/><path class="x_le4hlck"/></g>`,
		"fallback": "coolicons:image-download-corner-duotone-sharp",
	});
}

export default Component;
