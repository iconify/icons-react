import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/s9nmekbvz.css';
import '../../css/j/jlvwmsh4c.css';
import '../../css/v/v8o7sffoa.css';
import '../../css/z/zvx8lwbrt.css';
import '../../css/q/q2le8fy7h.css';
import '../../css/e/e8l8y5bzl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="s9nmekbvz"><path class="jlvwmsh4c wm-deco"/><path class="v8o7sffoa wm-deco"/><path class="wm-k zvx8lwbrt"/><path class="q2le8fy7h wm-k"/><path class="e8l8y5bzl wm-k"/></g>`,
		"fallback": "withicons:hand-metal-blueprint",
	});
}

export default Component;
