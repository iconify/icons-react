import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x7_x56b4n.css';
import '../../css/l/l_9qxwbaq.css';
import '../../css/l/lluzddczp.css';
import '../../css/g/gth98fb_g.css';
import '../../css/p/pcskw214t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGR19LMdAc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x7_x56b4n"/></mask><g mask="url(#SVGR19LMdAc)"><path class="l_9qxwbaq"/></g><path class="lluzddczp"/><path class="gth98fb_g"/><path class="pcskw214t"/></g>`,
		"fallback": "kineticons:mail-alert-filled",
	});
}

export default Component;
