import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/k/ksai72zoa.css';
import '../../css/o/oakk4fbrw.css';
import '../../css/k/kljc1h33o.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPPr3DcFy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ksai72zoa"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="oakk4fbrw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kljc1h33o"/></g></mask><rect mask="url(#SVGPPr3DcFy)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:utensils-filled",
	});
}

export default Component;
