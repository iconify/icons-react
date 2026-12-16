import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/j/j0iqdwlke.css';
import '../../css/l/lpigl5brg.css';
import '../../css/f/f_epjrybh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="j0iqdwlke wm-shadow"/><path class="lpigl5brg wm-shadow"/><path class="f_epjrybh"/></g>`,
		"fallback": "withicons-brutal:person-walking",
	});
}

export default Component;
