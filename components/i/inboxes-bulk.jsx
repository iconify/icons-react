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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.h-1y0gwwk {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m2.051 8.684l1-3c.127-.381.254-.763.396-1.139C3.883 3.391 4.577 2.001 6 2h12c1.423.001 2.117 1.391 2.553 2.545c.142.376.269.758.396 1.139l1 3A1 1 0 0 1 22 9v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a1 1 0 0 1 .051-.316");
}

.hhwq4lbex {
  d: path("M7 8c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 8.578 15.961 8 17 8h4a1 1 0 0 1 0 2h-4c-.468 0-.98.395-1.293.707C14.992 11.422 14.039 12 13 12h-2c-1.039 0-1.992-.578-2.707-1.293C7.98 10.395 7.468 10 7 10H3a1 1 0 0 1 0-2Zm0 6c1.039 0 1.992.578 2.707 1.293c.313.312.825.707 1.293.707h2c.468 0 .98-.395 1.293-.707C15.008 14.578 15.961 14 17 14h4a1 1 0 0 1 0 2h-4c-.468 0-.98.395-1.293.707C14.992 17.422 14.039 18 13 18h-2c-1.039 0-1.992-.578-2.707-1.293C7.98 16.395 7.468 16 7 16H3a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="h-1y0gwwk"/><path class="hhwq4lbex"/></g>`,
		"fallback": "coolicons:inboxes-bulk",
	});
}

export default Component;
