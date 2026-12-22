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

.onfltkbxg {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h8l.034.034q-.01-.01-.022-.004a.02.02 0 0 0-.012.018V9h5.952a.02.02 0 0 0 .018-.012q.006-.012-.004-.022L19 9v2H5Z");
}

.t29_sfb4j {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6M3 15v6m3-6v6m-3-3h3m3-3h2m-1 0v6m4 0v-6c1 3 2 3 3 0v6m3-6v6h1");
}
</style><g class="ft5dv1b6b"><path class="onfltkbxg"/><path class="t29_sfb4j"/></g>`,
		"fallback": "coolicons:file-html-duotone-sharp",
	});
}

export default Component;
