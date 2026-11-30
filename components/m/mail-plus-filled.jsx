import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x7_x56b4n.css';
import '../../css/s/sf240xbqz.css';
import '../../css/m/mbz4duvjr.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/t/td9izue3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGR19LMdAc" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x7_x56b4n"/></mask><g mask="url(#SVGR19LMdAc)"><path class="sf240xbqz"/></g><path class="mbz4duvjr"/><path class="z6lc7cbhb"/><path class="td9izue3p"/></g>`,
		"fallback": "kineticons:mail-plus-filled",
	});
}

export default Component;
