import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/c/cmb7dmbhv.css';
import '../../css/l/lzwfq14fm.css';
import '../../css/o/olqp5-9mh.css';
import '../../css/y/yu4xm_znn.css';
import '../../css/q/q7afd3b7j.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGM9gl6cnZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="cmb7dmbhv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lzwfq14fm"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="olqp5-9mh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yu4xm_znn"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q7afd3b7j"/></g></mask><rect mask="url(#SVGM9gl6cnZ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pilcrow-right-filled",
	});
}

export default Component;
