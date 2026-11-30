import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/l/l_9_psbce.css';
import '../../css/d/d56_pbcee.css';
import '../../css/x/xslfg2evh.css';
import '../../css/r/rjrs_5bsc.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG77gVQdpI" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="si1p-b0_j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l_9_psbce"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d56_pbcee"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xslfg2evh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rjrs_5bsc"/></g></mask><rect mask="url(#SVG77gVQdpI)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:margin-filled",
	});
}

export default Component;
