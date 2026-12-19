import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/e3--csbus.css';
import '../../css/q/q9_m3jb2i.css';
import '../../css/q/q7_3gel7a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="e3--csbus"/><path class="q9_m3jb2i"/><path class="q7_3gel7a"/></g>`,
		"fallback": "fmicon:battery-charging-bulk",
	});
}

export default Component;
