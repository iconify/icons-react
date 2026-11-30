import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/u/uzvndmb9v.css';
import '../../css/e/eflaqpsfg.css';
import '../../css/t/t3r5t_bvu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="uzvndmb9v"/><path class="eflaqpsfg"/><path class="t3r5t_bvu"/></g>`,
		"fallback": "kubai-line:paintbrush",
	});
}

export default Component;
