import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/h/hj36-8uct.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/e/e8bfhgd3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="hj36-8uct"/></g><path class="g7faa2bnd"/><path class="e8bfhgd3v"/></g>`,
		"fallback": "fmicon:arrow-square-up-duotone",
	});
}

export default Component;
