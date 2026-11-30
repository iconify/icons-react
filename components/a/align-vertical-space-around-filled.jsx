import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/j_tq7ihva.css';
import '../../css/k/kd3xb_bfg.css';
import '../../css/r/rehtr8bfx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGpQIvKdfG" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="j_tq7ihva"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kd3xb_bfg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rehtr8bfx"/></g></mask><rect mask="url(#SVGpQIvKdfG)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:align-vertical-space-around-filled",
	});
}

export default Component;
