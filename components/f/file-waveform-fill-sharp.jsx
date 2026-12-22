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
		"content": `<style>.l9sd0ccyq {
  fill: currentColor;
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Zm0 3a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0Zm-4 4v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0m8 0v-2a1 1 0 0 0-2 0v2a1 1 0 0 0 2 0");
}
</style><path class="l9sd0ccyq"/>`,
		"fallback": "coolicons:file-waveform-fill-sharp",
	});
}

export default Component;
