import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/m/m9o1q6bzg.css';
import '../../css/i/ikmuwdbfh.css';
import '../../css/u/u6-m2sbky.css';
import '../../css/w/wcq1-2boe.css';
import '../../css/h/hw1tmeb6v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="m9o1q6bzg"/><path class="ikmuwdbfh"/></g><path class="u6-m2sbky"/><path class="wcq1-2boe"/><path class="hw1tmeb6v"/></g>`,
		"fallback": "fmicon:logout-duotone",
	});
}

export default Component;
