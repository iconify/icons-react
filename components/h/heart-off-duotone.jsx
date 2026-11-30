import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/resclzqco.css';
import '../../css/m/mpkx_peku.css';
import '../../css/h/hh8x6woxl.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="resclzqco"/><path class="mpkx_peku"/><path class="hh8x6woxl"/><path class="sxs-rfblv"/></g>`,
		"fallback": "kineticons:heart-off-duotone",
	});
}

export default Component;
