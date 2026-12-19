import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mv6x7kkdn.css';
import '../../css/u/u2qjvub3w.css';
import '../../css/f/fywerktmz.css';
import '../../css/g/gfj0f2b2z.css';
import '../../css/r/rjuq8kb2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path clip-rule="evenodd" class="mv6x7kkdn"/><path clip-rule="evenodd" class="u2qjvub3w"/><path class="fywerktmz"/><path class="gfj0f2b2z"/><path class="rjuq8kb2g"/></g>`,
		"fallback": "fmicon:calendar-3-bulk",
	});
}

export default Component;
