import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gy81c_bze.css';
import '../../css/s/sxdqr3bbx.css';
import '../../css/e/e4h2q8xzs.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGfMmcbcPh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gy81c_bze"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="sxdqr3bbx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e4h2q8xzs"/></g></mask><rect mask="url(#SVGfMmcbcPh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:code-xml-filled",
	});
}

export default Component;
