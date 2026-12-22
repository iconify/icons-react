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
		"content": `<style>.mi_h_xnem {
  fill: currentColor;
  d: path("M13 2c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1Zm0 7h5l-5-5Zm-3 5v-1a1 1 0 0 0 0-2H9a1 1 0 0 0-1 1v1.586l-.707.707a.997.997 0 0 0 0 1.414l.707.707V18a1 1 0 0 0 1 1h1a1 1 0 0 0 0-2v-1a1 1 0 0 0-.293-.707L9.414 15l.293-.293A1 1 0 0 0 10 14m5-3h-1a1 1 0 0 0 0 2v1c0 .265.105.52.293.707l.293.293l-.293.293A1 1 0 0 0 14 16v1a1 1 0 0 0 0 2h1a1 1 0 0 0 1-1v-1.586l.707-.707a1 1 0 0 0 0-1.414L16 13.586V12a1 1 0 0 0-1-1");
}
</style><path class="mi_h_xnem"/>`,
		"fallback": "coolicons:file-braces-fill-sharp",
	});
}

export default Component;
