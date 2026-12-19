import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/e/ear1rg0hi.css';
import '../../css/s/s34rq93sw.css';
import '../../css/w/w0fgrbcdc.css';
import '../../css/d/dt8co8bay.css';
import '../../css/c/c_59ebbwm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ear1rg0hi"/><path class="s34rq93sw"/><path class="w0fgrbcdc"/><path class="dt8co8bay"/><path class="c_59ebbwm"/></g>`,
		"fallback": "fmicon:format-circle-bulk",
	});
}

export default Component;
