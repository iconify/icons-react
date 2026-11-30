import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jkka-vwvt.css';
import '../../css/b/bv72su-ri.css';
import '../../css/m/m273tnxow.css';
import '../../css/m/mpodthx0n.css';
import '../../css/p/p_6q8xbkn.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGLXh1CdrE" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jkka-vwvt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bv72su-ri"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m273tnxow"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mpodthx0n"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="p_6q8xbkn"/></g></mask><rect mask="url(#SVGLXh1CdrE)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:list-start-filled",
	});
}

export default Component;
