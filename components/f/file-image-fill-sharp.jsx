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
		"content": `<style>.bkzpvybpg {
  fill: currentColor;
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v8.586l-5.293-5.293a1 1 0 0 0-1.414 0L10 15.586l-1.293-1.293a1 1 0 0 0-1.414 0L4 17.586V3a1 1 0 0 1 1-1Zm5 7l-5-5v5ZM7 10a2 2 0 1 0 3.999.001A2 2 0 0 0 7 10m12.707 10.121a1 1 0 0 0 .293.203V21a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-.676a1 1 0 0 0 .293-.203L8 16.414l1.293 1.293a1 1 0 0 0 1.414 0L14 14.414Z");
}
</style><path class="bkzpvybpg"/>`,
		"fallback": "coolicons:file-image-fill-sharp",
	});
}

export default Component;
