import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rangtriwg.css';
import '../../css/w/wif0ilbvq.css';
import '../../css/l/l4m32nbuu.css';
import '../../css/q/qkyfnnbsc.css';
import '../../css/c/cjm1etbdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGhioigzqG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rangtriwg"/><path class="wif0ilbvq"/></mask><g mask="url(#SVGhioigzqG)"><path class="l4m32nbuu"/><path class="qkyfnnbsc"/></g><path class="cjm1etbdq"/></g>`,
		"fallback": "kineticons:turntable-filled",
	});
}

export default Component;
