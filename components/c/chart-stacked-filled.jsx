import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/i/ix_4okhwy.css';
import '../../css/k/kh7cc_8yw.css';
import '../../css/v/vajax-0mf.css';
import '../../css/m/mbmr6rovb.css';
import '../../css/i/idiyalb8h.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGVrgbBbkh" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ix_4okhwy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kh7cc_8yw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mbmr6rovb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="idiyalb8h"/></g></mask><rect mask="url(#SVGVrgbBbkh)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-stacked-filled",
	});
}

export default Component;
