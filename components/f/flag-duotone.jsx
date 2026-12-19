import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/q/qhbftzb8h.css';
import '../../css/l/l9mznrgdu.css';
import '../../css/k/k4u8ilbpe.css';
import '../../css/d/d27sdu8vl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="qhbftzb8h"/><path class="l9mznrgdu"/></g><path class="k4u8ilbpe"/><path class="d27sdu8vl"/></g>`,
		"fallback": "fmicon:flag-duotone",
	});
}

export default Component;
