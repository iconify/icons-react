import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8e_38b2k.css';
import '../../css/n/n6fizubqr.css';
import '../../css/w/wnj1er6uc.css';
import '../../css/u/uzga3ib4v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="o8e_38b2k"/><path class="n6fizubqr"/><path class="wnj1er6uc"/><path class="uzga3ib4v"/></g>`,
		"fallback": "kineticons:fast-forward-filled",
	});
}

export default Component;
