import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/i/it49pibhi.css';
import '../../css/i/i_r0_rvtt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/q/q-31pobbi.css';
import '../../css/w/wlnpkzbea.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGFMkAGcyn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="it49pibhi"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="i_r0_rvtt"/></g><g mask="url(#SVGFMkAGcyn)"><path class="sxs-rfblv"/></g><path class="q-31pobbi"/><path class="wlnpkzbea"/></g>`,
		"fallback": "kineticons:message-off-filled",
	});
}

export default Component;
