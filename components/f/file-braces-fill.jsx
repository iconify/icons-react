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
		"content": `<style>.kn77wuxpe {
  fill: currentColor;
  d: path("M19.707 8.293A1 1 0 0 1 20 9v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293ZM13 7a2 2 0 0 0 2 2h3l-5-5Zm-3 6a1 1 0 0 0 0-2a2 2 0 0 0-2 2v.586l-.707.707a.997.997 0 0 0 0 1.414l.707.707V17a2 2 0 0 0 2 2a1 1 0 0 0 0-2v-1a1 1 0 0 0-.293-.707L9.414 15l.293-.293A1 1 0 0 0 10 14Zm4 0v1c0 .265.105.52.293.707l.293.293l-.293.293A1 1 0 0 0 14 16v1a1 1 0 0 0 0 2a2 2 0 0 0 2-2v-.586l.707-.707a1 1 0 0 0 0-1.414L16 13.586V13a2 2 0 0 0-2-2a1 1 0 0 0 0 2");
}
</style><path class="kn77wuxpe"/>`,
		"fallback": "coolicons:file-braces-fill",
	});
}

export default Component;
