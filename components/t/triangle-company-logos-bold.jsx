import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ublt9kb1d.css';
import '../../css/o/o4bzg1bsh.css';
import '../../css/e/e_z8tccin.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ublt9kb1d"/><path class="o4bzg1bsh"/><path class="e_z8tccin"/></g>`,
		"fallback": "fmicon:triangle-company-logos-bold",
	});
}

export default Component;
