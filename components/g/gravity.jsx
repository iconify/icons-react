import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/e_z7jvbkl.css';
import '../../css/l/lsjf-9bsn.css';
import '../../css/v/vibnoqh0i.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="e_z7jvbkl"/><path class="lsjf-9bsn"/><line x1="12" x2="12" y1="16.25" y2="21"/><path class="vibnoqh0i"/></g>`,
		"fallback": "nodo:gravity",
	});
}

export default Component;
