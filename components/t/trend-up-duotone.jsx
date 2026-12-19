import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/h/hcsrqbipr.css';
import '../../css/m/mm_brszec.css';
import '../../css/i/ispprgbqj.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="hcsrqbipr"/></g><path class="mm_brszec"/><path class="ispprgbqj"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:trend-up-duotone",
	});
}

export default Component;
