import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/s5lnm6mxp.css';
import '../../css/u/ux1-80_le.css';
import '../../css/s/szbcvpbse.css';
import '../../css/p/p7rlv97vz.css';
import '../../css/n/nejy2dbuv.css';
import '../../css/a/axpk68-xk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="s5lnm6mxp"/><path class="ux1-80_le"/><path class="szbcvpbse"/><path class="p7rlv97vz"/><path class="nejy2dbuv"/><path class="axpk68-xk"/></g>`,
		"fallback": "fmicon:buildings-2-outline",
	});
}

export default Component;
