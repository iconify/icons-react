import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/nc85dyfkh.css';
import '../../css/w/ws6kev9wf.css';
import '../../css/j/jb_w4wb5x.css';
import '../../css/j/jw2zf2bfy.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="nc85dyfkh"/><path class="ws6kev9wf"/><path class="jb_w4wb5x"/><path class="jw2zf2bfy"/><path class="muh2glplc"/></g>`,
		"fallback": "fmicon:repeat-circle-outline",
	});
}

export default Component;
