import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wiupxcctn.css';
import '../../css/b/bfwgu9bjm.css';
import '../../css/c/c-pyrgbvn.css';
import '../../css/w/wz2_wbbgo.css';
import '../../css/d/d-r5mdgot.css';
import '../../css/y/yum4eqb1o.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wiupxcctn"/><path class="bfwgu9bjm"/><path class="c-pyrgbvn"/><path class="wz2_wbbgo"/><path class="d-r5mdgot"/><path class="yum4eqb1o"/></g>`,
		"fallback": "kineticons:bluetooth-connected-duotone",
	});
}

export default Component;
