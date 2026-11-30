import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/t/td9izue3p.css';
import '../../css/u/uilgr-blv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1WoDYcjF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l1f8f8wpk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="td9izue3p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uilgr-blv"/></g></mask><rect mask="url(#SVG1WoDYcjF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:grid-2x2-plus-filled",
	});
}

export default Component;
