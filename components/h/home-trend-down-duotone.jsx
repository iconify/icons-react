import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uvnfdmbmb.css';
import '../../css/f/f_e_u0buz.css';
import '../../css/w/w1wco2b2i.css';
import '../../css/s/s0xkzfb8z.css';
import '../../css/z/z3o0mcc2x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uvnfdmbmb"/><path class="f_e_u0buz"/></g><path class="w1wco2b2i"/><path class="s0xkzfb8z"/><path class="z3o0mcc2x"/></g>`,
		"fallback": "fmicon:home-trend-down-duotone",
	});
}

export default Component;
