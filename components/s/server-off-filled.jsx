import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/l/l_v3mer7v.css';
import '../../css/m/mz0czxo4o.css';
import '../../css/x/xds9fdcqb.css';
import '../../css/j/j0-8xwbxi.css';
import '../../css/l/l41sk1e0b.css';
import '../../css/r/r5bwywbrr.css';
import '../../css/u/uzb9d0bxe.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZXqMhcmB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="l_v3mer7v"/></mask><g mask="url(#SVGZXqMhcmB)"><path class="mz0czxo4o"/><path class="xds9fdcqb"/><path class="j0-8xwbxi"/><path class="l41sk1e0b"/></g><path class="r5bwywbrr"/><path class="uzb9d0bxe"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:server-off-filled",
	});
}

export default Component;
