import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/s994z3b0d.css';
import '../../css/y/yw-dgs_nk.css';
import '../../css/v/vk8fbtbvl.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGnWOcGcip" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s994z3b0d"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="yw-dgs_nk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vk8fbtbvl"/></g></mask><rect mask="url(#SVGnWOcGcip)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-no-axes-gantt-filled",
	});
}

export default Component;
