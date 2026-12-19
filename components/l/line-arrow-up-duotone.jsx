import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kqa4nvb3l.css';
import '../../css/c/ca2d0ib_j.css';
import '../../css/i/ik6y5pbcr.css';
import '../../css/y/yz2ke49tj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kqa4nvb3l"/><path class="ca2d0ib_j"/></g><path class="ik6y5pbcr"/><path class="yz2ke49tj"/></g>`,
		"fallback": "fmicon:line-arrow-up-duotone",
	});
}

export default Component;
