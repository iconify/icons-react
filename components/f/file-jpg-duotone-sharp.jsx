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
		"content": `<style>.fgj-he8ot {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M7 15v4c0 1.1-.9 2-2 2s-2-.9-2-2m7 2v-6m0 0h2c1.1 0 2 .9 2 2s-.9 2-2 2h-2m11-4h-2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2v-3h-1");
}

.ft5dv1b6b {
  fill: none;
}

.onfltkbxg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h8l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V9h5.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v2H5Z");
}
</style><g class="ft5dv1b6b"><path class="onfltkbxg"/><path class="fgj-he8ot"/></g>`,
		"fallback": "coolicons:file-jpg-duotone-sharp",
	});
}

export default Component;
