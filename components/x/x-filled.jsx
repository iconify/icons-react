import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jgivm2ram.css';
import '../../css/h/hxor6ub5e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGSYMjQBUa" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jgivm2ram"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hxor6ub5e"/></g></mask><rect mask="url(#SVGSYMjQBUa)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:x-filled",
	});
}

export default Component;
