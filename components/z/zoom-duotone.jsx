import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/l/l0il4vbdd.css';
import '../../css/i/i5w1ujbrt.css';
import '../../css/x/x_eux_b8y.css';
import '../../css/s/s7a63zbrl.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path clip-rule="evenodd" class="l0il4vbdd"/><path clip-rule="evenodd" class="i5w1ujbrt"/></g><path class="x_eux_b8y"/><path class="s7a63zbrl"/><path class="e-ycsdbhc"/></g>`,
		"fallback": "fmicon:zoom-duotone",
	});
}

export default Component;
