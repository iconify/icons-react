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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.f3z5ujb3x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m20.559 13.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H3a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1q-.222-.002-.441.028");
}

.ttna0lbnk {
  d: path("M3.707 4.293L9.414 10h5.172l5.707-5.707a.999.999 0 1 1 1.414 1.414l-6 6A1 1 0 0 1 15 12H9a1 1 0 0 1-.707-.293l-6-6a.999.999 0 1 1 1.414-1.414M17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="f3z5ujb3x"/><path class="ttna0lbnk"/></g>`,
		"fallback": "coolicons:mail-check-corner-bulk-sharp",
	});
}

export default Component;
