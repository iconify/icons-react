import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/fji7q0bid.css';
import '../../css/i/igyc6ebsr.css';
import '../../css/v/vn9ay3b_g.css';
import '../../css/h/h1owttvcg.css';
import '../../css/k/kina3rqhe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="fji7q0bid"/><path class="igyc6ebsr"/></g><path class="vn9ay3b_g"/><path class="h1owttvcg"/><path class="kina3rqhe"/></g>`,
		"fallback": "fmicon:heart-search-duotone",
	});
}

export default Component;
