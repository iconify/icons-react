import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pl-t2mx8p.css';
import '../../css/x/x1ey7ubyz.css';
import '../../css/c/cr9-5cchk.css';
import '../../css/d/d3z3dc_ap.css';
import '../../css/g/gjn-bwnro.css';
import '../../css/n/ne9bbkb0n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGUkMzvbfX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pl-t2mx8p"/><path class="x1ey7ubyz"/><path class="cr9-5cchk"/><path class="d3z3dc_ap"/></mask><g mask="url(#SVGUkMzvbfX)"><path class="gjn-bwnro"/><path class="ne9bbkb0n"/></g></g>`,
		"fallback": "kineticons:pizza-filled",
	});
}

export default Component;
