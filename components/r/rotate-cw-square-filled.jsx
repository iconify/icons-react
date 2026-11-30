import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/o9f4k62_x.css';
import '../../css/s/s4io2fpql.css';
import '../../css/k/kdd0ltbfg.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG9LJ0lMIP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="o9f4k62_x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s4io2fpql"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kdd0ltbfg"/></g></mask><rect mask="url(#SVG9LJ0lMIP)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rotate-cw-square-filled",
	});
}

export default Component;
