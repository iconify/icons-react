import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/v3p8sabck.css';
import '../../css/w/w5ollsbrs.css';
import '../../css/o/oywcjybjr.css';
import '../../css/a/a3p3dhj4z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="v3p8sabck"/><path class="w5ollsbrs"/></g><path class="oywcjybjr"/><path class="a3p3dhj4z"/></g>`,
		"fallback": "fmicon:text-bold-duotone",
	});
}

export default Component;
