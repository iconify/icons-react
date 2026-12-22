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
		"content": `<style>.c6o9_rj1w {
  d: path("M19 17.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.mbtdxbcyd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022c2.541.382 4.394 2.241 5.164 4.639c.307.96.438 1.969.438 2.975a1 1 0 0 1-1 1h-.012a3 3 0 0 0-2.113.875l-3 3a2.97 2.97 0 0 0-.774 1.334a2.96 2.96 0 0 0-.011 1.542A1.002 1.002 0 0 1 11.121 20Z");
}
</style><g class="cuyn6tgcc"><path class="mbtdxbcyd"/><path class="c6o9_rj1w"/></g>`,
		"fallback": "coolicons:cloud-upload-corner-bulk-round",
	});
}

export default Component;
