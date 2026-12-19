import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/u2x349sbm.css';
import '../../css/i/i6xyasbfm.css';
import '../../css/y/y46gribru.css';
import '../../css/u/uai9p01jt.css';
import '../../css/h/hqr-g2blu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="u2x349sbm"/><path class="i6xyasbfm"/><path class="y46gribru"/></g><path class="uai9p01jt"/><path class="hqr-g2blu"/></g>`,
		"fallback": "fmicon:send-2-duotone",
	});
}

export default Component;
