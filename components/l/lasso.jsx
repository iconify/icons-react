import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kcahvibiq.css';
import '../../css/h/hyn_a-swc.css';
import '../../css/o/ox0db9bhc.css';
import '../../css/z/zrsrwhbnl.css';
import '../../css/m/m0uqx9t4f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="kcahvibiq wm-shadow"/><path class="hyn_a-swc"/><path class="ox0db9bhc"/><path class="wm-shine zrsrwhbnl"/><path class="m0uqx9t4f"/></g>`,
		"fallback": "withicons-retro:lasso",
	});
}

export default Component;
