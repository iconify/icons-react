import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/z/z0gjkpbis.css';
import '../../css/e/e3wulhx1w.css';
import '../../css/c/cfntecb1b.css';
import '../../css/i/iz-nezb7c.css';
import '../../css/z/zp2yg4bag.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="z0gjkpbis"/><path class="e3wulhx1w"/><path class="cfntecb1b"/><path class="iz-nezb7c"/><path class="zp2yg4bag"/></g>`,
		"fallback": "fmicon:ui8",
	});
}

export default Component;
