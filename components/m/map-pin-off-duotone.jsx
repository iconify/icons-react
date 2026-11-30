import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ub_xj_1oc.css';
import '../../css/x/x2fjf5bej.css';
import '../../css/m/mw_j2glck.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/f/ffa2gdbkh.css';
import '../../css/i/if7ik_bjn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ub_xj_1oc"/><path class="x2fjf5bej"/><path class="mw_j2glck"/><path class="sxs-rfblv"/><path class="ffa2gdbkh"/><path class="if7ik_bjn"/></g>`,
		"fallback": "kineticons:map-pin-off-duotone",
	});
}

export default Component;
