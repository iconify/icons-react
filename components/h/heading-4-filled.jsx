import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/f/f__nic5ty.css';
import '../../css/f/fui3tvtyr.css';
import '../../css/l/ln2xwbcsy.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGaEk4kdPE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f__nic5ty"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fui3tvtyr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ln2xwbcsy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w6105m-jv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="slv365_-o"/></g></mask><rect mask="url(#SVGaEk4kdPE)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:heading-4-filled",
	});
}

export default Component;
