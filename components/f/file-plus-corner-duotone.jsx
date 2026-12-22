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

.jbnh1_boh {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.535M19 11V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-4 9h6m-3-3v6");
}

.re2s41b0i {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v2.12c-2-.516-4.064.573-4.766 2.515a1 1 0 0 1-.599.599a4.01 4.01 0 0 0-2.1 5.778V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}
</style><g class="ft5dv1b6b"><path class="re2s41b0i"/><path class="jbnh1_boh"/></g>`,
		"fallback": "coolicons:file-plus-corner-duotone",
	});
}

export default Component;
