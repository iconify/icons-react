import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/a/aft-47bon.css';
import '../../css/v/vgr31cc-t.css';
import '../../css/m/mpkx_peku.css';
import '../../css/h/hh8x6woxl.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGoGiFHeQK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="uo2gp_b6b"/></mask><mask id="SVGHeNifdqg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="aft-47bon"/></mask><g mask="url(#SVGoGiFHeQK)"><path class="vgr31cc-t"/></g><path class="mpkx_peku"/><path class="hh8x6woxl"/><g mask="url(#SVGHeNifdqg)"><path class="sxs-rfblv"/></g></g>`,
		"fallback": "kineticons:heart-off-filled",
	});
}

export default Component;
