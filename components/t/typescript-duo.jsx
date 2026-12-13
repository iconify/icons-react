import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/t0j_ygkuh.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/c8996ubco.css';
import '../../css/o/opnvwcb_e.css';
import '../../css/q/q9n1-lbqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="secondary t0j_ygkuh"/><g class="dt0cm9dhy primary"><path class="c8996ubco"/><path class="opnvwcb_e"/><path class="q9n1-lbqv"/></g>`,
		"fallback": "iconaut:typescript-duo",
	});
}

export default Component;
