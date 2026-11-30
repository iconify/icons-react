import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/lpp7r-fqi.css';
import '../../css/h/hu_nst-ga.css';
import '../../css/d/dq9z3sbtp.css';
import '../../css/y/y9rv5wb1u.css';
import '../../css/w/wl2csfkfw.css';
import '../../css/q/qtf_x_bmb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="lpp7r-fqi"/><path class="hu_nst-ga"/><path class="lpp7r-fqi"/><path class="dq9z3sbtp"/><path class="y9rv5wb1u"/><path class="wl2csfkfw"/><path class="qtf_x_bmb"/><path class="hu_nst-ga"/></g>`,
		"fallback": "kineticons:bone-fracture-duotone",
	});
}

export default Component;
