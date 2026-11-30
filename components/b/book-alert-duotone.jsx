import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/oaqm0ub5a.css';
import '../../css/c/cg_f7zb2j.css';
import '../../css/u/u0f6w1z_e.css';
import '../../css/o/ot8yzyb7e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="oaqm0ub5a"/><path class="cg_f7zb2j"/><path class="u0f6w1z_e"/><path class="ot8yzyb7e"/></g>`,
		"fallback": "kineticons:book-alert-duotone",
	});
}

export default Component;
