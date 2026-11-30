import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/d/d-r5mdgot.css';
import '../../css/y/yum4eqb1o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTWBk8K4g" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wz2_wbbgo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d-r5mdgot"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yum4eqb1o"/></g></mask><rect mask="url(#SVGTWBk8K4g)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bluetooth-connected-filled",
	});
}

export default Component;
