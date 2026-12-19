import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ekis3tbxk.css';
import '../../css/q/qzm6hxb2h.css';
import '../../css/q/q5orii75a.css';
import '../../css/j/jfoy63bxk.css';
import '../../css/d/d5dwebc9s.css';
import '../../css/o/on4yg878p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ekis3tbxk"/><path class="qzm6hxb2h"/><path class="q5orii75a"/></g><path class="jfoy63bxk"/><path class="d5dwebc9s"/><path class="on4yg878p"/></g>`,
		"fallback": "fmicon:pause-circle-duotone",
	});
}

export default Component;
