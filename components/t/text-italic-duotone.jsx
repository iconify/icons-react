import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/b/bdjf2rcbs.css';
import '../../css/y/yta5jibvp.css';
import '../../css/v/vchlkmbfe.css';
import '../../css/l/lqg333bkl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="bdjf2rcbs"/></g><path class="yta5jibvp"/><path class="vchlkmbfe"/><path class="lqg333bkl"/></g>`,
		"fallback": "fmicon:text-italic-duotone",
	});
}

export default Component;
