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
		"content": `<style>.df1hxjj1u {
  stroke-opacity: 0.4;
  d: path("m15 11l-3-3l-3 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xolgn9bzz {
  d: path("M4 4h16v16H4Zm0 11h16");
}
</style><g class="nrj6p8qat"><path class="df1hxjj1u"/><path class="xolgn9bzz"/></g>`,
		"fallback": "coolicons:panel-bottom-open-duocolor-sharp",
	});
}

export default Component;
