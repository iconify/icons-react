import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/eu9kkgbdm.css';
import '../../css/u/u8rsxm5qj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="eu9kkgbdm"/><path class="u8rsxm5qj"/></g>`,
		"fallback": "kineticons:line-dot-left-horizontal",
	});
}

export default Component;
