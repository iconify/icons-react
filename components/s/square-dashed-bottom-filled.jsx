import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/a/a14rjhbhb.css';
import '../../css/p/pa_4e3bgz.css';
import '../../css/m/mcy1d9ynx.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGv5LUbbzx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="a14rjhbhb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pa_4e3bgz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mcy1d9ynx"/></g></mask><rect mask="url(#SVGv5LUbbzx)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:square-dashed-bottom-filled",
	});
}

export default Component;
