import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/y/ypykr48yq.css';
import '../../css/d/d5t4g0b0x.css';
import '../../css/e/eabgzzhbl.css';
import '../../css/w/wzbtc512b.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOs7a8brn" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ypykr48yq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d5t4g0b0x"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eabgzzhbl"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wzbtc512b"/></g></mask><rect mask="url(#SVGOs7a8brn)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:radius-filled",
	});
}

export default Component;
