import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/j7fmnlb4r.css';
import '../../css/h/hrmsa1bod.css';
import '../../css/i/iftkq3bfk.css';
import '../../css/x/xw1g6uain.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="j7fmnlb4r"><path class="hrmsa1bod"/><path class="iftkq3bfk"/><path class="xw1g6uain"/></g>`,
		"fallback": "fmicon:twitch-twotone",
	});
}

export default Component;
