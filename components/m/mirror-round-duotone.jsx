import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vmk7neyay.css';
import '../../css/j/ju7v7klts.css';
import '../../css/o/oiu-3i4pj.css';
import '../../css/y/y6y_ajbni.css';
import '../../css/u/uadefenvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="vmk7neyay"/><path class="ju7v7klts"/><path class="oiu-3i4pj"/><path class="y6y_ajbni"/><path class="uadefenvd"/><path class="vmk7neyay"/></g>`,
		"fallback": "kineticons:mirror-round-duotone",
	});
}

export default Component;
