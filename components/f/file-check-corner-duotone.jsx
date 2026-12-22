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
		"content": `<style>.cd5blwbch {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 9v3.128h-1v.323h1v.079a4 4 0 0 0-.832.638l-.812.812a1 1 0 0 1-1.036.237a4.007 4.007 0 0 0-4.784 5.794V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6Zm-4-1h2l-4-4v2a2.003 2.003 0 0 0 2 2");
}

.ft5dv1b6b {
  fill: none;
}

.npnbjpb-k {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h4.536M19 12.128V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-4 9l2 2l4-4");
}
</style><g class="ft5dv1b6b"><path class="cd5blwbch"/><path class="npnbjpb-k"/></g>`,
		"fallback": "coolicons:file-check-corner-duotone",
	});
}

export default Component;
