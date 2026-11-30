import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/a7uedbc4n.css';
import '../../css/i/iup9trbmr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="a7uedbc4n"/><path class="a7uedbc4n"/><path class="iup9trbmr"/></g>`,
		"fallback": "kineticons:mouse-duotone",
	});
}

export default Component;
