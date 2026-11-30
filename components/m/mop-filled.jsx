import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/sn0131gve.css';
import '../../css/q/q7aq26bsy.css';
import '../../css/n/nx7-cfu7w.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG7IIdBemW" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sn0131gve"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q7aq26bsy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nx7-cfu7w"/></g></mask><rect mask="url(#SVG7IIdBemW)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:mop-filled",
	});
}

export default Component;
