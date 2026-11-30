import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/ghrc1mgmz.css';
import '../../css/v/vn6-di86m.css';
import '../../css/u/uahg1s4xh.css';
import '../../css/p/p58qol71k.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGiwQX1cmC" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ghrc1mgmz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vn6-di86m"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uahg1s4xh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p58qol71k"/></g></mask><rect mask="url(#SVGiwQX1cmC)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrow-left-right-filled",
	});
}

export default Component;
