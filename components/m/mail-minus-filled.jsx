import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x7_x56b4n.css';
import '../../css/w/w5xnbdbpa.css';
import '../../css/r/r9-8m60qe.css';
import '../../css/t/td9izue3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGR19LMdAc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x7_x56b4n"/></mask><g mask="url(#SVGR19LMdAc)"><path class="w5xnbdbpa"/></g><path class="r9-8m60qe"/><path class="td9izue3p"/></g>`,
		"fallback": "kineticons:mail-minus-filled",
	});
}

export default Component;
