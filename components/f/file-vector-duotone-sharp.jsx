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

.jyh-ho5fy {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h8l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V9h5.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v1H5Z");
}

.qcr_dybtu {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10V3h8m6 6v1m-6-7l6 6m-6-6v6h6m-9 4h4v4h-4Zm-6 6h2v2H4Zm14 0h2v2h-2ZM4 15h6m4 0h6M5 20c0-3 2-5 5-5m9 5c0-3-2-5-5-5");
}
</style><g class="ft5dv1b6b"><path class="jyh-ho5fy"/><path class="qcr_dybtu"/></g>`,
		"fallback": "coolicons:file-vector-duotone-sharp",
	});
}

export default Component;
