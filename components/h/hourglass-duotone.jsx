import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/p3y8hobbx.css';
import '../../css/i/i6laxv5yq.css';
import '../../css/r/rpt6ytb6s.css';
import '../../css/g/gi7hj_blb.css';
import '../../css/z/zybis2bck.css';
import '../../css/r/ra3chl2vc.css';
import '../../css/w/wh9h-ni1y.css';
import '../../css/j/j0rl-mb3h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="p3y8hobbx"/><path class="i6laxv5yq"/><path class="rpt6ytb6s"/><path class="gi7hj_blb"/><path class="zybis2bck"/><path class="ra3chl2vc"/><path class="wh9h-ni1y"/><path class="j0rl-mb3h"/></g>`,
		"fallback": "kineticons:hourglass-duotone",
	});
}

export default Component;
