import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a5ke_q-oc.css';
import '../../css/u/ufhyd-bxp.css';
import '../../css/d/dt6418bkh.css';
import '../../css/m/mupy2bbbv.css';
import '../../css/v/v2fdx_d9u.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="a5ke_q-oc wm-shadow"/><path class="ufhyd-bxp wm-shadow"/><path class="dt6418bkh"/><path class="mupy2bbbv"/><path class="v2fdx_d9u"/></g>`,
		"fallback": "withicons-brutal:grid-3x3",
	});
}

export default Component;
