import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/vts8luguz.css';
import '../../css/b/bdh_yppki.css';
import '../../css/v/vc--wpv5i.css';
import '../../css/a/ackqa5buo.css';
import '../../css/n/ninadedpx.css';
import '../../css/q/q15nijbde.css';
import '../../css/x/xystkc9-o.css';
import '../../css/n/nr48epapc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGO8jiNeNl" x1="2.01" x2="13" y1="2" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset=".3" class="vts8luguz"/><stop offset="1" class="bdh_yppki"/></linearGradient><linearGradient id="SVGTaNhmciT" x1="0" x2="0" y1=".45" y2="13.31" gradientUnits="userSpaceOnUse"><stop offset=".25" class="vc--wpv5i"/><stop offset="1" class="ackqa5buo"/></linearGradient></defs><path class="ninadedpx"/><path fill="url(#SVGO8jiNeNl)" class="q15nijbde wm-shine"/><path class="wm-deco xystkc9-o"/><path fill="url(#SVGTaNhmciT)" class="nr48epapc wm-deco"/></g>`,
		"fallback": "withicons-christmas:arrow-big-down",
	});
}

export default Component;
