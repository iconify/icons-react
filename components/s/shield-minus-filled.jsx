import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s362dq5iy.css';
import '../../css/l/l0sdepzth.css';
import '../../css/e/ezzhmbj5r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGauwQsbzp" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s362dq5iy"/></mask><g mask="url(#SVGauwQsbzp)"><path class="l0sdepzth"/><path class="ezzhmbj5r"/></g></g>`,
		"fallback": "kineticons:shield-minus-filled",
	});
}

export default Component;
