import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/p_sxb7b4d.css';
import '../../css/c/ct9fjff7x.css';
import '../../css/m/mj791pb3e.css';
import '../../css/y/yp_p0rbko.css';
import '../../css/j/j0qvgcrqt.css';
import '../../css/r/rsyt0_bol.css';
import '../../css/b/bpjksdbes.css';
import '../../css/w/wpme-du2i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="p_sxb7b4d wm-k"/><path class="ct9fjff7x wm-deco"/><path class="mj791pb3e wm-k"/><path class="wm-k yp_p0rbko"/><path class="j0qvgcrqt wm-shadow"/><path class="rsyt0_bol wm-shine"/><path class="bpjksdbes wm-shine"/><path class="wm-shine wpme-du2i"/></g>`,
		"fallback": "withicons-valentine:message-square-heart",
	});
}

export default Component;
