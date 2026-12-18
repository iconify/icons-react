import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h01tyzbfu.css';
import '../../css/t/t6ubzkb0q.css';
import '../../css/r/rtil_r3ug.css';
import '../../css/y/y80_e0xce.css';
import '../../css/q/q7j0vmh9z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="h01tyzbfu"><path class="t6ubzkb0q"/><path class="rtil_r3ug"/><path class="y80_e0xce"/><path class="q7j0vmh9z"/></g>`,
		"fallback": "biskit:more-square",
	});
}

export default Component;
