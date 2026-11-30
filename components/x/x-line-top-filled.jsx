import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xnwp-xx6w.css';
import '../../css/m/mv9lg_b2e.css';
import '../../css/i/ij94u5hvu.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2McaQdrT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xnwp-xx6w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mv9lg_b2e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ij94u5hvu"/></g></mask><rect mask="url(#SVG2McaQdrT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:x-line-top-filled",
	});
}

export default Component;
