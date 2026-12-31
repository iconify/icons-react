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
		"content": `<style>.qujyjubrk {
  fill: currentColor;
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Zm-5 5v1c0 1.087.283 2.142.969 3c.676.844 1.629 1.417 2.584 1.894a1 1 0 0 0 .894 0C14.546 18.845 15.999 17.581 16 15v-1a1 1 0 0 0-1-1c-.883 0-1.72-.349-2.445-.832a1 1 0 0 0-1.11 0C10.72 12.651 9.883 13 9 13a1 1 0 0 0-1 1");
}
</style><path class="qujyjubrk"/>`,
		"fallback": "coolicons:file-shield-fill-sharp",
	});
}

export default Component;
