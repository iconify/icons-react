import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s37qc2b5i.css';
import '../../css/i/if5ak5nun.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/b/br0c-hbnh.css';
import '../../css/e/exz66sbgl.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s37qc2b5i"/><path class="if5ak5nun"/><path class="e4huvq9ck"/></g><path class="br0c-hbnh"/><path class="exz66sbgl"/><path class="nj5_1jday"/></g>`,
		"fallback": "fmicon:shield-slash-duotone",
	});
}

export default Component;
