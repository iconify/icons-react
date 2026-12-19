import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k5u3jhb1n.css';
import '../../css/f/fakp21b4h.css';
import '../../css/i/ib2zxgbdj.css';
import '../../css/w/wwhu1ubmv.css';
import '../../css/q/q1ufe8i8v.css';
import '../../css/u/ujlc04vui.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k5u3jhb1n"/><path class="fakp21b4h"/></g><path class="ib2zxgbdj"/><path class="wwhu1ubmv"/><path class="q1ufe8i8v"/><path class="ujlc04vui"/></g>`,
		"fallback": "fmicon:airpod-duotone",
	});
}

export default Component;
