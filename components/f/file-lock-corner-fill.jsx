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
		"content": `<style>.u0ks7cprk {
  fill: currentColor;
  d: path("M12 18v2c-.002.268.023.538.075.8a1 1 0 0 1-.98 1.2H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1.077a1 1 0 0 1-1.166.986a4.9 4.9 0 0 0-1.956.057a5 5 0 0 0-1.73.766c-.524.361-.974.82-1.324 1.351a4.9 4.9 0 0 0-.739 1.811c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18m1-14v2a2 2 0 0 0 2 2h2Zm9 14v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Z");
}
</style><path class="u0ks7cprk"/>`,
		"fallback": "coolicons:file-lock-corner-fill",
	});
}

export default Component;
