import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gr_fkb-md.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e35h1c2wu.css';
import '../../css/c/cjx71ielf.css';
import '../../css/q/q9n1-lbqv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gr_fkb-md secondary"/><g class="dt0cm9dhy primary"><path class="e35h1c2wu"/><path class="cjx71ielf"/><path class="q9n1-lbqv"/></g>`,
		"fallback": "iconaut:javascript-duo",
	});
}

export default Component;
