import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vtefbob7f.css';
import '../../css/j/jzkov3n1x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGEbrVPVBB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vtefbob7f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jzkov3n1x"/></g></mask><rect mask="url(#SVGEbrVPVBB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:line-dot-right-horizontal-filled",
	});
}

export default Component;
