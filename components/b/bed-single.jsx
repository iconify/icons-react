import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/l/l8pgqjbbp.css';
import '../../css/d/d4mid6bcb.css';
import '../../css/h/h4_m7v_pf.css';
import '../../css/a/aigig0bke.css';
import '../../css/k/k7n_g2ait.css';
import '../../css/g/g9pnypbwz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="l8pgqjbbp wm-shadow"/><path class="d4mid6bcb wm-shadow"/><path class="h4_m7v_pf"/><path class="aigig0bke"/><path class="k7n_g2ait"/><path class="g9pnypbwz"/></g>`,
		"fallback": "withicons-brutal:bed-single",
	});
}

export default Component;
