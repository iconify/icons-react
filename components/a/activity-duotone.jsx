import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/j/j3jrbbbts.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/e/e6p61ketm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="j3jrbbbts"/></g><path class="g7faa2bnd"/><path class="e6p61ketm"/></g>`,
		"fallback": "fmicon:activity-duotone",
	});
}

export default Component;
