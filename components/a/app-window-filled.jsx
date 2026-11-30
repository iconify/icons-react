import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oql6f9vpd.css';
import '../../css/e/e0039vblj.css';
import '../../css/z/zhtia34gq.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGBvdR0byO" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oql6f9vpd"/><path class="e0039vblj"/><path class="zhtia34gq"/></mask><g mask="url(#SVGBvdR0byO)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g></g>`,
		"fallback": "kineticons:app-window-filled",
	});
}

export default Component;
