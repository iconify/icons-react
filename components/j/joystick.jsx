import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ei3qcr7sy.css';
import '../../css/z/z2o0ujiuj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="ei3qcr7sy"/><line x1="12" x2="12" y1="16" y2="10"/><circle class="z2o0ujiuj"/><line x1="17" x2="17" y1="16" y2="14"/></g>`,
		"fallback": "nodo:joystick",
	});
}

export default Component;
