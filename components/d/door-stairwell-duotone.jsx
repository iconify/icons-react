import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8bk8_buj.css';
import '../../css/i/id1rasb0n.css';
import '../../css/r/rj84hvbyi.css';
import '../../css/v/vl1e3obhy.css';
import '../../css/w/w6yb3bcyd.css';
import '../../css/m/mbp_w6jfq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o8bk8_buj"/><path class="id1rasb0n"/><path class="rj84hvbyi"/><path class="vl1e3obhy"/><path class="w6yb3bcyd"/><path class="mbp_w6jfq"/></g>`,
		"fallback": "kineticons:door-stairwell-duotone",
	});
}

export default Component;
