import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hv94wbb5d.css';
import '../../css/o/ocp1bobua.css';
import '../../css/w/wx6bmbblq.css';
import '../../css/q/qh9z1-g-d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hv94wbb5d"/><path class="ocp1bobua"/></g><path class="wx6bmbblq"/><path class="qh9z1-g-d"/></g>`,
		"fallback": "fmicon:profile-duotone",
	});
}

export default Component;
