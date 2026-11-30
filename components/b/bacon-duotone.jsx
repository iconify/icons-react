import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ivm9eqb2h.css';
import '../../css/t/tbqyr54_s.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ivm9eqb2h"/><path class="ivm9eqb2h"/><path class="tbqyr54_s"/></g>`,
		"fallback": "kineticons:bacon-duotone",
	});
}

export default Component;
