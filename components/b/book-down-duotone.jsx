import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/c/cnjh1eb5e.css';
import '../../css/o/ot8yzyb7e.css';
import '../../css/w/w0bttybli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="cnjh1eb5e"/><path class="ot8yzyb7e"/><path class="w0bttybli"/></g>`,
		"fallback": "kineticons:book-down-duotone",
	});
}

export default Component;
