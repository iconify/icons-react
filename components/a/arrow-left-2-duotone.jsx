import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w_s0mfbjv.css';
import '../../css/m/m1wlphh3g.css';
import '../../css/r/rpqlxmb3u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w_s0mfbjv"/><path class="m1wlphh3g"/></g><path class="rpqlxmb3u"/></g>`,
		"fallback": "fmicon:arrow-left-2-duotone",
	});
}

export default Component;
