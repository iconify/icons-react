import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/u_ifhxh0q.css';
import '../../css/m/m-ljvxy2x.css';
import '../../css/e/ek97b92by.css';
import '../../css/j/jihkmta3c.css';
import '../../css/q/qtr4db1jn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGp0ynydUy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="u_ifhxh0q"/></mask><g mask="url(#SVGp0ynydUy)"><path class="m-ljvxy2x"/><path class="ek97b92by"/><path class="jihkmta3c"/></g><path class="qtr4db1jn"/></g>`,
		"fallback": "kineticons:tube-lotion-filled",
	});
}

export default Component;
