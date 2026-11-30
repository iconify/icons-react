import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rjlcubcde.css';
import '../../css/m/m90od6btc.css';
import '../../css/b/bxqmeyb8o.css';
import '../../css/h/h9fxqnban.css';
import '../../css/n/nygjyxbhl.css';
import '../../css/n/nbdyt7bjh.css';
import '../../css/t/tack_ob7q.css';
import '../../css/f/fmma7fifq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rjlcubcde"/><path class="m90od6btc"/><path class="bxqmeyb8o"/><path class="h9fxqnban"/><path class="nygjyxbhl"/><path class="nbdyt7bjh"/><path class="tack_ob7q"/><path class="fmma7fifq"/></g>`,
		"fallback": "kineticons:signpost-big-duotone",
	});
}

export default Component;
