import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/aa32ojndj.css';
import '../../css/a/ahr4shbiy.css';
import '../../css/v/valjopeza.css';
import '../../css/n/nbxcc1b3y.css';
import '../../css/t/tdpfq3p7n.css';
import '../../css/p/pm7ea1b_q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="aa32ojndj wm-shadow"/><path class="ahr4shbiy wm-shadow"/><path class="valjopeza"/><path class="nbxcc1b3y"/><path class="tdpfq3p7n"/><path class="pm7ea1b_q wm-s"/></g>`,
		"fallback": "withicons-brutal:cloud-moon-rain",
	});
}

export default Component;
