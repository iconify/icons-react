import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_tmrxbkw.css';
import '../../css/f/fjsxolbjs.css';
import '../../css/n/n49tz-bpu.css';
import '../../css/y/ylw0nob7l.css';
import '../../css/y/y-etzefkh.css';
import '../../css/e/eunvl0gnt.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_tmrxbkw"/><path class="fjsxolbjs"/><path class="n49tz-bpu"/><path class="ylw0nob7l"/><path class="y-etzefkh"/><path class="eunvl0gnt"/></g>`,
		"fallback": "fmicon:gemini-2-outline",
	});
}

export default Component;
