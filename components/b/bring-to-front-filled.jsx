import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/wetoe6pcg.css';
import '../../css/u/ul4rshbth.css';
import '../../css/p/pc_oi3nvv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGgY4sTbUU" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wetoe6pcg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ul4rshbth"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pc_oi3nvv"/></g></mask><rect mask="url(#SVGgY4sTbUU)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:bring-to-front-filled",
	});
}

export default Component;
