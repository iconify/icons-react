import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/c/cyvz55oxv.css';
import '../../css/s/s_m2vr-5j.css';
import '../../css/y/y-z0q0jdy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="cyvz55oxv"/><path class="s_m2vr-5j"/></g><path class="y-z0q0jdy"/></g>`,
		"fallback": "fmicon:arrow-down-duotone",
	});
}

export default Component;
