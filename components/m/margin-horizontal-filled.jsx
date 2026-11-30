import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/f/fhbl5kbmk.css';
import '../../css/u/uw5kuce7r.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZZjg7c7S" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="si1p-b0_j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fhbl5kbmk"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uw5kuce7r"/></g></mask><rect mask="url(#SVGZZjg7c7S)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:margin-horizontal-filled",
	});
}

export default Component;
