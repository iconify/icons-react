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
		"content": `<style>.es6qdco4y {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m13 3l6 6v2.12c-2-.516-4.064.573-4.766 2.515a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H5V3Zm0 5h4l-4-4Z");
}

.ft5dv1b6b {
  fill: none;
}

.oybdhlbvj {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h6.535M19 11V9m-6-6l6 6m-6-6v6h6m-4 9h6m-3-3v6");
}
</style><g class="ft5dv1b6b"><path class="es6qdco4y"/><path class="oybdhlbvj"/></g>`,
		"fallback": "coolicons:file-plus-corner-duotone-sharp",
	});
}

export default Component;
