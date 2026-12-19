import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/h/h_l_minsn.css';
import '../../css/b/bb78nkbrb.css';
import '../../css/s/shlnr1b3d.css';
import '../../css/k/kp3fvhbvq.css';
import '../../css/m/mklxx5boy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="h_l_minsn"/><path class="bb78nkbrb"/><path class="shlnr1b3d"/><path class="kp3fvhbvq"/><path class="mklxx5boy"/></g>`,
		"fallback": "fmicon:trash-outline",
	});
}

export default Component;
