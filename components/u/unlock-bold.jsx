import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mhgqvvb8t.css';
import '../../css/h/h4m1uibtm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mhgqvvb8t"/><path class="h4m1uibtm"/></g>`,
		"fallback": "fmicon:unlock-bold",
	});
}

export default Component;
