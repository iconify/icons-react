import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rhmluablu.css';
import '../../css/c/cxeulgbbs.css';
import '../../css/k/kel0l9x7o.css';
import '../../css/i/i4m0jq43z.css';
import '../../css/h/hc4c1dbcn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGznTHUdoY" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rhmluablu"/><path class="cxeulgbbs"/><path class="kel0l9x7o"/></mask><g mask="url(#SVGznTHUdoY)"><path class="i4m0jq43z"/><path class="hc4c1dbcn"/></g></g>`,
		"fallback": "kineticons:citrus-filled",
	});
}

export default Component;
