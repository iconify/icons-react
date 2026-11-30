import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wpwiclncb.css';
import '../../css/g/gvmte8b4i.css';
import '../../css/h/h33eu2b8x.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGUfr1ymny" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wpwiclncb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gvmte8b4i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h33eu2b8x"/></g></mask><rect mask="url(#SVGUfr1ymny)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:lamp-wall-down-filled",
	});
}

export default Component;
