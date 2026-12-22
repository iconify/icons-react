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

.r6p2iybrp {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.854M19 11.301V9m-6-6l6 6m-6-6v4a2 2 0 0 0 2 2h4m-1 6.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}

.xzooviaoo {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M19 11.422a4.01 4.01 0 0 0-4.337 1.663a1 1 0 0 1-.6.42a4.01 4.01 0 0 0-2.886 5.091c.089.288.044.6-.122.851a1.2 1.2 0 0 0-.201.666V21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6l6 6ZM17 8l-4-4v2a2.003 2.003 0 0 0 2 2Zm1.9 9.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}
</style><g class="ft5dv1b6b"><path class="xzooviaoo"/><path class="r6p2iybrp"/></g>`,
		"fallback": "coolicons:file-star-corner-duotone",
	});
}

export default Component;
