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
		"content": `<style>.h7-t2qbtf {
  stroke-opacity: 0.4;
  d: path("M15 18h6m-3-3v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uc-srvb4q {
  d: path("M11.127 20H4V4h16v7.127M4 9h16M4 15h7.535M12 4v5");
}
</style><g class="nrj6p8qat"><path class="h7-t2qbtf"/><path class="uc-srvb4q"/></g>`,
		"fallback": "coolicons:table-plus-corner-duocolor-sharp",
	});
}

export default Component;
