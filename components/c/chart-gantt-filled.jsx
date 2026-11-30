import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/e/e1ir8zbep.css';
import '../../css/c/c523ogurv.css';
import '../../css/v/vajax-0mf.css';
import '../../css/z/zzkl9_5_s.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGsvBcLcpB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="e1ir8zbep"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="c523ogurv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zzkl9_5_s"/></g></mask><rect mask="url(#SVGsvBcLcpB)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-gantt-filled",
	});
}

export default Component;
