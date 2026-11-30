import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/s/sh-rzgbvs.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="sh-rzgbvs"/><path class="ot8yzyb7e"/><path class="sh-rzgbvs"/></g>`,
		"fallback": "kineticons:book-heart-duotone",
	});
}

export default Component;
