import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/audkxyycj.css';
import '../../css/m/mkdhgjzem.css';
import '../../css/o/oj9x4eb5z.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQnuMcbZF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="audkxyycj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mkdhgjzem"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oj9x4eb5z"/></g></mask><rect mask="url(#SVGQnuMcbZF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-down-line-filled",
	});
}

export default Component;
