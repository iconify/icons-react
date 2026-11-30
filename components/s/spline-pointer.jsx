import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kds6ckbfv.css';
import '../../css/g/g51a74clx.css';
import '../../css/o/oekaspybu.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="kds6ckbfv"/><path class="g51a74clx"/><path class="oekaspybu"/></g>`,
		"fallback": "kubai-line:spline-pointer",
	});
}

export default Component;
