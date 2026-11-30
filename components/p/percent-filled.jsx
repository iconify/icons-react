import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/ey1undbcc.css';
import '../../css/l/lq_r5acjw.css';
import '../../css/w/wpkjvwb5c.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGf1mFMbIR" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ey1undbcc"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lq_r5acjw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wpkjvwb5c"/></g></mask><rect mask="url(#SVGf1mFMbIR)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:percent-filled",
	});
}

export default Component;
