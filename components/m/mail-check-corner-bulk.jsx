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
		"content": `<style>.afrbajb4r {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m20.559 13.028l-.007.001a3 3 0 0 0-1.677.846l-1.293 1.293a1 1 0 0 1-1.175.177a3 3 0 0 0-3.269.296a2.94 2.94 0 0 0-.985 1.399a2.95 2.95 0 0 0-.063 1.71a.997.997 0 0 1-.968 1.25H5a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v5a1 1 0 0 1-1 1q-.222-.002-.441.028");
}

.cuyn6tgcc {
  fill: currentColor;
}

.w19ylvbvp {
  d: path("m4.293 4.879l4.414 4.414c.315.315.825.707 1.293.707h4c.468 0 .976-.39 1.293-.707l4.414-4.414a.999.999 0 1 1 1.414 1.414l-4.414 4.414C15.991 11.423 15.039 12 14 12h-4c-1.039 0-1.991-.577-2.707-1.293L2.879 6.293a.999.999 0 1 1 1.414-1.414m11.414 12.414L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="afrbajb4r"/><path class="w19ylvbvp"/></g>`,
		"fallback": "coolicons:mail-check-corner-bulk",
	});
}

export default Component;
