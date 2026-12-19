import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/r/ryznnu6ph.css';
import '../../css/j/jvw__tbze.css';
import '../../css/o/o650u-b3k.css';
import '../../css/y/y1_0llbmz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ryznnu6ph"/><path class="jvw__tbze"/></g><path class="o650u-b3k"/><path class="y1_0llbmz"/></g>`,
		"fallback": "fmicon:ticket-duotone",
	});
}

export default Component;
