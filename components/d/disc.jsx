import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/d/dlkt7j5jj.css';
import '../../css/y/y_l2wyb_w.css';
import '../../css/j/j2q4uebmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="dlkt7j5jj"/><path class="y_l2wyb_w"/><path class="j2q4uebmg"/></g>`,
		"fallback": "kubai-line:disc",
	});
}

export default Component;
